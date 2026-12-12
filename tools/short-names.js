// SPDX-License-Identifier: GPL-3.0-or-later
// node tools/short-names.js FILE... [--diff BASE]
// Single-letter names in Elm (or JS): lambda and function args, let and
// case bindings, var/let/const. x, y and _ pass (screen coordinates).
// --diff: only the lines changed since BASE. Exit 1 if any is flagged.
// A regex sweep, not a parser: it guards new code, not old.
'use strict';
var childProcess = require('child_process');
var fs = require('fs');

var OK = new Set(['x', 'y', '_']);
var ELM = [
  /\\((?:\s*[a-z_]\w*)+)\s*->/g, // \a b ->
  /^\s*[a-z]\w*((?:\s+[a-z_]\w*)+)\s*=(?!=)/g, // f a b =
  /\b(?:Just|Ok|Err)\s+([a-z])\b(?=\s*->)/g, // Just b ->
  /^\s*([a-z])\s*=(?!=)/g, // let a =
  /^\s*\(\s*([a-z])\s*,/g, // ( a, ...
];
var JS = [
  /\b(?:var|let|const)\s+([a-zA-Z])\b/g,
  /\(\s*([a-z])\s*\)\s*=>|\b([a-z])\s*=>/g,
  /function\s*\w*\s*\(([^)]*)\)/g,
];

function names(group) {
  return (group || '').match(/[A-Za-z_]\w*/g) || [];
}

// The short names a line binds, sorted.
function flagged(line, rules) {
  var bad = new Set();
  rules.forEach(function (rule) {
    for (var match of line.matchAll(rule)) {
      match.slice(1).forEach(function (group) {
        names(group).forEach(function (name) {
          if (name.length === 1 && !OK.has(name)) bad.add(name);
        });
      });
    }
  });
  return Array.from(bad).sort();
}

// The line numbers `git diff -U0 BASE` shows as added or changed.
function changedLines(path, base) {
  var out = childProcess.execFileSync('git', ['diff', '-U0', base, '--', path], { encoding: 'utf8' });
  var lines = new Set();
  for (var hunk of out.matchAll(/^@@ -\S+ \+(\d+)(?:,(\d+))? @@/gm)) {
    var start = Number(hunk[1]);
    var count = hunk[2] === undefined ? 1 : Number(hunk[2]);
    for (var number = start; number < start + count; number++) lines.add(number);
  }
  return lines;
}

function main(argv) {
  var base = null;
  var at = argv.indexOf('--diff');
  if (at >= 0) {
    base = argv[at + 1];
    argv = argv.slice(0, at).concat(argv.slice(at + 2));
  }
  var found = 0;
  argv.forEach(function (path) {
    var rules = path.endsWith('.js') ? JS : ELM;
    var only = base ? changedLines(path, base) : null;
    var text = fs.readFileSync(path, 'utf8').split(/\r\n|\r|\n/);
    if (text[text.length - 1] === '') text.pop();
    text.forEach(function (line, index) {
      var number = index + 1;
      if (only && !only.has(number)) return;
      var start = line.trimStart();
      if (start.startsWith('--') || start.startsWith('//') || start.startsWith('*')) return;
      var bad = flagged(line, rules);
      if (bad.length) {
        found += 1;
        console.log(path + ':' + number + ': ' + bad.join(', ') + ': ' + Array.from(line.trim()).slice(0, 90).join(''));
      }
    });
  });
  return found ? 1 : 0;
}

module.exports = { flagged: flagged, ELM: ELM, JS: JS };
if (require.main === module) process.exit(main(process.argv.slice(2)));
