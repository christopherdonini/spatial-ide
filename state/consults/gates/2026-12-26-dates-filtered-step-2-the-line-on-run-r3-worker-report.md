THE LINE ON RUN R3: PUBLISHED fe04b8eb164a9462cb5e3603ab21e2bf3b38c1f1; both texts as ruled yes; nothing else changed yes; code lines changed 0; cites 0, test-claims 0, verify-mutation 0; size 1844 lines in 13 files; floors held yes

**Commit:** fe04b8eb164a9462cb5e3603ab21e2bf3b38c1f1, "docs: dates filtered: item 112 says what run R3 showed, and its source comment [dates-filtered-a-filter-compares-a-date-column-with-a-written-date]". Parent dc967c0245412152812fbaeac0fa642d693dd9d0. The remote head equals the local head; status empty. Pull request 499 not touched. Nothing built or tested.

**Write (w-04-write.log):** before 416793 bytes, sha256 6054503ca3780369b288c85066b8702b936ef8835cf78977b1b1563c15330cbe, as expected; after 417835 bytes, sha256 a0f51a9312d83a4cb6b6e38b587a47ea2dd9e94fc6f318432dfcf7aafb9a8f46, as expected.

**Checks before the commit (w-05-check.log), every one yes, ALL: holds:**
- only KNOWN-LIMITATIONS.md changed; 2 lines out, 2 in, one hunk at lines 688-689, inside item 112 (from line 683; item 113 begins at line 691)
- new first line equals 10-line.txt (2123 bytes, sha256 d26bd6cca87e22c9c8b0d5ebafadfb1882131954d1adec2fcc2f176071aaab55) and the paper's "The line as proposed" fence
- old first line equals the "The line as it stands" fence (1517 bytes, sha256 11129ab1fb72ca3112a5fb0919e212135f39c7b4780ecbe3acb1d66b8c14d726)
- the comment's new line is the old with a space and 20-comment-add.txt before the closing mark (taken as space plus the mark), nothing else; the added text equals the paper's last fence (435 bytes); old and new comment lines match expected.json
- each new text stands once; git diff --check HEAD exit 0

**At that commit:**
- verify-cites rc 0: PASS over 6994 files, 328 loose references advised (w-09-cites.log)
- verify-test-claims rc 0: PASS, 1506 claimed tests across 436 files (w-07-claims.log)
- verify-mutation rc 0: all 12 new tests have a recorded mutation; the tool runs no mutation (w-08-mutation.log)

**Figures:**
- 875eae48301cd4057a6c2ba728810f48991da146...HEAD: 13 files, 1762 added, 82 removed
  - KNOWN-LIMITATIONS.md 6/5; docs/09_Security_and_Privacy.md 2/0; docs/adr/ADR-021-row-filter-on-viewport-query.md 6/0; engine/README.md 1/1
  - engine/src/attributes.rs 6/7; engine/src/fixture.rs 3/3; engine/src/pool.rs 90/0; engine/src/predicate.rs 678/51
  - engine/tests/admission_property_campaign.rs 39/6; engine/tests/date_filter.rs 703/0
  - kernel/tests/session_history.rs 19/2; kernel/tests/skp_projection.rs 199/7; protocol/skp/SKP-V0.md 10/0
- this commit alone: 1 file, 2 added, 2 removed (KNOWN-LIMITATIONS.md 2/2)

**Departures:**
- verify-cites ran twice. The first call passed the 180 s foreground mark and was moved to the background. Its log shows PASS, but its exit code line went to the task output file, which I did not open. I ran it again in the background with the exit code written into my own log (w-09-cites.log, rc 0). The first log is w-06-cites.log.
- The commit message carries the Co-Authored-By line and the sign-off only, as the brief orders; no session-link line.

REPORT PATH: state/consults/gates/2026-12-26-dates-filtered-step-2-the-line-on-run-r3-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed as the worker gave it. The texts it worked from were made by the custodian's script from the paper that ADV-2026-12-26-55 took.


