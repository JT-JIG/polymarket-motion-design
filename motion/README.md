# Polymarket v9 preview

Install with Node 24 and npm ci in this directory. The render scripts expect Chromium at /usr/bin/chromium and FFmpeg on PATH. Override CHROME for other Chromium locations. The reference frames only appear in the review comparison.

## Proof renders

Run from motion/ after installing dependencies.

```bash
bash run test.jsx Proof ../out/tests/remotion.mp4
bash run shader.jsx Shader ../out/tests/three.mp4
cp node_modules/gsap/dist/gsap.min.js hf/
HYPERFRAMES_BROWSER_PATH=/usr/bin/chromium node_modules/.bin/hyperframes render hf --output "$PWD/../out/tests/hyperframes.mp4" --fps 30 --workers 1 --no-browser-gpu
```

The Three.js proof draws a full-screen shader plane in WebGL2 using Chromium software rendering. Remotion advances its time uniform and captures frames. The HyperFrames proof animates a GSAP wipe over live HTML.

## Preview

```bash
bash preview.sh
cd ..
python motion/review.py
```

The review script uses Pillow, NumPy, ffmpeg and ffprobe. The film uses 1920 × 1080 design coordinates and renders at two-thirds scale. Each Remotion Sequence owns a nonoverlapping frame interval. Animation is driven by frame number. FFmpeg muxes the existing original WAV as the only soundtrack.

The profile and matchup crops are copies of the supplied stills. The skyline is the previous generated tower image. The dot positions in dots.json come from Natural Earth 1:110m land polygons (public domain). design.json holds the supplied icon path and Inter Bold glyph outlines with on-curve points for the two construction words. Inter's licence is included under public/.
