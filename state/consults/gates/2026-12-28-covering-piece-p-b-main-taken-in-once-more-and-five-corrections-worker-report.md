COVERING P-B, MAIN IN ONCE MORE AND FIVE CORRECTIONS: done; head ff3bb5da43974e4299aaeb46c2feb52d30c7d44c; published yes

**Steps**
1. floor.sh 0. HEAD 257ac9452, the branch and an empty status were as ordered. Both texts, order-2.md and brief-1.md matched their sha256.
2. Merge of 11afdf86b9ae6d1f60d8fce0159f79b5d8623131: no conflict (merge base 47bc22f07). Branch files 111 before and after, same list, 0 changing bytes. Main changed 17 files, 0 differing from main. No path changed on both sides. The commit hook passed.
3. five-corr.mjs: check, then FIVE-CORR WRITTEN, exit 0. The ADR-038 paragraph went in by Edit; the file equals its old content, a blank line, the paragraph and one line break. In the two .ts files every changed line is a comment line, code tokens equal. The date was 2026-12-28.
5. verify-cites 0; verify-quotes on the three files 0; verify-test-claims 0; `git diff --check HEAD~1 HEAD` 0.
6. Shared hold, machine files as on record, floor held, released. typecheck 0; check:dev-origin 0; check:origin-event 0; verify:adr-index 0; vitest on src/docs, src/residency and src/streaming: 28 files, 512 passed, 0 failed, exit 0.
7. Status empty. Pushed 257ac9452..ff3bb5da4 without force. The pull request was not touched.

**Commits and numstat**
- 467386611a5204c83fed649ca3dee586562655b6 (main in): 17 files, +712, -49 against the first parent.
- ff3bb5da43974e4299aaeb46c2feb52d30c7d44c (corrections):
  - KNOWN-LIMITATIONS.md 1/1
  - docs/README.md 1/1
  - ADR-038 2/0
  - frontends/shell/RESULTS.md 1/1
  - residencyStatus.ts 1/1
  - tileViewportStreamManager.ts 1/1

**Step 4, the five places (nothing changed)**
1. ADR-038: the correction agrees with the note above it and with the Status line.
2. Limitation item 107: the sentence now stands last and names "a row that cannot be read", so it no longer reads as the two empty shapes alone. It follows the export sentences but names the map's request, so it is clear. The item's title still says such a row stops the load "on the map"; this sentence is the exception.
3. RESULTS.md: "No other panic line" now has the panic lines to lean on.
4. residencyStatus.ts, hasCoveringFailure: "for a tile" ties the set to the tile case. Nothing contradicts it.
5. tileViewportStreamManager.ts: `issueUntiledQuery` is declared in candidateArmSession.ts. The edited comment line is now longer than its neighbours. "A third stream sink" still speaks of the first look alone, one of the places left as they are.

The docs/README.md row of ADR-038 is back as it was; verify:adr-index passes. CI at the new head was not read.

Observed model: Sonnet 5.6 (claude-sonnet-5-6), no override known, no context handoff.

REPORT PATH: state/consults/gates/2026-12-28-covering-piece-p-b-main-taken-in-once-more-and-five-corrections-worker-report.md

Refusals: none.

---

*Filed by the custodian on 2026-12-28, ledger 1228n, whole, as the worker gave it (sha256 of the text above (2822 bytes, sha256 4109299a191bc25b115cdb3bac56488f8bf36c805b56a1c5647dec8686b60c13)).*
