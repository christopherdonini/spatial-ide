*The architect's form gate for the PLAN node `table-max-attribute-bytes-measurement`, attempt 1, on the full form `governance/forms/frontends/TABLE-MAX-ATTRIBUTE-BYTES-MEASUREMENT-PREREGISTRATION.md` as committed at main `7ff291a5b089c63583b4b01d7ffe61596e3d75f9` (node:table-max-attribute-bytes-measurement@form-gate-architect), read in a detached read checkout; the other form gate ran beside it, and neither saw the other. Its dispatch noted at 2026-12-05T04:50:24Z (the hold note). Filed by the custodian from the agent's final message, received before 2026-12-05T04:59:52Z (date -u, the hold note), with the harness's two-space indent removed (18353 bytes, sha256 e3d972c15003aa49915600d51cc1747ecc2965d7beb3a77bc04eb13ee2a927bb); the agent wrote no record file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-05T04:50:17.048Z to 2026-12-05T04:58:55.025Z, 60 on claude-opus-5-5.*

---

VERDICT: PASS WITH NOTES (main @ 7ff291a5b089c63583b4b01d7ffe61596e3d75f9). The form for table-max-attribute-bytes-measurement, as committed at 7ff291a5b089c63583b4b01d7ffe61596e3d75f9, has no Correctness, Evidence or Architecture finding. It has six Documentation findings. Each is a words-only fix in one §10 amendment, given whole below, and that amendment should land before the build.

Verdicts under governance/AUTONOMY.md §22: Correctness pass · Evidence pass · Documentation D1 to D6, must be fixed before the merge (better, before commit T).

## Check 1. The class: met
- ADV-2026-12-05-07 item 3 sets a full form with both gates. ADV-2026-11-16-06 item 2(a) allows any piece the advisor moves there, and its item 2(b) says "In doubt, the piece is full" (verbatim).
- The Header's own reason is also true. By §7's estimate the test file alone is about 207 lines, which is over §21c's 150 lines, and that alone requires full gating under §21a.
- No five-line form exists for the piece, and none is needed.

## Check 2. The ruling, items 2 to 5
**Item 2**
- S3: met (Authority line).

**Item 3**
- A full form with both gates: met (Class line, §9).

**Item 4**
- The question in one sentence, sharpened, with the reason: met (§2 item 1 and its "Why sharpened").
- The instrument and its limits, and "not a figure of the app's window" under may-not-claim: met (§1, §2 item 2).
- Nothing timed: met (§2 item 2, §8 item 3; see check 5).
- Predictions, and what a result outside them means, with no change to the constant: met in substance (§5). The handling of P10 after commit C is incomplete (D4).

**Item 5**
- No change to a dependency, the lockfile, a package script or a runner setting, and a stop if an instrument would need one: met (§1 posture, §8 item 2, I8).
- No change to the constant, the check or a shown line: met (§8 item 1).
- No docs/08 row and no performance claim; any row goes to the advisor first: met (§2 item 6, §8 item 6).
- KNOWN-LIMITATIONS.md unchanged: met (§1 posture, §8 item 2).
- The comment words named, and sent to the advisor before the build: met (§2 items 3 and 4, §8 item 7).
- Every run inside a shared hold with a bound, the scripts/plan checks among them: met (§6, §7 bounds, §8 item 10).
- Where each script check runs: met (§6). The Governance CI run named "at the branch's base" may not exist (D5).

## Check 3. §0's facts at 7ff291a5
7ff291a5 adds only records over 087fc4c6, so the code §0 reasoned from is unchanged.

- **F1: true.**
  - Header-doc span: byte-equal to tableConstants.ts's file doc (a sub-line span).
  - The two constant-doc lines: byte-equal to the `TABLE_MAX_ATTRIBUTE_BYTES` doc once the fence's two-space list indent is removed.
  - `ATTRIBUTE_PROJECTION_MAX = 32` in attributes/projection.ts.
  - Defect: F1 says the lines are what "§2 item 4" replaces. Item 4 is the order; item 3 gives the new words (D1).
