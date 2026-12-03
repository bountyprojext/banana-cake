# BUILD REPORT — One Pound, One Perfect Banana Cake

- Bounty: `u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5`
- Title: One Pound, One Perfect Banana Cake
- Category: Growth, free entry, winner-takes-all $2 (1st place only)
- Deadline: Thu 3 Dec 2026 21:00 WIB (14:00 UTC)
- Kit: downloaded fresh 3 Dec 2026, `~/workspace/goals/menang-bounty-make-fun/bounties/banana-cake/kit/`
- Repo dir: `~/workspace/goals/menang-bounty-make-fun/bounties/banana-cake/repo/`
- Note: this is a RECIPE bounty, not a one-line joke — the program writes a
  complete banana cake recipe (1–1000 chars) to `/output/entry.txt`.

## Chosen entry (912 characters, 6 lines)

```
One-Pound Banana Cake
Makes one 9in loaf. Oven 180°C (fan 160°C). Grease and line the tin.
You need 1 lb (454g) each: plain flour, soft butter, caster sugar, eggs (about 8), very ripe bananas (about 4, skins black).
Cream butter and sugar 3 min till pale and fluffy. Beat in eggs one at a time, then mashed bananas, 1 tsp vanilla and 1 tbsp honey. Fold in flour, 1 tsp baking soda and a pinch of salt — stop the moment no flour shows. Bake 55–60 min, until a skewer comes out clean and the top is deep gold and springs back. Cool 10 min in the tin, then on a rack. Slice thick: the crumb is soft, buttery and damp, smelling of toffee and banana.
Variations: fold in 100g dark choc chips and walnuts; or stir in 1 tsp cinnamon and top with a brown-sugar crunch.
Tips: black bananas only — yellow ones carry no flavour; never overmix, or the crumb turns tough; keep the oven shut for the first 40 min, or it sinks.
```

Judge-criteria coverage (per competition.yaml, in order):
1. Completeness — 1 lb (454g) each of flour, butter, sugar, eggs, very ripe
   bananas; mixing + baking steps with times and temperatures. ✓
2. Beginner clarity — pan (9in loaf), oven temp, ordered steps, doneness
   signs (skewer clean, top springs back), timings. ✓
3. Delicious to imagine — "soft, buttery and damp, smelling of toffee and
   banana", "deep gold", "slice thick". ✓
4. Two variations, genuinely different — choc-chip + walnut fold-in vs
   cinnamon + brown-sugar crunch top. ✓
5. Three fail-proof tips — moist crumb (never overmix), even rise (oven
   shut 40 min), banana flavour (black bananas only), each with a reason. ✓

## Candidates considered (10 drafted, full texts in /tmp/banana-candidates.txt)

Chosen entry is a merge of the strongest drafts, built to use the 1000-char
budget for completeness + sensory detail while keeping beginner clarity.

### Rejected runners-up

1. **C9 (1028 chars)** — the most complete and sensory draft (sifted flour,
   "soft, golden crumb that smells of caramel and banana"), but 28 chars
   OVER the 1000-char gate, so it could never be judged. Rejected on the
   gate alone; its best phrasing was folded into the chosen entry.
2. **C5 (821 chars)** — best beginner structure ("Makes one 9in loaf",
   numbered-feel steps, doneness signs), but weaker on deliciousness: only
   one short sensory clause ("golden, moist crumb that smells of toffee
   and banana") and plainer variations. Its structure became the chosen
   entry's skeleton; the honey, "slice thick", and "deep gold" sensory
   lines were added on top.
3. **C4 (810 chars)** — strong sensory opening (honey, "burnished gold",
   caramel lid variation) but uses self-raising flour instead of plain
   flour + baking soda, which muddies the classic pound-cake method, and
   its second variation (banana-sugar topping) is less distinct from the
   base than the cinnamon crunch. Rejected for method clarity; its honey
   and caramel-lid ideas were adapted into the chosen entry.

## Files

- `main.ts` — deterministic Node 22 program, no network, no dependencies.
  Writes the exact 912-char recipe to `/output/entry.txt` (with a
  1–1000 char self-check) and creates `/output` if needed.
- `package.json` — `{"type":"module"}` so Node runs main.ts cleanly as ESM.
- `LICENSE` — MIT (SPDX-License-Identifier: MIT).
- `README.md` — entry description and run instructions.
- `.makefun/owner.json` — `{"wallet":"7ZpexZWkFZV4jwicRDNddTH6KXankEgL5bEH2Rpw3gN2"}`.

## Verification

- `node main.ts` run twice: writes `/output/entry.txt`, exactly 912 chars,
  byte-identical to the chosen draft, no trailing newline, no warnings.
- Kit check (`node cli/makefun.mjs check --kit . --repo <repo> --worktree`,
  3 Dec 2026 16:02 WIB): **4 passed, 1 failed, 14 skipped, 5 at submission**
  - PASS: competition_open, snapshot (5 files, 3,590 bytes), license_osi
    (MIT, OSI-approved), entrypoint (main.ts at root, node22 accepted).
  - FAIL: transcripts_present only — no transcripts uploaded; this is the
    parent's step (bundle + submit), as briefed.
  - At submission (expected, need a pushed public repo): repo_public,
    repo_owner (owner.json present in repo), repo_created_after_open,
    commit_in_repo, duplicate_snapshot.
- grade-local: not run — kit check states "there is no local grade of this
  competition, the server grades every entry", so no local grade exists for
  program/v1 here.

## Remaining for parent (not done by builder)

- Bundle transcripts, create public GitHub repo under bountyprojext (created
  after 2026-12-02T14:00Z), push, submit before 21:00 WIB 3 Dec 2026.
- No anchor/rung/house text from the kit was copied; the recipe is original.
