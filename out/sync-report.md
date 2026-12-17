# Preview QA

The splash starts at 0.000 s. Frame numbers start at zero. Blue fill and number roll are internal accents, giving 19 distinct compositions. Every listed cue was checked against the encoded keyframes. Maximum deviation is half a frame.

|Scene or accent|Target (s)|Frame|Actual (s)|Error (frames)|
|---|---:|---:|---:|---:|
|Filled type|0.17|5|0.167|-0.10|
|Pill row|0.39|12|0.400|+0.30|
|Construction|0.58|17|0.567|-0.40|
|Category list|0.80|24|0.800|+0.00|
|Word row|1.06|32|1.067|+0.20|
|Leaderboard|1.22|37|1.233|+0.40|
|Icon trio|1.39|42|1.400|+0.30|
|Draw-on|1.57|47|1.567|-0.10|
|Blue fill|1.77|53|1.767|-0.10|
|X profile|1.99|60|2.000|+0.30|
|Chat|2.23|67|2.233|+0.10|
|Probability|2.50|75|2.500|+0.00|
|Number roll|2.79|84|2.800|+0.30|
|Tower|3.11|93|3.100|-0.30|
|App icon grid|3.45|104|3.467|+0.50|
|Spec card|3.83|115|3.833|+0.10|
|Combos fan|4.25|128|4.267|+0.50|
|World markets|4.71|141|4.700|-0.30|
|Ticker|5.20|156|5.200|+0.00|
|End lockup|5.75|173|5.767|+0.50|

## Picture and audio checks

The 1280×720 preview contains 210 frames at 30 fps, exactly 7.00 seconds. The design canvas is 1920×1080. The ending uses assets/logo-white.svg as one fixed 620 px wide asset centered at (960, 540). The 450 ms cubic ease-out mask starts at the mark edge on frame 173. The official gap, baseline and cap height are intrinsic to the SVG. Final decoded bounds excluding glow at RGB values above 128 are [433, 323, 847, 397), centered at (640, 360). No motto appears. All 173 preceding frames and the complete compressed audio stream match the previous preview.

Each frame belongs to a single composition. All 210 decoded frames were compared to the single-scene renders. No double exposures were found. The four frames in review/ghost-check.png are 0.0, 1.1, 2.1 and 5.3 seconds. The desktop and verification card are absent. The ticker uses the supplied copy and fixed example prices, with no network feed.

The profile retains 18-x-profile-full.jpg as supplied, scaled and scrolled within the phone. The prior tower, map, draw-on and profile shots use the previous source frames. The single complete matchup in 07-combos-live.jpg fills the center card. The side cards show its two team and price crops. The 1.06 and 2.23 cues carry the word row and chat respectively, making room for the locked draw-on and X profile.

The new original stereo beat measures −14.01 LUFS, −2.05 dBTP and 5.0 LU LRA in the MP4. No reference audio is present. The final bass hit starts at 5.750 seconds. The video cuts from the held lockup back to the opening splash, with the soundtrack decaying to the seam. Decoded boundary sample difference is below 0.006 full scale.
