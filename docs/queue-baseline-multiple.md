# Plan: rank proof videos by a baseline multiple (NOT applied yet, needs approval)

Idea adapted from the swipe-file approach in Jake Schincariol's MIT-licensed instagram-agent-skill: raw views are not evidence; views divided by the channel's own typical views are.

## Change
- Evidence tab: add columns "Channel median views (last 10 long videos)" and "Multiple" = Views / Median. Fill the median from the channel page during the refresh (same visit that reads views and subscribers).
- Proof rule stays: at least one verified long video at or above the minimum views. A second condition is added as a score input, not a gate.
- Trend score: replace part of "proof velocity" with a capped multiple (cap about 10x) so one huge channel's average video no longer outranks a small channel's real breakout.
- Weights live in Config; no hard-coded numbers.

## Open choices for Sai
1. Weight of the multiple versus raw views (suggest 40/60 at first).
2. Cap value.
3. Videos from channels with fewer than 10 long videos: use subscribers as the fallback baseline and flag it.

## Not changed until approved
Live Sheets artifact, Queue ranks, refresh skill, emails.
