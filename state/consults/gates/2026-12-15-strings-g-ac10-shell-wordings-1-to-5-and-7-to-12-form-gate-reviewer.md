# The strings piece G-AC10, the shell part (wordings 1 to 4 and 7 to 12): the reviewer's form gate at 861d8efe: PASS WITH NOTES

*Filed by the custodian. The reviewer's report (Opus), the form gate of the full form (`governance/forms/frontends/G-AC10-SHELL-WORDINGS-1-TO-4-AND-7-TO-12-PREREGISTRATION.md`, committed at 861d8efee5f249e5898cad9e56e1adc4753c741d; ADV-2026-12-15-07 item 21: the reviewer alone), read in a detached checkout at b62afede63528d4601301d8539610a79fd69a303, where main had changed the custodian's records and taken PR 421's merge since the form. By the facts script its first call was at 2026-12-15T11:24:22.574Z and its last at 2026-12-15T11:37:15.555Z, on claude-opus-5-5 alone, its calls Bash 173, Read 10, SubagentHandback 1. The 79 calls the script lists under the main checkout are listed by the working folder alone; the script lists none that names it. Received before 2026-12-15T11:38:16Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (17693 bytes, sha256 69a4ed347b5fef9fe56e6c2e61c92cf8651db252f98ddf14b4d0a431df46ad39). Findings 1 and 2 (class 3 words) and finding 3 (a reading of §8 item 9) go to the advisor before any amendment or code; findings 4 and 5 are for the build brief.*

---

VERDICT: PASS WITH NOTES — the G-AC10 shell form (wordings 1 to 4 and 7 to 12) at form commit 861d8efe, read in checkout b62afede (main @ b62afede63528d4601301d8539610a79fd69a303), has no Correctness or Evidence finding. Its two untrue or incomplete record sentences are words only; findings: 5, of which before code: 1; to the advisor: 1

Reviewed: main @ b62afede63528d4601301d8539610a79fd69a303. The form is governance/forms/frontends/G-AC10-SHELL-WORDINGS-1-TO-4-AND-7-TO-12-PREREGISTRATION.md, as committed at 861d8efee5f249e5898cad9e56e1adc4753c741d. All scripts and outputs are in D:/wt-data/gac10s-formgate-1215/rv. Every script returned rc=0.

CHECK 1 — each Old against main (r-01-head.txt, r-03-olds.mjs/.out, r-23-readcommit.out)
- HEAD is b62afede. The only non-record change since 861d8efe is PR 421's ten files.
  - None of the ten is among §7's thirteen files, and none holds an Old.
  - The one that holds a §2.5 text is MANUAL-WALKTHROUGH.md. PR 421 changed its lines 1886 and 2001 only, so Part AC and row AC10 are untouched.
- Between the form's read commit c06f2f50 (header) and b62afede, these paths are unchanged (r-23: empty diff):
  - §7's thirteen files;
  - App.tsx and streaming/;
  - kernel/src and engine/src/watch.rs.
- Every Old is present exactly once, at the place §0.2, §2.2 and §2.3 give:
  - FeatureTab.tsx lines 57, 58, 63, 64, 66, 72 and 111;
  - values.ts lines 30, 31 and 48;
  - decodeBatch.ts lines 76, 77, 86, 87 and 129;
  - HoverReadoutView.tsx lines 39, 43 and 78 to 80;
  - HoverReadoutView.test.tsx line 113;
  - e2e/attributes.mjs line 52;
  - the test spans in FeatureTab.test.tsx (lines 224, 227, 247, 250, 255), HoverReadoutView.test.tsx line 184, App.lateResult.test.tsx line 625, App.attributes.test.tsx lines 202 and 216, TableTab.test.tsx line 139 and decodeBatch.test.ts line 433.
- The header anchor "(ADV-2026-12-06-06 item 3)." is found once.

CHECK 2 — each New against block iii (r-02-news.mjs/.out)
- Each New's span equals its line in state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md byte for byte.
  - The AC10 preamble equals line 56.
  - New 3's fence equals line 62 after "3. ".
- Code points above U+007F:
  - New 2: two U+2019.
  - New 8: three U+2026, the slot marks.
  - None in any other New or in the preamble. Wording 7's source line holds a U+2014, but outside its span.
