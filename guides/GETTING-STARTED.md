# Getting started with Chimera

A short tour for alpha testers. To install (or go back to stock), follow the [README](README.md); this guide starts once Chimera boots. The [quick start](QUICK-START.md) explains the screen, the controls and every page with annotated screenshots; the [FAQ](FAQ.md) answers "how do I…".

You will need a MIDI keyboard, controller or sequencer, on the **DIN MIDI input** or over **USB**. Over USB, Chimera needs no driver: it shows up as a MIDI port called **Chimera**, and as an audio input that records its main out.

## First five minutes

1. Power on. The boot splash shows the firmware version; note it, you will want it for bug reports. (It's also at SETTINGS › SYSTEM › ABOUT.)
2. Press **B1**. That is Part 1. There are six Parts (B1 to B6), each a separate instrument. The six dots at the top of the screen are the Parts: the current one is a bright green dot, and a Part that is playing gets a ring.
3. Play Part 1 from your keyboard. Out of the box, Part *n* listens on MIDI channel *n*, is POLY, and plays out of output pair P1.
4. Turn the six encoders under the screen. Each one drives the cell above it.
5. Choose what a Part is: hold **EDIT** and press **B1** to open the Sound browser. It opens on the Part's own Sound. The top rows are INIT sounds, one per engine (ALGO, MODAL, VA, TAPE, DRUM), above the project's Sounds; each row names its engine. Turn encoder 1 to the one you want and press **EDIT** to load it. Turn encoder 2 for the LIBRARY and FACTORY tabs: FACTORY holds the 140 factory Sounds, DRUM kits included, once they are on the card.

## Getting around

Every Part is a chain of pages. **MINUS / PLUS** move along it. A page's sub-pages sit in a row at the bottom of the screen: **SEQ** goes on to the next one (wrapping round at the end) and **EDIT** goes back one. The same keys work everywhere: Parts, the mixer, the Sound browser, ORBIT and SETTINGS. In a list, any encoder moves the bar. In a dialog, **EDIT** is OK and **MENU** or **SEQ** cancels. Touch a cell and the focus band shows any combo it answers to. The [quick start](QUICK-START.md) has the whole map, the key combos and an annotated tour of the screen.

## Parts and engines

Each Part runs one engine. Load a Sound with another engine and the Part's pages change to match. Every engine's chain ends in the same FLT, AMP and MOD pages.

| Engine | What it is | Pages |
|---|---|---|
| ALGO | six-operator phase-modulation synth | ALG (and PITCH), OSC (and its per-operator sub-pages), FLT, AMP, MOD |
| MODAL | struck, plucked and bowed resonators | EXC (exciter), RES (models STRING, BANK, BOWED, SYMP; and PITCH), FLT, AMP, MOD |
| VA | two variable-wave oscillators combined by MODE, with a SUB, a NOISE source and STABILITY drift | VA (and its OSC1, OSC2, NOISE and PITCH sub-pages), FLT, AMP, MOD |
| TAPE | plays sound sources from the card through a machine: WALK, STRETCH, SCRUB or WAVE | SRC (the source), DECK (and the machine's own page and PITCH), FLT, AMP, MOD |
| DRUM | twelve drum pads, each a synthesized machine | KIT (and KEYS), MCH (the pad's machine, and MORE), FLT, AMP, MOD |

FLT holds the filter (CLEAN, 2040, DIRTY, LADDER or SEM) and the voice's FX slot; AMP holds the VCA, its low-pass gate and the Part's effect sends. Filters, modulation and the effects are in the [quick start](QUICK-START.md#7-the-filter) and the [FAQ](FAQ.md#modulation).

## Voices and CPU

Chimera has 12 voices in all, shared by the six Parts. Each note costs a share of the processor that depends on its Sound: the engine, the model, the filter and the FX slot. A note gets a voice only if its cost fits in what is left, so the lightest Sounds play all 12 and a heavy one fewer.

Voices one Part gets on its own on the rev V chip, with 12 keys held and every send at 0:

| Sound | Voices |
|---|---|
| INIT MODAL | 12 |
| ALGO with one operator sounding | 12 |
| INIT ALGO, four operators | 10 |
| TX EPIANO, six operators | 10 |
| INIT VA | 10 |
| INIT VA with an LFO and an envelope into CUTOFF | 8 |
| A TAPE one-shot | 8 |

Effects take their share too. CHORUS, the delay's TAPE type and the QUAD reverb cost something only while a send feeds them or their tail rings. The delay's GRAIN type, the other reverb types and a reverb with DUCK above 0 cost something whenever they are selected, sends or not. More in the manual's [limits](manual/preenfm3/0.4/20-limits.md).

A rev Y chip runs at 400 MHz, not the rev V's 480 MHz, so it has less to share and plays fewer voices. SETTINGS › SYSTEM › ABOUT shows which chip yours has.

## MIDI

Out of the box, Part *n* listens on MIDI channel *n*, over DIN and USB alike. To turn a controller's knob into a Chimera control, touch a cell, press **MIX + SEQ**, move the knob, and press **MIX + SEQ** again. Controller maps, MPE, program changes, the mixer and ORBIT on their own channels, and values sent back to your controller are in [MIDI control](MIDI.md). Each Part can also play in its own [tuning](TUNING.md).

## How do I...

Load and save Sounds and projects, route modulation, set MIDI channels, glide and bend, use TAPE and the effects, change the theme, update the firmware or report a bug: see the [FAQ](FAQ.md).

## Not working yet

- SETTINGS rows that are dimmed are not built yet; EDIT skips them.

## Alpha notes

- Check [KNOWN-ISSUES.md](KNOWN-ISSUES.md) before filing.
- Chimera keeps everything it makes inside `/CHIMERA/`. Outside it, it touches only its own firmware files in the card's main folder: it reads `CHIMERA.BK2` to install, and an update over USB writes `CHIMERA.BIN` there. Your stock PreenFM3 files are untouched.
- Reporting a bug: **Issues › New issue › Bug report**. Give the version (boot splash or ABOUT), what you did, and what you heard or saw. A short recording or photo helps.
