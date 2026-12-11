// SPDX-License-Identifier: GPL-3.0-or-later
// <chimera-screen>: the unit's own screen art, drawn by screen.wasm
// (chimera-screen: the firmware's Renderer over a headless Part).
//
//   <chimera-screen spec='{"engine":"ALGO","page":0,"region":"screen",
//                          "focus":2,"pad":null,"vals":[["ALGO.MORPH",64]]}'>
//
// engine  a name from screen.wasm's list (the firmware's PLAYABLE, which
//         editor/tests/fixtures/engines.txt holds, then MIXER: its FX pages)
// page    `ed describe`'s page number
// region  "screen" (the page's art), "gauge" (the focus band right of
//         the value), "glyph" (the focused cell's gauge alone, its box
//         centred in the gauge's 120x90), "full", or "padicon" (pad
//         `pad`'s machine icon alone)
// focus   null (slot a, the unit's until a turn) or knob a-f as 0-5.
//         ALGO's algorithm page (0) morphs its chart with MORPH only with
//         focus 2 (MORPH's own knob); on ALG A it shows ALG A
// pad     null or 1-12: DRUM's selected pad (KIT draws it selected, a pad's
//         page shows it); "padicon" needs it
// vals    [["ADDR", stored], ...] as `ed since` reports them, in any order
// animate true: the picture moves (the MIXER's effects): repainted at the
//         unit's 20 frames a second, each paint the next frame, while the
//         element is on the page; one still frame under reduced motion
// crop    [x, y, w, h]: that box of the region's own pixels alone (an FX
//         glyph's box and the room round it)
//
// A painted glyph says where its box sits in the picture:
// data-box="<x> <y> <w> <h>".
//
// One live mirror per engine keeps every value it was sent: a paint writes
// only the values the mirror doesn't hold, so a spec with the page's own
// values is that page's diff. A spec decodes once a change; a bad one
// sets data-error="<reason>" and draws a small mark (each reason warned
// once). Values the mirror refuses (the rest painted) set
// data-refused="<n> values refused" and mark the paint's corner.
var ChimeraScreen = (function () {
  var W = 240, H = 320;
  var REGIONS = { full: 0, screen: 1, gauge: 2, padicon: 3, glyph: 4 }; // `Region`
  // The frame a glyph's box is centred in: the gauge region's size.
  var GLYPH = { w: 120, h: 90 };
  // `abi::Status`.
  var STATUS = { ok: 0, refused: 1, badBatch: -1, noSuchEngine: -2, notShown: -3,
                 noSuchCell: -4, noSuchRegion: -5, noRegion: -6, noSuchPad: -7 };
  var enc = new TextEncoder();

  // The engines' names, in the wasm's numbering. Each pointer is taken
  // before the memory is viewed: a call may grow it, detaching old views.
  function engines(x) {
    var p = x.engines_ptr(), n = x.engines_len();
    return new TextDecoder().decode(new Uint8Array(x.memory.buffer, p, n)).split('\n');
  }

  function int(v, lo, hi) {
    return typeof v === 'number' && Number.isInteger(v) && v >= lo && v <= hi;
  }

  // The `spec` text: `{ spec }`, or `{ error }` saying what is wrong.
  function decode(text, names) {
    var s;
    try { s = JSON.parse(text); } catch (e) { return { error: 'spec is no JSON' }; }
    if (!s || typeof s !== 'object' || Array.isArray(s)) return { error: 'spec is no object' };
    var engine = names.indexOf(s.engine);
    if (engine < 0) return { error: 'no engine ' + JSON.stringify(s.engine) };
    if (!int(s.page, 0, 0xffff)) return { error: 'page ' + JSON.stringify(s.page) };
    if (!Object.prototype.hasOwnProperty.call(REGIONS, s.region)) return { error: 'no region ' + JSON.stringify(s.region) };
    var focus = s.focus == null ? -1 : s.focus;
    if (focus !== -1 && !int(focus, 0, 5)) return { error: 'focus ' + JSON.stringify(s.focus) };
    var pad = s.pad == null ? 0 : s.pad;
    if (pad !== 0 && !int(pad, 1, 12)) return { error: 'pad ' + JSON.stringify(s.pad) };
    if (s.region === 'padicon' && pad === 0) return { error: 'padicon needs a pad' };
    if (!Array.isArray(s.vals)) return { error: 'vals is no list' };
    for (var i = 0; i < s.vals.length; i++) {
      var v = s.vals[i];
      if (!Array.isArray(v) || v.length !== 2 || typeof v[0] !== 'string' || v[0] === '' ||
          v[0].indexOf('\n') >= 0 || typeof v[1] !== 'number' || !isFinite(v[1])) {
        return { error: 'vals[' + i + '] ' + JSON.stringify(v) };
      }
    }
    if (s.animate != null && typeof s.animate !== 'boolean') return { error: 'animate ' + JSON.stringify(s.animate) };
    var crop = s.crop == null ? null : s.crop;
    if (crop !== null && !(Array.isArray(crop) && crop.length === 4 && int(crop[0], 0, W) && int(crop[1], 0, H) && int(crop[2], 1, W) && int(crop[3], 1, H))) {
      return { error: 'crop ' + JSON.stringify(s.crop) };
    }
    return { spec: { engine: engine, page: s.page, region: REGIONS[s.region], focus: focus, pad: pad, vals: s.vals, animate: s.animate === true, crop: crop } };
  }

  // RGB565 pixels `px` (row-major, `stride` wide) cropped to `r` into RGBA,
  // each channel shifted up as the desktop simulator's window does.
  function toRgba(px, stride, r, out) {
    var o = 0;
    for (var y = r.y; y < r.y + r.h; y++) {
      for (var x = r.x; x < r.x + r.w; x++) {
        var p = px[y * stride + x];
        out[o++] = (p >> 11 & 31) << 3;
        out[o++] = (p >> 5 & 63) << 2;
        out[o++] = (p & 31) << 3;
        out[o++] = 255;
      }
    }
    return out;
  }

  function load(bytes) {
    return WebAssembly.instantiate(bytes, {}).then(function (r) { return r.instance.exports; });
  }

  // The engine's mirror takes `vals`; the wasm's status. Only the values it
  // doesn't hold are written (`writes()` says how many).
  function apply(x, engine, vals) {
    var text = enc.encode(vals.map(function (v) { return v[0]; }).join('\n'));
    if (vals.length > 1024 || text.length > 32 * 1024) return STATUS.badBatch; // abi::VALS_CAP, TEXT_CAP
    var tp = x.text_ptr(), vp = x.vals_ptr();
    new Uint8Array(x.memory.buffer, tp, text.length).set(text);
    var f = new Float32Array(x.memory.buffer, vp, vals.length);
    for (var i = 0; i < vals.length; i++) f[i] = vals[i][1];
    return x.apply(engine, vals.length, text.length);
  }

  // One decoded spec's pixels at UI frame `frame` (an animated picture's
  // phase; 0 for a still): `{ rect, rgba, refused }` (the values the
  // mirror refused, 0 if none), `{ hidden }` where the Sound doesn't show
  // the page or region, or `{ error }`. A glyph is its box centred in
  // `GLYPH`, then the crop.
  function draw(x, s, frame) {
    var got = apply(x, s.engine, s.vals);
    var refused = 0;
    if (got === STATUS.refused) refused = x.refused();
    else if (got !== STATUS.ok) return { error: 'vals refused whole (' + got + ')' };
    got = x.show(s.engine, s.page, s.region, s.focus, s.pad, (frame >>> 0) || 0);
    if (got === STATUS.notShown || got === STATUS.noRegion) return { hidden: true };
    if (got !== STATUS.ok) return { error: 'show refused (' + got + ')' };
    var edges = new Uint16Array(x.memory.buffer, x.rect_ptr(), 4);
    var rect = { x: edges[0], y: edges[1], w: edges[2], h: edges[3] };
    var px = new Uint16Array(x.memory.buffer, x.buf_ptr(), W * H);
    // A glyph: its box, where the firmware lays it out, centred in the
    // frame on the page's ground (the cleared screen's corner).
    var frameRect = rect;
    if (s.region === REGIONS.glyph) {
      if (rect.w > GLYPH.w || rect.h > GLYPH.h) return { error: 'glyph box ' + rect.w + 'x' + rect.h + ' past ' + GLYPH.w + 'x' + GLYPH.h };
      frameRect = { x: rect.x - ((GLYPH.w - rect.w) >> 1), y: rect.y - ((GLYPH.h - rect.h) >> 1), w: GLYPH.w, h: GLYPH.h };
    }
    var crop = s.crop;
    if (crop && (crop[0] + crop[2] > frameRect.w || crop[1] + crop[3] > frameRect.h)) return { error: 'crop ' + JSON.stringify(crop) + ' past the region ' + frameRect.w + 'x' + frameRect.h };
    var out = crop ? { x: frameRect.x + crop[0], y: frameRect.y + crop[1], w: crop[2], h: crop[3] } : frameRect;
    var rgba = new Uint8ClampedArray(out.w * out.h * 4);
    if (s.region === REGIONS.glyph) {
      // Ground everywhere, then the box's own pixels: none past the screen.
      toRgba(px, W, { x: 0, y: 0, w: 1, h: 1 }, rgba.subarray(0, 4));
      for (var at = 4; at < rgba.length; at += 4) rgba.copyWithin(at, 0, 4);
      var left = Math.max(out.x, rect.x), right = Math.min(out.x + out.w, rect.x + rect.w);
      var top = Math.max(out.y, rect.y), bottom = Math.min(out.y + out.h, rect.y + rect.h);
      for (var row = top; row < bottom && left < right; row++) {
        var line = { x: left, y: row, w: right - left, h: 1 };
        toRgba(px, W, line, rgba.subarray(((row - out.y) * out.w + left - out.x) * 4, ((row - out.y) * out.w + right - out.x) * 4));
      }
      return { rect: out, rgba: rgba, refused: refused, box: [rect.x - out.x, rect.y - out.y, rect.w, rect.h] };
    }
    return { rect: out, rgba: toRgba(px, W, out, rgba), refused: refused };
  }

  // What a paint says on the element: each attribute's value (null:
  // removed), and whether it draws the mark.
  function state(got) {
    if (got.error) return { 'data-error': got.error, 'data-refused': null, 'data-painted': null, 'data-box': null, mark: true };
    var n = got.refused || 0;
    return {
      'data-error': null,
      'data-refused': n ? n + (n === 1 ? ' value refused' : ' values refused') : null,
      'data-painted': got.hidden ? null : '',
      'data-box': got.box ? got.box.join(' ') : null,
      mark: n > 0
    };
  }

  // A spec text's paint at `frame`: decoded, then drawn; an animated one
  // says so (`animate`).
  function paintSpec(x, names, text, frame) {
    var d = decode(text, names);
    if (d.error) return d;
    var got = draw(x, d.spec, frame);
    got.animate = d.spec.animate;
    return got;
  }

  var FRAME_MS = 50; // the unit's UI at 20 frames a second
  function still() {
    return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  var warned = {};
  function warn(reason) {
    if (warned[reason]) return;
    warned[reason] = true;
    console.warn('chimera-screen: ' + reason);
  }

  // The mark: a small red cross on black, 8x8, at `x`.
  function cross(g, x) {
    g.fillStyle = '#000';
    g.fillRect(x, 0, 8, 8);
    g.fillStyle = '#e0302a';
    for (var i = 1; i < 7; i++) { g.fillRect(x + i, i, 1, 1); g.fillRect(x + 7 - i, i, 1, 1); }
  }

  // The error mark, alone.
  function mark(canvas) {
    canvas.width = 8;
    canvas.height = 8;
    cross(canvas.getContext('2d'), 0);
  }

  function define(url) {
    if (typeof customElements === 'undefined' || customElements.get('chimera-screen')) return;
    var ready = fetch(url).then(function (r) { return r.arrayBuffer(); }).then(load)
      .then(function (x) { return { x: x, names: engines(x) }; });

    class Screen extends HTMLElement {
      static get observedAttributes() { return ['spec']; }
      connectedCallback() {
        if (!this.canvas) {
          this.canvas = document.createElement('canvas');
          this.canvas.style.imageRendering = 'pixelated';
          this.canvas.style.display = 'block';
          this.canvas.style.width = '100%';
          this.appendChild(this.canvas);
        }
        this.schedule();
      }
      attributeChangedCallback() { this.schedule(); }
      disconnectedCallback() { this.stop(); }
      stop() {
        if (this.timer) clearInterval(this.timer);
        this.timer = null;
      }
      // An animated picture: the next frame every FRAME_MS while on the page.
      animate(w) {
        if (this.timer || still()) return;
        var self = this;
        this.frame = this.frame || 0;
        this.timer = setInterval(function () {
          if (!self.isConnected) return self.stop();
          self.frame++;
          self.paint(paintSpec(w.x, w.names, self.painted || '', self.frame));
        }, FRAME_MS);
      }
      // Changes in one task paint once; the same spec twice paints once.
      schedule() {
        if (this.queued || !this.canvas) return;
        this.queued = true;
        var self = this;
        ready.then(function (w) {
          self.queued = false;
          var text = self.getAttribute('spec');
          if (text === self.painted) return;
          self.painted = text;
          var got = paintSpec(w.x, w.names, text || '', self.frame || 0);
          self.paint(got);
          if (got.animate) self.animate(w); else self.stop();
        }, function (err) {
          self.queued = false;
          self.paint({ error: 'screen.wasm: ' + err });
        });
      }
      paint(got) {
        var st = state(got);
        for (var k in st) {
          if (k === 'mark') continue;
          if (st[k] === null) this.removeAttribute(k);
          else this.setAttribute(k, st[k]);
        }
        if (got.error) {
          warn(got.error);
          this.hidden = false;
          mark(this.canvas);
          return;
        }
        if (st['data-refused']) warn(st['data-refused']);
        this.hidden = !!got.hidden;
        // Painted: the crop Elm put inside gives way to the canvas.
        if (got.hidden) return;
        this.canvas.width = got.rect.w;
        this.canvas.height = got.rect.h;
        var g = this.canvas.getContext('2d');
        g.putImageData(new ImageData(got.rgba, got.rect.w, got.rect.h), 0, 0);
        // The rest painted, the refused marked in the corner.
        if (st.mark) cross(g, Math.max(0, got.rect.w - 8));
      }
    }
    customElements.define('chimera-screen', Screen);
  }

  define('screen.wasm');
  return { decode: decode, engines: engines, toRgba: toRgba, load: load, apply: apply, draw: draw,
           paintSpec: paintSpec, state: state, REGIONS: REGIONS, STATUS: STATUS };
})();

if (typeof module !== 'undefined') module.exports = ChimeraScreen;