- What the §4.4 byte check would catch:
  - It catches a one-byte difference in the six plain literals (1, 2, 4, 7, 11, 12) and in every test or e2e literal.
  - It does not read the product templates of 3, 8, 9 and 10, where slots are interpolated. Those rest on the tests' whole-string assertions (see F4).
  - It does not cover the comments; r-18 covers those at this gate only.
  - It reads raw source, so a `\u2019` escape written in source would show as a false mismatch. That fails safe, but it would be noise.

CHECK 3 — what the piece does not carry (r-24-notcarried.mjs/.out)
- No span of wordings 5, 6 or 13 to 20 appears in the form, whole or by its first 40 bytes.
- §7 names neither App.tsx nor console/surfaceRegistry.ts.
- §8 item 3 blocks any change to 5, 6 or 13 to 20.
- §2.4 and §8 item 4 keep these unchanged:
  - UnexpectedEncodingError's placeholder;
  - TableTab's own NOT_HELD_TEXT and CUT_TEXT;
  - every condition and routing.

CHECK 4 — §2.1 clause by clause against the code (r-04-notheld.out, r-09-sessionend.out, r-10-App.tsx.txt, r-11-kernel.out, r-12-skp.rs.txt, r-13-endgen.out, r-14-watch.rs.txt)
Every clause is true at b62afede.
- Projection and NULL:
  - The projection bound is 32 (projection.ts ATTRIBUTE_PROJECTION_MAX). `projectionFor` returns null when nothing is projectable, and `projectionSummary` counts as left out the columns that are neither geometry nor identity.
  - `isReadableAttributeType` refuses HALF floats; the engine's `admit_attribute_type` never emits Float16.
  - `readRow` gives null only for a null block, and "not-held" for a not-held block or `kept: "match"`. `displayValue` maps null to the marker.
  - `copyAttributes` throws on a name or field mismatch, and on type at line 129.
- Session end:
  - In the kernel, the sink's Admitted arm passes `reason_of_signal`'s value to `end_generation`. CoverageLost reaches it only from the watch sink; `SkpHost::end_generation` and `end_session_if_source_changed` pass ObservedChange.
  - On the wire, EndReason is closed: observed-change or coverage-lost (protocol/skp/src/v0/commands.rs).
  - In the shell, skp/events.ts refuses any other reason, and `sessionEndReasonOf` maps everything but engine.source_changed to coverage-lost.
  - The end clears tiles: `endCandidateSession` calls `clearAllTiles`, and the manager's `endSession` calls `clearResidency`.
- "When the watch raises it, the app stops monitoring" holds. `watch_thread` raises once, the `fired` flag suppresses any further signal, and the thread returns.
- Facts only, no words proposed. This is not ordinary use, and it does not make a clause untrue under §31 c: if the session-ended event is lost because SESSION_END_EVENT_QUEUE_BOUND (64, try_send) is full, and the Table's route ends the session first, the map is cleared only at its next refusal. It needs a full 64-slot event queue at one instant. Name it in the source comment of 11 if the advisor wants it recorded.

CHECK 5 — the comments of §2.2 and §2.3; the item 20 text (r-18-item20.mjs/.out, r-30-s8.out)
- Each comment New holds the ruling's item 20 text, "the human's own wording at their sitting (AC10; approved with ADV-2026-12-06-14 item 4)", byte for byte and exactly once.
- Every clause of the architect's comment words is true against the code. No §31 replacement words are owed.
- decodeBatch.ts doc New keeps "It states the shell's own fact only." after the item 20 text. That sentence is true: the message of 8 and 9 states only the shell's own decode fact. Its standing under §8 item 9 is F3.

CHECK 6 — §2.5, §0.3, and places holding an Old (r-05-grep.sh/.out, r-15-rows.out, r-19-walkthrough.txt, r-20-m4form.txt, r-26-formspans.out, r-27-s03.out, r-28-s03.out, r-29-d2.out)
- The fragment grep finds no Old outside the named places except walkthrough row AC10. That matches the span check at 861d8efe, whose OUTSIDE entries are only row AC10's pieces of 3 and 12. The other "lost coverage" hits are other strings:
  - engine error.rs;
  - formatRefusal;
  - the kernel;
  - RECORDED MUTATION comments, which stay.
