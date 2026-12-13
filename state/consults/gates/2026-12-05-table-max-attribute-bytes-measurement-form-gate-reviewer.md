*The reviewer's form gate for the PLAN node `table-max-attribute-bytes-measurement`, attempt 1, on the full form `governance/forms/frontends/TABLE-MAX-ATTRIBUTE-BYTES-MEASUREMENT-PREREGISTRATION.md` as committed at main `7ff291a5b089c63583b4b01d7ffe61596e3d75f9` (node:table-max-attribute-bytes-measurement@form-gate-reviewer), read in a detached read checkout; the other form gate ran beside it, and neither saw the other. Its dispatch noted at 2026-12-05T04:50:24Z (the hold note). Filed by the custodian from the agent's final message, received before 2026-12-05T05:01:52Z (date -u, the hold note), with the harness's two-space indent removed (16058 bytes, sha256 e88ceace9ae5f2b011e44fb4cd2b6ebd21542410c6711261894893778ae84702); the agent wrote no record file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-05T04:50:17.062Z to 2026-12-05T05:00:56.885Z, 87 on claude-opus-5-5.*

---

VERDICT: FAIL — main @ 7ff291a5b089c63583b4b01d7ffe61596e3d75f9 (the form's commit). There is one Evidence finding, and it is about words only: §4 says "M1 guards them" of all three assertions, but M1 can only fail the equality. The fix is the §10 amendment below. These are not the human's words, so under the wording rule (governance/AUTONOMY.md §31) the worker applies them with no re-gate. Everything else checked holds: every verbatim quote is byte-equal, the test's interface matches the code, and P2 to P9 hold by reading and arithmetic. There are six Documentation findings, all words only, all to be fixed before the merge in the same amendment.

## Check 1: quotes (by script)
Script `D:/wt-data/tmab-fg/quotes.mjs`, output `D:/wt-data/tmab-fg/quotes.out`, rc=0. Each span was compared with `git show` at the pin 087fc4c675dc810e1a70dbb743b874f08df738dd and again at 7ff291a5b089c63583b4b01d7ffe61596e3d75f9. All ten comparisons are EQUAL:
- **F1, the sub-line span from the header doc:** EQUAL (substring).
- **F1, the two doc lines in the fenced block:** EQUAL as whole lines, after removing the fence's 2-space indent. They are lines 26 and 27 of tableConstants.ts at both commits.
- **F4, the check line:** EQUAL, compared after the source line's leading spaces were trimmed.
- **F4, the stopped literal:** EQUAL. It is a sub-line span: the trimmed source line equals `return ` + the span + `;`.
- **§4, M1's `this.held += bytes;`:** EQUAL, trimmed whole line.

I also read the spans the form puts in quotation marks without marking them verbatim. These are equal: "memory + VRAM" (docs/08), "The held bytes", "declared, not measured" (KNOWN-LIMITATIONS.md), "about 2 KiB", "At the ceiling", and the backticked `tableToIPC(...)`, `new BigUint64Array(n)` and `expect(TABLE_MAX_ATTRIBUTE_BYTES).toBe(64 * 1024 * 1024)`.

One is NOT EQUAL: §2 item 1's "Holds in fact". The ruling's item 4 has "hold in fact" (finding D3).

## Check 2: names (by command)
I ran `git grep -n -F` at 7ff291a5 under frontends/shell/src and KNOWN-LIMITATIONS.md for five patterns: `TABLE_MAX_ATTRIBUTE_BYTES`, "64 MiB", "67,108,864", "67_108_864" and the node's name. Each run gave rc=0.

F5 misses these hits:
- **tableSource.test.ts line 125:** PC-U13's RECORDED MUTATION comment names `TABLE_MAX_ATTRIBUTE_BYTES`.
- **tableSource.test.ts line 131:** `expect(bytes * (k + 1)).toBeGreaterThan(TABLE_MAX_ATTRIBUTE_BYTES)`, whose comment names 67,108,864. F5's "`k`" may or may not be read as covering it.
- **KNOWN-LIMITATIONS.md item 54's source comment** names the constant twice more:
  - in its sentence on `style/categoryCases.ts`;
  - in two hash pins at 203ceef1beae60acbd9590060bba7bd0cb0fc2fc, one over tableConstants.ts lines 21 to 31 and one over tableSource.ts lines 224 to 231.

  Commit C moves the first pinned span in the tree. The pin stays valid at its own commit.

`this.held += bytes;` occurs once in frontends/shell/src: tableSource.ts line 236, inside `add` (git grep rc=0, count 1). The other `this.held` sites are `reset` (line 206) and the check (line 224).

## Check 3: the test's interface (by reading)
- **`TableSource`:**
  - The constructor takes `TableSourceOptions`: `dataset`, `geometryColumn`, `geometryEncoding`, `projection: string[] | null` and `onSessionEnded`. The block passes all five.
  - It has `start(filter: Filter | null)`.
  - `blocks: Block[]`, `held` and `idSet: Set<bigint>` are TS `private`, not `#`, so bracket access is legal TS.
  - `Block` has `ids: BigUint64Array` and `attributes: BatchAttributes | null`.
  - `getSnapshot` is an arrow property. It returns `TableSnapshot` with `phase`, `count` and `ids: ReadonlySet<bigint>`.
  - tsconfig has no `noUncheckedIndexedAccess`, so `calls[0][0]` and `blocks[0]` typecheck.
- **`decodeBatch`:** its parameters are (streamHandle, batchSeq, ipcBytes, geometryColumn, expectedEncoding, projection, filter). The block's call follows that order. `attributes` is `BatchAttributes | "not-held" | null`, and the cast is legal.
- **`BatchAttributes`:** `data: Uint8Array`; `bytes` is `data.byteLength` in `copyAttributes`.
- **`ENCODING_POLYGON`:** exported. `attributeBatchIpc` returns it for one part per feature.
- **`StreamSink`:** has `onBatch(payload, contiguous)` and `onTerminal(terminal)`. `Terminal` is `{kind, detail}`, so `{ kind: "Completed", detail: "" }` fits, and `isSessionEndedTerminal` is false for it. The argument `startStream` receives is `{ url, subprotocols, ticketHandle, sink }` (tableSource.ts, in `start`).
- **`attributeBatchIpc`:** takes `(ids: bigint[], columns: AttributeColumn[], partsPerFeature?)` and returns `{ ipc, encoding }`.
- **`AttributeColumn`:** kinds "utf8" with `Array<string|null>`, "int64" with `Array<bigint|null>`, "float64" with `Array<number|null>` and "bool" with `Array<boolean|null>`. All four are readable under `isReadableAttributeType`.
- **The five mocks:** byte-identical to tableSource.test.ts's (`diff` rc=0).
  - `beforeEach` differs only in `viewportQueryMock` (diff rc=1, one hunk): the block uses a fixed `sh_1` where the existing test mints handles.
  - That is sound, because each test makes one `start` after `mockReset`.
- **Timers:** `flush` uses `setTimeout` as a scheduler, and no timer value is read. This is consistent with §2 item 2 and §8 item 3.

## Check 4: the figures (by script, nothing imported)
Script `D:/wt-data/tmab-fg/figures.mjs`, output `figures.out`, rc=0. It uses the writer layout I read in apache-arrow 21.2.0 (`visitor/vectorassembler.mjs`): validity is empty when nullCount is 0, every buffer is padded to 8, and utf8 is offsets then values.

| | D1 | D2 | D3 |
|---|---|---|---|
| Body per batch | 6,723,584 | 6,566,656 | 62,784 |
| With the two 8-byte prefixes and the 8-byte EOS | 6,723,608 | 6,566,680 | 62,808 |

The schema and batch-header flatbuffers come on top and are not computed.

- **P5:** firstBatchBytes ≥ 6,723,608, which is at least 13,208 above 6,710,400. P5 fails only if the two flatbuffers together exceed 53,896 bytes. Holds.
- **P6:** the tenth batch stops iff X > 6,710,886.4, and X ≥ 6,723,608. Nine batches fit unless the flatbuffers exceed 732,932 bytes. Every batch's copy has the same length, because ids are not in the copy. So: "stopped", keptBatches 9, rows 900, offeredBatches 10. Holds.
- **P7:** fails only if the flatbuffers exceed 144,206 bytes a batch. Holds.
- **P8:** fails only if the flatbuffers reach 42,050 bytes a batch. Holds.
- **P3, P9:** hold by reading. Each `ids` is its own `new BigUint64Array(n)`; `snapshot.ids` is `new Set(this.idSet)`.
- **P2 (read):** `tableToIPC(..., "stream")` returns `AsyncByteQueue.toUint8Array(true)`, which calls `joinUint8Arrays`. With more than one chunk that cannot be collapsed (prefixes, flatbuffers, column buffers), it allocates `new Uint8Array(length)` of exactly that size. So `data.buffer.byteLength === data.byteLength`.
- **P4 (read):** the parse views the buffer; it does not copy it.
  - `tableFromIPC` goes to `RecordBatchReader.from`, then `fromByteStream(new ByteStream(source))`. `fromIterable` and `joinUint8Arrays` hand back one-chunk `subarray`s.
  - `MessageReader.readMessageBody` returns the view when `byteOffset % 8 === 0`, otherwise `buf.slice()`. Here the body is 8-aligned: the copy is at offset 0, and messages are padded to 8.
  - `VectorLoader.readData` is `this.bytes.subarray(...)`, and `makeData` gives views through `toArrayBufferView`.
  - Zero-length validity buffers are `new Uint8Array(0)`, which add 0 bytes.
  - `Arrow.dom.mjs` and `Arrow.node.mjs` both re-export `ipc/serialization.mjs`, so the result does not depend on which entry vitest resolves.
- **Not settled without running:** the exact flatbuffer sizes, and so the exact firstBatchBytes, held and stopBatchBytes; P1, P10 and P11; tsc's acceptance (I5), though by reading it should accept; and how vitest prints `console.log`.

## Check 5: mechanics (by script and command)
Script `D:/wt-data/tmab-fg/mechanics.mjs`, output `mechanics.out`, rc=0. It copies the tool's own regex and window out of its text.
- **What verify-mutation matches** (commit 7d24ed155a120556d6e726eea68237409270d975):
  - It matches the full `it(` description within 500 characters (`MUTATION_WINDOW`) of "mutation". It does not match "TM-n".
  - With `<commit>` filled to 40 characters, the comment is 225 characters, 227 with its indent, so under 400.
  - "MUTATION" sits 219 characters before each description. All three tests read ok, and also when the comment is wrapped at 120 columns.
  - Without the comments, as at T, all three read MISS. That is consistent with §6, which runs the tool only at C.
- **verify-test-claims** (commit 494cea7b88cd0f157cb9b74d5bbf0cee3ed605a2) will read the block's `it("TM-n: …")` as claims. They are planned, and so advisory, while the node is `proposed`.
- **§7 counting command:** well formed. Run at 087fc4c6...7ff291a5 with the form's pathspecs, it printed nothing (rc=0), while the unfiltered diff lists eight paths, all excluded.
- **Scope paths:**
  - tableConstants.ts exists at 7ff291a5 (`git cat-file -e` rc=0).
  - tableCeilingMeasurement.test.ts does not exist (`cat-file` rc=128; `ls-tree | grep` rc=1).

## Findings

**E1 — Evidence (blocking; words only; fix before the build).**
- **The problem:** §4's "These are tests of behaviour, and M1 guards them." (verbatim) and §1 May claim item 2's "TM-1 to TM-3 assert this, with M1." (verbatim) claim that M1 guards all three assertions.
- **Why it is untrue:** under M1, `held` is 0. D1 then adds all ten batches and completes. The phase assertion and `toBeLessThanOrEqual` both pass; only `expect(held).toBe(counted)` fails.
- **The fix:** the replacement words are in amendment items 1 and 2 below. The words are the architect's, not the human's.
- **For the advisor, if the ceiling assertion should be proven rather than narrowed:**
  - M2 would be PC-U13's own mutation: `if (this.held + bytes > TABLE_MAX_ATTRIBUTE_BYTES) {` (verbatim) becomes `if (bytes > TABLE_MAX_ATTRIBUTE_BYTES) {` (verbatim).
  - By arithmetic, M2 fails TM-1 at `toBeLessThanOrEqual`: held ≥ 67,236,080. TM-2 and TM-3 still pass.
  - It is one more run and a change to the test discipline. I do not choose; this point goes to the advisor.

**D1 — Documentation (words only; before the merge).** F1's "the text §2 item 4 replaces" (verbatim) points at the wrong item. §2 item 4 is the order; the replacement is §2 item 3.

**D2 — Documentation (words only).** F5 misses the hits listed under check 2.

**D3 — Documentation (words only).** In §2 item 1, "Holds in fact" sits in quotation marks but is not the ruling's bytes. That is §8 item 11's own rule. It is the advisor's text, not the human's, and too short for verify-quotes.

**D4 — Documentation (words only).** §6 lists only verify:plan, forms-layout and node --test as running in Governance CI on main. The workflow (governance-ci.yml at 4d28aac3ecba72fe49457cad16029adfccbc982b) also runs verify-cites, verify-quotes and verify-test-claims there. The ruling's item 5 asks the form to say where each check runs.

**D5 — Documentation (words only).** §7 estimates "this form about 340 lines" (verbatim). The form has 480 lines as committed. It is outside the count, and §7's budget line is unaffected.

**D6 — Documentation, note.** By reading, verify-quotes (e46167d52fee65ef2260e5a51e1856ac4946605c) does not extract fenced lines that carry no quote marks. So §6's contingency for a verify-quotes failure at C on F1's two lines is unlikely to trigger. This needs no text.

No Correctness and no Architecture finding.

Proposed §10 amendment, whole:

```
### Amendment 1 — class 3, record corrections from the reviewer's form gate, attempt 1; made before any run and before any outcome has been seen

1. §4, "Which is which", second bullet: "These are tests of behaviour, and M1 guards them." is replaced by: "These are tests of behaviour. M1 guards the equality, `expect(held).toBe(counted)`; no recorded mutation in this piece is shown to fail the phase assertion or the ceiling assertion, so neither is claimed as guarded."
2. §1, may claim item 2: "TM-1 to TM-3 assert this, with M1." is replaced by: "TM-1 to TM-3 assert this; M1 guards the equality alone."
3. F1: "the text §2 item 4 replaces" points at §2 item 3, whose words replace the two lines.
4. F5, `tableSource.test.ts`: also the RECORDED MUTATION comment above "PC-U13", which names the constant, and the assertion `expect(bytes * (k + 1)).toBeGreaterThan(TABLE_MAX_ATTRIBUTE_BYTES)` with its comment naming 67,108,864; neither changes (§1).
5. F5, `KNOWN-LIMITATIONS.md` item 54: its source comment also names the constant in its sentence on `style/categoryCases.ts`, and pins `tableConstants.ts` lines 21 to 31 and `tableSource.ts` lines 224 to 231 by hash at 203ceef1beae60acbd9590060bba7bd0cb0fc2fc. Commit C moves the first span in the tree; the pin is authoritative for its commit and is not read as current; the file is unchanged (the ruling's item 5).
6. §2 item 1: the quoted "Holds in fact" is a paraphrase of the ruling's item 4, whose words are "hold in fact".
7. §6: Governance CI on main also runs `verify-cites`, `verify-quotes` and `verify-test-claims` at the commits named there; the checks of record for the branch stay the runs at C.
8. §7: the form's estimate, about 340 lines, was 480 as committed at 7ff291a5b089c63583b4b01d7ffe61596e3d75f9; the form is outside the count, and the budget line is unchanged.

Superseded index: §4's "M1 guards them" by item 1; §1 may-claim item 2's "with M1" by item 2; F1's "§2 item 4" by item 3; F5's `tableSource.test.ts` and `KNOWN-LIMITATIONS.md` rows, completed by items 4 and 5; §2 item 1's quotation marks by item 6; §6's list of checks on main, completed by item 7; §7's form estimate by item 8.
```

Clause checks for items 1 and 2:
- "M1 guards the equality": under M1, held is 0 and counted is above 0 for D1, D2 and D3. That is true by the D3 arithmetic, where the body alone is 62,784 bytes a batch.
- "no recorded mutation … fail the phase assertion or the ceiling assertion": M1 is the only mutation in §4, and under it D1 completes with held 0, so both assertions pass.

The quoted "hold in fact" in item 6 is byte-checked against the ruling by quotes.mjs.

## Files read and scripts
Read in D:/wt/read-1205g:
- the form, whole
- under frontends/shell/src:
  - table/tableConstants.ts, table/tableSource.ts, testUtils/attributeBatchIpc.ts, canvas/decodeBatch.ts, attributes/values.ts, streaming/transport.ts and table/tableSource.test.ts, all whole
  - attributes/projection.ts, canvas/limits.ts and style/categoryCases.ts (grep), and streaming/liveTicketSet.ts (`isSessionEndedTerminal`)
- frontends/shell/tsconfig.json, vitest.config.ts, package.json and package-lock.json (the pins)
- KNOWN-LIMITATIONS.md item 54
- the ruling ADV-2026-12-05-07
- docs/08_Testing.md (grep)
- docs/PREREGISTRATION-TEMPLATE.md, the class list
- governance/PLAN.yaml, the node's block
- .github/workflows/product-ci-shell.yml and governance-ci.yml (triggers and steps)
- scripts/plan/verify-mutation.mjs (header and matcher), verify-quotes.mjs and verify-test-claims.mjs (headers)

Read in D:/wt/scale/frontends/shell/node_modules/apache-arrow (21.2.0): package.json, Arrow.dom.mjs, Arrow.mjs, ipc/serialization.mjs and its .d.ts, ipc/writer.mjs, ipc/reader.mjs, ipc/message.mjs, io/stream.mjs, io/adapters.mjs, util/buffer.mjs, visitor/vectorloader.mjs, visitor/vectorassembler.mjs, data.mjs, table.mjs and schema.mjs.

Written: `D:/wt-data/tmab-fg/quotes.mjs`, `quotes.out`, `mechanics.mjs`, `mechanics.out`, `figures.mjs`, `figures.out`, and the empty `tmp/` folder.

Disclosure: the checkout's git common dir is C:/dev/spatial-ide/.git. The git read commands the brief allows therefore read objects there through git. I opened no file under C:/dev/spatial-ide directly.

REPORT PATH: state/consults/gates/2026-12-05-table-max-attribute-bytes-measurement-form-gate-reviewer.md

No call was refused.
