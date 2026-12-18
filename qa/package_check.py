#!/usr/bin/env python3
"""Title + thumbnail check for Per Capita Shift. Adapted in part from title.py in
Jakeschincariol/youtube-agent-skill (MIT licence, (c) Jake Schincariol), with our own rules.
Usage: python3 package_check.py --title "..." --thumb "THREE WORDS"   or   titles.txt (one per line)
Findings are warnings for a human decision, not hard failures."""
import re, sys, os, json
DESK, MOB, HARD = 60, 40, 100
VAGUE = {"amazing","incredible","insane","crazy","huge","massive","ultimate","best","powerful","secret","epic","shocking","unbelievable"}
STOP = {"the","a","an","of","for","to","in","on","and","or","is","are","with","your","you","my","i","this","that","it","how","what","why"}
W = lambda t: re.findall(r"[a-z0-9']+", t.lower())
def check(title, thumb=None):
    t = title.strip(); n = len(t); warn = []; ok = []
    if n > HARD: warn.append(f"{n} chars: over YouTube's {HARD} limit")
    elif n > DESK: warn.append(f"{n} chars: desktop search cuts near {DESK}")
    else: ok.append(f"{n} chars, inside desktop cut")
    if n > MOB: warn.append(f'mobile feed shows about "{t[:MOB].rsplit(" ",1)[0]}..." - the subject must survive this cut')
    caps = [w for w in t.split() if len(w) > 2 and w.isupper()]
    if len(caps) > 2: warn.append(f"{len(caps)} all-caps words (max 2)")
    v = sorted({w for w in W(t) if w in VAGUE})
    if v: warn.append(f"vague words: {', '.join(v)}; use a figure, name or date")
    if not re.search(r"\d", t) and not t.endswith("?"): warn.append("no number or question; fine only if the title names a clear subject")
    if not [w for w in W(t)[:3] if w not in STOP]: warn.append("first three words are filler")
    if re.search(r"\b(in|from|by) \d{4}\b", t) is None and "20" in t and not re.search(r"\d{4}", t): pass
    if thumb:
        shared = (set(W(t)) - STOP) & (set(W(thumb)) - STOP)
        if shared: warn.append(f"thumbnail repeats title words ({', '.join(sorted(shared))}); allowed only if deliberate, say so")
        else: ok.append("thumbnail and title carry different words")
        if len(W(thumb)) > 3: warn.append(f"{len(W(thumb))} thumbnail words (max 3 at feed size)")
    return {"title": t, "chars": n, "warnings": warn, "ok": ok}
if __name__ == "__main__":
    a = sys.argv[1:]; thumb = a[a.index("--thumb")+1] if "--thumb" in a else None
    rows = [check(a[a.index("--title")+1], thumb)] if "--title" in a else [check(l, thumb) for l in open(a[0]).read().splitlines() if l.strip()]
    for r in rows:
        print(f'\n"{r["title"]}"  ({r["chars"]} chars)')
        for w in r["warnings"]: print("  WARN", w)
        for o in r["ok"]: print("  ok  ", o)
