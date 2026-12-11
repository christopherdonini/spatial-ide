*The reviewer's confirming read 4 of ADV-2026-12-06-09 item 4 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-09-the-humans-six-platform-reports-of-2026-12-06-five-read-and-placed-the-sixth-read-later.md`), reading only, on E1 and the word older of section 1 of the independent review filed as `state/drafts/2026-12-06-platform-independent-review-pr-373-and-pr-368.md`, at the head of PR 373, a second save is announced, 478d2222b947a9d73a23de238bc3d785ec96ce89, in its own checkout. Its report goes to the advisor, who rules what becomes a correction; it proposes no fix. Its dispatch is noted at 2026-12-06T02:33:52Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T02:37:50Z (date -u, the hold note), with the harness's two-space indent removed (11490 bytes, sha256 a9b0d5effa612fbe93530ad8ac4bd42afe8522fa92a69ab077140ae145812cc3); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T02:33:46.813Z to 2026-12-06T02:37:07.995Z, the model claude-opus-5-5 only (41 records); tool_use items Bash 42, Read 2 as the script counts them over the records (the completion notice gave 22 tool uses; the counts here are twice that, the report lists 21 numbered command groups); 21 Bash calls had the main checkout as their starting folder, the shell default; the facts script does not show their commands, and the report says every Bash call began with a cd to its own checkout or its folder. No call refused. It is a read for the advisor, not a gate verdict.*

---

