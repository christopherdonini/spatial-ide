VERDICT: PASS WITH NOTES — item 39 and item 110 at 98d1c1c24, the narrow gate; item 39 equals the approved text yes; item 110's paragraph equals the ruling's yes; other lines main's yes; the new sentence true yes; "a few others" still true yes; both comment sentences true yes (item 39's is badly worded, D1); posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 1, blocking 0
cut/known-limitations-item-39-colour-by @ 98d1c1c24d3cc592407b9cb10f6d7d827bca2bed

- **Correctness:** none. **Evidence:** none.
- **Documentation:** D1, in item 39's source comment only. Fix it before the merge. It needs no re-gate and no word from the human.

**1. The text, by my own script: PASS**
- Item 39 is the approved draft's fence: 834 bytes, sha256 aa5edf61…8179cf, as the draft gives. Without the new sentence it is main's line.
- Item 110's paragraph is 1134 bytes at main (09a2097e…e1aa34) and 1055 at the head (3059fc9b…66540d), both as ruled. The ruling's Old stands once in main's paragraph, and Old to New gives the head's.
- Git counts 4 lines added and 4 removed, in KNOWN-LIMITATIONS.md alone. Both files have 688 lines when split. The four are item 39, its comment, item 110's paragraph and its comment.
- There are 94 numbered items and no number stands twice. The list of numbers is main's.

**2. Item 39's new sentence: TRUE**
- **The refill:** the Colour by effect in `App.tsx` issues with `{ keepCamera: true }`. That reaches `reissueUnrestricted`, which calls `resetFitForNewGeneration`, and this sets `lastQueriedRef` to null.
- **The change of size:** `onResize` calls `viewportAfterResize`, which answers `none` when `lastQueried` is null. Only `onViewShown` is told, and it sends no request.
- **What ends it:** only `reportViewport` sets `lastQueriedRef` again. Its callers are a pan or zoom, a fit that reports (Zoom to layer among them), a growth after an earlier report, and the dev-only view seam.
- **A map still waiting to fit:** that fit does not report, so the value stays null.
- **No second reset:** on this arm the refill has no `throttled` outcome, so no retry clears a later pan.
- **Not a counter-case:** if the map grows while the refill's load still runs, the load's clean end plans the view then shown. The load asks there, not the change of size. The form of open-first-look-fills-fit-view already reads item 39's exception as holding in that case.
- **Dev-only:** the baseline arm's binding ignores the option and does not clear `lastQueriedRef`. The comment already excludes that arm.

**3. "And in a few others": TRUE.** Two cases remain that item 39 does not name:
- **Recover of a project's record:** `handleRecovered` with `next === null` issues without `keepCamera`. `resetFitForNewGeneration` clears `lastQueriedRef` and `hasAutoFitRef`. If nothing matches, no batch with an extent comes, so `pushTileBatch` never fits. A larger map then asks for nothing.
- **Smaller, then larger:** the user pans while the first look runs and there is no tile frame yet. The box is reported, but `onCameraChange` answers `no-frame`, so it is not planned. The map is made smaller, and the look's end plans the smaller view. Growing back is `within`, so nothing is asked.

**4. The two comment sentences: the facts hold; one is badly worded**
- **Item 110's: true.** Both cases match check 3 and the reviewer's narrow read. They are marked "read and not run", and ADV-2026-12-24-22 item 3 is the right id. "Named above" resolves to a case earlier in the same comment.
- **Item 39's:** the id, the date and the path are right, and the file exists. The wording is D1.
- Every other byte of both comments is main's: each is main's comment plus one insertion before its end mark.

**D1 (Documentation).** There are two defects:
- The added sentence says that the sentence "is the approval". A sentence is not an approval; it is the human's by the approval. The draft says the advisor wrote it.
- The insertion makes older words of the same comment wrong. The comment says "its third and fourth sentences are the human's own wording of 2026-10-11". The fourth is now the Colour by sentence, approved on 2026-12-24, and Zoom to layer is the fifth.

The pair below changes only the sentence this piece added, so main's bytes stay as the form requires. The old words are the custodian's, not the human's.