- §2.5's stays are true after the change:
  - walkthrough rows AC2, AC10 and AC12;
  - AC3, AC5 and AC6, which name other strings;
  - KNOWN-LIMITATIONS item 51.
- The milestone-4 form's last amendment (30) quotes no AC10 string.
- §2.5 does not read KNOWN-LIMITATIONS items 57 and 58. Both stay true; item 58's comment pin at e0a4810d is historical.
- §0.3's list of places changed is incomplete (F2).

CHECK 7 — §7 (r-23-readcommit.out, r-24-notcarried.out)
- §7 lists 13 files, a ceiling of 140 lines over 14 files, and an estimate of about 108.
- Each file holds a change §2 or §4.2 declares, and no needed file is missing.
- The estimate is plausible against the Old spans counted in check 1.

CHECK 8 — §4: mutations, test names, proposed names, §4.5 (r-06-e2e.out, r-07-e2e-readme.txt, r-08-attributes-mjs.txt, r-16-testnames.sh/.out, r-17-moretests.out)
- Every test the form names as existing exists.
  - PA-U3b and "readRow refuses…" are absent and marked proposed.
  - No test scans placeholders or the aria-label.
- Each mutation M-1 to M-12 can turn its named assertion red.
- §4.5:
  - The suite command `npm run e2e:attributes` is right (package.json line 39, README entry lines 800 to 810).
  - Its sentence on PA-E3 is untrue (F1).
- The audit-log and log-folder lines follow ADV-2026-12-13-28 items 1 and 3.

CHECK 9 — §5 and §8 (r-30-s8.out; form read whole)
- §5's invalidators 1 to 6 and D-1 to D-5 are each checkable. D-1's Table route is confirmed in code: a sink throw becomes SinkPoisoned (streaming/adapterWs.ts), and tableSource `terminal` shows the refusal.
- §8 items 1 to 12 can each be checked one by one at the build gate.
  - Item 12 carries Round 25 (c).
  - Item 11 carries the verbatim-quote rule.

CHECK 10 — the rulings, clause by clause
- ADV-2026-12-15-07:
  - Met: items 1, 3, 4 (as modified by -15-10), 6 (the shell's slots), 7, 13, 14, 17, 18, 19, 20, 21, 22, 23, 24 and 25.
  - Met as modified by -15-10: item 5. Wording 5 is held out.
  - The wire piece's alone: items 2, 8, 9, 10, 11, 12, 15 and 16, and item 6's bullet for 13 to 20.
- ADV-2026-12-15-10, items 1 to 3: met.
  - Wording 5 is held out and not carried.
  - The form may be committed.
  - 11 and 12 are found true; check 4 confirms.
  - Items 4 to 7 place other pieces and are not this form's.
- ADV-2026-12-12-08:
  - Items 1, 2 and 3: met.
  - Item 7: stated in the form.
  - Whether two pieces are in work at this moment: cannot say.
- ADV-2026-12-06-40:
  - Items 1, 5 and 6: met.
  - Item 3, "the form names each place": met through §0.2, §2.2, §2.3 and §4.2, though not in §0.3's own list (F2).
- ADV-2026-12-06-14:
  - Item 4, the wordings go in as typed and an untrue clause comes back to the human: met.
  - Item 6, main pieces go in ahead of held pieces: met.
- ADV-2026-12-06-01 item 9, the named clause checks: met. "its memory limit" and "at a time" are found true in check 4, and so are "The map was cleared" and "Reopen the dataset to continue", with the facts-only edge named there.
- ADV-2026-12-13-28, items 1 to 3: met in §4.5.

CHECK 11 — posture (docs/09, ADR-019 and ADR-020 Status and Context read; r-21-autonomy.txt, r-22-template.txt, r-25-paths.mjs/.out)
Posture (a) changes nothing: the piece changes shell strings, comments and tests only. It touches no grant, socket, origin, CSP or telemetry text that docs/09 covers.
Posture (b) changes nothing: no data-plane admission code, token, origin or ticket (ADR-019, ADR-020) is in §7, and the wire's EndReason is read, not changed.
Posture (c) changes nothing: no command, no `capabilities/` file and no Tauri config is in §7, and §8 item 4 blocks a command or capability change.

FINDINGS

F1. Documentation. Not before code; words only; class 3 proposed.
- Problem: §4.5 says both PA-E1 and PA-E3 compare with New 4. PA-E3 does not.
- Facts: in frontends/shell/e2e/attributes.mjs, NULL_MARKER is read only in PA-E1 (line 187). PA-E3 (lines 203 to 299) compares the zones read unfiltered with those read under `id = N`, and reads no marker.
- The Old is found once (r-26). Amendment text, whole:
  "Amendment <n> (class 3, a cite fix before any code; no result seen). §4.5: Old `Steps PA-E1 and PA-E3 compare the shown values with New 4 for a NULL.` New `Step PA-E1 compares the shown values with New 4 for a NULL; PA-E3 reads no NULL marker.` Proof: `frontends/shell/e2e/attributes.mjs` at b62afede, NULL_MARKER read only in step PA-E1."
- Under §31 d this is not the human's wording (it is the architect's form text). If the advisor reads this as a change of claim rather than of pointer, the class is the advisor's call.

