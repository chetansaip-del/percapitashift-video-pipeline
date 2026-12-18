# Defect log (every defect found becomes a permanent rule)
- 2026-12-17 WD-001 v8: nurse holding pose. Baby bundle drawn over her torso, forearms wrap it like sausages, baby face under left elbow. Rule: hands must touch and support the held object from below at chest height; face never covered by a limb. Fix pending (v9).
- 2026-12-17 WD-001 v5-v7: puffy sleeves on the nurse. Rule: sleeve width <= 1.15x forearm width.
- 2026-12-17 WD-001 v7: title overlapped nurse head on final shot. Rule: no text over a character head or face.
- 2026-12-17 WD-001 v7: ghost (semi-transparent) characters from fade-in. Rule: characters fade only with the whole scene.
- 2026-12-17 WD-001 v7: 'orange on beige' number unreadable. Rule: every number on a photo-like background gets a dark backing pill.
- 2026-12-17 WD-001 renders: tiled corrupt frames at concurrency 2. Rule: render with --concurrency=1.
- 2026-12-17 WD-001 v9: nurse holding pose redrawn: upper arms behind bundle, forearms and hands under it, baby face visible above left forearm. Fixed.
- 2026-12-17 Added package_check.py and make_chapters.py (adapted rules from MIT-licensed Jakeschincariol/youtube-agent-skill, credited in file headers).
- 2026-12-17 v10 story-first comic rebuild built from a benchmark video (Kurzgesagt, South Korea). Lesson: a reference video beats adjectives. Sources saved in m3/saved_v10.

## V11 notes (18 Dec 2026)
- Badges must land on the spoken word (use anchors.py word times), not on phrase starts: V10 badges were up to ~1 s early.
- Whisper model host blocked in workspace; PocketSphinx (pip, bundled model) gives usable word times for known scripts.