Old, 180 bytes, found once:
```
The sentence on a new Colour by column is the approval of ADV-2026-12-24-02 by the human, 2026-12-24 (state/directives/2026-12-24-the-humans-message-adv-2026-12-24-02-approved.md).
```
New, 419 bytes, found nowhere today:
```
The item's fourth sentence, on a new Colour by column, was drafted by the advisor and is the human's by the approval of ADV-2026-12-24-02, 2026-12-24 (state/directives/2026-12-24-the-humans-message-adv-2026-12-24-02-approved.md). It stands between the two sentences of 2026-10-11, which this comment calls the third and the fourth and which are now the third and the fifth. It too describes the candidate residency arm.
```
Clause check:
- "fourth", "third and the fifth": counted by script after the bold title.
- "drafted by the advisor", "the human's by the approval": the draft and the filed approval say so.
- "candidate residency arm": check 2.

No pair on item 39's own text, so nothing goes to the human.

**Not a finding.** Item 110's comment still says "Items 39 and 64 are not touched." Those are main's bytes and speak of the larger window's piece, which did not touch them.

**5. Posture.** The only changed file is KNOWN-LIMITATIONS.md.
- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, or `capabilities/`: changes nothing.

**Scripts.** All are in D:/wt-data/kl39-gate-1224/r. This one, s-05-short.mjs, repeats check 1 in short form. It exited 0, and every comparison printed `true` or the values above:
```
import { execFileSync as x } from "node:child_process";
import { createHash } from "node:crypto";
const g = (...a) => x("git", ["-C", "D:/wt/kl39-1224", ...a], { maxBuffer: 1e9 }).toString();
const M = "2b025fd5f8099ee463084bbc71ff5d0cdb8eaa27", H = "98d1c1c24d3cc592407b9cb10f6d7d827bca2bed";
const id = (s) => Buffer.byteLength(s) + " " + createHash("sha256").update(s).digest("hex");
const rd = (r) => g("show", r + ":KNOWN-LIMITATIONS.md").split("\n");
const at = (l, n) => l.findIndex((s) => s.startsWith(n + ". "));
const m = rd(M), h = rd(H);
const f = g("show", H + ":" + g("ls-files", "state/consults/2026-12-24-advisor-draft-adv-2026-12-24-02*").trim()).split("```\n")[1].slice(0, -1);
console.log(g("diff", "--numstat", M, H).trim(), "| lines", m.length, h.length);
console.log("changed at", h.flatMap((s, i) => (s === m[i] ? [] : [i - at(h, s.length && i > 600 ? 110 : 39)])).join(" "), "(from 39 39 110 110)");
console.log("39 is the fence", h[at(h, 39)] === f, id(f));
console.log("110 main", id(m[at(m, 110) + 1]), "head", id(h[at(h, 110) + 1]));
for (const i of [at(h, 39) + 1, at(h, 110) + 3]) console.log("comment = main's + one insertion", h[i].startsWith(m[i].slice(0, -3)) && h[i].endsWith("-->"));
const n = h.filter((s) => /^\d+\. /.test(s)).map((s) => parseInt(s));
console.log("items", n.length, "distinct", new Set(n).size);
```

**Files read**
- The form, the draft, the approval, ADV-2026-12-24-22, items 13 to 16 of ADV-2026-12-24-21, and the reviewer's narrow read.
- Search hits only in two frontends forms (open-first-look-fills-fit-view and the-line-reads-the-view-shown), and Amendments 4 to 6 of the resize form.
- `viewportBbox.ts` whole; the relevant parts of `candidateArmSession.ts` (it is in `residency/`, not `canvas/`), `WorkingCanvas.tsx`, `App.tsx` and `debounce.ts`.
- I did not open docs/09, ADR-019 or ADR-020. (a) to (c) rest on the list of changed files.

**Departures**
- **One check of mine printed DIFFERS.** s-01-compare.mjs took the four-space indent off item 110's line, so it got 1130 and 1051 bytes instead of 1134 and 1055, with other hashes. I left it as it ran. s-02-paragraph.mjs hashes the whole line and prints EQUAL for both.
- **Five of my six scripts are not reproduced here,** to stay under the 10,000 characters: s-01, s-02, s-03 (ordinals), s-04 (an earlier wording of the pair, not used) and s-06 (the pair).
- Several command outputs were long. None was cut by the tool, and I opened no saved copy.

REPORT PATH: state/consults/gates/2026-12-24-known-limitations-item-39-gains-the-colour-by-sentence-reviewer.md

No call was refused.

---

*Filed by the custodian as it arrived, (8529 bytes, sha256 f64f1ba2b61416fe2cfa90304ad09be1f7f7c607204b6bafe7bcbda7b785ee69). The one finding, D1, is closed at 27f0f090d: the custodian's script put the reviewer's pair in, the old text found once, and no other byte of the file changed.*
