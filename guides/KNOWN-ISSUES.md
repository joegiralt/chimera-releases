# Known issues

Check here before filing. Known and being worked on. Chimera 0.4.1.

## USB

- **Computer sleep, and unplugging and replugging the USB cable, haven't been tried yet.** USB MIDI and audio are class compliant and work without a driver on Linux, macOS and Windows (macOS and Windows 11 confirmed on 0.4.0: shout out to Xavier, of PreenFM fame, for testing all three platforms for us). If USB doesn't come back after sleep or a replug, please tell us in a [new issue](../../issues/new/choose).
- **Windows USB audio can glitch when Chimera is both the input and the output**, for example recording in FL Studio with ASIO4ALL.
- **USB MIDI is one port, not six.** Chimera shows up as one MIDI port, **Chimera**, carrying all 16 channels; each Part still plays from its own channel.
- On Linux, PipeWire may start the Chimera audio output at 40 % volume. Set it to 100 % in your sound settings.

## Sound

- The ROOM reverb can leave a faint high-pitched ring in its tail after a sharp hit such as a snare
- One key played on several MODAL Parts at once, under a heavy load, can cause a single tiny click
- VA: RING with saw waves can click at the start of a note
- Some knobs only take effect at the next note: a held note doesn't follow them. Among them: MODAL's EXCITE, COLOR, BURST, MODES and ensemble (ENS.D, ENS.R, ENS.M), and TAPE's START, END and XFADE

## TAPE

- A long source on a card that has been filled and emptied many times can read `FRAGMENTED · SILENT` and won't stream. Sending it over USB looks for unbroken room first, but a source already on the card isn't moved
- Rarely, a streamed source drops out for a moment under fast, dense chords
- Turning START while a streamed source plays can cut the note sharply

## MIDI

- A MIDI CC move can be lost while a Sound or project loads from the card

## Hardware

- PreenFM3s with the newer "1.6 - 100" main board are detected, and their knobs and buttons should work, but this hasn't been tried on that board yet. If yours is one, please tell us how it goes (SETTINGS › SYSTEM › ABOUT shows the board next to the chip revision)
- Push encoders (SETTINGS › SYSTEM › PUSH ENCODERS): push to jump a value to its default, push and turn for fine steps. Untested on push-encoder hardware so far; reports welcome

## Not a bug: hum when powered over USB

If you hear a faint buzz or whine with the PreenFM3 powered over USB from the same computer your audio interface is connected to, that's a ground loop between the two. Power the PreenFM3 from its 9 V DC supply (or use a USB isolator) and it goes away.

**If you can solder, there is also a small hardware fix**, from Xavier Hosxe, who designed the PreenFM3: [Easy mod: no more noise from USB](https://ixox.fr/forum/index.php?topic=70044.0). It is for units with stereo output jacks. On the back of each jack you use, add a 470 Ω resistor between the ring and the ground (Xavier used 560 Ω), then connect with TRS cables to balanced inputs. The tip and the ring then carry the same noise, and the audio interface cancels it. We haven't tried it on our own unit yet. Read Xavier's post first: you open the instrument at your own risk.

## Found something else?

Please [open an issue](../../issues/new/choose) in this repository.
