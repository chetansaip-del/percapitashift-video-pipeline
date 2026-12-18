#!/usr/bin/env python3
"""Flag AI-sounding wording in narration BEFORE the voice is generated.
Usage: python3 narration_check.py timeline.json | script.txt
Exit 0 = clean, 1 = findings. Own code; lexicon adapted from an MIT-licensed
source (see narration_lexicon.json)."""
import json, re, sys, os
here = os.path.dirname(os.path.abspath(__file__))
lex = json.load(open(os.path.join(here, "narration_lexicon.json"), encoding="utf-8"))

def lines_from(path):
    raw = open(path, encoding="utf-8").read()
    if path.endswith(".json"):
        t = json.loads(raw)
        out = []
        for s in t["shots"]:
            for x in s.get("texts", []):
                out.append((s["id"], x))
        return out
    return [("txt", l) for l in raw.splitlines() if l.strip()]

def check(items):
    found = []
    for sid, line in items:
        low = line.lower()
        for cp in lex["invisible"]:
            parts = [int(p.replace("U+", ""), 16) for p in cp.split("-")]
            lo, hi = parts[0], parts[-1]
            if any(lo <= ord(c) <= hi for c in line):
                found.append((sid, line, "invisible character " + cp))
        for ch, nm in (("\u2014", "em dash"), ("\u2013", "en dash")):
            if ch in line:
                found.append((sid, line, nm + " (reads oddly in TTS, rewrite the sentence)"))
        for w in lex["words"] + lex["phrases"]:
            if w and re.search(r"(?<![a-z])" + re.escape(w.lower()) + r"(?![a-z])", low):
                found.append((sid, line, "stock word/phrase: " + w))
        for s in lex["structures"]:
            if re.search(s["regex"], line):
                found.append((sid, line, s["name"] + " - " + s["fix"]))
    # structures that span lines: three short items in a row is fine; check line-joined too
    joined = " ".join(l for _, l in items)
    for s in lex["structures"]:
        if s["id"] in ("triad", "not-just", "not-only", "isnt-about") and re.search(s["regex"], joined):
            if not any(s["name"] in f[2] for f in found):
                found.append(("all", joined[:60] + "...", s["name"] + " - " + s["fix"]))
    return found

if __name__ == "__main__":
    f = check(lines_from(sys.argv[1]))
    for sid, line, why in f:
        print(f"[{sid}] {line!r}: {why}")
    print("narration check:", "clean" if not f else f"{len(f)} finding(s)")
    sys.exit(1 if f else 0)
