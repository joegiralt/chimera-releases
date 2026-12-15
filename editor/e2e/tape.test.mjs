// SPDX-License-Identifier: GPL-3.0-or-later
// TAPE IMPORT end to end: a WAV chosen in the editor, made into a source by
// tape.wasm, and copied onto the simulator's card by `put` (ADR 0106) over
// the editor's own link: the file on the card is the one the firmware's
// `chimera-import tape` makes of the same WAV (the kit's reference),
// byte for byte, and the unit's `ls tapes` lists it. A re-send is `OK
// PRESENT`; a source past one chunk goes in chunks; a wavetable is the
// CLI's too; a file that isn't a WAV is refused on the page. The card's
// sources are listed under it: an imported one deleted through the row's own
// confirm, one the open project plays kept, with the unit's words. Simulator only:
// a real unit's card is never written by the suite.

import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { before, describe, test } from "node:test";
import { bridge, editorDir, loadInit, openEditor, page, setup, showCell, simOnly, unit, until } from "./harness.mjs";

setup({ engines: [] });

const { crc32 } = createRequire(import.meta.url)("../public/update.js");
const refs = path.join(editorDir, "tests", "tape-refs");
const skip = simOnly("puts files onto the unit's card");

/** The panel's text. */
const said = () => page.locator(".upd.tape").innerText();
const button = (name) => page.locator(".upd.tape button", { hasText: name }).first();
const field = (name) => page.locator(`.upd.tape [data-tape="${name}"]`);

/** TAPE IMPORT in the top bar: the panel open, holding the link. */
async function openTape() {
  await page.locator(".ptop .tab", { hasText: "IMPORT" }).click();
  await until("the panel", async () => /Drop a WAV/.test(await said()));
}

/** CLOSE, and the editor following the unit again (polling it): the
 * panel opens again only once it does. */
async function closeTape() {
  const polls = () => bridge.flow.sent.filter((line) => line.startsWith("ed since")).length;
  const before = polls();
  await button("CLOSE").click();
  await until("the editor polling the unit again", async () => polls() > before + 2, 10000);
}

/** `file` chosen through CHOOSE A WAV (or CHOOSE ANOTHER WAV). */
async function choose(file) {
  const chooser = page.waitForEvent("filechooser");
  await button("CHOOSE").click();
  await (await chooser).setFiles(file);
}

