// SPDX-License-Identifier: GPL-3.0-or-later
// Every glyph a module or the MIXER shows (a focus band gauge: TAPE's
// SOURCE, DECK, MACHINE and PITCH, a DRUM pad's MACHINE, VA's and MODAL's
// pictures, the MIXER's effects) sits centred in its box, within one of
// the unit's pixels both ways, in DAY and NIGHT: a still one by its ink, an animated one by
// its ink over its whole cycle. GLYPH_SHOTS=<dir> also saves each box.
//
// INIT ALGO, MODAL, VA, TAPE and DRUM on Parts 1 to 5 (the box's keys).

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";
import { ENGINES, onEngine, onMixer, page, partOf, setup, until } from "./harness.mjs";

setup();

/** Each painted gauge on the page: its module's title, and how far its
 * picture's centre sits from its box's, in the unit's pixels. The picture is the
 * canvas's pixels unlike its corner (the screen's black); an animated one's,
 * those of every frame over `ms`. */
async function offsets(ms = 0) {
  await until("every screen painted", () =>
    page.$$eval("chimera-screen", (els) => els.every((e) => e.hasAttribute("data-painted") || e.hidden || e.hasAttribute("data-error"))),
  );
  return page.$$eval(".screen", async (boxes, ms) => {
    for (const box of boxes) delete box.dataset.glyphShot;
    const gauges = boxes.filter((box) => {
      const el = box.querySelector("chimera-screen[data-painted]");
      return el && JSON.parse(el.getAttribute("spec")).region === "gauge";
    });
    const none = () => ({ left: Infinity, top: Infinity, right: -1, bottom: -1, size: "" });
    const inks = gauges.map(none);
    for (const end = Date.now() + ms; ; ) {
      gauges.forEach((box, idx) => {
        const canvas = box.querySelector("canvas");
        const { data } = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height);
        // A canvas resized (the last tab's picture giving way) starts afresh.
        const size = `${canvas.width}x${canvas.height}`;
        if (inks[idx].size !== size) inks[idx] = { ...none(), size };
        const ink = inks[idx];
        for (let y = 0; y < canvas.height; y++) {
          for (let x = 0; x < canvas.width; x++) {
            const at = (y * canvas.width + x) * 4;
            if (data[at] !== data[0] || data[at + 1] !== data[1] || data[at + 2] !== data[2]) {
              ink.left = Math.min(ink.left, x);
              ink.right = Math.max(ink.right, x + 1);
              ink.top = Math.min(ink.top, y);
              ink.bottom = Math.max(ink.bottom, y + 1);
            }
          }
        }
      });
      if (Date.now() >= end) break;
      await new Promise((done) => setTimeout(done, 25));
    }
    return gauges.map((box, idx) => {
      const canvas = box.querySelector("canvas");
      const { left, top, right, bottom } = inks[idx];
      const shown = canvas.getBoundingClientRect();
      const outer = box.getBoundingClientRect();
      const scale = shown.width / canvas.width;
      const inkX = shown.left + ((left + right) / 2) * scale;
      const inkY = shown.top + ((top + bottom) / 2) * scale;
      const boxX = outer.left + box.clientLeft + box.clientWidth / 2;
      const boxY = outer.top + box.clientTop + box.clientHeight / 2;
      box.dataset.glyphShot = String(idx);
      const title = box.closest(".sec")?.querySelector(".handle h2")?.textContent?.trim().split("\n")[0] ?? "?";
      // In the unit's pixels: a glyph drawn four times over is as near as one of them.
      return { title, idx, dx: Math.round(((inkX - boxX) / scale) * 10) / 10, dy: Math.round(((inkY - boxY) / scale) * 10) / 10 };
    });
  }, ms);
}

async function theme(name) {
  await page.locator(".themesw button", { hasText: name }).click();
  await until(`the theme ${name}`, async () => (await page.locator(".ui.page").getAttribute("data-theme")) === name.toLowerCase());
}

/** The gauges on the page now, each centred; saved to GLYPH_SHOTS as `<tag>-<title>.png`. */
async function centred(tag, ms = 0) {
  const got = await offsets(ms);
  assert.ok(got.length > 0, `${tag}: no gauge on the page`);
  if (process.env.GLYPH_SHOTS) {
    fs.mkdirSync(process.env.GLYPH_SHOTS, { recursive: true });
    for (const g of got) {
      await page.locator(`.screen[data-glyph-shot="${g.idx}"]`).screenshot({ path: path.join(process.env.GLYPH_SHOTS, `${tag}-${g.idx}-${g.title.replace(/\W+/g, "_")}.png`) });
    }
  }
  const off = got.filter((g) => Math.abs(g.dx) > 1 || Math.abs(g.dy) > 1);
  assert.deepEqual(off, [], `${tag}: glyphs off centre (dx, dy in the unit's pixels)`);
}

for (const name of ["DAY", "NIGHT"]) {
  describe(`${name}: every glyph centred in its box`, () => {
    // ALGO's pages draw no gauge.
    for (const engine of ENGINES.filter((name) => name !== "ALGO")) {
      test(engine, async () => {
        await onEngine(partOf(engine), engine);
        await theme(name);
        if (engine === "DRUM") {
          const pad = page.locator(".padstrip .pst", { has: page.locator("b", { hasText: /^01$/ }) });
          await pad.click();
          await until("PAD 1's tab", async () => (await pad.getAttribute("aria-selected")) === "true");
        }
        await centred(`${name}-${engine}`);
      });
    }

    test("the MIXER's effects", async () => {
      await onMixer();
      await theme(name);
      for (const fx of ["CHORUS", "DELAY", "REVERB"]) {
        const glyph = page.locator(".mixer .glyph chimera-screen");
        const was = await glyph.getAttribute("spec").catch(() => null);
        await page.locator(".fxtab", { hasText: fx }).click();
        await until(`${fx}'s picture`, async () => fx === "CHORUS" || (await glyph.getAttribute("spec")) !== was);
        // The longest cycle (the reverb's) is 74 frames at 20 a second.
        await centred(`${name}-MIXER-${fx}`, 4000);
      }
    });
  });
}
