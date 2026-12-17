# Original preview score

[Download the 24-bit stereo WAV](../assets/audio/polymarket-beat.wav) · [Tempo, RMS and sync tables](sync-report.md)

This F minor composition and its effects were synthesized for the Polymarket preview with Python, NumPy and SciPy. The only timing input from the reference was the supplied list of onset times. No recordings, samples, vocals, reference audio or earlier mixes went into this score. No third-party sample licence is required.

Each pitched kick sweeps from 120 to 45 Hz. Its sub channel closes within 240 ms, or 290 ms for the final impact. The continuous bass oscillator has been removed. The ducked pad moves through F minor, A♭, B♭ minor, E♭, F minor in first inversion and C major before the F minor resolution. The pad, delayed arpeggio and effects pass through a sixth-order 120 Hz high-pass filter. Subdivisions stretch as the tempo drops from 150 to 85 BPM. A scratch at 1.57 s, pop at 1.77 s and thud at 1.99 s accent the draw and phone. The riser resolves into the 5.75 s impact. A noise whoosh follows the reveal through 6.20 s. Only the decay continues after the hit.

The 4.71 s cue was attenuated with smooth gain ramps on the original 48 kHz stereo WAV. Only the affected AAC packets were replaced to preserve the approved audio elsewhere. Measurements use FFmpeg loudnorm on each delivered file.

|File|Integrated LUFS|True peak dBTP|Range LU|
|---|---:|---:|---:|
|PCM WAV|−14.31|−3.21|5.50|
|Decoded AAC in MP4|−14.31|−3.08|5.50|
