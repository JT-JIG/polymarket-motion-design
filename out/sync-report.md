# Preview QA

The splash starts at 0.000 s. Frame numbers start at zero. The 16 scene changes and four internal accents cover all 20 cues. The checklist ticks, blue fill, number roll and spec labels animate within their scenes. Each of the 17 compositions appears once. Every listed cue was checked against the encoded keyframes. Maximum deviation is half a frame.

|Scene or accent|Target (s)|Frame|Actual (s)|Error (frames)|
|---|---:|---:|---:|---:|
|Filled type|0.17|5|0.167|-0.10|
|Pill row|0.39|12|0.400|+0.30|
|Word row|0.58|17|0.567|-0.40|
|Category list|0.80|24|0.800|+0.00|
|Checklist|1.06|32|1.067|+0.20|
|Check accents|1.22|37|1.233|+0.40|
|Icon trio|1.39|42|1.400|+0.30|
|Draw-on|1.57|47|1.567|-0.10|
|Blue fill|1.77|53|1.767|-0.10|
|X profile|1.99|60|2.000|+0.30|
|Chat|2.23|67|2.233|+0.10|
|Probability|2.50|75|2.500|+0.00|
|Number roll|2.79|84|2.800|+0.30|
|Tower|3.11|93|3.100|-0.30|
|Construction spec|3.45|104|3.467|+0.50|
|Spec labels|3.83|115|3.833|+0.10|
|Combos fan|4.25|128|4.267|+0.50|
|World markets|4.71|141|4.700|-0.30|
|Ticker|5.20|156|5.200|+0.00|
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
|0.00–1.00|0.190|0.190|
|1.00–2.50|0.249|0.249|
|2.50–3.83|0.304|0.304|
|3.83–4.25|0.202|0.202|
|4.25–4.45|0.100|0.100|
|4.71–5.20|0.240|0.240|
|5.20–5.75|0.185|0.185|
|5.75–5.85|0.429|0.428|
|6.00–6.10|0.127|0.127|
|6.90–7.00|0.042|0.042|

## Picture checks

The preview runs 7.000 s at 30 fps with 210 H.264 frames at 1280 × 720. Design coordinates refer to 1920 × 1080.

- [Contact sheet](preview-contact-sheet.png) labels show scene start times. The images show the compositions late in each scene. [Motion checks](motion-check.png) pair each start with its midpoint. All 17 pairs differ.
- [Overlap checks](review/ghost-check.png) show 0.0, 1.1, 2.1, 4.3, 5.3 s and the last frame in reading order. No second scene is visible. Every decoded frame was compared with its individual source render. The largest frame mean absolute RGB error was 2.05 levels out of 255.
- [Reference comparison](review/comparison.png) pairs corresponding phone, spec and checklist shots by composition. The retimed preview has different timestamps.
- Both phones use the upper-left corner crop at (620, 180) with a 1400 px device width. [Profile](review/phone.png) uses 18-x-profile-full.jpg at its original aspect ratio under the status and island. The right and bottom edges extend past frame. [Splash](review/splash.png) uses the same crop.
- [Spec](review/spec.png) · [Checklist](review/checklist.png) · [Combos](review/combos.png) · [Map](review/map.png) · [Ticker](review/ticker.png). The fan uses the central matchup and two outcome crops from 07-combos-live.jpg.
- [Reveal](review/name-reveal.png) starts on frame 173. A single horizontal mask opens over the official logo-white.svg for 450 ms. The 620 px SVG is centered at (960, 540) with nominal bounds (650, 482.83) to (1270, 597.17). The [last frame](review/ending.png) has a white-pixel box from (433, 323) to (847, 397), upper bounds exclusive, centered at (640, 360) in the preview. The threshold requires all three channels above 128 to exclude the glow.
- The loop cuts directly from the black lockup to the light splash. The change in brightness is visible. There is no transition frame or extra hold.

## Audio checks

The MP4 has one stereo AAC stream. The decoded track correlates 0.99992 with the solo [original WAV](../assets/audio/polymarket-beat.wav). The loudest rolling 100 ms begins at 5.7504 s. The quietest 50 ms block measures 0.039 RMS. The largest channel step across the loop boundary is 0.000673 full scale. [Source and loudness measurements](SOUND-SOURCE.md)