/** The source made: its card path, as the page gives it. */
async function made() {
  await until("the source made", async () => /READY TO SEND|CAN'T MAKE IT/.test(await page.locator("body").innerText()), 20000);
  const text = await said();
  const match = /\/CHIMERA\/TAPES\/([0-9A-F]{8})\.SRC/.exec(text);
  assert.ok(match, `no source on the page: ${text}`);
  return match[1];
}

/** SEND TO THE UNIT, and the page saying `wanted` once the copy ends. */
async function send(wanted = /On the card as|already on the card/) {
  await button("SEND TO THE UNIT").click();
  await until("the copy to end", async () => wanted.test(await said()) || /Not copied/.test(await said()), 60000);
  const text = await said();
  assert.ok(wanted.test(text), `not copied: ${text}`);
}

/** The editor's lines since `from`: a write of several (a chunk's batch) split into each. */
const sentSince = (from) => bridge.flow.sent.slice(from).flatMap((text) => text.split("\n"));

const onCard = (stem) => fs.readFileSync(path.join(unit.card, "CHIMERA", "TAPES", `${stem}.SRC`));

async function listed() {
  return (await unit.ask("ls tapes")).join("\n");
}

/** The stems `ls tapes` lists. */
async function stems() {
  return (await unit.ask("ls tapes")).map((line) => /^([0-9A-F]{8})\.SRC \d+$/.exec(line)?.[1]).filter(Boolean);
}

/** A source's row in ON THE CARD. */
const row = (stem) => page.locator(`#tape-card [data-stem="${stem}"]`);
const rowButton = (stem, name) => row(stem).locator("button", { hasText: name });

/** DELETE on `stem`'s row, then DELETE on its own confirm. */
async function deleteOnPage(stem) {
  await rowButton(stem, "DELETE").click();
  await until("the row's confirm", async () => (await row(stem).innerText()).includes(`Delete ${stem} from the card?`));
  await rowButton(stem, "KEEP").waitFor();
  await rowButton(stem, "DELETE").click();
}

describe("TAPE IMPORT", { skip }, () => {
  before(async () => {
    await openEditor();
  });

  test("T1: a WAV made into a source and copied: the card holds chimera-import tape's own file, and ls tapes lists it", async () => {
    await openTape();
    await choose(path.join(refs, "sine16m48.wav"));
    const stem = await made();
    const text = await said();
    assert.match(text, /TAKE\s+48 kHz · 0\.500 s/);
    assert.match(text, /SOURCE\s+0\.500 s at 24 kHz · 12-BIT/);
    assert.match(text, /FITS IN MEMORY: [\d.]+ KiB of the [\d.]+ KiB a project of NEW leaves · [\d.]+ KiB left/);
    const from = bridge.flow.sent.length;
    await send();
    const want = fs.readFileSync(path.join(refs, "sine16m48.SRC"));
    assert.ok(onCard(stem).equals(want), "the card's file is the CLI's reference, byte for byte");
    assert.match(await listed(), new RegExp(stem));
    // The card listed again after it lands.
    const lines = sentSince(from).filter((line) => line !== "ls tapes");
    assert.equal(lines[0], `put /CHIMERA/TAPES/${stem}.SRC ${want.length} ${crc32(new Uint8Array(want)).toString(16).toUpperCase().padStart(8, "0")}`);
    assert.match(lines.at(-1), /^end [0-9a-f]{8}$/, "the chunk ends with its CRC");
  });

  test("T2: the same source again: OK PRESENT, nothing sent", async () => {
    const from = bridge.flow.sent.length;
    await button("CHOOSE ANOTHER WAV").waitFor();
    // A choice changed and back makes the same source: SEND again.
    await page.locator(".upd.tape .words button", { hasText: "32 kHz" }).click();
    await page.locator(".upd.tape .words button", { hasText: "24 kHz" }).click();
    await button("MAKE THE SOURCE").click();
    await made();
    await send(/already on the card/);
    assert.deepEqual(sentSince(from).filter((line) => !/^(put |ls tapes$)/.test(line)), [], "no data after OK PRESENT");
  });

  test("T3: a source past one chunk goes in chunks, each on its ACK, and lands whole", async () => {
    const wav = noiseWav(48000, 4);
    await choose(wav);
    await page.locator(".upd.tape .words button", { hasText: "48 kHz" }).click();
    await field("name").fill("long noise");
    await button("MAKE THE SOURCE").click();
    const stem = await made();
    const from = bridge.flow.sent.length;
    await send();
    const ends = sentSince(from).filter((line) => /^end /.test(line));
    assert.equal(ends.length, 2, "two chunks");
    const file = onCard(stem);
    assert.ok(file.length > 256 * 1024, `a file past one chunk (${file.length} B)`);
    assert.match(await said(), /NAME\s+LONG NOISE/);
    assert.match(await listed(), new RegExp(stem));
  });

  test("T4: a wavetable: the CLI's own file, on the card", async () => {
    await choose(path.join(refs, "wave16m48.wav"));
    await page.locator(".upd.tape .words button", { hasText: "WAVETABLE" }).click();
    await field("cycle").fill("480");
    await field("frames").selectOption("8");
    await button("MAKE THE SOURCE").click();
    const stem = await made();
    assert.match(await said(), /8 FRAMES · WAVETABLE · 12-BIT/);
    await send();
    assert.ok(onCard(stem).equals(fs.readFileSync(path.join(refs, "wave16m48.SRC"))), "the CLI's wavetable, byte for byte");
  });

  test("T5: a file that isn't a WAV is refused on the page; CLOSE gives the link back and the editor follows the unit again", async () => {
    const junk = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "chimera-tape-")), "junk.wav");
    fs.writeFileSync(junk, Buffer.from("RIFF\u0004\u0000\u0000\u0000WAVEjunk, not audio at all"));
    await choose(junk);
    await until("the refusal", async () => /Not a WAV the editor reads/.test(await said()), 10000);
    const polls = () => bridge.flow.sent.filter((line) => line.startsWith("ed since")).length;
    const pollsBefore = polls();
    await button("CLOSE").click();
    await until("the editor polling the unit again", async () => polls() > pollsBefore + 2, 10000);
  });

  test("T6: KIND and RATE are the panel's row of words: clear in DAY and NIGHT, no menu caret", async () => {
    for (const theme of ["DAY", "NIGHT"]) {
      await page.locator(".themesw button", { hasText: theme }).click();
      await openTape();
      await choose(path.join(refs, "sine16m48.wav"));
      await page.locator(".upd.tape .words button").first().waitFor();
      const picks = await page.locator(".upd.tape .words button").evaluateAll((buttons) => {
        const rgb = (css) => css.match(/[\d.]+/g).map(Number);
        const linear = (channel) => (channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
        const luminance = ([red, green, blue]) => 0.2126 * linear(red / 255) + 0.7152 * linear(green / 255) + 0.0722 * linear(blue / 255);
        // The first opaque background behind the button.
        const ground = (element) => {
          for (let at = element; at; at = at.parentElement) {
            const colour = rgb(getComputedStyle(at).backgroundColor);
            if (colour.length < 4 || colour[3] > 0) return colour;
          }
          return [255, 255, 255];
        };
        return buttons.map((button) => {
          const [lighter, darker] = [luminance(rgb(getComputedStyle(button).color)), luminance(ground(button))].sort((one, other) => other - one);
          return { caption: button.innerText.trim(), contrast: (lighter + 0.05) / (darker + 0.05), caret: getComputedStyle(button, "::after").content };
        });
      });
      assert.ok(picks.length >= 7, `KIND and RATE's choices: ${JSON.stringify(picks)}`);
      for (const pick of picks) {
        assert.ok(pick.contrast >= 3, `${theme} ${pick.caption}: contrast ${pick.contrast.toFixed(2)}`);
        assert.equal(pick.caret, "none", `${theme} ${pick.caption}: a menu caret on a choice`);
      }
      await closeTape();
    }
  });

  test("T7: the card's sources listed, an imported one with DELETE; deleted through the row's own confirm, gone from the card", async () => {
    await openTape();
    const before = await stems();
    assert.ok(before.length >= 3, `T1-T4's sources on the card: ${before}`);
    const stem = before[0];
    await until("the card's list", async () => (await page.locator("#tape-card [data-stem]").count()) === before.length);
    await rowButton(stem, "DELETE").waitFor();
    // KEEP takes the question back; nothing is sent.
    await rowButton(stem, "DELETE").click();
    const from = bridge.flow.sent.length;
    await rowButton(stem, "KEEP").click();
    await until("the question gone", async () => (await rowButton(stem, "KEEP").count()) === 0);
    assert.deepEqual(sentSince(from).filter((line) => line.startsWith("rm ")), [], "KEEP sends nothing");
    await deleteOnPage(stem);
    await until("the deletion said", async () => (await page.locator("#tape-card").innerText()).includes(`Deleted ${stem} from the card.`), 10000);
    await until("the row gone", async () => (await row(stem).count()) === 0);
    assert.ok(sentSince(from).includes(`rm /CHIMERA/TAPES/${stem}.SRC`), "the rm line");
    assert.ok(!(await stems()).includes(stem), "ls tapes no longer lists it");
    assert.ok(!fs.existsSync(path.join(unit.card, "CHIMERA", "TAPES", `${stem}.SRC`)), "the card's file gone");
    await closeTape();
  });

  test("T8: a source the open project plays: DELETE refused, said in the unit's words, the file kept", async () => {
    // One imported source left, so the SOURCE cell's first card row is it.
    const [kept, ...rest] = await stems();
    for (const other of rest) await unit.ok(`rm /CHIMERA/TAPES/${other}.SRC`);
    // INIT TAPE on Part 1, and that source loaded on its SOURCE cell: turned to the card's row, MIX + PLUS.
    await loadInit(1, "TAPE");
    await showCell("TAPE_ENG.START");
    await unit.ok("key MINUS");
    const lineOf = async (word) => (await unit.since()).lines.find((line) => line.startsWith(word)) ?? "";
    await unit.ok("turn 1 1");
    // The cell shows the card row it is turned to; MIX + PLUS loads it, and the Sound is edited.
    await until("the SOURCE cell on the card's row", async () => /^source "[^N]/.test(await lineOf("source ")));
    await unit.ok("key MIX+PLUS");
    await until("the source loaded on Part 1", async () => (await lineOf("sound 1 ")).endsWith(" edited"), 15000);
    await openTape();
    await rowButton(kept, "DELETE").waitFor();
    await deleteOnPage(kept);
    const card = () => page.locator("#tape-card").innerText();
    await until("the refusal said", async () => (await card()).includes(`The unit kept ${kept}: the open project uses it.`), 10000).catch(async (error) => {
      throw new Error(`${error.message}; the list says: ${await card()}; the editor sent: ${bridge.flow.sent.slice(-6).join(" | ")}`);
    });
    // The line a resync waits for, as the firmware says it outside a `put`.
    assert.match((await unit.con.ask("abort")).lines.join("\n"), /^ERR unknown command abort/);
    assert.ok((await stems()).includes(kept), "ls tapes still lists it");
    assert.ok(fs.existsSync(path.join(unit.card, "CHIMERA", "TAPES", `${kept}.SRC`)), "the card's file kept");
    await closeTape();
  });
});

/** `seconds` of 16-bit mono noise at `rate`, a decaying hiss: a WAV past one put chunk at 48 kHz. */
function noiseWav(rate, seconds) {
  const frames = rate * seconds;
  const wav = Buffer.alloc(44 + frames * 2);
  wav.write("RIFF", 0);
  wav.writeUInt32LE(36 + frames * 2, 4);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(rate, 24);
  wav.writeUInt32LE(rate * 2, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(frames * 2, 40);
  let state = 12345;
  for (let idx = 0; idx < frames; idx++) {
    state = (Math.imul(state, 1103515245) + 12345) >>> 0;
    const hiss = ((state >>> 8) / 8388608 - 1) * Math.exp(-idx / rate);
    wav.writeInt16LE(Math.round(hiss * 20000), 44 + idx * 2);
  }
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "chimera-tape-")), "noise.wav");
  fs.writeFileSync(file, wav);
  return file;
}