F2. Documentation. Not before code; words only; class 3 proposed.
- Problem: §0.3's "Places it found that this form changes" omits three places. The 3155382e span check found them and §7 changes them: canvas/decodeBatch.ts, canvas/HoverReadoutView.tsx and canvas/decodeBatch.test.ts (r-29).
- The Old is found once (r-29). Amendment text, whole:
  "Amendment <n> (class 3, before any code; no result seen). §0.3: Old `Places it found that this form changes: `FeatureTab.tsx`, `FeatureTab.test.tsx`, `App.attributes.test.tsx`, `values.ts`, `TableTab.test.tsx`, `e2e/attributes.mjs`.` New `Places it found that this form changes: `FeatureTab.tsx`, `FeatureTab.test.tsx`, `App.attributes.test.tsx`, `values.ts`, `TableTab.test.tsx`, `e2e/attributes.mjs`, `canvas/decodeBatch.ts`, `canvas/HoverReadoutView.tsx`, `canvas/decodeBatch.test.ts`.`"
- Fact for the custodian: the consult also names attributes/values.test.ts, App.tsx and console/surfaceRegistry.ts. Neither §0.3 list names them. App.tsx and surfaceRegistry.ts are the held-out wordings' places (5 and 6), and values.test.ts is in §7. Whether §0.3 names them is not chosen here.

F3. Documentation. Before code, so that the build gate does not trip on the form's own words; words only; to the advisor.
- The tension: §8 item 9 blocks "A comment on whose words a string holds that says other than, or more than, the ruling's item 20 text" (r-30). §2.2's own decodeBatch.ts doc New, the form's text, follows item 20's text with "It states the shell's own fact only." That sentence is carried over from the Old, and it is true.
- Reading (i): item 9 limits the clause on whose words the string holds. The carried sentence states the message's content, so it is allowed.
- Reading (ii): item 9 limits the whole comment. The form's §2.2 New would then sit on its own §8 item 9.
- No reading is chosen here. The advisor rules before the worker writes the comment.

F4. Evidence-adjacent suggestion for the build brief. Not before code; no form change.
- Templates 3, 8, 9 and 10 sit outside the §4.4 byte check (check 2), so their bytes rest on the tests.
- vitest's `toThrow("…")` is a substring match: an added prefix or suffix on message 8, 9 or 10 would stay green. §8 item 7's "asserted … verbatim" is met best by equality on the caught message (`toBe`), or by an anchored regex.
- The build gate should read each assertion for this.

F5. Suggestion. Not before code; no form change.
- The FeatureTab.tsx header line that §2.2 adds goes after line 33, "(ADV-2026-12-06-06 item 3).", with line 34 the closing " */".
- With no blank " *" line before it, it joins the previous paragraph. A separating " *" line keeps it its own sentence of attribution.
- This is layout only; §8 item 9 is unaffected.

