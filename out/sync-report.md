# Preview QA

The splash starts at 0.000 s. Frame numbers start at zero. Splash settle, avatar fill and number roll are internal accents. The other 17 cues change scenes. The table shows Remotion timing. Maximum deviation is half a frame.

|Scene or accent|Target (s)|Frame|Actual (s)|Error (frames)|
|---|---:|---:|---:|---:|
|Splash settle|0.17|5|0.167|-0.10|
|Pill row|0.39|12|0.400|+0.30|
|Word row|0.58|17|0.567|-0.40|
|Checklist|0.80|24|0.800|+0.00|
|Combos|1.06|32|1.067|+0.20|
|Ticker|1.22|37|1.233|+0.40|
|Icon trio|1.39|42|1.400|+0.30|
|Draw-on|1.57|47|1.567|-0.10|
|Blue fill|1.77|53|1.767|-0.10|
|X profile|1.99|60|2.000|+0.30|
|Chat|2.23|67|2.233|+0.10|
|Probability|2.50|75|2.500|+0.00|
|Number roll|2.79|84|2.800|+0.30|
|Construction|3.11|93|3.100|-0.30|
|Tower|3.45|104|3.467|+0.50|
|Map|3.83|115|3.833|+0.10|
|Gradient|4.25|128|4.267|+0.50|
|Spec|4.71|141|4.700|-0.30|
|Category list|5.20|156|5.200|+0.00|
|End lockup|5.75|173|5.767|+0.50|

## Tempo and levels

The beat clock interpolates linearly between these BPM values. Cut accents follow the supplied cue list.

|Seconds|BPM|
|---|---|
|0–1|150 → 140|
|1–2.50|140 → 125|
|2.50–3.83|125 → 110|
|3.83–5.20|110 → 95|
|5.20–5.75|95 → 85|
|5.75–7|Final impact and decay, no further pulse|

Stereo RMS in linear full-scale units

|Window (s)|WAV|Decoded preview|
|---|---:|---:|
|0.00–1.00|0.173|0.173|
|1.00–2.50|0.232|0.232|
|2.50–3.83|0.286|0.286|
|3.83–4.25|0.116|0.115|
|4.25–4.45|0.106|0.106|
|4.71–5.20|0.166|0.166|
|4.78–4.88|0.280|0.280|
|5.20–5.75|0.082|0.082|
|5.75–5.85|0.459|0.460|
|6.00–6.10|0.057|0.057|
|6.90–7.00|0.000|0.000|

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
