// SPDX-License-Identifier: GPL-3.0-or-later
// The theme the UI starts in: the stored choice and the OS scheme, read
// behind try/catch (storage can be blocked or absent); Elm decides.
var ChimeraTheme = (function () {
  var KEY = 'chimera.theme';
  function flags() {
    var stored = null;
    try { stored = window.localStorage.getItem(KEY); } catch { /* storage blocked: no choice stored */ }
    var dark = false;
    try { dark = window.matchMedia('(prefers-color-scheme: dark)').matches; } catch { /* no media queries: light */ }
    return { stored: stored, dark: dark };
  }
  function store(name) {
    try { window.localStorage.setItem(KEY, name); } catch { /* storage blocked: the choice lasts this visit */ }
  }
  return { flags: flags, store: store };
})();
if (typeof module !== 'undefined') module.exports = ChimeraTheme;
