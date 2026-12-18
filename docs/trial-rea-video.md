# Trial: rea-video 0.1.0 (separate from the video versions)
Run Dec 18 2026 in an isolated venv (/home/claude/trial, not linked into any skills folder), tools-only mode: --no-vlm --no-stems --no-ocr --no-asr. No model downloads, no network use beyond pip install. Subjects: minute 1 V12 and minute 2 v1.

Result
- Works offline, quick. Detects shot cuts, fades, camera-move type, BPM, voice segments, sound-effect hits and writes an HTML/markdown report.
- Shot length: minute 1 = 16 shots, mean 3.2 s, median 2.3 s. Minute 2 = 13 shots, mean 3.8 s, median 3.6 s (slower cutting, matches its lower pacing score).
- Its "how it was made" labels are WRONG for our videos in this mode (our code-rendered comic is called AI-generated or 3D render). It warns of this itself. Do not trust those labels.
- Useful for: benchmark videos (shot-length stats, transitions, camera moves) alongside bench/act.py.
- Not adopted into the pipeline. Optional later: run it on a benchmark video on request.
