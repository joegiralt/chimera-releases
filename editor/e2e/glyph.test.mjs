// SPDX-License-Identifier: GPL-3.0-or-later
// Every glyph a module or the MIXER shows (a cell's gauge: TAPE's SOURCE,
// DECK, MACHINE and PITCH, a DRUM pad's MACHINE, VA's and MODAL's, the
// MIXER's effects) is the gauge alone with its box (the firmware's layout
// of it, `data-box`) centred within one of the unit's pixels, nothing
// drawn outside that box (no value, label or hint), in DAY and NIGHT, at
// INIT and at the values that once pushed it about: VA's NOISE at full,
// TAPE's DECK on STRCH, a DRUM machine with a long value.
// GLYPH_SHOTS=<dir> also saves each box.
//
// INIT ALGO, MODAL, VA, TAPE and DRUM on Parts 1 to 5 (the box's keys).

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";
import { ENGINES, onEngine, onMixer, page, partOf, pick, setup, slider, unit, until, wheel } from "./harness.mjs";

setup();

/** Each painted glyph on the page: its module's title, how far its box's
 * centre sits from the picture's (in the unit's pixels), and its pixels
 * unlike the ground outside the box. */
async function glyphs() {
  await until("every screen painted", () =>
    page.$$eval("chimera-screen", (screens) => screens.every((screen) => screen.hasAttribute("data-painted") || screen.hidden || screen.hasAttribute("data-error"))),
  );
  return page.$$eval(".screen", (boxes) => {
    for (const box of boxes) delete box.dataset.glyphShot;
    return boxes.flatMap((box, idx) => {
      const screen = box.querySelector("chimera-screen[data-painted]");
      if (!screen || JSON.parse(screen.getAttribute("spec")).region !== "glyph") return [];
      const canvas = screen.querySelector("canvas");
      const [left, top, width, height] = (screen.getAttribute("data-box") ?? "0 0 0 0").split(" ").map(Number);
      const { data } = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height);
      let outside = 0;
      for (let y = 0; y < canvas.height; y++) {
        for (let x = 0; x < canvas.width; x++) {
          const at = (y * canvas.width + x) * 4;
          const ink = data[at] !== data[0] || data[at + 1] !== data[1] || data[at + 2] !== data[2];
          if (ink && !(x >= left && x < left + width && y >= top && y < top + height)) outside++;
        }
      }
      box.dataset.glyphShot = String(idx);
      const title = box.closest(".sec")?.querySelector(".handle h2")?.textContent?.trim().split("\n")[0] ?? "?";
      return [{ title, idx, box: [left, top, width, height], dx: (2 * left + width - canvas.width) / 2, dy: (2 * top + height - canvas.height) / 2, outside }];
    });
  });
}

async function theme(name) {
  await page.locator(".themesw button", { hasText: name }).click();
  await until(`the theme ${name}`, async () => (await page.locator(".ui.page").getAttribute("data-theme")) === name.toLowerCase());
}

/** The glyphs on the page now, each whole, alone and centred; saved to
 * GLYPH_SHOTS as `<tag>-<idx>-<title>.png`. */
async function centred(tag) {
  const got = await glyphs();
  assert.ok(got.length > 0, `${tag}: no glyph on the page`);
  if (process.env.GLYPH_SHOTS) {
    fs.mkdirSync(process.env.GLYPH_SHOTS, { recursive: true });
    for (const glyph of got) {
      const file = `${tag}-${glyph.idx}-${glyph.title.replace(/\W+/g, "_")}.png`;
      await page.locator(`.screen[data-glyph-shot="${glyph.idx}"]`).screenshot({ path: path.join(process.env.GLYPH_SHOTS, file) });
    }
  }
  const off = got.filter((glyph) => glyph.box[2] === 0 || Math.abs(glyph.dx) > 1 || Math.abs(glyph.dy) > 1 || glyph.outside > 0);
  assert.deepEqual(off, [], `${tag}: glyphs off centre (dx, dy in the unit's pixels) or drawn outside their box`);
  return got;
}

/** The DRUM page on PAD 1's tab. */
async function onPadOne() {
  await onEngine(partOf("DRUM"), "DRUM");
  const pad = page.locator(".padstrip .pst", { has: page.locator("b", { hasText: /^01$/ }) });
  await pad.click();
  await until("PAD 1's tab", async () => (await pad.getAttribute("aria-selected")) === "true");
}

/** `addr` turned until the unit holds `want` (the far end of its range). */
async function turnTo(addr, notches, want) {
  await wheel(slider(addr), notches);
  await until(`${addr} at ${want} on the unit`, async () => (await unit.get(addr)).stored === want);
}

for (const name of ["DAY", "NIGHT"]) {
  describe(`${name}: every glyph whole, alone and centred`, () => {
    // ALGO's module glyphs are drawn art, not gauges.
    for (const engine of ENGINES.filter((each) => each !== "ALGO")) {
      test(`${engine} at INIT`, async () => {
        if (engine === "DRUM") await onPadOne();
        else await onEngine(partOf(engine), engine);
        await theme(name);
        await centred(`${name}-${engine}`);
      });
    }

    test("VA's NOISE at full, TAPE's DECK on STRCH, a DRUM machine with a long value: the boxes stay", async () => {
      await onEngine(partOf("VA"), "VA");
      await theme(name);
      const before = await centred(`${name}-VA`);
      await turnTo("VA.NOISE", 200, 1);
      const after = await centred(`${name}-VA-NOISE-FULL`);
      assert.deepEqual(after.map((glyph) => glyph.box), before.map((glyph) => glyph.box));
      await turnTo("VA.NOISE", -200, 0);

      await onEngine(partOf("TAPE"), "TAPE");
      const tape = await centred(`${name}-TAPE`);
      await pick("TAPE_ENG.MODEL", "STRCH");
      await until("STRCH on the unit", async () => (await unit.get("TAPE_ENG.MODEL")).stored === 1);
      const stretch = await centred(`${name}-TAPE-STRCH`);
      assert.deepEqual(stretch.map((glyph) => glyph.box), tape.map((glyph) => glyph.box));
      await pick("TAPE_ENG.MODEL", "WALK");

      await onPadOne();
      const kick = await centred(`${name}-DRUM`);
      await pick("PAD1.MACHINE", "TONE CLAP");
      await until("TONE CLAP on the unit", async () => (await unit.get("PAD1.MACHINE")).stored === 3);
      await turnTo("PAD1.KNOB_A", 200, 127);
      const clap = await centred(`${name}-DRUM-CLAP`);
      assert.deepEqual(clap.map((glyph) => glyph.box), kick.map((glyph) => glyph.box));
      await pick("PAD1.MACHINE", "TONE KICK");
    });

    test("the MIXER's effects", async () => {
      await onMixer();
      await theme(name);
      for (const fx of ["CHORUS", "DELAY", "REVERB"]) {
        const glyph = page.locator(".mixer .glyph chimera-screen");
        const was = await glyph.getAttribute("spec").catch(() => null);
        await page.locator(".fxtab", { hasText: fx }).click();
        await until(`${fx}'s picture`, async () => fx === "CHORUS" || (await glyph.getAttribute("spec")) !== was);
        await centred(`${name}-MIXER-${fx}`);
      }
    });
  });
}