- **F2: true.** `copyAttributes`, `BatchAttributes.bytes`, and `TableSource.add` (a null block counts 0).
- **F3: true.**
  - `Block{ids, attributes}`; `new BigUint64Array(n)`; `idSet`; the snapshot's `new Set(this.idSet)`; `tables`/`tableOf`.
  - The doc phrase "a view over the copy" is present.
  - F3 does not list `starts` (a number[]) or the `rowAt` closure. Both are JS objects that §1 excludes.
- **F4: true.**
  - The `if (this.held + bytes > TABLE_MAX_ATTRIBUTE_BYTES) {` span: byte-equal.
  - The stopped template literal: byte-equal to `tableLine`'s `"stopped"` case once the four-space container indent is removed.
  - The behaviour past the ceiling matches `add` and `onBatch`'s handle guard.
- **F5: true.** A search under frontends/shell/src finds exactly the listed places, KNOWN-LIMITATIONS.md item 54 and its source comment as stated, and nothing in style/categoryCases.ts.
- **F6: true.**
  - vitest.config.ts: jsdom, both include globs, no Node flag.
  - package.json: `test`, `pretest`, no V8 flag in any script, vitest ^5.0.1, apache-arrow ^21.2.0.
  - tsconfig.json: also noUnusedParameters and noFallthroughCasesInSwitch, which F6 omits; the test text satisfies both.
  - tableSource.test.ts's mocks match.
- **F7: true.**
  - product-ci-shell.yml: job `shell` ("typecheck · build · vitest · cargo test"), windows-2022, Node "24", the two `npm ci` steps, then `npm run verify`.
  - governance-ci.yml's path filters name `**/*PREREGISTRATION*.md` and no frontends TypeScript.
- **F8: true.** docs/08 lists "memory + VRAM" among the measured quantities, budgets on fixed reference hardware, and harnesses not run in CI.

On the byte-copied spans: none carries a sha256. Whether round 12(b)'s hash applies to code spans in a form, which are cited by file and symbol, is the advisor's to say. I do not class it.

## Check 4. The question and the instrument
- **Each figure is true of what it names.** I read apache-arrow 21.2.0 at D:/wt/scale/frontends/shell/node_modules/apache-arrow.
  - **The copy's buffer is exactly its own size.** `tableToIPC` gathers many chunks, then `joinUint8Arrays` (util/buffer.mjs) allocates `new Uint8Array(length)` of exactly the total. So `data.buffer.byteLength === data.byteLength`, each block has its own buffer, and the offset is 0.
  - **`ids`** is a fresh `BigUint64Array(n)`, 8n bytes, with its own buffer.
- **The parse views the copy.**
  - `tableFromIPC` on the copy reads through `ByteStream`; a single chunk's `joinUint8Arrays` returns subarrays.
  - `VectorLoader.readData` returns `bytes.subarray`, and `toArrayBufferView` wraps aligned views without copying.
  - Every offset is 8-aligned, so the int64 and float64 views are constructed without a RangeError and without a copy.
  - Validity with nullCount 0, and the struct's bitmap, are `new Uint8Array(0)`: on another buffer, 0 bytes.
- **The walk misses no buffer kind these datasets hold.**
  - `Data` (data.mjs) holds `values`, `valueOffsets`, `nullBitmap`, `typeIds`, `children`, `variadicBuffers` and `dictionary`.
  - The last two belong to view and dictionary types. `copyAttributes` refuses those through `isReadableAttributeType`, so the table can never hold them.
- **Missing from may-not-claim:** a peak. `decodeBatch` makes the stopping batch's copy before `add`'s check refuses it, and each decode holds the message and its parse while it runs. The record reads what is kept after the feed (D6).
- **Nothing else the question needs is missing** from the record.

## Check 5. Nothing timed: met
- No `performance`, `Date` or timer value is read.
- `setTimeout(resolve, 0)` reads nothing.
- 120_000 is a bound passed as the test's own option, as "PC-U13"'s 60_000 is.
- Vitest's durations are printed but not read; P10 compares record lines, not logs.

