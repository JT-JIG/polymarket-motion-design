
## Opening and level revision

[Four selected frames](review/v9.png) · [Side by side](review/comparison.png) · [All shots](preview-contact-sheet.png) · [Starts and midpoints](motion-check.png)

The Remotion preview uses 1920 × 1080 design coordinates, scaled to 1280 × 720. All 210 decoded frames have distinct hashes. The sequences cut directly with no overlapping intervals. The black ending cuts back to the light opening.

- [Opening](review/splash.png) uses a solid black fill on the outer contour of icon-black.svg at native proportions. The standalone Opening composition has no pill layer or loop crossfade. [Frame zero](frame_0.00.png) was decoded directly from the MP4. Its visible width starts at 90 design pixels. The 1150 px phone at (700,150) has a 1.09× camera crop to move its right edge beyond the frame and a 1.00–1.03 push. [Opening contact sheet](review/opening.png) shows all 12 splash frames and the cut to pills at frame 12 (0.400 s).
- Comparing decoded YUV frame hashes against 742586d, all 198 frames from 12 to 209 are unchanged in each preview. The AAC stream hashes are identical to the previous version.
- The [draw-on](review/landing.png) lands at (919,549). The [profile](review/phone.png) uses the original JPEG at native proportions. The device begins at (780,90) with a width of 1020 and scales to 104%. The image continues below the frame.
- [Construction](review/construction.png) uses filled Inter Bold glyphs with on-curve anchors and a 90 px blue mark.
- The [gradient](review/gradient.png) uses a Three.js shader with a moving blue midpoint and screen-space dithering. The black silhouette grows from 100 to 103 px.
- [Ending](review/name-reveal.png) uses a single masked 620 px official white SVG centered at (960,540). The last decoded white-pixel box is (433,323) to (846,397) with exclusive upper bounds, thresholding all channels above 128.

## Installed packages and proof clips

All three packages are installed under motion/node_modules. Versions are pinned in motion/package-lock.json. Each H.264 test is 640 × 360 at 30 fps. Frame counts were measured by FFprobe and distinct frames by decoding to frame hashes.

|Package|Version|Proof|Frames|Distinct|
|---|---|---|---:|---:|
|remotion and @remotion/cli|4.0.550|[Bouncing ball, 2 s](tests/remotion.mp4)|60|60|
|three|0.187.0|[WebGL shader captured with Remotion, 1 s](tests/three.mp4)|30|30|
|hyperframes|0.10.46|[HTML and GSAP wipe, 1.2 s](tests/hyperframes.mp4)|36|35|

HyperFrames ran independently for the test. The preview uses Remotion and Three.js with FFmpeg for audio muxing.

## Audio and tail spectrum

The hit at the 4.71 cue peaks over the 100 ms starting at 4.7843 s. Its decoded RMS changed from 0.412 to 0.280. The final hit remains at 0.460. Only the 4.740–4.990 s interval was gain-adjusted in the WAV. The decoded AAC matches the previous preview sample-for-sample outside 4.724–5.014 s, including the full ending.

The single AAC stream correlates 0.99994 with the [solo WAV](../assets/audio/polymarket-beat.wav). The loudest rolling 100 ms starts at 5.7504 s. The maximum sample step across the seven-second boundary is 0.000150 full scale. [Mix and loudness measurements](SOUND-SOURCE.md)

The decoded 6.50–7.00 s window measures 0.006649 stereo RMS. With a Hann window, amplitude correction and 2 Hz bins, the largest peak across both channels from 40 to 50 Hz is −111.87 dBFS. Across 20–100 Hz it is −103.78 dBFS. No persistent sub peak is evident.

|Time (s)|Stereo RMS|RMS dBFS|Largest 40–50 Hz bin, dBFS|
|---|---:|---:|---:|
|6.50–6.60|0.012259|−38.23|−88.16|
|6.60–6.70|0.007586|−42.40|−99.36|
|6.70–6.80|0.003575|−48.94|−118.10|
|6.80–6.90|0.000678|−63.38|−135.89|
|6.90–7.00|0.00000435|−107.24|−168.93|

The shorter windows use 10 Hz bins. The end now decays to near silence.
