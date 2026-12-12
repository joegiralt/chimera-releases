// SPDX-License-Identifier: GPL-3.0-or-later
// node tools/short-names.check.js: what short-names.js flags and passes.
'use strict';
var shortNames = require('./short-names.js');
function fail(msg) { console.error('FAIL ' + msg); process.exit(1); }
function expect(line, rules, want) {
  var got = shortNames.flagged(line, rules).join(',');
  if (got !== want) fail(JSON.stringify(line) + ': got [' + got + '], want [' + want + ']');
}
expect('List.map (\\a b -> a + b) xs', shortNames.ELM, 'a,b');
expect('    update m model =', shortNames.ELM, 'm');
expect('        Just v ->', shortNames.ELM, 'v');
expect('        n = 3', shortNames.ELM, 'n');
expect('    ( a, b ) =', shortNames.ELM, 'a');
expect('view x y = rect x y', shortNames.ELM, '');
expect('        Just value ->', shortNames.ELM, '');
expect('    if a == b then', shortNames.ELM, '');
expect('var k = 1; let total = 2;', shortNames.JS, 'k');
expect('items.map((i) => i * 2).filter(n => n)', shortNames.JS, 'i,n');
expect('function pick(a, longer, b) {', shortNames.JS, 'a,b');
expect('function (x, y) { return x; }', shortNames.JS, '');
console.log('ok');
