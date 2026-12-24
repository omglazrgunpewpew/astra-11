# ASTRA XI - Interactive WebGL 2 Kerr Black Hole Raytracer

A single self-contained ~1.7 MB HTML file (WebGL 2, zero external libraries, textures, or audio files) built over 11 iterations with GPT-6.3 Astra, plus a lightweight ~82KB mobile edition (ASTRA II Mobile).

## Live Demos
- **Desktop with Flight Mode (this version):** https://runtimeterror-dev.github.io/astra-11/
- **Desktop (ASTRA XI - full Kerr & Schwarzschild):** https://userpx1.github.io/astra-11/
- **Mobile (ASTRA II Mobile - lightweight touch edition):** https://userpx1.github.io/astra-11/mobile/

## Highlights
- Real-time Kerr and Schwarzschild geodesic integration (4th-order RK4 in Mino time, gravitational redshift/Doppler beaming, Einstein ring)
- Volumetric 3D accretion plasma, procedural basalt coastline with ocean reflections, low-orbit volcanic planet, and procedural Web Audio soundtrack
- Automatic resolution scaling enabled by default (plus a Performance mode in settings)
- **Flight Mode:** pilot a repulsor racer over the whole planet Nox, from the valley floor through the storm deck to low orbit and on to the black hole, without a cut
- **Into the Black Hole:** fly through the accretion disk, lose the craft part by part, cross the horizon and see the sky close behind you. No barrier, and one set of physics for picture and flight

## Flight Mode
Choose **Enter Flight Mode**, or press `Enter`, in any still view that offers it. The craft starts where that view was taken. It needs a keyboard and mouse.

The **Native 60** render scale keeps the main flight scene at the display's native resolution and reduces distant black hole sky refresh work and close gas sampling. Fine gas strands can merge, and distant sky updates can lag more during turns. It doesn't guarantee 60 FPS on every graphics card or display size. Automatic and Full keep their existing behavior.

| Action | Control |
| --- | --- |
| Accelerate, brake and reverse | `W` `S` |
| Steer | `A` `D`, or mouse |
| Aim the nose up or down | Mouse |
| Take off, climb | `Space` |
| Boost | `Shift` or left button |
| Drift (while steering), air brake, descend | `X` or right button |
| Roll | `Q` `E` |
| Cockpit view | `C` |
| Next course: Canyon Run, Coast Skim, Skyreach Ascent | `G` |
| Fly to a place, settings, exit | `Tab` or `Esc` |
| Back to the start | `R` |
| Sound, full screen, hide instruments, save a picture | `M` `F` `H` `P` |

`Ctrl` also descends in full screen in Chrome and Edge. Elsewhere it is ignored, because `Ctrl+W` would close the tab.

Boost drains while you use it, and then the engines have to cool. **Unlimited boost** in the pause menu switches both off, near the black hole too. It is off by default, and course times flown with it are kept apart from the others.

**One world.** Nox is a whole planet of 400 km radius. The valley, the volcanic coast of Last Light, the oceans, the storm deck, Low Orbit, and the black hole share one set of coordinates, so you can fly between them without a cut. Above 60 km you can also fly right round the planet, with one short fade on the way. The pause menu also flies you to the place of any still view but Portrait.

**How it works**
- The land is generated on the graphics card around the craft, in rings that get coarser with distance, from one eroded height map, 400 km square, that repeats around the planet. Collisions with the land read back the same heights that are drawn, and the arches are solid to within a metre or two of what you see.
- Rock, lava, water, clouds and sky are shaded with the still views' own formulas. Each pixel is lit once, however dense the mesh.
- The black hole is the same raytracer. Its picture is traced in strips over several frames and turned to follow the camera in between. Near the hole a second tracer takes over, which works from the place and the motion of your eye.
- Physics runs at a fixed 120 Hz, separate from the frame rate.
- The exposure is that of the still views. Only in deep shade, with little sky in the picture, does it open up.
- All sound is computed while you fly; nothing is a recording. The pause menu has a master volume and separate volumes for engine, surroundings, and music and ambience.
- The picture stays at full size while the graphics card can hold an even pace of 60 FPS or more with it: 60 on a 60 or 120 Hz screen, 72 at 144 Hz, 82 at 165 Hz. On an RTX 4070 Laptop that is so at 1920 × 1080. At 2560 × 1600 and 165 Hz the render scale drops to between 76 and 84 % low over the land and returns to full higher up. Close to the hole the craft and the instruments keep their full size, and only the gas of the disk is traced coarser. The screen says so each time. On battery the card is slower: there the same laptop held 69 FPS, at full size at 1920 × 1080 and at 68 % at 2560 × 1600. You can fix the scale and the frame rate in the pause menu.
- The first flight builds the shaders, which took about 26 seconds in a fresh browser on an RTX 4070 Laptop, and 38 on battery. The browser keeps them, and later flights start in about 6 seconds.
- Flight takes about 2.1 GB of graphics memory at 1920 × 1080 and 2.5 GB at 2560 × 1600, about three times what the still views need.

## Into the Black Hole
There is no barrier around the hole. Press `Tab` and choose **Black Hole**, or fly there by hand, and keep going: over the disk, through it, past the last way out, across the horizon and on to the end.

| Near the hole | Control |
| --- | --- |
| Engines off, free fall, and on again | `V` |
| Look back while held, at what comes off | `B` |
| After the end: another craft on Nox | `R` or `Enter` |

**The disk** is gas in motion. Fly with it, against it, across it or straight through it: what counts is your speed against the gas and how dense it is where you are. The strands you see are the strands that hit you. The plasma flares of the still views burn here too, at the same places, and the hull feels them.

**The craft** is made of 271 parts. Each has its own heat, coating, strength and hold, and tears off when it can take no more. It then flies on with the gas and the gravity, and makes the sound of its size and metal. The craft steers as well as what is left of it. Damage stays until you stand on Nox for a few seconds, or start again. Trips from the list start in clear space only: out of the gas you fly by hand.

**The way in.** The closer you are, the harder the engines have to work just to stay. The red line on the ladder at the right is the last way out, worked out from the engines you have left. The horizon is no surface and no cut. Your clock runs on, and from there every way leads inward. The far clock and your signal show what somebody far away would see.

**How it works**
- Picture, gravity, gas, tides and clocks belong to one hole, with the spin set in the still views, Schwarzschild included. At the usual time scale it has the mass of about 277,000 suns, so the tide at the horizon is still less than one g from end to end. It grows until it breaks the craft, deep inside.
- The craft moves through the curved space of a rotating hole (Kerr geometry, in coordinates that run on through the horizon) with engines of limited force. The last stable orbit, the dragging of space, the clocks and the point of no return follow from that. None of them is a trigger.
- Close to the hole the sky is traced from where your eye is and how it moves, in the same geometry and with the same disk as in the still views, with the shift and brightness of the light that belong to it.
- From the horizon to the end the craft's own clock counts about half a second at the usual spin. You see it in slow motion, and the instruments say how slow.
- What is simplified: the gas is a painted model on its orbits, not a simulation of magnetised plasma. How much the craft can take is invented, and so is its force. The map is about 350 times smaller than the clocks imply. Sound is what hull and cockpit would pass on. What happens behind the inner horizon is unknown, and the screen says so.