## Check 6. The comment words, clause by clause, at the code after commit C
- "declared (ADR-010 rule 6)": true (the file doc; ADR-010 rule 6's heading).
- "not measured in the app": true; nothing runs the app.
- The derivation: unchanged and arithmetically true.
- "recorded, in the shell's vitest runner on synthetic batches (`tableCeilingMeasurement.test.ts`)": true at C; the file sits beside tableConstants.ts.
- "how many rows of three declared datasets are added under it": true (`rows`).
- "the bytes of the buffers the source keeps for those rows, beside the counted sum": true. `attributeBufferBytes`, `idBytes`/`idBufferBytes` and `held` are the only buffers in `blocks`.
- "the figures are in the Results amendment of …": true only if the amendment is on main before C, which §2 item 4 and §8 item 7 require.
- The last sentence: true (§1).

None of these clauses would be untrue. Two points for the advisor before the build (no ruling chosen):
- **(a) The derivation beside a result that may contradict it.** If P6 holds, the record shows the derivation's own case (1,000 rows x 32 columns x 2,097 bytes) stops at 900 rows as counted, because offsets and framing count. The words keep stating the derivation without saying that it counts values alone. This is not untrue, but a reader can take it as "1,000 such rows fit".
- **(b) KNOWN-LIMITATIONS.md item 54's source comment, which stays unchanged.**
  - It still says the constant is "declared, not measured (PLAN node table-max-attribute-bytes-measurement)" (verbatim). After C that reads as pending, beside a constant whose doc says the node recorded figures. It is still true of the app.
  - Its pin of tableConstants.ts's lines 21 to 31 at 203ceef1 will no longer match the tree. It is a historical pin, so the pin is authoritative for what it pinned. That is not a defect.
- The words are not the human's (§2 item 3 says so); the wording-blocks procedure does not apply.

## Check 7. §4's tests, by reading
**Setup against the real `TableSource`: correct.**
- Options type: dataset, geometryColumn, geometryEncoding, a `string[]` projection, `onSessionEnded`.
- `await start(null)` runs through to `startStream`; `calls[0][0].sink` is that test's own, after `mockReset`.
- `onBatch(payload, contiguous)` and `onTerminal({kind, detail})` match the `StreamSink` and `Terminal` types in streaming/transport.ts.
- A stopped source stays `"stopped"` with no terminal. A loading one gets `Completed`, and `terminal` sets `"completed"`.

**The TypeScript compiles under the tsconfig.**
- Element access to `private` members is allowed under strict.
- No unused local, import or parameter (`_`-prefixed parameters are exempt).
- Every switch case returns.
- `calls[0][0]` is `any`, as in tableSource.test.ts.
- With TS ~5.6 typed arrays are not generic; `.buffer` is `ArrayBufferLike`.

**M1:** `held` stays 0, so every batch passes the check; D1 completes with 10 batches. Each test fails at `expect(held).toBe(counted)` receiving 0, as §4 predicts. M1 does not exercise the phase or ceiling assertions (D3).

**P1 to P11, by reading.** Per-column body is offsets 404 bytes plus 4 of padding, plus padded values.
- **P2:** holds (exact-size join).
- **P3:** holds (8 x rows, one buffer each).
- **P4:** holds (all views, as in check 4).
- **P5:** holds. D1 body = 32 x (408 + 209,704) = 6,723,584, plus schema, record-batch metadata and EOS, about 5 KB. About 6.73 MB, 0.3% over 6,710,400.
- **P6:** holds, robustly.
  - Ten batches fit only if one batch is at most 6,710,886.4 bytes. Values plus offsets alone are 6,723,328.
  - Nine fit while one batch is at most 7,456,540.
  - So D1 keeps 9 batches and 900 rows, and stops at the 10th offered.
- **P7:** holds. D2 is about 10 x 6.57 MB = 65.7 MB, which is under 67,108,864 by about 1.4 MB.
- **P8:** holds. D3 is about 68 KB a batch, about 0.68 MB in all.
- **P9:** holds (unique ids, the snapshot's copy).
- **P10:** holds; the inputs and the writer are deterministic.
- **P11:** cannot say before CI runs.

**Script parse:** whether `verify-mutation`/`verify-test-claims` parse §4's comment form (`for "TM-n" (M1), observed at <commit>:`) I cannot say; that is the reviewer's to read at C. No test would pass or fail for another reason.

## Check 8. §1, §5, §6, §7, §8, §9
- The claims are within what the tests support.
- Invalidators: P10 at C and in CI has no consequence, and §5's stop "before commit C" cannot apply to clauses that are read after C (D4).
- §6's "at the branch's base" (and §9's "green before either gate") can name a Governance CI run that does not exist (D5).
- §7's line estimate (about 215 of 300) is credible against §4's text: about 194 lines in the block, the header and 3 comments, and +6/−2 in tableConstants.ts.
- §7's figure for the form's own size is wrong: about 340 claimed, 480 lines committed (D2).
- §8 is enforceable item by item.
- Posture, the gate's three sentences:
  - No product logic, operation, wire field or ADR-006 class changes; the only product-file edit is two comment lines at the constant.
  - The ceiling, its check, the stopped line and every shown string stay as they are, so ADR-010 rule 6's declaration is not moved.
  - The figures are byte lengths in the test runner on synthetic batches, not a docs/08 measurement and not the app's memory.

## Check 9. Constitution: no breach
- docs/01: no performance claim (derived rule "Never block the canvas" and budgets per 08); nothing un-plain-text.
- docs/02: frontends stay clients only, and nothing is added to product code (caller rule met).
- ADR-010 rule 6: the ceiling stays declared.
- ADR-006: no operation and no class change.
- ADR-004: nothing here says "zero-copy". The Results amendment should write "views the copy" and not "zero-copy" (a note, not a finding).

## FINDINGS
All six are Documentation, words only, and none blocks the gate. All are fixed by one §10 amendment, ideally before T, and in any case before the merge.

- **D1.** F1 points at the wrong §2 item: "§2 item 4" should be "§2 item 3".
- **D2.** §7's estimate of the form's own size is wrong (about 340 claimed, 480 lines committed).
- **D3.** §4 says M1 guards all the assertions. M1 fails only `expect(held).toBe(counted)`; the phase and ceiling assertions are not guarded by any mutation in this piece. The check itself is guarded by "PC-U13"'s recorded mutation in tableSource.test.ts.
- **D4.** P10 for the run at C and for the CI job has no consequence, and I7 covers T only.
- **D5.** §6 names a Governance CI run "at the branch's base". By governance-ci.yml's path filters, a base commit touching only unfiltered paths has no such run.
- **D6.** §1's may-not-claim list omits the peak at the stop and during each decode.

The amendment, whole:

```
### Amendment 1 — before any outcome: nothing has been run; corrections from the architect's form gate (attempt 1)

1. §0 F1: Old: "are the text §2 item 4 replaces:" New: "are the text §2 item 3 replaces:".
2. §7 Estimate: Old: "this form about 340 lines." New: "this form about 480 lines before its amendments."
3. §4 Which is which: Old: "These are tests of behaviour, and M1 guards them." New: "These are tests of behaviour. M1 fails each test at its equality assertion; no mutation in this piece fails the phase or the ceiling assertion, and the check itself is guarded by \"PC-U13\"'s recorded mutation in `tableSource.test.ts`."
4. §5: after "Any result outside P2 to P10 stops the work before commit C; the custodian files the Results amendment and takes it to the advisor, who says whether C goes ahead." add: "P10's clauses for the run at C and for the CI job are read after commit C: a difference there voids that run's record lines, stops the work before the build gates, and goes to the advisor; a CI log that shows no such line is recorded as such and is not a stop (§6)." §5 I7: Old: "P10 false at T." New: "P10 false at T, at C, or in the CI job's lines where its log shows them."
5. §6: Old: "at this form's commit, at the Results amendment's commit, and at the branch's base, each named as a run on main." New: "at this form's commit, at the Results amendment's commit, and at the branch's base, each named as a run on main; where a commit's changed paths match none of Governance CI's filters (F7), so that no run exists at it, the latest run on main before it is named instead, with its commit."
6. §1 May not claim, added: "a peak: before the check refuses the batch that stops a source, `decodeBatch` has already made that batch's attribute copy (`stopBatchBytes`), and each decode holds the IPC message and its parse while it runs; the record reads what the source keeps after the feed, not what is held during it;".

Superseded index: §0 F1's item reference; §7's estimate of this form's size; §4's sentence "These are tests of behaviour, and M1 guards them."; §5's I7; §6's sentence naming the Governance CI runs on main. Nothing else in §0 to §9 is superseded.
```

For the advisor:
- Check 6, points (a) and (b).
- Whether round 12(b)'s hash applies to F1's and F4's byte-copied code spans.
- I name no class number for Amendment 1; the custodian names it from docs/PREREGISTRATION-TEMPLATE.md.

## Files read
All under D:/wt/read-1205g unless noted.
- governance/forms/frontends/TABLE-MAX-ATTRIBUTE-BYTES-MEASUREMENT-PREREGISTRATION.md (whole)
- state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-07-the-table-ceiling-measurement-goes-next-s3-full-form-both-gates-slice-budgets-placed-behind-it-prepared-only.md (whole)
- state/directives/2026-11-16-advisor-ruling-adv-2026-11-16-06-the-humans-directive-of-2026-11-16-put-in-force-focus-record-classes-runs-pieces-models-the-two-drafts-the-held-dispatches-go.md (item 2, and a search for item headings)
- governance/AUTONOMY.md (§21 to §21c)
- frontends/shell/src/table/tableConstants.ts and tableSource.ts (whole)
- frontends/shell/src/table/tableSource.test.ts (the header comment, mocks, helpers, `beforeEach`, PC-U1, the refusal test, PC-U13, the start of PC-U6)
- frontends/shell/src/canvas/decodeBatch.ts (whole)
- frontends/shell/src/attributes/values.ts (whole)
- frontends/shell/src/testUtils/attributeBatchIpc.ts (whole)
- frontends/shell/src/streaming/transport.ts (search: `StreamSink`, `Terminal`)
- frontends/shell/src/attributes/projection.ts (search: `ATTRIBUTE_PROJECTION_MAX`)
- a search of frontends/shell/src for the constant's name, its figures and the node's name
- frontends/shell/vitest.config.ts, package.json, tsconfig.json (whole)
- KNOWN-LIMITATIONS.md (item 54 and its source comment)
- .github/workflows/product-ci-shell.yml (search: job, steps); .github/workflows/governance-ci.yml (the `on:` filters)
- docs/08_Testing.md (budgets, enforcement note, matrix, measured quantities)
- docs/01_Principles.md (whole)
- docs/02_Architecture.md (search: frontends)
- docs/adr/ADR-010-render-frames-origins-boundaries.md (rule 6); the ADR-006 file was located only
- scripts/plan (search: "RECORDED MUTATION")
- D:/wt/scale/frontends/shell/node_modules/apache-arrow:
  - util/buffer.mjs (whole)
  - ipc/writer.mjs (search)
  - io/stream.mjs and io/adapters.mjs (search: `joinUint8Arrays`, `toUint8Array`)
  - ipc/message.mjs (search: message body and metadata reads)
  - ipc/reader.mjs (search: `from`, `fromByteStream`, `_loadRecordBatch`)
  - visitor/vectorloader.mjs (search: `readData` and the bitmaps)
  - data.mjs (search: buffer fields, `visitBool`, `visitInt`, `visitUtf8`, `visitStruct`)

REPORT PATH: state/consults/gates/2026-12-05-table-max-attribute-bytes-measurement-form-gate-architect.md

No call was refused.
