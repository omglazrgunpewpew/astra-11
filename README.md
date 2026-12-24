# ASTRA XI — Interactive WebGL 2 Kerr Black Hole Raytracer

A single self-contained ~300KB HTML file (WebGL 2, zero external libraries, textures, or audio files) built over 11 iterations with GPT-6.3 Astra, plus a lightweight ~82KB mobile edition (ASTRA II Mobile).

## Live Demos
- **Desktop (ASTRA XI — full Kerr & Schwarzschild):** https://userpx1.github.io/astra-11/
- **Mobile (ASTRA II Mobile — lightweight touch edition):** https://userpx1.github.io/astra-11/mobile/

## Highlights
- Real-time Kerr and Schwarzschild geodesic integration (4th-order RK4 in Mino time, gravitational redshift/Doppler beaming, Einstein ring)
- Volumetric 3D accretion plasma, procedural basalt coastline with ocean reflections, low-orbit volcanic planet, and procedural Web Audio soundtrack
- Automatic resolution scaling enabled by default (plus a Performance mode in settings)
## Native 60 (Temporal)

In the desktop viewer, open Settings and choose Native 60 (temporal) under Resolution. This keeps the scene at native dimensions and targets smooth playback. It rotates the sky samples through six or nine groups of native pixels, reuses recent rays and staggers the lighting updates. The opaque planet interior can retain pixels for two extra frames. Thin moving strands may look softer, and large camera changes trigger a more expensive refresh. Choose Native for the original rendering. Pausing and saving a still use the full detail path.
