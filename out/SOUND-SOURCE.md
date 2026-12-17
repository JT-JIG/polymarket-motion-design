# Original preview score

[Download the 24-bit stereo WAV](../assets/audio/polymarket-beat.wav) · [Tempo, RMS and sync tables](sync-report.md)

This F minor composition and its effects were synthesized for the Polymarket preview with Python, NumPy and SciPy. The only timing input from the reference was the supplied list of onset times. No recordings, samples, vocals, reference audio or earlier mixes went into this score. No third-party sample licence is required.

A 120-to-45 Hz kick ducks the F–A♭–C pad. A sub bass, delayed plucked arpeggio, synthesized reverb, hats and low percussion follow a slowing clock. Subdivisions stretch as the tempo drops from 150 to 85 BPM. A scratch at 1.57 s, pop at 1.77 s and thud at 1.99 s accent the draw and phone. The riser resolves into the 5.75 s impact. A noise whoosh follows the reveal through 6.20 s. Only the decay continues after the hit.

FFmpeg muxed silent picture with the new 48 kHz stereo WAV as the sole audio input. Measurements use FFmpeg loudnorm on each delivered file.

|File|Integrated LUFS|True peak dBTP|Range LU|
|---|---:|---:|---:|
|PCM WAV|−14.00|−2.29|4.60|
|Decoded AAC in MP4|−13.97|−2.06|4.60|
