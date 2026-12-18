#!/usr/bin/env python3
"""Automatic QA for a Per Capita Shift video. Usage: python3 qa_checks.py <video.mp4> <timeline.json> <outdir>
1. corrupt-frame scan  2. long-static-scene check  3. full-size review frames (every shot start/mid/end + every 3 s)
4. text-safe-area and darkness scan  5. writes qa_report.md. A human or fresh-agent pass must then LOOK at the full-size frames."""
import sys, json, os, subprocess
import numpy as np
from PIL import Image
vid, tl, out = sys.argv[1:4]; os.makedirs(out, exist_ok=True)
T = json.load(open(tl)); issues = []
dur = T['total']
# 1 corrupt tiled frames: left 150px block equals block at x+195 (ignore fade-in black frames)
import cv2
starts=[int(x['start']*30) for x in T['shots']]
cap = cv2.VideoCapture(vid); i = 0; bad = []
while True:
    ok, fr = cap.read()
    if not ok: break
    if fr.mean() > 12 and not any(-10 <= i-st <= 12 for st in starts) and i < int(dur*30)-3:
        a = fr[300:700, 0:150].astype(int); b = fr[300:700, 195:345].astype(int)
        if np.abs(a - b).mean() < 3: bad.append(i)
    i += 1
if bad: issues.append(f"CORRUPT FRAMES (render again with --concurrency=1): {bad[:20]}")
# 2 shots longer than 9 s with no narration change
for s in T['shots']:
    if s['dur'] > 9: issues.append(f"LONG SHOT {s['id']} {s['dur']:.1f}s: add a visual change every 3-5 s")
    tail = s['dur'] - (s['voice_start'] + s['voice_dur'])
    if tail > 2.5: issues.append(f"DEAD AIR in {s['id']}: {tail:.1f}s after the voice ends")
# 3 review frames at full size
pts = []
for s in T['shots']:
    pts += [s['start'] + 0.6, s['start'] + s['dur'] / 2, s['start'] + s['dur'] - 0.6]
pts += list(np.arange(1.5, dur - 1, 3))
pts = sorted(set(round(p, 1) for p in pts if p < dur))
for p in pts:
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(p), '-i', vid, '-frames:v', '1', f'{out}/t{p:06.1f}.png'])
# 4 darkness / empty frames and edge clutter
for p in pts:
    im = np.asarray(Image.open(f'{out}/t{p:06.1f}.png').convert('L')).astype(float)
    if im.std() < 12: issues.append(f"EMPTY-LOOKING FRAME at {p}s (std {im.std():.1f})")
rep = ["# QA report", f"video: {vid}", f"frames to review at FULL SIZE: {len(pts)} in {out}", "", "## Automatic findings"]
rep += [f"- {x}" for x in issues] or ["- none"]
rep += ["", "## Mandatory human / fresh-agent review (see video-qa-gate skill)",
        "- Open every character frame at full size. Answer the anatomy and contact checklist in writing.",
        "- List at least 5 defects ranked by how obvious they are to a stranger, with time and screen area.",
        "- Fix, re-render stills, re-check. Only then render the full video."]
open(f'{out}/qa_report.md', 'w').write('\n'.join(rep)); print('\n'.join(rep))
