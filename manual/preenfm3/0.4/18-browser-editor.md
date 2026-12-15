# The browser editor

The browser editor is a sound editor that runs in a web browser and talks to Chimera over the USB cable. It shows the current Part's Sound on one screen: turn a control in the editor and the unit follows, turn a knob on the unit and the editor follows. This chapter covers what it needs, connecting, what it shows and its messages. The pages it mirrors are in the engine chapters ([ALGO](03-algo.md), [MODAL](04-modal.md), [VA](05-va.md), [TAPE](06-tape.md), [DRUM](07-drum.md)), [the voice chain](08-voice-chain.md), [the mod matrix](10-mod-matrix.md) and [the mixer](11-mixer-and-master-fx.md); the USB connection is in [USB](17-usb.md).

## Editor: what you need

- **Chimera 0.4 or later** on the unit.
- **Chrome, Edge or another Chromium browser.** The editor uses Web Serial, which Safari, Firefox and phones lack; there it says **USE CHROME OR EDGE**.
- A USB cable that carries data.

Nothing is installed: open the editor from the **EDITOR** page of the Chimera website (**OPEN THE EDITOR**).

**Why Web Serial:** the editor speaks to the text console Chimera already has on USB, so it needs no driver, app or extra firmware mode.

## Editor: connecting to the unit

1. Connect the PreenFM3 and turn it on as usual.
2. Press **CONNECT UNIT** in the editor.
3. Pick the PreenFM3 in the browser's list and press **Connect**.

The editor says **READING THE UNIT**, then shows the current Part's page, titled with Part and engine (`PART 1 · VA`), with the link live in the top bar. Before you connect it reads **NOT CONNECTED** and **NO UNIT**.

Only one program can hold the USB port: while the update tool runs, the editor says **THE PORT IS IN USE (CLOSE chimera-usb.py)**. **CONNECT SIMULATOR** is for people who build Chimera's desktop simulator from source.

## Editor: what it shows

The page is laid out like a hardware panel, built from what the unit describes, and every control shows the value the unit has stored.

