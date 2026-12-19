<p align="center"><img src="docs/img/icono.png" width="140" alt="Sunloop"></p>
<p align="center"><b>English</b> · <a href="README.fr.md">Français</a> · <a href="README.es.md">Español</a></p>

<h1 align="center">Sunloop</h1>
<p align="center"><b>Multi-device MIDI looper, sequencer and arpeggiator</b><br>
Record with your keyboard, play your pads and drive your drum machines and synths, all in one loop.</p>

<p align="center">
<a href="https://github.com/ofafian/sunloop/releases/download/v1.2.1/Sunloop.Setup.1.2.1.exe"><b>⬇ Download: Windows installer</b></a> ·
<a href="https://github.com/ofafian/sunloop/releases/download/v1.2.1/Sunloop.1.2.1.exe">Windows portable</a> ·
<a href="https://github.com/ofafian/sunloop/releases/download/v1.2.1/Sunloop-1.2.1-universal.dmg"><b>⬇ Mac (.dmg)</b></a> ·
<a href="https://github.com/ofafian/sunloop/releases/latest">All versions</a>
</p>

![Sunloop](docs/img/en/01-estudio.png)

## What is it

Sunloop is a desktop app (Windows and Mac) for making loop-based music with MIDI gear:

- **8 tracks**, each with its own **input and output** (MIDI device and channel). Record from several devices at once, each on its own track.
- **Note tracks** (synths, keyboards) and **step tracks** (drum machines and samplers such as the Behringer RD-8 or the Novation Circuit Rhythm).
- **Replace or overdub** recording per track, with quantization while recording or afterwards.
- **Arpeggiator** with the classic patterns of 80s synths.
- **Free-length loop**: record without deciding how many bars, then press "End loop" to fix the length without stopping anything.
- **Polyphonic notes** and **controllers (CC)** recorded and saved.
- **Pad controllers**: several at once — midiplus SmartPAD, Novation Launchpad (Mini/X/Pro MK3), Akai APC mini (MK1/MK2), MPK mini pads and any generic 8×8 pad, with one colour per track.
- Everything is saved automatically on your computer.

## Install

