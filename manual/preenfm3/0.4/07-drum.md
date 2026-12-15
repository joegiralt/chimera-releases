# DRUM, the kit engine

A DRUM Part plays a kit of twelve pads. Each pad is a drum machine of its own (a kick, a snare, a hat, a plain sine...) with its own knobs, level, pan, choke group, filter, amp envelope, mod envelope, LFO and four routes. This chapter covers the kit and its keymap, the pad pages, VARIETY, every MACHINE, choke and voice groups, the factory kits, saving kits, and voice cost. Filter TYPEs, the FX slot and the Part's modulation are explained once in [the voice chain](08-voice-chain.md), [envelopes and LFOs](09-envelopes-and-lfos.md) and [the mod matrix](10-mod-matrix.md).

## DRUM: what a kit is

Load **INIT DRUM** from the Sound browser (**EDIT + B*n***, the INIT rows at the top), or a [factory kit](#drum-the-factory-kits), and the Part becomes a kit, in two layers:

- **Twelve pads.** Each holds a MACHINE and its knobs, LEVEL, PAN, CHOKE, RETRIG, a filter, an AMP envelope with a gate, a mod envelope, an LFO and four routes.
- **The Part's Sound, shared by every pad:** the FX slot, filter modulation and jacks, envelopes, LFOs, matrix, WIDTH and sends.

A note strikes a pad; the hit takes a copy of the pad at that moment and plays it through the Part's chain.

At the same velocity INIT DRUM's kick peaks 5 to 7 dB over one INIT ALGO middle C, with about the same body (within 3 dB). Against one INIT VA middle C it peaks 2 to 3 dB under, and its body sits 4 to 5 dB lower. The [factory kits](#drum-the-factory-kits) are trimmed so each kit's groove touches the output limiter by at most 1 dB, not to INIT's level: struck alone at the same velocity, their loudest pads peak 0 to 5 dB under INIT DRUM's.

**Why:** a full Sound per pad would take more memory than six Parts have. A compact pad, as on an Analog Rytm, gives each drum what makes it a different drum, while the costly parts of the chain (FX slot, matrix) stay one per Part.

> **Design note:** The pads' layout, the choke groups and the way notes reach pads are inspired by the Elektron Analog Rytm. The machines' names and knob sets are in the spirit of the Elektron Machinedrum's machines, after its manual only: no Elektron code, ROM or samples, and every algorithm is Chimera's own. Each machine was first built on a computer, auditioned by ear, then ported to the instrument line for line, so the firmware's output matches the prototype sample for sample. Think of it as a drum machine that grew up reading other drum machines' manuals, and never their diaries.

## DRUM: the chain map

```
   KIT ──────── MCH ──────── FLT ──────────── AMP ──────── MOD
    └ KEYS       └ MORE       ├ FMD             ├ GATE       ├ PENV  PLFO  ROUTE
                              ├ FX              └ SENDS      ├ E1  E2  E3  SPD
                              └ JACK                         └ L1  L2  L3
```

| Whose | Pages (full name on the row) |
|---|---|
| pad | **KIT**, **KEYS**, **MCH** (MACHINE), **MORE**, **AMP**, **PENV** (PAD ENV), **PLFO** (PAD LFO), **ROUTE** |
| pad and Part | **FLT** (FILTER: pad filter, Part FX), **GATE** (pad gate, Part WIDTH) |
| Part | **FMD** (MODULATION), **FX**, **JACK** (JACKS), **SND** (SENDS), **MTX** (MATRIX), **E1 E2 E3 SPD L1 L2 L3** (ENV1 ENV2 ENV3 SPEED LFO1 LFO2 LFO3) |

DRUM has no PITCH or STEREO page: each machine tunes itself. The header names the pad being edited: `PART 1 · 02 TONE SNARE  KIT`, or the machine's last word when it doesn't fit (`03 IMPULSE`).

## DRUM: the pad gestures

| Keys | Does |
|---|---|
| **MIX + MINUS / PLUS** | Previous / next pad, staying on the page. On FLT this includes the Part's FX and FX PLACE cells |
| Turn **PAD** (KIT, KEYS) | Pick a pad, 01 to 12 |
| Play a note | Strikes its pad and lights its tile; may select it ([PAD FOLLOW](#drum-pad-follow)) |

The hint line shows `MIX + -/+ PAD` on every pad cell. Pad cells have no MIDI-learn (**MIX + SEQ** does nothing) and no NRPN address; the Part's own cells learn as on any engine ([MIDI](14-midi.md)).

## DRUM: the KIT page

![KIT page, annotated](img/drum_kit.png)

1. **Header:** `PART 1 · 01 NIMBLE BD`, page KIT.
2. **Focused cell:** PAD, 01.
3. **Machine icon,** large, with its family letter (N).
4. **Hint:** `MIX + -/+ PAD`.
5. **The twelve pads:** number, choke group, icon; 01 framed.
6. **PAD.**
7. **MACHINE:** BD.
8. **LEVEL.**
9. **PAN.**
10. **TONAL.**
11. **KIT VAR** (KIT VARIETY): 100%.
12. **Chain map:** KIT lit.
13. **Sub-page row:** KIT KEYS, KIT underlined.

Family letters: **T** TONE, **M** METAL, **B** BODY, **P** PLAIN, **N** NIMBLE. A pad lights while it sounds.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **PAD** | 01 to 12 | 01 | Which pad every pad page edits |
| **MACHINE** | nineteen machines, NONE | per pad | What the pad plays ([every machine](#drum-every-machine)) |
| **LEVEL** | 0 to 127 | 127 | Pad level, before the filter |
| **PAN** | L64 to R63 | C | Pad position, constant power |
| **TONAL** | OFF, 01 to 12 | OFF | The kit's keymap ([below](#drum-the-kit-keymap-and-tonal)); the same whichever pad is selected |
| **KIT VARIETY** (KIT VAR) | 0 to 200% | 100% | Scales every pad's VARIETY ([VARIETY](#drum-variety)); the same whichever pad is selected |

A new MACHINE takes its own knob defaults; the pad's other settings stay.

**Why:** LEVEL acts before the filter so a quieter pad drives LADDER or DIRTY less, as on an analogue filter.

## DRUM: the KIT keymap and TONAL

**TONAL OFF** (default): every note strikes pad *note mod 12*; the kit repeats every octave.

| Note | C | C# | D | D# | E | F | F# | G | G# | A | A# | B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Pad | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 11 | 12 |

**TONAL on a pad:** C0 to B0 (MIDI 0–11) still strike the twelve pads. From C1 up every note plays the TONAL pad, with middle C at its own pitch. A TONE TOM becomes a tom bass, a PLAIN SINE a sine bass.

- The note moves the machine's PITCH knob; the rest of the pad stays.
- The pad keeps RETRIG and CHOKE: set RETRIG to STACK for chords.
- Machines with no PITCH (TONE CLAP, BODY SHAKER, PLAIN NOISE, NIMBLE CLAP) play the same hit everywhere: `NO PITCH ON CLAP`.
- TONAL on a NONE pad plays nothing from C1 up: `NONE PLAYS NOTHING`.

![TONAL on 04, a NIMBLE CLAP pad: NO PITCH ON CLAP](img/drum_kit_tonal_clap.png)

**Why:** a note's pad depends on the saved kit, never on the screen. OFF suits pad controllers, sequencers and General MIDI parts (notes from 36 up); TONAL puts the pad's pitch at middle C, where a keyboard plays.

## DRUM: the KEYS page

![KEYS page, annotated](img/drum_keys.png)

1. **Header:** `PART 1 · 01 NIMBLE BD`, page KEYS.
2. **Focused cell:** PAD, 01.
3. **Machine icon.**
4. **Hint:** `MIX + -/+ PAD`; on CHOKE, `GROUPS n/8`.
5. **The twelve pads,** 01 framed.
6. **PAD.**
7. **CHOKE:** OFF.
8. **RETRIG:** CUT.
9. **VARIETY:** 0.
10. **Chain map:** KIT lit.
11. **Sub-page row:** KIT KEYS, KEYS underlined.

KEYS (**SEQ** from KIT) sets how the pad's hits meet, and how much they differ.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **PAD** | 01 to 12 | | As on KIT |
| **CHOKE** | OFF, A, B, C, D | per pad | A hit ends every other pad in the group. OFF: chokes nothing |
| **RETRIG** | STACK, CUT | CUT | CUT: a hit ends the pad's own ringing hit. STACK: hits overlap |
| **VARIETY** | 0 to 127 | 0 | How much each hit of the pad differs ([below](#drum-variety)) |

An ended hit fades quickly, so a choke never clicks. Classic use: open and closed hats in one group.

## DRUM: VARIETY

VARIETY makes each hit of a pad a little different, as a drummer's strokes are. A hit draws once, when it strikes, and keeps that draw while it rings.

- **VARIETY** on KEYS sets how far one pad's hits wander. Its focus band reads `EACH HIT DIFFERS`.
- **KIT VARIETY** (KIT VAR) on KIT scales every pad's VARIETY at once, 0 to 200%. Its focus band reads `SCALES ALL PADS`.

A hit's amount is its pad's VARIETY times KIT VARIETY. At VARIETY 0 a pad plays exactly as set, at any KIT VARIETY.

![KEYS page, VARIETY turned to 64 on pad 03: EACH HIT DIFFERS](img/drum_keys_variety.png)

![KIT page, KIT VARIETY at 150%: SCALES ALL PADS](img/drum_kit_variety.png)

- **How hard:** one draw per hit sets how hard it is. It lowers the level from the pad's setting and moves some knobs with it, so a harder hit is louder and brighter. At most a kick peaks about 2 dB over its set level (KIT VARIETY 200%); other machines stay within 0.5 dB. The knobs that move with the hit:

| Machine | Moves with the hit |
|---|---|
| TONE KICK, NIMBLE BD | SWEEP, CLICK, DRIVE; NIMBLE BD's CLICK TONE too |
| TONE SNARE | BUMP, SNAP, TONE, DRIVE |
| TONE TOM | SWEEP, NOISE |
| TONE CLAP | TONE, HARDNESS |
| TONE COWBELL | TONE, DRIVE |
| TONE CYMBAL | TONE, TOP |
| METAL HAT, NIMBLE HAT | TONE; METAL HAT's NOISE, NIMBLE HAT's HIGH PASS |
| METAL JINGLE | TONE, HEAD |
| BODY SHAKER | TONE, HARDNESS |
| PLAIN SINE | SWEEP |
| PLAIN NOISE | TONE |
| NIMBLE RIM | CLICK, DRIVE, CLICK TONE |
| NIMBLE SD | SNAPPY, TONE, BEND, LOW PASS |
| NIMBLE CLAP | TONE, BURST |
| NIMBLE BELL | TONE |

NIMBLE TOM and PLAIN IMPULSE move nothing with the hit, only its level.
- **Character:** every other knob draws on its own, PITCH included. PITCH never moves on a TONAL note. At VARIETY 127 and KIT VARIETY 100%, PITCH moves at most this far either way (twice that at 200%), most hits much less:

| Machine | PITCH, at most |
|---|---|
| TONE COWBELL, NIMBLE BELL | ±8 cents |
| TONE CYMBAL, METAL JINGLE, PLAIN SINE, PLAIN IMPULSE | ±10 cents |
| TONE KICK, TONE TOM, NIMBLE BD, NIMBLE TOM | ±15 cents |
| TONE SNARE, METAL HAT, NIMBLE SD, NIMBLE HAT | ±20 cents |
| NIMBLE RIM | ±25 cents |

TONE CLAP, BODY SHAKER, PLAIN NOISE and NIMBLE CLAP never move in pitch.
- **Never varied:** MACHINE, PAN, CHOKE, RETRIG, the pad's FLT, AMP, PENV, PLFO and ROUTE pages, and these knobs:

| Machine | Never varied |
|---|---|
| TONE KICK | START, HARMONICS |
| TONE SNARE | INTERVAL |
| TONE TOM | DRIVE, DRIVE TYPE |
| TONE CLAP, NIMBLE CLAP | CLAPS; TONE CLAP's ROOM TONE, NIMBLE CLAP's Q |
| TONE COWBELL | INTERVAL, BUMP |
| TONE CYMBAL | TOP TUNE |
| METAL HAT | SPREAD, LOW PASS |
| METAL JINGLE | RING |
| PLAIN IMPULSE | SWEEP, SWEEP TIME, WIDTH |
| NIMBLE BD | CLICK DECAY |
| NIMBLE TOM | CLICK TONE, CLICK DECAY |
| NIMBLE RIM | SWEEP, SWEEP TIME, CLICK DECAY |
| NIMBLE HAT | SPREAD, RES |
| NIMBLE BELL | SPREAD |

BODY SHAKER, PLAIN SINE, PLAIN NOISE and NIMBLE SD vary every knob.

VARIETY and KIT VARIETY are saved with the kit, in the project and with a library Sound. The factory kits ship at VARIETY 0. With the firmware's second half missing, as after an incomplete update, both cells read `NEEDS UPDATE` and every hit plays as set.

To roll new pad settings instead, see RANDOMIZE's **TARGET** ([SETTINGS](13-settings.md#part-randomize)).

**Why:** a drum machine gives itself away by hitting the same way every time. One draw for how hard a hit is keeps its level and brightness together, as a real stroke does, and KIT VARIETY loosens or tightens the whole kit with one knob.

## DRUM: choke groups and voice groups

A choke group sounds one pad at a time; each group in use and each CHOKE OFF pad counts as one voice group. A kit holds at most **8 voice groups**; NONE pads count too.

- On CHOKE the hint reads `GROUPS n/8`; INIT DRUM reads `GROUPS 8/8`.
- A turn that would make a ninth lands dimmed with `9 GROUPS · KIT HOLDS 8`; nothing is written. From a controller, the reason shows as a toast.

![CHOKE turned to OFF on pad 03 would make a ninth group: refused](img/drum_keys_ninth.png)

A STACK pad short of a voice ends its own oldest hit, never another pad's. A CUT pad takes a voice as any note does.

**Why:** a steal is a choke nobody chose. Stealing from other pads sounded worse everywhere but the busiest breakbeat; with at most eight groups, a kit never steals from itself.

## DRUM: the INIT kit

Every pad on RETRIG CUT, LEVEL 127, PAN C:

| Pad | MACHINE | CHOKE | Set from defaults |
|---|---|---|---|
| 01 | NIMBLE BD | OFF | |
| 02 | NIMBLE SD | OFF | |
| 03 | NIMBLE RIM | A | |
| 04 | NIMBLE CLAP | A | |
| 05 | NIMBLE TOM | OFF | PITCH 30, 86 Hz: low |
| 06 | NIMBLE TOM | B | PITCH 50, 124 Hz: mid |
| 07 | NIMBLE TOM | B | PITCH 70, 178 Hz: high |
| 08 | NIMBLE HAT | C | DECAY 20 (38 ms): closed |
| 09 | NIMBLE HAT | C | DECAY 80 (264 ms): open |
| 10 | NIMBLE HAT | C | PITCH 40 (212 Hz), DECAY 105 (590 ms), TONE 80 (7.41 kHz): a cymbal |
| 11 | NIMBLE BELL | OFF | PITCH 68 (567 Hz), DECAY 30 (120 ms): a cowbell |
| 12 | NIMBLE HAT | OFF | DECAY 35 (62 ms), TONE 110 (12.1 kHz), SPREAD 100 (1.56x), NOISE 127 (50): a shaker |

Every pad can play any machine: turn its MACHINE to a TONE, METAL, BODY or PLAIN machine, or load a factory kit built on them.

Every pad's sound starts as CLEAN LP4 at 20.0 kHz, Q 0; an open AMP (DECAY INF, 1-SHOT, VEL 127); no gate; PENV 0/0/64 at MED; PLFO SINE, SPEED 6, DEPTH 127; no routes.

## DRUM: the factory kits

The FACTORY tab of the Sound browser holds twelve DRUM Sounds, each with its kit ([the card, Sounds and the library](16-card-sounds-library.md#sounds-the-factory-tab)). Most keep INIT's layout (kick on 01, snare on 02, hats on 08 and 09), so the DRUM factory controller map and a pad controller play them the same way. The browser shows each kit's line in capitals, as in the table.

| Kit | On the browser | Machines |
|---|---|---|
| **BOOM BOX** | BOOMING KICK, SNAPPY SNARE | TONE, METAL, BODY, PLAIN |
| **TICK BOX** | SMALL, TIGHT, BRIGHT, DRY | TONE, METAL, BODY, PLAIN |
| **PUNCH BOX** | CLICKY KICK, BIG CLAP, CRASH | TONE, METAL, PLAIN |
| **HAND DRUMS** | CONGAS, BONGOS, AGOGO, CLAVE | Five TONE TOMs and two TONE COWBELLs, with TONE CLAP, METAL JINGLE, BODY SHAKER, PLAIN SINE and PLAIN IMPULSE |
| **PATCH PERC** | SWEPT SINES, PINGS, NOISE | Half PLAIN |
| **RUST GAMELAN** | BELLS AND GONG, KEYS PLAY 11 | Half TONE COWBELL; TONAL on 11 |
| **WOBBLE KIT** | PAD FILTERS, STUTTER, SWELL | TONE, METAL, BODY, PLAIN, with moving pad filters |
| **SUB KEYS** | DRIVEN SUB KICK, KEYS PLAY IT | TONE, METAL, BODY, PLAIN; TONAL on 01 |
| **NIMBLE** | THE CHEAP LINE, 808/909-STYLE | NIMBLE |
| **6OH6** | INSPIRED BY THE 606 | NIMBLE, unused pads on NONE |
| **8OH8** | INSPIRED BY THE 808 | NIMBLE |
| **9OH9** | INSPIRED BY THE 909 | NIMBLE, pad 12 on NONE |

6OH6, 8OH8 and 9OH9 are original kits inspired by the character of those classic drum machines, not copies of them; no kit uses samples. Each factory kit is trimmed to the highest level at which its loudest hits still pass the kit limiter check. Loading one replaces the Part's kit ([the kit and the library](#drum-the-kit-and-the-library)).

## DRUM: the MCH and MORE pages

**MCH** (MACHINE on the row) holds the machine's first six knobs, as in the TONE KICK image below. **MORE** (**SEQ** from MCH) holds MACHINE and the last two. Values show in the machine's unit (Hz, ms, semitones, a ratio such as 1.47x, octaves such as 0.50 OCT, or an amount); labels over seven letters are shortened on the cell (SWEEP TIME as SWPT) and spelled out in the focus band. A knob the machine lacks is empty.

![MORE page, annotated](img/drum_more.png)

1. **Header:** `PART 1 · 01 TONE KICK`, page MORE.
2. **Focused cell:** MACHINE, full name TONE KICK (the dot sits to the left of it).
3. **Machine icon.**
4. **Hint:** `MIX + -/+ PAD`.
5. **Picture band:** a test wave.
6. **MACHINE:** KICK.
7. **START** (knob G).
8. **HARM** (knob H, HARMONICS).
9. **Chain map:** MCH lit.
10. **Sub-page row:** MACHINE MORE, MORE underlined.

The knobs, LEVEL, PAN and VEL are read at the strike; the filter, envelopes, LFO and route amounts follow a ringing hit ([what a ringing hit follows](#drum-what-a-ringing-hit-follows)). The NIMBLE machines' knobs follow a ringing hit too ([NIMBLE](#drum-the-nimble-machines)).

**Why:** the knobs set up the strike itself; latching them keeps the TONE, METAL, BODY and PLAIN machines exact and cheap, while the filter and envelopes carry the movement.

## DRUM: every machine

Nineteen machines in five families, and NONE. The letter is the badge on the pad's icon.

| Family | Machines | How it sounds |
|---|---|---|
| **TONE** (T) | TONE KICK, TONE SNARE, TONE TOM | A sine body swept down, noise, drive |
| **TONE** (T) | TONE CLAP | Noise bursts through a band-pass, then a tail |
| **TONE** (T) | TONE COWBELL, TONE CYMBAL | Square waves through band-passes |
| **METAL** (M) | METAL HAT | Six squares through band-passes, with noise |
| **METAL** (M) | METAL JINGLE | The squares rung higher, gated by shaken particles |
| **BODY** (B) | BODY SHAKER | Noise grains in a shake, through a band-pass |
| **PLAIN** (P) | PLAIN SINE, PLAIN NOISE, PLAIN IMPULSE | One source under one decay |
| | NONE | Plays nothing |
| **NIMBLE** (N) | NIMBLE BD, NIMBLE TOM, NIMBLE RIM | A resonator struck by a pulse, swept down, with a click |
| **NIMBLE** (N) | NIMBLE SD | Two heads under filtered noise |
| **NIMBLE** (N) | NIMBLE HAT | Six squares through a band-pass, closed or open by DECAY |
| **NIMBLE** (N) | NIMBLE CLAP | Noise claps through a band-pass, then a tail |
| **NIMBLE** (N) | NIMBLE BELL | Two squares through a band-pass, a strike then a tail |

MACHINE turns through them in this order, with NONE between PLAIN IMPULSE and NIMBLE BD. The MACHINE cell shows the short name (NIMBLE BELL as BELL); the focus band and the header spell it out.

Knobs are listed in cell order: six on MCH, then MORE's. Each MCH image's hint reads `MIX + -/+ PAD`, `SEQ+TURN FINE`.

### DRUM: TONE KICK

![MCH page, TONE KICK, annotated](img/drum_mch.png)

1. **Header:** `PART 1 · 01 TONE KICK`, page MCH.
2. **Focused cell:** PITCH, 46 Hz.
3. **Arc:** where the value sits in its range.
4. **Hint:** `MIX + -/+ PAD`, `SEQ+TURN FINE`.
5. **Picture band:** a test wave.
6. **PITCH.**
7. **DECAY.**
8. **SWEEP.**
9. **SWPT.**
10. **CLICK.**
11. **DRIVE.**
12. **Chain map:** MCH lit.
13. **Sub-page row:** MACHINE MORE, MACHINE underlined.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **PITCH** | 30–120 Hz | 46 Hz | Where the body settles |
| **DECAY** | 80 ms–3.00 s | 785 ms | Body ring |
| **SWEEP** | 0.0 to +48.0 | +15.1 | Start, semitones above PITCH |
| **SWEEP TIME** (SWPT) | 2–120 ms | 7 ms | Sweep fall |
| **CLICK** | 0–120 | 19 | Attack click |
| **DRIVE** | 0–100 | 8 | Saturation |
| **START** (MORE) | 0–100 | 0 | Starts up to a quarter cycle in: harder edge |
| **HARMONICS** (MORE, HARM) | 0–100 | 0 | Folds in 2nd and 3rd partials |

Sub kick: DECAY past 1.5 s, SWEEP low, CLICK 0. Punchy: DECAY about 300 ms, SWEEP high, SWEEP TIME short, a little DRIVE.

### DRUM: TONE SNARE

![MCH page, TONE SNARE, annotated](img/drum_mch_tone-snare.png)

1. **Header:** `PART 1 · 01 TONE SNARE`, page MCH.
2. **Focused cell:** PITCH, 173 Hz.
3. **Arc:** where the value sits in its range.
4. **Hint:** `MIX + -/+ PAD`, `SEQ+TURN FINE`.
5. **Picture band:** a test wave.
6. **PITCH.**
7. **DECAY.**
8. **BUMP.**
9. **SNAP.**
10. **SDEC.**
11. **TONE.**
12. **Chain map:** MCH lit.
13. **Sub-page row:** MACHINE MORE, MACHINE underlined.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **PITCH** | 100–400 Hz | 173 Hz | Lower head |
| **DECAY** | 40–800 ms | 103 ms | Heads' decay |
| **BUMP** | 0.0 to +12.0 | +3.8 | Heads start this many semitones up |
| **SNAP** | 0–35 | 22 | Snare-wire noise level |
| **SNAP DECAY** (SDEC) | 30–600 ms | 98 ms | Noise length |
| **TONE** | 800 Hz–9.00 kHz | 3.04 kHz | Noise band-pass |
| **INTERVAL** (MORE, INTV) | 1.20x–1.77x | 1.47x | Upper head over lower |
| **DRIVE** (MORE) | 0–100 | 0 | Saturation |

### DRUM: TONE TOM

![MCH page, TONE TOM, annotated](img/drum_mch_tone-tom.png)

1. **Header:** `PART 1 · 01 TONE TOM`, page MCH.
2. **Focused cell:** PITCH, 113 Hz.
3. **Arc:** where the value sits in its range.
4. **Hint:** `MIX + -/+ PAD`, `SEQ+TURN FINE`.
5. **Picture band:** a test wave.
6. **PITCH.**
7. **DECAY.**
8. **SWEEP.**
9. **SWPT.**
10. **NOISE:** a short noise burst (about 50 ms) on top of the body, like the stick on the head, low-passed at four times PITCH, but never below 3 kHz or above 12 kHz, so it is heard on low toms too.
11. **DAMP.**
12. **Chain map:** MCH lit.
13. **Sub-page row:** MACHINE MORE, MACHINE underlined.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **PITCH** | 50–400 Hz | 113 Hz | Where the body settles |
| **DECAY** | 80 ms–2.00 s | 472 ms | Ring |
| **SWEEP** | 0.0 to +24.0 | +5.7 | Start, semitones above PITCH |
| **SWEEP TIME** (SWPT) | 4–300 ms | 16 ms | Sweep fall |
| **NOISE** | 0–120 | 9 | Noise, low-passed at 4× PITCH (3 to 12 kHz) |
| **DAMP** | 0–100 | 16 | Blends in a faster decay: a damped head |
| **DRIVE** (MORE) | 0–100 | 0 | Saturation |
| **DRIVE TYPE** (MORE, DTYP) | 0–100 | 0 | Soft clip (0) to wavefolder (100) |

### DRUM: TONE CLAP

![MCH page, TONE CLAP, annotated](img/drum_mch_tone-clap.png)

1. **Header:** `PART 1 · 01 TONE CLAP`, page MCH.
2. **Focused cell:** TONE, 1.34 kHz.
3. **Arc:** where the value sits in its range.
4. **Hint:** `MIX + -/+ PAD`, `SEQ+TURN FINE`.
5. **Picture band:** a test wave.
6. **TONE.**
7. **DECAY.**
8. **CLAPS.**
9. **SPREAD.**
10. **TAIL.**
11. **RING.**
12. **Chain map:** MCH lit.
13. **Sub-page row:** MACHINE MORE, MACHINE underlined.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **TONE** | 500 Hz–4.00 kHz | 1.34 kHz | Burst band-pass |
| **DECAY** | 50 ms–1.00 s | 163 ms | Tail length |
| **CLAPS** | 1–8 | 4 | How many hands |
| **SPREAD** | 4–30 ms | 9 ms | Time between claps |
| **TAIL** | 0–100 | 71 | Tail level |
| **RING** | 0–90 | 21 | Band-pass resonance |
| **HARDNESS** (MORE, HARD) | 0.80x–0.15x | 0.34x | Each clap's fall as a share of SPREAD: higher is harder |
| **ROOM TONE** (MORE, ROOM) | 400 Hz–24.0 kHz | 24.0 kHz | Tail low-pass: lower is further away |

### DRUM: TONE COWBELL

![MCH page, TONE COWBELL, annotated](img/drum_mch_tone-cowbell.png)

1. **Header:** `PART 1 · 01 COWBELL`, page MCH.
2. **Focused cell:** PITCH, 547 Hz.
3. **Arc:** where the value sits in its range.
4. **Hint:** `MIX + -/+ PAD`, `SEQ+TURN FINE`.
5. **Picture band:** a test wave.
6. **PITCH.**
7. **DECAY.**
8. **INTERVAL.**
9. **TONE.**
10. **RING.**
11. **DRIVE.**
12. **Chain map:** MCH lit.
13. **Sub-page row:** MACHINE MORE, MACHINE underlined.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **PITCH** | 300 Hz–1.20 kHz | 547 Hz | Lower square |
| **DECAY** | 80 ms–1.50 s | 254 ms | Ring |
| **INTERVAL** | 1.20x–1.80x | 1.48x | Upper square over lower |
| **TONE** | 600 Hz–6.00 kHz | 2.13 kHz | Band-pass |
| **RING** | 0–85 | 27 | Resonance |
| **DRIVE** | 0–100 | 24 | Saturation |
| **DAMP** (MORE) | 0–100 | 60 | Blends in a faster decay |
| **BUMP** (MORE) | 0.00–1.00 OCT | 0.00 OCT | Starts up to an octave high, falling in 6 ms ([costs more](#drum-voice-cost-per-machine)) |

### DRUM: TONE CYMBAL

![MCH page, TONE CYMBAL, annotated](img/drum_mch_tone-cymbal.png)

1. **Header:** `PART 1 · 01 TONE CYMBAL`, page MCH.
2. **Focused cell:** PITCH, +0.2.
3. **Arc:** where the value sits in its range.
4. **Hint:** `MIX + -/+ PAD`, `SEQ+TURN FINE`.
5. **Picture band:** a test wave.
6. **PITCH.**
7. **DECAY.**
8. **TONE.**
9. **SPREAD.**
10. **RING.**
11. **SHIMMER.**
12. **Chain map:** MCH lit.
13. **Sub-page row:** MACHINE MORE, MACHINE underlined.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **PITCH** | -24.0 to +24.0 | +0.2 | Tunes the six squares, semitones |
| **DECAY** | 200 ms–5.00 s | 1.52 s | Ring |
| **TONE** | 2.50–12.0 kHz | 5.94 kHz | Band-pass |
| **SPREAD** | 0–100 | 24 | Detunes the squares from their ratios |
| **RING** | 0–90 | 21 | Resonance |
| **SHIMMER** | 0–100 | 31 | Slow LFOs sway tuning and levels |
| **TOP** (MORE) | 0–50 | 30 | A higher band's level |
| **TOP TUNE** (MORE, TTUN) | 1.10x–1.60x | 1.35x | That band over TONE |

### DRUM: METAL HAT

![MCH page, METAL HAT, annotated](img/drum_mch_metal-hat.png)

1. **Header:** `PART 1 · 01 METAL HAT`, page MCH.
2. **Focused cell:** PITCH, +0.2.
3. **Arc:** where the value sits in its range.
4. **Hint:** `MIX + -/+ PAD`, `SEQ+TURN FINE`.
5. **Picture band:** a test wave.
6. **PITCH.**
7. **DECAY.**
8. **TONE.**
9. **SPREAD.**
10. **RING.**
11. **NOISE.**
12. **Chain map:** MCH lit.
13. **Sub-page row:** MACHINE MORE, MACHINE underlined.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **PITCH** | -24.0 to +24.0 | +0.2 | Tunes the six squares, semitones |
| **DECAY** | 20 ms–1.50 s | 39 ms | Short closed, long open |
| **TONE** | 3.00–14.0 kHz | 7.92 kHz | Band-pass |
| **SPREAD** | 0–100 | 0 | Detunes the squares |
| **RING** | 0–90 | 21 | Resonance |
| **NOISE** | 0–50 | 6 | Noise layer |
| **HIGH PASS** (MORE, HP) | 0.25x–1.00x | 0.50x | High-pass, as a share of TONE |
| **LOW PASS** (MORE, LP) | 2.00–20.0 kHz | 20.0 kHz | Low-pass; off at the top |

### DRUM: METAL JINGLE

![MCH page, METAL JINGLE, annotated](img/drum_mch_metal-jingle.png)

1. **Header:** `PART 1 · 01 METAL JINGLE`, page MCH.
2. **Focused cell:** PITCH, +6.1.
3. **Arc:** where the value sits in its range.
4. **Hint:** `MIX + -/+ PAD`, `SEQ+TURN FINE`.
5. **Picture band:** a test wave.
6. **PITCH.**
7. **DECAY.**
8. **JINGLES.**
9. **SHAKE.**
10. **TONE.**
11. **RING.**
12. **Chain map:** MCH lit.
13. **Sub-page row:** MACHINE MORE, MACHINE underlined.

A tambourine: the hat's squares an octave up, gated by shaken particles.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **PITCH** | -12.0 to +24.0 | +6.1 | Tunes jingles and head, semitones |
| **DECAY** | 50 ms–1.00 s | 163 ms | Shake length |
| **JINGLES** | 300 Hz–6.00 kHz | 1.56 kHz | Strikes a second at the peak |
| **SHAKE** | 0–60 | 14 | Where the peak falls |
| **TONE** | 5.00–14.0 kHz | 8.13 kHz | Band-pass |
| **RING** | 50–95 | 68 | Resonance, held just short of ringing on |
| **HEAD** (MORE) | 0–70 | 0 | A frame drum's thump |
| **SPREAD** (MORE) | 0–100 | 31 | Detunes the jingles |

### DRUM: BODY SHAKER

![MCH page, BODY SHAKER, annotated](img/drum_mch_body-shaker.png)

1. **Header:** `PART 1 · 01 BODY SHAKER`, page MCH.
2. **Focused cell:** GRAINS, 852 Hz.
3. **Arc:** where the value sits in its range.
4. **Hint:** `MIX + -/+ PAD`, `SEQ+TURN FINE`.
5. **Picture band:** a test wave.
6. **GRAINS.**
7. **DECAY.**
8. **GLEN.**
9. **TONE.**
10. **SHAKE.**
11. **RING.**
12. **Chain map:** MCH lit.
13. **Sub-page row:** MACHINE MORE, MACHINE underlined.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **GRAINS** | 100 Hz–3.00 kHz | 852 Hz | Grains a second at the peak |
| **DECAY** | 30–500 ms | 91 ms | Shake length |
| **GRAIN LENGTH** (GLEN) | 0–3 ms | 0 ms | Each grain's ring, 0.2 to 3 ms |
| **TONE** | 2.00–12.0 kHz | 6.18 kHz | Band-pass |
| **SHAKE** | 5–70 | 20 | Where the peak falls |
| **RING** | 0–90 | 21 | Resonance |
| **HARDNESS** (MORE, HARD) | 0–100 | 50 | Below middle darker grains; above, dry grains over the band |

### DRUM: PLAIN SINE

![MCH page, PLAIN SINE, annotated](img/drum_mch_plain-sine.png)

1. **Header:** `PART 1 · 01 PLAIN SINE`, page MCH.
2. **Focused cell:** PITCH, 58 Hz.
3. **Arc:** where the value sits in its range.
4. **Hint:** `MIX + -/+ PAD`, `SEQ+TURN FINE`.
5. **Picture band:** a test wave.
6. **PITCH.**
7. **DECAY.**
8. **SWEEP.**
9. **SWPT.**
10. **Chain map:** MCH lit.
11. **Sub-page row:** MACHINE MORE, MACHINE underlined.

An 808-style bass on TONAL, a zap, a blip.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **PITCH** | 30 Hz–2.00 kHz | 58 Hz | Where the sine settles |
| **DECAY** | 20 ms–3.00 s | 317 ms | Ring |
| **SWEEP** | 0.0 to +48.0 | +11.3 | Start above PITCH |
| **SWEEP TIME** (SWPT) | 2–200 ms | 6 ms | Sweep fall |

### DRUM: PLAIN NOISE

![MCH page, PLAIN NOISE, annotated](img/drum_mch_plain-noise.png)

1. **Header:** `PART 1 · 01 PLAIN NOISE`, page MCH.
2. **Focused cell:** DECAY, 35 ms.
3. **Arc:** where the value sits in its range.
4. **Hint:** `MIX + -/+ PAD`, `SEQ+TURN FINE`.
5. **Picture band:** a test wave.
6. **DECAY.**
7. **TONE.**
8. **Chain map:** MCH lit.
9. **Sub-page row:** MACHINE MORE, MACHINE underlined.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **DECAY** | 10 ms–2.00 s | 35 ms | Length |
| **TONE** | LP 100 to HP 100 | HP 57 | Low-pass below the middle, high-pass above, FLAT between |

### DRUM: PLAIN IMPULSE

![MCH page, PLAIN IMPULSE, annotated](img/drum_mch_plain-impulse.png)

1. **Header:** `PART 1 · 01 IMPULSE`, page MCH.
2. **Focused cell:** PITCH, 113 Hz.
3. **Arc:** where the value sits in its range.
4. **Hint:** `MIX + -/+ PAD`, `SEQ+TURN FINE`.
5. **Picture band:** a test wave.
6. **PITCH.**
7. **DECAY.**
8. **SWEEP.**
9. **SWPT.**
10. **Chain map:** MCH lit.
11. **Sub-page row:** MACHINE MORE, MACHINE underlined.

A pulse under a decay: a rimshot, a click.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **PITCH** | 30 Hz–2.00 kHz | 113 Hz | Pulse pitch |
| **DECAY** | 20 ms–3.00 s | 65 ms | Length |
| **SWEEP** | 0.0 to +48.0 | 0.0 | Start above PITCH |
| **SWEEP TIME** (SWPT) | 2–200 ms | 2 ms | Sweep fall |
| **WIDTH** (MORE) | 0–100 | 92 | Pulse width |

> **Design note:** The DRUM machines are built from parts the rest of Chimera already had: VA's noise and oscillators, the CLEAN filter's band-passes, the FX slot's SOFT and FOLD shapers. The metal machines tune their six squares to the 808-style ratios, the published values from that drum machine's circuit, with SPREAD to pull them apart. Nothing here is a sample. If your hi-hat sounds like a filing cabinet falling down the stairs, that is RING and SPREAD at the top, and it is working as intended.

### DRUM: NONE

![KIT page with MACHINE on NONE, annotated](img/drum_kit_none.png)

1. **Header:** `PART 1 · 01 NONE`, page KIT.
2. **Focused cell:** MACHINE, NONE.
3. **NONE's icon:** a box with an X.
4. **Hint:** `MIX + -/+ PAD`.
5. **The pads:** 01 shows the box.
6. **PAD:** live.
7. **MACHINE:** turn to bring a machine back.
8. **LEVEL:** dimmed, kept.
9. **PAN:** dimmed, kept.
10. **TONAL:** live.
11. **KIT VAR:** live.
12. **Chain map:** KIT lit.
13. **Sub-page row:** KIT KEYS, KIT underlined.

![MCH page with MACHINE on NONE, annotated](img/drum_mch_none.png)

1. **Header:** `PART 1 · 01 NONE`, page MACHINE.
2. **Picture band:** a test wave; the knob cells are empty.
3. **Chain map:** MCH lit.
4. **Sub-page row:** MACHINE MORE, MACHINE underlined.

NONE plays nothing: a note books no voice and chokes nothing, though with PAD FOLLOW it still selects the pad. MCH and MORE are empty; every other pad cell is dimmed but keeps its value, so a machine chosen again gets back the pad's level, pan, chokes and sound (knobs at that machine's defaults). PAD, TONAL, KIT VARIETY, FX and FX PLACE stay live. A ringing hit rings out.

**Why:** every hit is billed with the costliest filter, AMP and routes any pad of the kit uses, unused pads included. NONE takes a spare pad out of that bill.

## DRUM: the NIMBLE machines

The NIMBLE line is seven light machines: **NIMBLE BD**, **NIMBLE TOM**, **NIMBLE RIM**, **NIMBLE SD**, **NIMBLE HAT**, **NIMBLE CLAP** and **NIMBLE BELL**, family letter **N**. Each costs about half of the lightest machine above it, so a NIMBLE kit leaves more room for hits and for other Parts ([voice cost](#drum-voice-cost-per-machine)).

Every NIMBLE knob also follows a ringing hit: turn DECAY on an open hat and the ring it is playing changes. A turned knob glides to its new value, a quarter to a third of a second for a full turn, and never steps. On NIMBLE CLAP, CLAPS and SPREAD change the claps still to come. Envelopes, LFOs and routes don't reach machine knobs; the pad's own pages work as on every machine.

**Why:** the light machines let a whole kit play beside chords; live knobs let you play the drum while it sounds, as on an analogue drum machine.

> **Design note:** the NIMBLE machines were built clean-room from published research, prototyped on a computer, heard, and then ported so the instrument nulls against the prototype. The bass drum is a pulsed, damped resonator after Werner, Abel and Smith (DAFx 2014) on Gordon and Smith's coupled-form oscillator (ICMC 1985). The hat tunes six squares to the 808-style ratios (Werner, Abel and Smith, ICMC–SMC 2014) into a zero-delay band-pass after Zavalishin (2012) and Simper (2013). The snare and clap follow the structure of that drum machine's published service notes. The bell is two squares at the classic analogue cowbell's 540 and 800 Hz into the hat's band-pass, under a strike and a tail, after Werner, Abel and Smith (AES 2014). The noise is Marsaglia's xorshift (2003). No code or tables come from any other firmware.

### DRUM: NIMBLE BD

![MCH page, NIMBLE BD, annotated](img/drum_mch_nimble-bd.png)

1. **Header:** `PART 1 · 01 NIMBLE BD`, page MCH.
2. **Focused cell:** PITCH, 46 Hz.
3. **Arc:** where the value sits in its range.
4. **Hint:** `MIX + -/+ PAD`, `SEQ+TURN FINE`.
5. **Picture band:** a test wave.
6. **PITCH.**
7. **DECAY.**
8. **SWEEP.**
9. **SWPT.**
10. **CLICK.**
11. **DRIVE.**
12. **Chain map:** MCH lit.
13. **Sub-page row:** MACHINE MORE, MACHINE underlined.

A bass drum: a resonator struck by a pulse, its pitch swept down, with a click on top.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **PITCH** | 30–120 Hz | 46 Hz | Where the body settles |
| **DECAY** | 80 ms–2.50 s | 533 ms | Body ring |
| **SWEEP** | 0.0 to +48.0 | +7.6 | Start, semitones above PITCH |
| **SWEEP TIME** (SWPT) | 4–120 ms | 9 ms | Sweep fall |
| **CLICK** | 0–60 | 12 | Attack click |
| **DRIVE** | 0–100 | 8 | Saturation |
| **CLICK TONE** (MORE, CTON) | 200 Hz–20.0 kHz | 3.26 kHz | The click's brightness |
| **CLICK DECAY** (MORE, CDEC) | 1–50 ms | 4 ms | The click's length |

### DRUM: NIMBLE TOM

![MCH page, NIMBLE TOM, annotated](img/drum_mch_nimble-tom.png)

1. **Header:** `PART 1 · 01 NIMBLE TOM`, page MCH.
2. **Focused cell:** PITCH, 124 Hz.
3. **Arc:** where the value sits in its range.
4. **Hint:** `MIX + -/+ PAD`, `SEQ+TURN FINE`.
5. **Picture band:** a test wave.
6. **PITCH.**
7. **DECAY.**
8. **SWEEP.**
9. **SWPT.**
10. **CLICK.**
11. **DRIVE.**
12. **Chain map:** MCH lit.
13. **Sub-page row:** MACHINE MORE, MACHINE underlined.

NIMBLE BD's resonator tuned and timed for toms.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **PITCH** | 50–500 Hz | 124 Hz | Where the body settles |
| **DECAY** | 50 ms–2.00 s | 382 ms | Ring |
| **SWEEP** | 0.0 to +24.0 | +5.7 | Start, semitones above PITCH |
| **SWEEP TIME** (SWPT) | 4–300 ms | 22 ms | Sweep fall |
| **CLICK** | 0–60 | 9 | Attack click |
| **DRIVE** | 0–100 | 0 | Saturation |
| **CLICK TONE** (MORE, CTON) | 200 Hz–20.0 kHz | 3.26 kHz | The click's brightness |
| **CLICK DECAY** (MORE, CDEC) | 1–50 ms | 4 ms | The click's length |

### DRUM: NIMBLE RIM

![MCH page, NIMBLE RIM, annotated](img/drum_mch_nimble-rim.png)

1. **Header:** `PART 1 · 01 NIMBLE RIM`, page MCH.
2. **Focused cell:** PITCH, 1.71 kHz.
3. **Arc:** where the value sits in its range.
4. **Hint:** `MIX + -/+ PAD`, `SEQ+TURN FINE`.
5. **Picture band:** a test wave.
6. **PITCH.**
7. **DECAY.**
8. **SWEEP.**
9. **SWPT.**
10. **CLICK.**
11. **DRIVE.**
12. **Chain map:** MCH lit.
13. **Sub-page row:** MACHINE MORE, MACHINE underlined.

The same resonator, high and short: a rimshot or a stick click.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **PITCH** | 200 Hz–4.00 kHz | 1.71 kHz | Where the ring settles |
| **DECAY** | 5–500 ms | 30 ms | Ring |
| **SWEEP** | 0.0 to +24.0 | +1.9 | Start, semitones above PITCH |
| **SWEEP TIME** (SWPT) | 1–50 ms | 3 ms | Sweep fall |
| **CLICK** | 0–100 | 39 | Attack click |
| **DRIVE** | 0–100 | 71 | Saturation |
| **CLICK TONE** (MORE, CTON) | 200 Hz–20.0 kHz | 7.51 kHz | The click's brightness |
| **CLICK DECAY** (MORE, CDEC) | 1–50 ms | 3 ms | The click's length |

### DRUM: NIMBLE SD

![MCH page, NIMBLE SD, annotated](img/drum_mch_nimble-sd.png)

1. **Header:** `PART 1 · 01 NIMBLE SD`, page MCH.
2. **Focused cell:** PITCH, 177 Hz.
3. **Arc:** where the value sits in its range.
4. **Hint:** `MIX + -/+ PAD`, `SEQ+TURN FINE`.
5. **Picture band:** a test wave.
6. **PITCH.**
7. **DECAY.**
8. **SNAPPY.**
9. **SDEC.**
10. **TONE.**
11. **BALANCE.**
12. **Chain map:** MCH lit.
13. **Sub-page row:** MACHINE MORE, MACHINE underlined.

Two tuned heads under a burst of filtered noise, the snare wires.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **PITCH** | 120–320 Hz | 177 Hz | Lower head |
| **DECAY** | 50–500 ms | 113 ms | Heads' decay |
| **SNAPPY** | 0–90 | 43 | Snare-wire noise level |
| **SNAP DECAY** (SDEC) | 50–600 ms | 133 ms | Noise length |
| **TONE** | 400 Hz–4.00 kHz | 754 Hz | The wires' high-pass |
| **BALANCE** | 0–100 | 31 | Upper head against lower |
| **BEND** (MORE) | 0.0 to +24.0 | +7.0 | Both heads start this many semitones up, falling in 8 ms |
| **LOW PASS** (MORE) | 1.00–20.0 kHz | 8.97 kHz | The wires' low-pass |

### DRUM: NIMBLE HAT

![MCH page, NIMBLE HAT, annotated](img/drum_mch_nimble-hat.png)

1. **Header:** `PART 1 · 01 NIMBLE HAT`, page MCH.
2. **Focused cell:** PITCH, 261 Hz.
3. **Arc:** where the value sits in its range.
4. **Hint:** `MIX + -/+ PAD`, `SEQ+TURN FINE`.
5. **Picture band:** a test wave.
6. **PITCH.**
7. **DECAY.**
8. **TONE.**
9. **SPREAD.**
10. **NOISE.**
11. **HP.**
12. **Chain map:** MCH lit.
13. **Sub-page row:** MACHINE MORE, MACHINE underlined.

Six squares through a band-pass and a high-pass, with noise. DECAY makes it closed (short) or open (long).

| Cell | Range | Default | What it does |
|---|---|---|---|
| **PITCH** | 150–450 Hz | 261 Hz | Tunes the six squares |
| **DECAY** | 20 ms–1.20 s | 38 ms | Short closed, long open |
| **TONE** | 2.00–16.0 kHz | 9.32 kHz | Band-pass |
| **SPREAD** | 0.00x–1.98x | 1.00x | How far the squares spread above the lowest; 1.00x is the 808-style ratios |
| **NOISE** | 0–50 | 8 | Noise layer |
| **HIGH PASS** (HP) | 500 Hz–12.0 kHz | 5.52 kHz | High-pass |
| **RES** (MORE) | 0.50x–8.00x | 1.40x | Band-pass resonance |

### DRUM: NIMBLE CLAP

![MCH page, NIMBLE CLAP, annotated](img/drum_mch_nimble-clap.png)

1. **Header:** `PART 1 · 01 NIMBLE CLAP`, page MCH.
2. **Focused cell:** TONE, 1.27 kHz.
3. **Arc:** where the value sits in its range.
4. **Hint:** `MIX + -/+ PAD`, `SEQ+TURN FINE`.
5. **Picture band:** a test wave.
6. **TONE.**
7. **DECAY.**
8. **CLAPS.**
9. **SPREAD.**
10. **TAIL.**
11. **Q.**
12. **Chain map:** MCH lit.
13. **Sub-page row:** MACHINE MORE, MACHINE underlined.

Noise claps through a band-pass, then a tail. It has no PITCH: on TONAL it plays the same hit on every key.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **TONE** | 300 Hz–5.00 kHz | 1.27 kHz | Band-pass |
| **DECAY** | 50 ms–2.00 s | 240 ms | Tail length |
| **CLAPS** | 1–8 | 4 | How many hands |
| **SPREAD** | 2–40 ms | 9 ms | Time between claps |
| **TAIL** | 0–100 | 55 | Tail level |
| **Q** | 0.50x–10.00x | 1.55x | Band-pass resonance |
| **BURST** (MORE) | 1–20 ms | 4 ms | Each clap's fall |

### DRUM: NIMBLE BELL

![MCH page, NIMBLE BELL, annotated](img/drum_mch_nimble-bell.png)

1. **Header:** `PART 1 · 01 NIMBLE BELL`, page MCH.
2. **Focused cell:** PITCH, 543 Hz.
3. **Arc:** where the value sits in its range.
4. **Hint:** `MIX + -/+ PAD`, `SEQ+TURN FINE`.
5. **Picture band:** a test wave.
6. **PITCH.**
7. **DECAY.**
8. **STRIKE.**
9. **TAIL.**
10. **TONE.**
11. **RES.**
12. **Chain map:** MCH lit.
13. **Sub-page row:** MACHINE MORE, MACHINE underlined.

A cowbell: two squares a fixed interval apart, summed into a band-pass, under a loud strike and a quieter tail. Shown as **BELL** on the MACHINE cell. Its defaults are the classic analogue cowbell, the squares at about 540 and 800 Hz; INIT's pad 11 plays it higher and shorter.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **PITCH** | 270 Hz–1.08 kHz | 543 Hz | Tunes the lower square; the upper follows at SPREAD's interval |
| **DECAY** | 50 ms–2.00 s | 405 ms | The tail's ring |
| **STRIKE** | 2–200 ms | 30 ms | The loud first stage: short is a clank, long a clang |
| **TAIL** | 0–100 | 30 | The tail's level under the strike: 0 is all strike |
| **TONE** | 500 Hz–10.0 kHz | 2.67 kHz | Band-pass centre: dark to tinny |
| **RES** | 0.50x–8.00x | 1.01x | Band-pass resonance: higher rings narrower and more hollow |
| **SPREAD** (MORE) | 0.00x–1.98x | 1.00x | The upper square's interval; 1.00x is the classic 540:800, lower or higher detunes it into other metals |

VARIETY moves PITCH up to ±8 cents and never SPREAD; RANDOMIZE never moves PITCH or SPREAD.

## DRUM: the FLT page (the pad's filter)

![FILTER page, annotated](img/drum_flt.png)

1. **Header:** `PART 1 · 01 NIMBLE BD`, page FILTER; hint `MIX + -/+ PAD` under it.
2. **Filter curve,** cutoff dot at the right.
3. **TYPE,** large: CLEAN.
4. **TYPE:** CLEAN (pad).
5. **FX:** OFF (Part).
6. **Q:** 0 (pad).
7. **MODE:** LP4 (pad).
8. **FX PLACE** (Part).
9. **FREQ:** 20.0 kHz (pad).
10. **Chain map:** FLT lit.
11. **Sub-page row:** FILTER MODULATION FX, FILTER underlined.

FLT holds the pad's filter and the Part's FX slot. The TYPEs, MODEs and the FX slot are described in [the voice chain](08-voice-chain.md); only the pad split is DRUM's.

| Cell | Whose | Default |
|---|---|---|
| **TYPE** (CLEAN, 2040, DIRTY, LADDER, SEM) | pad | CLEAN |
| **FX** | Part | OFF |
| **Q** (CLEAN, DIRTY, LADDER) or **RES** (2040, SEM) | pad | 0 |
| **MODE**, or **VOICE** on 2040 | pad | LP4 on CLEAN |
| **FX PLACE** | Part | PRE |
| **FREQ**, or **CUTOFF** on 2040 | pad | 20.0 kHz |

**MIX + MINUS / PLUS** steps the pad on every FLT cell, FX and FX PLACE included.

**Why:** each drum shapes its own sound (a dark kick, a bright hat), so the filter is per pad. The FX slot is the costliest block and the Part's character; per pad it would cost up to twelve times as much.

## DRUM: the FMD, FX and JACK pages

These are the Part's pages, shared by every pad and working as in [the voice chain](08-voice-chain.md); the panel shown follows the selected pad's TYPE. One exception: SEM's **OUTPUT** on FMD is the pad's.

![FILTER MOD page, annotated](img/drum_fmd.png)

1. **Header:** `PART 1 · SOUND  FILTER MOD`.
2. **Focused cell:** ENV AMT, 0 %.
3. **Hint:** `MIX + MINUS DELETES THE ROUTE`.
4. **Picture band:** a test wave.
5. **ENV AMT.**
6. **KEYBOARD.**
7. **FREQ MOD.**
8. **FDBK** (FEEDBACK).
9. **RES MOD.**
10. **Chain map:** FLT lit.
11. **Sub-page row:** FILTER MODULATION FX, MODULATION underlined.

![FX page, annotated](img/drum_fx.png)

1. **Header:** `PART 1 · SOUND  FX`.
2. **Focused cell:** INPUT, 64.
3. **Arc.**
4. **Hint:** `SEQ+TURN FINE`, `MIX + SEQ LEARN`.
5. **Picture band:** the slot's curve, under its place in the chain (MCH, FX, FLT).
6. **INPUT.**
7. **MIX:** +63; with FX OFF the slot's other knobs are dashes.
8. **Chain map:** FLT lit.
9. **Sub-page row:** MODULATION FX JACKS, FX underlined.

![FILTER JACKS page, annotated](img/drum_jack.png)

1. **Header:** `PART 1 · SOUND  FILTER JACKS`.
2. **Picture band:** a test wave.
3. **FREQ SRC:** LFO1.
4. **RES SRC:** ENV3.
5. **Chain map:** FLT lit.
6. **Sub-page row:** MODULATION FX JACKS, JACKS underlined.

## DRUM: the AMP page

![AMP page, annotated](img/drum_amp.png)

1. **Header:** `PART 1 · 01 NIMBLE BD`, page AMP; hint under it.
2. **The shape:** flat at full while DECAY is INF; stage letters A H D below.
3. **ATTACK.**
4. **HOLD.**
5. **DECAY:** INF.
6. **SPEED:** MED.
7. **VEL:** 127.
8. **MODE:** 1-SHOT.
9. **Chain map:** AMP lit.
10. **Sub-page row:** AMP GATE SENDS, AMP underlined.

The pad's own attack-hold-decay envelope, shaping on top of the machine's DECAY.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **ATTACK** | 0–127 | 0 | Rise |
| **HOLD** | 0–127 | 0 | Hold at full |
| **DECAY** | 0–126, INF | INF | Fall; INF stays open, so the machine's decay rings in full |
| **SPEED** | FAST, MED, SLOW | MED | Time range, as [envelope SPEED](09-envelopes-and-lfos.md) |
| **VEL** | 0–127 | 127 | Velocity's share of level, applied before the filter at the strike; 0 plays all hits at full |
| **MODE** | 1-SHOT, GATED | 1-SHOT | 1-SHOT ignores note-off. GATED holds after HOLD until note-off, then falls over DECAY (never, at INF) |

**Why:** most drums ignore key length, so 1-SHOT is the default; GATED, as on Elektron's AMP page, lets a held pad end with its key. On 1-SHOT, note-off still reaches the Part's VCA routes in the matrix.

## DRUM: the GATE page

![GATE page, annotated](img/drum_gate.png)

1. **Header:** `PART 1 · 01 NIMBLE BD`, page GATE.
2. **Picture band:** a test wave.
3. **LPG.**
4. **DECAY.**
5. **STRIKE.**
6. **WIDTH:** 64 (Part).
7. **Chain map:** AMP lit.
8. **Sub-page row:** AMP GATE SENDS, GATE underlined.

Each pad has its own low-pass gate (as described under AMP in [the voice chain](08-voice-chain.md)), replacing the Part's.

| Cell | Range | Default | Whose | What it does |
|---|---|---|---|---|
| **LPG** | 0–127 | 0 | pad | How far the gate closes as the sound decays; 0 off |
| **DECAY** | 0–127 | 0 | pad | The gate's decay |
| **STRIKE** | 0–127 | 0 | pad | How hard the strike opens it |
| **WIDTH** | 0–127 | 64 | Part | Spreads or narrows the kit's pans |

## DRUM: the PENV, PLFO and ROUTE pages

MOD's first three sub-pages are the pad's own modulation. After them come the Part's E1–E3, SPD and L1–L3; the MOD node is the Part's MATRIX.

### DRUM: PENV, the pad's mod envelope

![PENV page, annotated](img/drum_penv.png)

1. **Header:** `PART 1 · 01 NIMBLE BD`, page PENV.
2. **Hint:** `MIX + -/+ PAD`, `SEQ+TURN FINE`.
3. **Attack peak** of the shape.
4. **HOLD and DECAY:** the fall.
5. **Stage letters:** A H D.
6. **ATTACK.**
7. **HOLD.**
8. **DECAY:** 64.
9. **SPEED:** MED.
10. **Chain map:** MOD lit.
11. **Sub-page row:** MATRIX PAD ENV PAD LFO, PAD ENV underlined.

An AHD envelope like AMP's (DECAY 0–126 or INF, default 64; SPEED default MED), feeding the routes as MOD ENV.

### DRUM: PLFO, the pad's LFO

![PLFO page, annotated](img/drum_plfo.png)

1. **Header:** `PART 1 · 01 NIMBLE BD`, page PLFO.
2. **Focused cell:** WAVE, SINE.
3. **Hint:** `MIX + -/+ PAD`.
4. **Picture band:** a test wave.
5. **WAVE.**
6. **SPEED.**
7. **DEPTH.**
8. **PHASE.**
9. **MODE.**
10. **Chain map:** MOD lit.
11. **Sub-page row:** PAD ENV PAD LFO ROUTE, PAD LFO underlined.

Feeds the routes as LFO.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **WAVE** | SINE, TRI, SAW, SQUARE, RANDOM | SINE | Shape |
| **SPEED** | 0–127 | 6 | Rate |
| **DEPTH** | 0–127 | 127 | Size |
| **PHASE** | 0–127 | 0 | Start point on RETRIG |
| **MODE** | FREE, RETRIG | FREE | RETRIG restarts at PHASE each hit |

### DRUM: ROUTE, the pad's four routes

![ROUTE page, annotated](img/drum_route.png)

1. **Header:** `PART 1 · 01 NIMBLE BD`, page ROUTE.
2. **Focused cell:** ROUTE, 1.
3. **Hint:** `MIX + -/+ PAD`.
4. **Picture band:** a test wave.
5. **ROUTE.**
6. **SOURCE:** MOD ENV.
7. **DEST:** CUTOFF.
8. **AMOUNT:** 0%.
9. **Chain map:** MOD lit.
10. **Sub-page row:** PAD LFO ROUTE ENV1 ENV2, ROUTE underlined.

| Cell | Range | Default | What it does |
|---|---|---|---|
| **ROUTE** | 1–4 | 1 | Which route the cells edit |
| **SOURCE** | MOD ENV, LFO, VEL, LFO 1, LFO 2, LFO 3 | MOD ENV | The pad's own, or the Part's LFOs |
| **DEST** | CUTOFF, RESO, VOLUME, LFO SPD, LFO DEP | CUTOFF | The pad's filter, volume, or own LFO |
| **AMOUNT** | -100% to +100% | 0% | How far, which way |

CUTOFF and RESO move at audio rate. **VOLUME** never boosts: positive opens with the source, negative ducks; several multiply.

**Why:** movement per drum without a matrix per pad; the Part's matrix still reaches every pad's filter and VCA.

## DRUM: what a ringing hit follows

- **Set at the strike:** MACHINE and knobs (but NIMBLE's), LEVEL, PAN, VEL, CHOKE, RETRIG, filter TYPE and MODE/VOICE, PLFO WAVE and MODE, route SOURCE and DEST, both SPEEDs, AMP MODE.
- **Glide on a ringing hit:** CUTOFF/FREQ, Q/RES, SEM's MODE sweep, AMP and PENV times, LPG, gate DECAY and STRIKE, PLFO SPEED, DEPTH, PHASE, route AMOUNT.
- **Glide on a ringing NIMBLE hit:** its machine knobs too ([NIMBLE](#drum-the-nimble-machines)).

**Why:** after the Analog Rytm's split: continuous values glide so a sweep is smooth on a ringing cymbal; choices latch so nothing clicks.

## DRUM: the Part's own pages on a kit

These pages are the Part's, not the pad's: one set shared by every pad, with header `PART 1 · SOUND`. They look and work as on every engine; only the DRUM-specific part is listed here.

| Page | Where it is explained | On DRUM |
|---|---|---|
| **SND** (SENDS) | [the voice chain](08-voice-chain.md) | **CHORUS**, **DELAY**, **REVERB** for the whole kit |
| **MTX** (MATRIX) | [the mod matrix](10-mod-matrix.md) | Reaches every pad's filter and VCA; a VCA route is the only thing that hears note-off on a 1-SHOT pad |
| **E1 E2 E3 SPD** | [envelopes and LFOs](09-envelopes-and-lfos.md) | ENV1 drives FMD's ENV AMT on every pad |
| **L1 L2 L3** | [envelopes and LFOs](09-envelopes-and-lfos.md) | Feed JACK and the pad routes' LFO 1 to 3 |

The Part's own filter TYPE and gate are unused (each pad's replace them); its mixer channel is on MIXER › PRT.

## DRUM: PAD FOLLOW

![PAD FOLLOW page, annotated](img/settings_personal_follow.png)

1. **Header:** `PERSONAL › FOLLOW`.
2. **Focused cell:** FOLLOW, IDLE.
3. **Picture band:** a test wave.
4. **FOLLOW.**
5. **Footer:** the project, `NEW PROJECT`.
6. **Footer:** the keys, `A-F EDIT · MENU BACK`.

SETTINGS › PERSONALIZE › PAD FOLLOW decides whether a played hit selects its pad. **FOLLOW** is a unit setting, kept in SYSTEM ([SETTINGS](13-settings.md)):

| Value | What a live hit does |
|---|---|
| OFF | Never selects; only PAD and MIX + MINUS / PLUS do |
| IDLE (default) | Selects, unless you edited this Part's DRUM pages in the last 2 seconds |
| ALWAYS | Always selects |

Hits light their pads in every mode.

**Why:** following helps you find a pad and gets in the way while shaping one; IDLE follows only when your hands are off the encoders.

## DRUM: the kit and the library

Every Part has a kit; switching engine and back keeps it.

- **A project** saves each Part's kit; NEW starts on the INIT kit.
- **SAVE TO LIBRARY** on a DRUM Part saves the kit with the Sound; loading it brings the kit. A DRUM Sound with no kit loads the INIT kit.
- **SAVE TO PROJ** on a DRUM Part saves the kit in the project slot with the Sound. Loading the slot or **RELOAD FROM PROJ** brings it back, and so does a program change when the Part's own kit is saved. A slot that holds no kit leaves the Part's kit.
- **INIT and an engine switch** leave the kit.
- **An edited kit** marks the Part Edited. A slot load with a kit, or RELOAD FROM PROJ, then offers **SAVE PART FIRST**, which saves the kit in the slot with the Sound.
- **A slot load over an unsaved kit on a Part playing another engine** asks `LOAD INTO P1?` / `KIT NOT IN LIBRARY`, REPLACE or CANCEL (highlighted).
- **A program change** never asks: it keeps a kit you haven't saved.
- After a save over a slot other Parts use, **UPDATE** isn't offered to a Part whose own unsaved kit it would replace.
- **Loading a DRUM library Sound** replaces the kit. If the kit is neither INIT nor already in the library, the browser asks `LOAD INTO P1?` / `KIT NOT IN LIBRARY`, REPLACE or CANCEL (highlighted).
- If the firmware's second half is missing, as after an incomplete update, a DRUM library save is refused: `KIT NOT SAVED · NEEDS UPDATE`.

See [the SD card, Sounds and the library](16-card-sounds-library.md).

**Why:** the kit lives beside the Sound, so non-DRUM Parts pay nothing for it; a slot and a library file keep a copy, so a kit you made is replaced only after a question. A program change comes in the middle of playing, so it keeps your kit instead of asking.

## DRUM: voice cost per machine

A hit costs its own machine plus the pad chain: the costliest filter any pad of the kit plays, the costliest pad AMP and routes, and the gate if any pad uses one. A heavy machine costs only while it plays; a heavy pad filter raises every hit's cost.

| Cost | Machines |
|---|---|
| Cheapest (about half the lightest) | NIMBLE BD, NIMBLE TOM, NIMBLE RIM, NIMBLE SD, NIMBLE HAT, NIMBLE CLAP, NIMBLE BELL |
| Lightest | TONE CLAP, PLAIN SINE, PLAIN NOISE, PLAIN IMPULSE |
| Light | TONE TOM, TONE COWBELL, BODY SHAKER |
| Medium | TONE KICK, TONE SNARE |
| Heavy (about 2.5× lightest) | TONE CYMBAL, METAL HAT |
| Heaviest | METAL JINGLE |

TONE COWBELL with BUMP (about 3× for its few-ms sweep) and PLAIN IMPULSE with SWEEP, or high PITCH with WIDTH near the top, are billed at that worst case.

Many pads struck at once start over a few blocks, as the CPU allows, rather than overload it: a whole kit struck at once still plays as one beat. A hit that chokes or cuts a ringing hit of its own Part starts when that hit has faded, a block or two later. A hit waits at most four blocks (about 5 ms) for room; one that still doesn't fit is dropped, the newest first. So in a pile-up, two or more kits struck whole in the same instant, the last hits land up to about 8 ms late and some don't sound ([timing](20-limits.md)).

More hits: set unused pads to **NONE**, use NIMBLE machines, keep costly filters (LADDER, 2040, moving routes) where needed, choke the metals, give the Part a RESERVE on MIXER › PRT › VOICES. See [Limits](20-limits.md).

**Why:** one bill for every machine would overload the audio on metals or starve a light kit; billing per machine keeps both right.

## DRUM: starting points

From INIT DRUM:

- **808-style bass:** pad 01 on PLAIN SINE, PITCH low, DECAY long, a little SWEEP; TONAL 01; RETRIG STACK to overlap. Play from C1 up.
- **Gated noise hat:** PLAIN NOISE, TONE well into HP; AMP MODE GATED, DECAY short.
- **Distant clap:** TONE CLAP, CLAPS and SPREAD up, TAIL up, ROOM TONE down; some REVERB.
- **Trashy kit:** FX FUZZ, FX PLACE POST.
- **Falling tom:** TONE TOM, SWEEP high, SWEEP TIME long, LADDER LP4 with MOD ENV → CUTOFF.
- **Metal hats:** pads 08 and 09 on METAL HAT, the closed one short; they keep their CHOKE C, so the closed hat cuts the open one.