| Part of the page | What it does |
|---|---|
| Top bar | **CHIMERA**, tabs **P1**–**P6** named by engine (clicking one moves the unit to that Part), **MIXER**, **UPDATE** while a unit is connected over USB ([updating](19-updating-and-recovery.md#updating-from-the-browser-editor)), **TAPE · IMPORT** ([below](#editor-tape-import-a-wav-onto-the-card)), the **DAY \| NIGHT** theme switch and the link |
| **SHOW** | Chips that show or hide module groups (**ALGORITHM**, **PITCH**, **OPERATORS**, **OSCILLATORS**, **RESONATOR**, **TAPE**, **FILTER**, **FX**, **AMP**, **ENVELOPES**, **LFOS**, **MOD**, **KIT**, **OUT**, **PAD**…); **FOLD ALL**, **OPEN ALL** |
| Screens | Each page's picture (algorithm, filter response, envelope, LFO), drawn as the unit draws it |
| Knobs, faders, choices | Drag, mouse wheel or arrow keys to turn; **double-click** for the default, the same one a push gives on the unit; more than eight options open a list. A choice the unit holds dimmed, without storing it, shows dimmed with an **H**; point at it for the reason |
| MOD patch bay | Sources as jacks on the left, destinations on the right, a cable per route. Drag output to input to patch; the knob mid-cable sets the amount, double-click unpatches. Amber adds, blue subtracts. **PATCH \| MATRIX** shows the same routes as a grid |
| DRUM | A strip of pads, named by machine, picks the pad you edit |
| MIXER | A strip per Part, the **OUT** strip, and the effects as tabs with their pictures |
| **OTHER** | Anything the layout doesn't place yet, so nothing is hidden |

A change in the editor on the page the unit shows moves the unit's focus to that cell.

**Why the editor follows the unit:** the editor keeps no copy of a Sound; every value is read back from the unit after each change, so screen and synth always agree.

> **Design note:** the pictures in the editor aren't copies of the unit's screens. They are the unit's own drawing code, compiled for the browser and fed the unit's values: when the filter curve bends in the editor, it bends by exactly the same maths as on the synth. DAY is a cream panel in the spirit of a Cascadia; NIGHT is the dark of the unit itself.

## Editor: TAPE IMPORT, a WAV onto the card

The **TAPE · IMPORT** tab in the top bar opens **TAPE IMPORT**. It turns a WAV into a TAPE source in the browser, with the firmware's own converter, and copies it onto the unit's card over USB, into `/CHIMERA/TAPES`. Making the source needs no unit; sending it does.

![TAPE IMPORT with a source made, annotated](img/editor_tape_import.png)

1. **Header:** TAPE IMPORT and where it is: here READY TO SEND.
2. **The link:** `UNIT · TAPE IMPORT` while the page holds it.
3. **FILE and TAKE:** the WAV, its rate and length.
4. **KIND:** SAMPLE or WAVETABLE, a row of words; the one in use filled.
5. **RATE:** the source's rate, 48 to 8 kHz in a row; the one in use filled.
6. How long a source can be at that rate.
7. **START (S)** and **END (S)**: the part of the WAV kept.
8. **NAME:** the name SOURCE shows.
9. The source made: NAME, FILE (its place on the card), SIZE, SOURCE and ROOT.
10. **MEMORY:** whether it fits in a project's memory, and what is left.
11. **PLAY:** audition the source.
12. **SEND TO THE UNIT:** copy it onto the card.
13. **CHOOSE ANOTHER WAV.**
14. **CLOSE:** back to the editor; it follows the unit again.
15. **ON THE CARD:** the TAPE sources on the card, each with its size.
16. A factory source: its name and **FACTORY**; it has no DELETE.
17. **DELETE**, on a source you imported (HAT here): removes it from the card, after asking.

1. Drop a WAV on the page, or **CHOOSE A WAV**: 8 to 32-bit PCM or 32-bit float, mono or stereo (folded to mono), 1 to 768 kHz, up to 64 MiB.
2. Set it up:

| Field | Options | What it does |
|---|---|---|
| **KIND** | SAMPLE, WAVETABLE | A sample for WALK, STRETCH and SCRUB, or a wavetable for WAVE |
| **RATE** | 48, 32, 24, 16, 12, 8 kHz | SAMPLE: the source's rate. Lower holds longer; the page says how long a source can be |
| **CYCLE** | samples | WAVETABLE: the length of one frame in the WAV (2048 by default) |
| **FRAMES** | 1 to 32 | WAVETABLE: how many frames, taken from across the take |
| **TOP** | 512, 1024 | WAVETABLE: each frame's largest size |
| **START (S)**, **END (S)** | seconds | The part of the WAV kept |
| **NAME** | up to 16 characters | The name SOURCE shows |

3. **MAKE THE SOURCE**. The page lists NAME, FILE, SIZE, SOURCE (length or frames, 12-BIT), ROOT and MEMORY: **FITS IN MEMORY**, **STREAMS FROM THE CARD** (a sample too big for memory, which only some machines play) or **WON'T LOAD**, with the reason. **PLAY** and **STOP** audition it.
4. **SEND TO THE UNIT**. The header reads **COPYING**, then **ON THE CARD**: pick the source on TAPE's SOURCE. If the same audio is already on the card nothing is copied. A failed copy reads **NOT COPIED**, leaves nothing half-written, and offers **SEND AGAIN**.

A copy holds up to 1 MiB.

**Why:** the source is made by the same code the unit plays it with, so what you audition and what the card holds are the same 12-bit source.

### The card's sources, and deleting one

Under the import, **ON THE CARD** lists every TAPE source in the card's `/CHIMERA/TAPES` with its size. A factory source shows its name and **FACTORY**; one you imported shows the name you sent it under in this panel, else its file name (its CRC). The list is read when the panel opens with a unit connected, after each copy and after each delete; with no unit it asks you to connect one.

1. **DELETE** on an imported source's row: the row asks **Delete … from the card?** and reminds you what else loses it: other projects and Sounds that use the source will load with **SOURCE MISSING**.
2. **DELETE** again removes the file from the card; **KEEP** leaves it. The page then says **Deleted … from the card.** and the list is read again.

What can't be deleted:

- **Factory sources:** they have no DELETE. The editor knows them from the factory set's list; if it can't read that list it offers no DELETE at all, and says so.
- **A source the open project uses:** the unit refuses, and the page says **The unit kept …: the open project uses it.** Load another project, then delete it; or free it in this one:
  1. Pick another source on every Part's SOURCE that plays it, and clear or save over the pool Sounds that use it.
  2. On the unit, SETTINGS › PROJECT › **PURGE UNUSED SRC**: the project's memory holds a source until you purge it, even when nothing plays it.
  3. Still refused: a Part may hold it for a program change. A program change keeps the edited Sound it leaves, to bring back. Load any Sound into that Part from the browser, and the kept one goes. Then purge again.

If the unit doesn't answer, the page says the source **may already be gone from the card**, waits until the unit answers again, and reads the list to find out.

A source another project or a library Sound uses can be deleted; that project or Sound then loads with **SOURCE MISSING**.

## Editor: messages

Messages appear in a **THE UNIT SAID** module at the top; **SEEN** clears them, and a repeat shows a count (`×3`). A busy unit is asked again quietly; a message shows only if the editor gives up.

| Message | Meaning | What to do |
|---|---|---|
| **THIS EDITOR NEEDS CHIMERA 0.4 OR LATER. THIS UNIT IS RUNNING 0.3.0.** | Firmware too old | [Update](19-updating-and-recovery.md); the editor links **DOWNLOAD CHIMERA 0.4 OR LATER** |
| **USE CHROME OR EDGE** | No Web Serial | Use a Chromium browser |
| **THE PORT IS IN USE (CLOSE chimera-usb.py)** | Another program holds the port | Close it, connect again |
| **THE UNIT WAS DISCONNECTED** | Cable out or unit off | Reconnect, **CONNECT UNIT** |
| **THE UNIT STOPPED ANSWERING** | No reply | Check the cable, reconnect |
| **UPDATE THE EDITOR** | Unit newer than editor | Reload the page |
| **THE UNIT REFUSED: …** | A change was turned down, with the reason | Read it; pointing at the control shows it too |
| **NOT TAKEN: THE UNIT KEPT ITS VALUE** | A change didn't land | Try again |
| **THE TURN OF … WAS NOT SENT: THE BOX TOOK ANOTHER PART** | The unit changed Part or Sound mid-turn | The editor shows the new Part; turn again |

**Why plainly:** a silently dropped change leaves you guessing. Every refusal comes back in the unit's words, and the control keeps the unit's value.