FILES READ (at b62afede unless noted)
- The form: read whole.
- Block iii, state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md: lines 56 to 80.
- Rulings:
  - ADV-2026-12-15-07: read whole.
  - ADV-2026-12-15-10: read whole.
  - The approved draft ADV-2026-12-06-14 (state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-…): read whole.
  - ADV-2026-12-12-08: items 1 to 8.
  - ADV-2026-12-06-40: items 1 to 7.
  - ADV-2026-12-06-01: item 9.
  - ADV-2026-12-13-28: items 1 to 3.
- Consult: the span check at 3155382e, in part (r-29).
- Shell source, frontends/shell/src/:
  - FeatureTab.tsx, attributes/values.ts and attributes/projection.ts.
  - canvas/decodeBatch.ts and canvas/HoverReadoutView.tsx.
  - table/TableTab.tsx and table/tableSource.ts.
  - streaming/adapterWs.ts and streaming/liveTicketSet.ts.
  - skp/events.ts.
  - candidateArmSession.ts and viewportStreamManager.ts.
  - residency/residencyArm.ts.
  - App.tsx, in part (r-10).
- Shell tests, frontends/shell/src/:
  - feature/FeatureTab.test.tsx and canvas/HoverReadoutView.test.tsx.
  - App.lateResult.test.tsx and App.attributes.test.tsx.
  - table/TableTab.test.tsx, canvas/decodeBatch.test.ts and attributes/values.test.ts.
  - testUtils/attributeBatchIpc.ts.
- Shell e2e and tooling, frontends/shell/:
  - e2e/attributes.mjs.
  - e2e/README.md, lines 800 to 810.
  - package.json, the script lines.
  - e2e/citationIntegrity.test.mjs, its header.
- Kernel, engine and protocol:
  - kernel/src/skp.rs (r-12), in part.
  - kernel/src/lib.rs, in part.
  - engine/src/watch.rs (r-14).
  - engine/src/attributes.rs, in part.
  - protocol/skp/src/v0/commands.rs, EndReason.
- Governance and docs:
  - frontends/shell/KNOWN-LIMITATIONS.md: items 51, 57 and 58.
  - frontends/shell/MANUAL-WALKTHROUGH.md: Part AC (r-19).
  - governance/forms/frontends/SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md: in part (r-20).
  - docs/09: read whole.
  - ADR-019 and ADR-020: Status, and the head of Context.
  - governance/AUTONOMY.md: §21 to §21c and §31 (r-21).
  - docs/PREREGISTRATION-TEMPLATE.md: the full form and the Round 25 additions (r-22).
  - scripts/plan/verify-test-claims.mjs: its header.

NOT READ, WITH WHY
- These are cited by the form; none was needed for a check, because the form is the gated text and its words were checked against the code and the rulings directly:
  - the architect draft state/drafts/2026-12-15-g-ac10-wordings-and-kernel-refusals-architect-draft.md;
  - the human's message of ADV-2026-12-06-32 (state/directives/2026-12-06-the-humans-message-adv-2026-12-06-32-…);
  - the draft ADV-2026-12-15-11 and the writer's stop on wording 5;
  - console/surfaceRegistry.ts and canvas/limits.ts.
- Gate log and PLAN.yaml: not read; no check needed them.
- r-25 reports two backticked globs in the form, governance/CUSTODIAN-QUEUE.* and state/**, as "MISSING". They are patterns, not paths; every real path the form names exists.
- Every path the brief gave was present, and no needed path was missing.

DEPARTURES FROM THE BRIEF
- (1) The r-23 command began with `cd D:/wt-data/gac10s-formgate-1215/rv &&`, against LIMITS' "no cd". It read only, and wrote only r-23-readcommit.out in my folder.
- (2) Several read-only `git -C … show` reads printed to the console instead of to a file in my folder. They read docs/09, the ADR-019 and ADR-020 heads, commands.rs EndReason, package.json, the citationIntegrity and verify-test-claims headers, and a grep of skp.rs and lib.rs impl lines. These were reads, not checks; each result used is stated above.
- No other departure. No git write, checkout, install, build, test or app was run.

REPORT PATH: state/consults/gates/2026-12-15-strings-g-ac10-shell-wordings-1-to-5-and-7-to-12-form-gate-reviewer.md
No call was refused.