Download the latest version from the **[Releases](https://github.com/ofafian/sunloop/releases/latest)** page (no GitHub account needed):

| System | File | How to install |
|---|---|---|
| **Windows** | `Sunloop Setup … .exe` (installer) or `Sunloop … .exe` (portable, no install needed) | Double-click. If the blue SmartScreen warning appears, click **More info → Run anyway**. |
| **Mac** | `Sunloop … .dmg` | Open it and drag Sunloop to Applications. The first time: right-click the app → **Open** (the app is not yet signed by Apple). |

Connect your MIDI devices **before** opening Sunloop. MIDI permissions are already granted.

The app starts in **English**; switch to Français or Español in the **⋯ → Language** menu.

## Getting started

### 1. Connect your devices
Click **MIDI** (top right) to see the detected inputs and outputs. If you want a drum machine or sampler to follow the tempo, enable **Send clock + Start/Stop** on its output and set the device to external MIDI sync.

![MIDI devices](docs/img/en/08-midi.png)

### 2. Choose each track's input and output
Select a track and open **Input and output**. With **Learn**, play a note on your keyboard and Sunloop assigns its device and channel. With **Test** you send a note to the output to check it sounds.

![Input and output](docs/img/en/05-entrada-salida.png)

### 3. Record
Press the red circle on a track and play. Recording is continuous and the loop keeps playing.

- **Replace / Layer** (bottom right): recording either erases what was there or adds on top. The **REC** or **OVR** tag on each track reminds you of the mode.
- **Free loop**: start recording without choosing bars. When you finish a pass, press **End loop** (or the **E** key) and the current bar becomes the last one, without stopping recording or playback.
- **Fixed bars**: pick 1, 2, 4 or 8 bars in the length menu, or adjust with −, +, ×2.
- **Quantization**: in **Recording** choose the grid (1/4, 1/8, 1/16, triplets, 1/32) or leave it free and quantize later from the editor.

### 4. Edit the notes
Every note track has a piano roll to draw, move and delete notes, with zoom and velocity and CC editing.

![Notes](docs/img/en/02-notas.png)

With **Full screen** (or double-click the track) the editor opens full screen:

![Full-screen editor](docs/img/en/06-editor-completo.png)

### 5. Drum machines and samplers
**Step** tracks work like a 16- or 32-step drum machine with several lanes. Pick your device's map (RD-8, TR-808/909, Circuit Rhythm…) and draw the steps, or play your pads and they are recorded for you.

![Steps](docs/img/en/03-pasos.png)

### 6. Arpeggiator
The **Arpeggiator** tab of a note track offers styles inspired by 80s synths (Juno-60, Jupiter-8, SH-101…) and several patterns (up, down, up-down, random, played order…), with adjustable rate, octaves, length and swing. With the arpeggiator on (**ARP** tag on the track), what you play is arpeggiated and that is what gets recorded. To record chords as played, leave it off.

![Arpeggiator](docs/img/en/04-arpegiador.png)

## Two views and five styles

Switch between **Studio** (loop wheel and editor on the right) and **Lines** (all tracks as a timeline) with the buttons at the top or the **V** key.

![Lines view](docs/img/en/07-lineas.png)

There are five visual styles (Classic, Neon, Ice, Amber and Carbon). Change them in the **⋯** menu or with the **T** key.

![Styles](docs/img/en/09-temas.png)

## Using pads as a controller

Sunloop recognises these controllers by name — you can plug several at once — and lights each pad with its **track colour**:

| Pad | Notes |
|---|---|
| **midiplus SmartPAD** | Track buttons 1–8 on the right (channel 16). |
| **Novation Launchpad** (Mini / X / Pro MK3) | Sunloop switches it to Programmer mode by itself. Right column = track select. Older MK1/MK2 are not supported. |
| **Akai APC mini** (MK1 / MK2) | Scene buttons = track select. MK1 LEDs are only green/red/yellow, so colours are approximated. |
| **Akai MPK mini** (8 pads) | Its pads play the chosen track; keys and wheels keep working normally. |
| **Novation Launchpad MK2** | Leave it in Session layout. Right column = track select. |
| **Novation Launchpad / S / Mini** (MK1, MK2) | Right buttons = track select. LEDs are red/green/amber only, so colours are approximated. |
| **Ableton Push 1 / 2** | 64 pads as the grid, no LEDs or track buttons (choose the track on screen). Use the “Live” port. |
| **Akai MPD218 / MPD226 · LPD8 · Arturia BeatStep · MiniLab · Korg nanoPAD2** | Pad-only: the pads play the chosen track; keys, wheels and knobs keep working normally. If your pads send other notes, calibrate by pressing the first pad. |
| **Generic 8×8 / 16 pads** | Add it by hand in **MIDI → Pad controllers** and calibrate it. |

The layout below is the same on all grid controllers.

![SmartPAD map](docs/img/en/10-smartpad.png)

- **Buttons 1–8 on the right** (channel 16): choose the track.
- **Row 1:** REC for each track (flashes while recording).
- **Row 2:** Play/Stop, End loop, OVR, Undo, Mute, Solo, Metronome and Clear (hold).
- **Row 3:** per-track Mute.
- **Row 4:** position within the bar.
- **Rows 5–8:** 32 pads to play the chosen track. On a step track each pad is a drum-machine lane; if the track is in REC, it is recorded.

In **MIDI → Pad controllers** you can add or remove pads, calibrate them, change the LED channel and colour values, and test the LEDs.

## Keyboard shortcuts

| Key | Action |
|---|---|
| **Space** | Play / Stop |
| **E** | End loop (free mode) |
| **V** | Switch view |
| **T** | Switch style |

## FAQ

**My MIDI device doesn't show up.** Connect it before opening Sunloop and check **MIDI**. If you use a cable or interface, make sure the system sees it.

**When I play a chord only a sequence is recorded.** The arpeggiator is on for that track (**ARP** tag). Turn it off in the Arpeggiator tab.

**The SmartPAD doesn't respond or the colours don't match.** Open **MIDI → Pad controllers**, press **Calibrate pads** and hit the three corners it asks for. Adjust the colour values if needed.

**Where is my work saved?** On your computer, inside the app, automatically. You can export and import projects from the **⋯** menu.

**Is there audio?** No, Sunloop works with MIDI only.

## Build from source

You need [Node.js](https://nodejs.org) 20 or later.

```bash
npm install
npm start            # run Sunloop
npm run dist:win     # Windows installer (on Windows)
npm run dist:mac     # Mac .dmg (on a Mac)
```

The Windows and Mac versions are built automatically by GitHub Actions when a `v*` tag is pushed.