CONFIRMING READ 478d2222: TRUE E1, older (of a newer refusal or session ended, at the form's §1 and OPEN-A6); FALSE older (of a notice raised between two saves); NOT ESTABLISHED none

Reviewed: cut/a-second-save-is-announced @ 478d2222b947a9d73a23de238bc3d785ec96ce89. HEAD matched and the porcelain was empty. The three ref/ files matched SIZES.txt in byte size and sha256.

## Check 1

### E1: the key on the session-ended root has no test

The lead (paraphrase): the diff keys the session-ended root, but no test checks that key. If that key alone is deleted, CV-K1, A-A1 and E-A1 stay green.

**E1: TRUE at 478d2222, by reading.** I did not run the mutation. A run of it would turn this reading into an observation.

The lines that show it:
- **The key was added by this diff.** In `frontends/shell/src/conditions/ConditionView.tsx`, function `ConditionView`, three-dot diff f64fac32...478d2222. Verbatim from the diff: `+    return <div key={condition.id} className="canvas-session-ended">{shown.kind === "refusal" ? <RefusalBlock refusal={shown.refusal} /> : shown.text}</div>;` The diff also adds the same key on the `canvas-refusal` root.
- **The key does matter in the product.** The strip renders one ConditionView with no key of its own. Verbatim from `frontends/shell/src/App.tsx`, the `"attention.top"` slot: `"attention.top": attention && <ConditionView condition={attention.top} place="strip" onDismiss={dismissCondition} />,`
- **CV-K1 never renders the session-ended route.** In `ConditionView.test.tsx`, test "CV-K1: …":
  - its kept-element half renders `conditionOn("stream-terminal", 1)`, then `conditionOn("stream-terminal", 2)`;
  - its new-element half renders two `replaceBatch` conditions on `route: "save-notice"`;
  - both routes render through the `canvas-refusal` root.
- **No identity check covers session ended.**
  - Under `frontends/shell/src`, `isConnected` is asserted only in CV-K1 (`held.isConnected`) and in A-A1 in `App.conditions.test.tsx` (`held!.isConnected`). A-A1 holds `.attention-strip .save-notice`.
  - E-A1 in `e2e/conditions.mjs`, step 1b, holds `page.$(".attention-strip .save-notice")`.
  - Every `.canvas-session-ended` assertion is a presence, count, class or refusal-code check. That holds in `App.conditions.test.tsx`, `App.lateResult.test.tsx`, `ConditionView.test.tsx`, `ProblemsTab.test.tsx` and the e2e suites. None compares one element with another.
- **The markup tests cannot see a key.** A key renders no DOM attribute, so C-R1's `innerHTML` equality is unaffected. Form §4, "Kept green with no edit", says the same: "C-R1 in `ConditionView.test.tsx` (a key renders no attribute)".
- **Neither mutation shows the session-ended key matters.**
  - M-A1, verbatim from the form at main, §4 Mutations:
```
- **M-A1:** the key removed from the `canvas-refusal` root. Fails CV-K1 (new element) and A-A1 (not connected).
```
  - M-A2 is applied "on both roots" (the OBSERVED AT comment in `ConditionView.test.tsx`). It fails only at the kept-element half, which renders stream-terminal, so it does not show the session-ended key matters either.
- **My own log.** pc-01, at D:/wt-data/pr373-confirm-1206/pc-01-e1-and-older-greps.txt, sha256 7470e4c5d86606d4f4676451f72b1a943d57499b43181810adaa929311d2fbdb.

Does the form declare it? **No.**
- §2.1 puts the key on both roots, the session-ended `div` included. OPEN-A4 rules option (i), "Every route through ConditionView".
- §0.4's H1 names "CV-K1, both halves" as its discriminator. Both halves exercise only the `canvas-refusal` root.
- §1 "May claim" claims only a save's line in the strip, which is the `canvas-refusal` root. So no §1 claim rests on the untested key.
- I found no amendment (1 to 17), KNOWN-LIMITATIONS item or test row that names the session-ended key as untested. A grep of the form for "session-ended" or "session ended" finds only §0.1, §2.1 and Amendment 9's run narrative.
- The doc comment in `ConditionView.tsx` ("Each returned root is keyed by the condition's id, on every route…") is true of the code. What is missing is evidence, not truth.

Class: **Evidence.**

### "older": the form's word for the condition that hides a save's line

The lead (paraphrase): §1 and §9c say an "older" condition keeps a save's line from the strip's top. The review says a newer refusal does the same, and so does a notice raised between two saves.

The code that orders the strip:
- `frontends/shell/src/conditions/conditions.ts`, `ordered`, verbatim: `return [...list].sort((a, b) => a.urgency - b.urgency || a.seq - b.seq);`
- `attentionOf` puts `sorted[0]` at the top. App computes `attention = attentionOf(visibleConditions)`.
- The urgencies, from the declarations in `conditions.ts`:
  - session-ended: 1;
  - canvas-ceiling, stream-terminal and viewport-refusal: 2;
  - record-notice, save-notice and reopen-notice: 3.
- In `raise`, each new id takes `seq: state.nextSeq`, and `nextSeq` only goes up. `replaceBatch` ends the route's conditions, then raises each line through `raise`. So every save's line gets a new, larger `seq`.

**older, of a newer refusal: TRUE.** A refusal (urgency 2) or session ended (urgency 1) sorts above a save line (urgency 3) whatever the two `seq` values are. Age plays no part.
- Form §1, "May not claim", verbatim: "- that a save's line shows in the strip when an older condition holds the top (ADV-2026-11-26-25 item 6; §9c);"
- OPEN-A6's title, verbatim: "**OPEN-A6: a save under an older condition** (§0.1, Order)."
- For urgency 1 and 2, both describe the case by an age that the order does not read.
- Ordinary use reaches it. C-E2 step 2 in `e2e/conditions.mjs` raises session ended after the saves, and records "the top is session ended…" with S-3 at 2. The save lines are then rows in Problems.
- §9c does not state anything untrue. Its word qualifies "notice", verbatim: "while an older notice holds the strip's top, a save's line shows only in Problems, with no alert role (§0.1, Order)". Notices are the urgency-3 routes, and for them "older" is exact. But §9c leaves out refusals and session ended.
- The form already states the exact rule in §0.1, "Order", verbatim: "A save's first line is therefore the strip's top only when no condition of a lower urgency number, and none of urgency 3 raised earlier, stands for the open."
- Whose words? §1's line and OPEN-A6's title are the form's own text. Whether ADV-2026-11-26-25 item 6 itself says "older" is not established: the ruling is not in this checkout (a `git grep` at the head finds it cited only in `saveProject.ts` and its test) and not in ref/.
- Class: **Documentation** (form text; not shipped or operator-visible; a grep of the diff's added lines for "older" finds none).

**older, of a notice raised between two saves: FALSE.**
- Such a notice (urgency 3) is raised after the first save and before the second. Its `seq` is therefore smaller than the second save's newly raised line, so it is older than the line it hides.
- The tie-break `a.seq - b.seq` puts it on top. That is exactly the case the form's word describes.
- The review is right that such a notice takes the top from the second save's line. It is wrong that "older" is untrue of it.
- §0.1 "Order" names this case ("none of urgency 3 raised earlier"), and so does §9c ("an older notice").

## Check 2: checked, no finding

- **Changed tests table, and "No assertion is removed."** Neither true lead touches them. E1 is a missing test, not a changed or removed one. Their claim that `isConnected` appears in only two tests matches my grep under `src`. E-A1 in `e2e/conditions.mjs` also uses it, on a `.save-notice`.
- **Block-on-sight paragraph.** Neither true lead makes me doubt it.
  - One thing I saw and did not resolve: the review counts "nine files" in the piece's own diff. The three-dot diff f64fac32...478d2222 lists ten, including `e2e/conditions-baseline.mjs`. That file probably comes from merging PR A's head (Amendment 11), but I did not check that, and it lies outside both leads.

## Findings beyond the leads

- **Evidence (a facet of E1).** The form's §0.4 H1 says the key goes on "ConditionView's returned root", and names "CV-K1, both halves" as the discriminator. M-A2 is applied "on both roots". The tests behind both exercise only the `canvas-refusal` root (`ConditionView.test.tsx`, CV-K1 and its two RECORDED MUTATION/OBSERVED AT comments). The form therefore records the hypothesis as discriminated for both roots when it was discriminated for one.

## Files read, with the part read

- D:/wt-data/pr373-confirm-1206/ref/SIZES.txt, whole.
- ref/ADV-2026-12-06-09.md, whole.
- ref/platform-review-pr-373-and-pr-368-as-filed.md, whole (head and section 1 read closely; section 2 not acted on).
- ref/pr373-form-at-main.md, in parts:
  - the heading list;
  - §0 (0.1 to 0.5), §1, §2 (2.1 to 2.7), §4, §5, §8 and §9c;
  - §9b, from OPEN-A3's cost line through OPEN-A8;
  - a grep across the whole form, Amendments 1 to 17 included, for session-ended, session ended, both roots, two roots, every route, older and newer.
- At 478d2222:
  - `frontends/shell/src/conditions/ConditionView.tsx`, whole.
  - `frontends/shell/src/conditions/ConditionView.test.tsx`, whole.
  - `frontends/shell/src/App.conditions.test.tsx`: A-A1 and the end of C-A6 before it.
  - `frontends/shell/e2e/conditions.mjs`: steps 1, 1b, 2 and 3.
  - `frontends/shell/src/admission/RefusalBlock.tsx`, whole.
  - `frontends/shell/src/conditions/conditions.ts`:
    - the route declarations;
    - `raise` from its generation check;
    - `conditionsReducer`, `visibleFor`, `ordered` and `attentionOf`.
  - `frontends/shell/src/App.tsx`: the `attention` line and the `"attention.top"` slot.
  - Greps across `frontends/shell/src` and `frontends/shell/e2e` for:
    - ConditionView;
    - isConnected;
    - canvas-session-ended;
    - identity assertions.
  - The three-dot diff of `ConditionView.tsx`, the diff stat, and the diff's added lines grepped for "older".

## Commands run, with exit codes

1. HEAD, porcelain, listing of the folder and ref/, `cat SIZES.txt`: 0
2. stat and sha256sum of the three ref files, `cat` of ADV-2026-12-06-09.md: 0
3. `cat -n ConditionView.tsx`: 0
4. `wc` and `cat -n ConditionView.test.tsx`: 0
5. grep for ConditionView callers; grep -l for canvas-session-ended or isConnected: 0
6. grep isConnected; grep canvas-session-ended: 0
7. sed of A-A1 and of conditions.mjs steps 1 to 3: 0
8. `cat RefusalBlock.tsx`; grep for identity assertions: 0
9. grep of the form's headings: 0
10. sed of form §1, §4 and §9c: 0
11. `git diff` three-dot of ConditionView.tsx; `git merge-base`: 0
12. sed of form §0 and §2: 0
13. grep of the form for session-ended and older: 0
14. grep of urgency in conditions.ts; sed of `raise` through `attentionOf`: 0
15. `ls state/directives | grep 2026-11-26`: no output, exit 1 (no match)
16. `grep -rl ADV-2026-11-26-25 --include=*.md`: no output, exit 0 printed (the exit code of the trailing `head`)
17. `git grep -l ADV-2026-11-26-25` at 478d2222: 0
18. grep of App.tsx for attention; sed of the strip slot: 0
19. sed of form §5, §8 and §9b (OPEN-A3 to A8): 0
20. `git diff --stat` three-dot; grep of the added lines for "older": exit 1 (no match)
21. wrote pc-01-e1-and-older-greps.txt (checked absent first) and took its sha256: 0

REPORT PATH: state/consults/gates/2026-12-06-a-second-save-is-announced-confirming-read-of-the-platform-review-at-478d2222-reviewer.md

No call was refused.
