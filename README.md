# INTER:AKT

**English** · [Português (Brasil)](README.pt-BR.md)

INTER:AKT opens Gaussian splatting captures in the browser, moves a camera through them and puts light, fog, lines, expansion and glitch on their points. You play it from the panel, from a tap on the image or from MIDI, and it saves the image as a PNG photo or a WebM video.

- **[Open the app](https://ntworm.github.io/inter-akt/app/?lang=en)**: nothing to install, no account.
- **[Product page](https://ntworm.github.io/inter-akt/)**: four uses and the effects, each one running in the app inside the page.

![The app with fog and a beam of light on a capture](images/effects-en.webp)

## What it is for

- **Record an animation of a capture.** Set a camera movement (an orbit, a line or a path through points), switch the effects on and record.
- **A 3D place to walk through.** Drag to look around, or leave the camera to one of seven styles that move by themselves.
- **An exhibition people can touch.** A tap on the image starts a pulse of light, an expansion or a glitch at the point that was touched.
- **Visuals for a band.** A MIDI track of Ableton Live plays the app through a virtual port, with no plugin.

## Requirements

- Microsoft Edge or Google Chrome on a computer, with a graphics card. The app was measured on Windows 11 with an RTX 5070.
- On a phone the page and the app adapt to the small screen. They were tested in an emulated phone screen, not yet on a range of real phones.
- MIDI and frame-by-frame recording depend on Web MIDI and WebCodecs, which Edge and Chrome have.

## Open your capture

1. [Open the app](https://ntworm.github.io/inter-akt/app/?lang=en) and press **Open your capture**, press `O`, or drop the file on the page. It opens `.ply`, `.spz`, `.splat`, `.ksplat` and `.sog`.
2. The app measures the capture and takes three zones around one point (centre, around and back), the orbit and the size of the effects from its own points. A touch on the image moves the point and two faders size the zones.
3. Switch an effect on in the **Effects** tab.
4. Save the Set with `Ctrl + S`. It keeps the captures, the camera and every control in this browser. Export it from the File menu to keep a copy in a file.

The capture stays on your computer: the app has no server and does not upload it.

## The interface

| Part | What it does |
| :--- | :--- |
| **Scene** | Opens a capture, adds a second one, and moves, turns and scales each of them. |
| **Camera** | Camera movements you set, with a length in bars or seconds, and seven styles: handheld, drone, crane, nervous, orbit, portrait and flight. |
| **Effects** | The three zones, grid, fog, transformation lines, world expansion, glitch and camera filter. |
| **Light** | The light of the capture, the light on its points and four spotlights that move on the beat. |
| **Control** | The MIDI port, the map of the controls and what each CC does. |
| **Scenes and timeline** (`L`) | Up to 32 scenes in a Set, with a passage in seconds or beats, and a timeline with up to 16 automated controls. |

![Scenes and timeline under the image](images/timeline-en.webp)

## Photo and video

- **Photo:** `Shift + F` saves the image as a PNG.
- **Video in real time:** `Shift + V` starts and stops. The video follows what the machine can draw.
- **Video from the timeline:** press `L`, choose 1920 × 1080, 2560 × 1440 or 3840 × 2160, and press **Record the timeline**. Each frame is drawn and written one by one at 60 frames a second, so a slow machine takes longer but loses no frame.
- **Audio in that video:** press **Audio of the video** beside the size and choose a file before recording. It starts with the timeline and is cut at the end of it. If the file is shorter, the rest is silent. The app does not play the file, and a recording at the size of the screen or with `Shift + V` has no sound.

The videos are WebM files. The whole video stays in memory until the end: about 300 MB for each minute in 4K.

## MIDI and Ableton Live

1. Create a virtual MIDI port: [loopMIDI](https://www.tobias-erichsen.de/software/loopmidi.html) on Windows, the IAC Driver on macOS.
2. In the app, open **Control**, press **Connect MIDI** and choose the port.
3. In Live, send a MIDI track to that port. Switch **Sync** on for the port to send the MIDI clock: camera movements and spotlights then count the bars and beats of the song.

For a controller, press `M`, click a control on the screen and move a knob.

## Shortcuts

| Key | Action |
| :--- | :--- |
| `O` | Open a capture |
| `Ctrl + S` | Save the Set |
| `Ctrl + Z`, `Ctrl + Shift + Z` | Undo, redo |
| `Shift + F` | Photo |
| `Shift + V` | Record a video, and stop |
| `L` | Scenes and timeline |
| `M` | Map MIDI |
| `T` | Tap the tempo |
| `P` | Show or fold the panel |
| `F` | Full screen |
| `1` `2` `3` | Example scenes |
| `?` | The list of shortcuts |

## What is in this repository

The product page and the compiled app, as GitHub Pages serves them. The source code is not published, and the files in `app/` are the output of the build. To report a problem, open an [issue](https://github.com/ntworm/inter-akt/issues) with the browser, the graphics card and what you did.

## License

[PolyForm Noncommercial 1.0.0](LICENSE). Personal, study and other noncommercial uses are free, and so is use by schools, charities and public institutions, as the license says.

**Commercial use needs the written permission of Gabriel Worm**: a paid show or exhibition, work for a client, or use inside a paid product or service. Ask through [ntworm.github.io](https://ntworm.github.io).

The example captures and the third-party code have terms of their own: see [NOTICE](NOTICE) and [app/THIRD-PARTY.txt](app/THIRD-PARTY.txt). Pátio is [SA3D_R&D_XP47](https://superspl.at/view?id=cdcec084) by Stéphane Agullo, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

© 2026 Gabriel Worm. Ableton and Live are trademarks of Ableton AG. INTER:AKT is an independent project, not affiliated with, endorsed by, or sponsored by Ableton AG.
