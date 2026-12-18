#!/usr/bin/env python3
"""Chapters from our own timeline (exact shot times), validated against YouTube's rules.
Rules (from YouTube and the MIT-licensed yt-chapters tool): first entry 00:00, at least 3 entries, each at least 10 s.
Usage: python3 make_chapters.py timeline.json "Title 1|Title 2|..." [group]  where group = shot ids per chapter e.g. "open,s2,s3;s4,s5;kf;s7"
Titles are YOUR words (3-5 words each). Prints a block to paste under the video."""
import json, sys
tl = json.load(open(sys.argv[1])); titles = sys.argv[2].split("|"); groups = [g.split(",") for g in sys.argv[3].split(";")]
S = {s["id"]: s for s in tl["shots"]}
assert len(titles) == len(groups), "one title per group"
mm = lambda t: f"{int(t)//60}:{int(t)%60:02d}"
starts = [S[g[0]]["start"] if i else 0.0 for i, g in enumerate(groups)]
ends = starts[1:] + [tl["total"]]
bad = [i for i, (s, e) in enumerate(zip(starts, ends)) if e - s < 10]
ok = len(groups) >= 3 and starts[0] == 0 and not bad
for s, t in zip(starts, titles): print(f"{mm(s)} {t}")
print("" if ok else f"\nINVALID: need 3+ chapters, 00:00 first, 10 s minimum each (too short: {bad})")
