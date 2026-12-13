# The advisor's ruling ADV-2026-12-12-11, under the human's delegation of 2026-11-13, not the human's words: PR 370's F1 at 16e91a5f fixed in the piece now, by the mark's own end rule at the tile requests; F2 rides with it; what the gates and the series then cover

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-12-11.md in the advisory folder, 6506 bytes, sha256 a4c9e26123305f7e22ef98cf1eb315f107af400a9db35dcadd07e3ab9fcaf10a, UTF-8, last modified at 2026-12-12T07:30:16Z by the file system. It was named by a session message received before 2026-12-12T07:30:30Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-12-11, to the custodian, 2026-12-12 (07:29Z). PR 370 at 16e91a5f885a354e3dc1f233d30b633d4196a44f: the reviewer's F1 is taken as it stands and is fixed in this piece now, by making the mark's own end rule hold at the tile requests; F2 rides with it; what the gates and the series then cover.

Read by me, at 16e91a5f: `handleRecovered` in the shell's `App.tsx`, whole, with the mark's state, `writeMark` and `endMarkIssued`, and the two places that call `endMarkIssued`; in `candidateArmSession.ts`, `reissueUnrestricted` whole, the first lines of `handleViewportChange` up to the plan, the first-look-failed status with its `frame` field, the lines where a later plan ends that status, and the place where a tile's stream is counted as issued; in `tileViewportStreamManager.ts`, `clearAll` whole and the no-frame return of `onCameraChange`. On main: row C5 of the reopen line's form (section 2.4) whole. On the branch: item 2's lines on the mark in Amendment 85. ADV-2026-12-11-28 item 5; ADV-2026-12-10-23 item 5; ADV-2026-12-12-05 item 3. Not read: the reviewer's narrow read and the architect's addendum, which are not filed yet, so everything said of them here rests on your account and I read both whole before the merge check; the rest of `onCameraChange`; any test.

1. **F1 is taken, and it blocks.** My own reading agrees with your account of it.
   - `reissueUnrestricted` records its filter before the untiled request and nothing takes it back on a refusal. `clearAll` leaves the grid frame. The next camera change plans tiles under the session's filter.
   - On a project's record (`next === null`) the session and its frame are the ones the open already had. So after a refused request for the recovered filter, a tile request can be issued under that filter while "Recovered, not applied to the map" stands, and nothing ends the line.
   - Row C5 of the reopen line's form gives the tile site as "not hooked: this site never carries a marked filter". That premise holds for a reopen, which starts with no frame. It does not hold for this arm, which this piece adds.
   - The finding is this piece's, not the merge's and not main's.

2. **The route: (a), a fix in PR 370 now, and the fix is the mark's end rule at the tile site.** Amendment 85 item 2 has the rule: "an issued map request that carries that filter" ends the mark. A tile request is a map request. So:
   - an issued tile request that carries the marked filter ends the mark, by `endMarkIssued`, with the same two tests it has today: the filter is the marked object, and the dataset is the mark's and the admitted one;
   - "issued" means what it means at the untiled site: the kernel admitted the request. A tile that is planned or queued, or whose request is refused, ends nothing;
   - the session tells App of it once at least for each generation, with the filter that request carried. The seam is the worker's to choose and the gates' to read.
   - **Nothing else changes.** Which requests go out, when, and under which filter stay as they are at 16e91a5f. The words of the line stay.

3. **The routes not taken, and why.**
   - Restoring the session's filter on a refusal changes what the camera's next plan asks for after any refused Apply, Clear or Colour by. That is main's behaviour, outside this piece.
   - Planning no tiles after a refused look, or under a marked filter, takes away the retry that the first-look-failed sentence offers where a frame exists.
   - The tile requests spent after a filter was refused for its own content leave the line true. They are not this finding's fix. If the reviewer's report holds them worth a node, propose it in the daily batch.
   - If the worker or a gate finds that the route of item 2 cannot be built without changing a request, it stops and comes to me.

4. **The amendment** (class 9 where it adds a path to the form's list) states: F1 with its places; row C5's premise and that it fails for this arm; the change of item 2; the paths; and the tests, each with a mutation and the failure expected:
   - a project's record recovered onto an open that has a frame, its request refused with `engine.connections_exhausted`, then a camera change whose tile request is issued: the not-applied line is gone and the Applied line shows that filter. Mutation: the tile site's report removed. Expected: the not-applied line still stands;
   - the same, with every tile request refused: the not-applied line stands. Mutation: the report moved from the issue to the plan. Expected: the line gone;
   - an issued tile request that carries another filter object, or comes for a dataset no longer admitted, ends nothing.
   The reopen line's form is not amended. The amendment names its row C5 and says what is hooked now.

5. **The doc comments** on the mark in `App.tsx` that say a map request carrying the filter ends it become true by the fix. Any comment in the changed places that says the tile site is not hooked, or that only the untiled outcome ends the mark, is brought to the code in the same commit.

6. **F2 rides in the same round** as a words commit of its own: the New as the reviewer's report has it, checked by your script against the report. No re-gate for it (the human's rule of 2026-10-11 item 2).

7. **The gates.** After the worker's commits, both gates give a verdict and a row on that change alone (ADV-2026-12-10-23 item 5), each with the three posture sentences at the new head. The reviewer says in so many words that F1 is closed, and answers the question of ADV-2026-12-11-28 item 5 again. The architect says whether a reopen can ever reach the tile site with a frame; the fix covers that case too if it can.

8. **Then the series,** as the reviewer's item 6 has it: every suite, the shell's vitest and type check, and the host crate's tests run, at the head the gates passed. Clippy is as ADV-2026-12-12-05 item 3 has it for the export piece: not a check of this piece; it is run, what it gives is recorded, and an error on a line this piece adds comes to me as a finding.

9. **The walkthrough's row P1 standing twice** is main's. It goes to the daily batch with the two headings' places; it does not hold PR 370.

10. **The retry (PR 405) stays behind** and takes the fix when it takes main in.

11. **Reserved: nothing,** while both gates say the posture changes nothing. A gate that finds a change, or cannot say there is none, sends the piece to the human (ADV-2026-11-26-21 item 4).
