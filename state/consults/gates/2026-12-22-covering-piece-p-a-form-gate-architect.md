VERDICT: PASS WITH NOTES — the form for piece P-A before its commit, architect: ruling items entered 12 of 14; the counted end as a terminal of its own holds yes; ADR-038 decisions that stand 5 of 5, clauses untrue 1; the Note's clauses untrue 1; one literal yes; places missing from the file list 5; claims wider than the design 4; corrections proposed 31; posture (a) changes nothing (b) changes nothing (c) changes; the terms of the draft for the human hold yes
Reviewed: main @ fe42488c98f6ee9a0a6384fd64d20121fe93189b, and form-pa.md as given

The hash is as given in the brief; I did not read the checkout's HEAD myself. "Ruling items" counts the fourteen points of ADV-2026-12-22-14. ADR-038's draft numbers seven decisions, not five; all seven stand.

No code of the piece exists. Every test outcome in the form, and in this report, is a prediction. I ran nothing.

**What the verdict means.** The design holds. The form's words do not all hold: some claims promise more than the statement does, and the file list would trip the form's own invalidator. Each such place has an exact pair below. The commit waits for the pairs marked "before the commit". With them entered as written, no further read by me is needed. The refusal's words, and the Note's, are the advisor's to rule.

---

# Findings

| # | Finding | Class | Commit waits | Pair |
|---|---|---|---|---|
| F1 | **C1 is wider than the design.** It says every first-kind row is returned. Guarded rows, counted rows and rows past the limit are not, and the stream can end by name on an id or an over-large feature. | Correctness | yes | 1 |
| F2 | **C2 is wider than the design.** It says no row that has a geometry is missed. Damaged bytes under 21, an empty Point, a counted row and a row past the limit are missed. §2.1 and U2's name repeat it. | Correctness | yes | 2, 4, 5, 15 |
| F3 | **C7 and "before any lease" are wrong for a filtered request.** `build_viewport_query` admits the filter on an `Admission` connection before `open_engine_stream` raises `NoCoveringBbox`. | Correctness | yes | 3, 8, 13 |
| F4 | **§10: "No state on main is worse than today's" is too wide.** The new read takes one of four connections, so a tile can be refused that would run today. | Correctness | yes | 27 |
| F5 | **A lost outcome would go out as a plain complete end.** `BatchStream` reads a dropped sender as a clean end, so a producer that dies unwinding gives `None` with no outcome. Under §2.2 to §2.5 as written that is code 0, "complete", for a statement whose count was never made. The draft's part 7 calls code 0 a fault here; the form does not say it. | Correctness | yes | 9, 25 |
| F6 | **Five files are missing from §7.** Three hold exact key lists that go red, two are documents that go stale. The ceiling of 66 files then fails and the invalidator "a file outside §7" is met on the first day. P2 is false as written. | Correctness | yes | 11, 12, 20–24 |
| F7 | **Ruling item 5 (point 12) is not entered.** §2.9 commits the Note with ADR-038, without the condition on P-B's form. | Architecture | yes | 14 |
| F8 | **Point 8 is not entered.** The refusal is still "open". | Architecture | yes | 10 |
| F9 | **The 31 refusals are not in the form,** though U5, C3 and §3 rest on the number. | Evidence | yes | 7 |
| F10 | **ADR-004 Amendment 4 owes a case.** It says a new operation class that emits frames owes its own byte comparison with tracing on and off. This statement emits a new frame. The projection cut added its own case for the same reason. | Architecture | yes | 29, 25 |
| F11 | **`compact_attribute_retention` is not declared for the new plan.** Its doc says only the projected entry sets it true. | Architecture | yes | 6 |
| F12 | **U10 can stay green under M13.** "The next query runs" is also true when the connection is wrongly returned as healthy. | Evidence | yes | 17 |
| F13 | **U8 has no negative id,** which point 14 names. | Evidence | yes | 16 |
| F14 | **K1 reads only one shape of the count.** The end with both facts zero is not named, and that is where F5's fault would show. | Evidence | yes | 18 |
| F15 | **§9 does not ask the gates about the terms of ADV-2026-12-22-13 item 2** (ruling item 8). | Documentation | yes, by the ruling | 26 |
| F16 | **ADR-038's draft: one untrue clause, two imprecise.** Whole text below. | Documentation | no; before its own commit | text A |
| F17 | **The Note's draft: one untrue clause, two imprecise.** Whole text below. | Correctness | no; before its own commit | text B |

No finding changes what the design does, apart from F5's rule. F5 adds one branch in the kernel and no interface.

---

# Step 1. The ruling, item by item

**The numbered items of ADV-2026-12-22-14:**

| Item | Entered | Where |
|---|---|---|
| 1 draft taken | yes | the form |
| 2 human before code | yes | §9, last sentence of the third bullet |
| 3 the points | see below | |
| 4 ADR status | nothing to correct | The form has no place that gives the status to the human. The draft's part 9 has one, outside the form |
| 5 the Note | **no** | pair 14 |
| 6 next literal | yes | §2.6 |
| 7 order | not the form's matter | |
| 8 each gate's words | **in part** | pair 26 |

**The fourteen points:**

| Point | Entered | Where |
|---|---|---|
| 1 human before code | yes | §9 |
| 2 member's name | yes | §2.6 |
| 3 limit 100,000 | yes | §2.2, §2.8, §7 |
| 4 counted by the engine past the guards | yes | §2.2 step 3, M12 |
| 5 guards stay, gap stated | yes | §5 gaps, §10 new item, and the Note |
| 6 over-large feature stops | yes | U8 |
| 7 code 6, 5 reserved | yes | §2.4 |
| 8 the refusal | **no** | pair 10 |
| 9 test lines | yes | §7 |
| 10 one pull request | yes | §2.9 |
| 11 ADR status | yes, by silence | see item 4 above |
| 12 when the Note lands | **no** | pair 14 |
| 13 timed series kept | yes | R1 |
| 14 NULL or negative id stops | yes, test incomplete | U8, pair 16 |

---

# Step 2. The constitution

| Rule | Kept | Why |
|---|---|---|
| 01, never block the canvas (rule 1) | yes | Pure read, cancellable, streamed, on its own thread. It can cost a tile its connection: step 8 |
| 01, CRS is a type | yes | No reprojection; the batch schema is a tile's |
| 01, no JSON on the data path | yes | Ten binary bytes |
| 01, measured claims only | yes | §1 claims no speed; §6 records without a docs/08 claim |
| 01, observable failure; ADR-010 rule 7 | yes, with F5 | Every stream ends in exactly one terminal |
| ADR-010 rule 6, declared ceilings | yes | Limit declared at its site, and a stop there is said |
| ADR-006, class | yes | Pure read. No workspace change, no side effect |
| 02, module boundaries | yes | Engine decides rows, count and limit. Kernel chooses the entry and maps. Protocol carries. Frontends show |
| 04 and 10, control plane apart from data plane | yes | Request on the control plane, end fact on the data plane. MCP not touched |
| 10, version negotiation | yes | Member always present, literal moves |
| 07, scope | yes | A correctness repair of the open-and-filter slice. No new feature |
| Seam rule | yes, conditionally | Engine, kernel, data plane proven by K1. The shell seam has no caller within P-A's range; the human's round 8 exemption covers it, because P-B is named and gated and the pull request merges only whole |

**A terminal of its own, or a field of the clean end?**

| | Own code 6 | A field on code 0 |
|---|---|---|
| Bytes of every other stream | unchanged | the layout of code 0 gains a second form |
| An old reader | unknown code, never complete | reads "complete" and misses the count: it fails silently |
| Which statement ended | the code says it | the reader must infer it from length |
| docs/04, ADR-004 | binary, no JSON | the same |

The form's choice holds. The deciding ground is the second row: a wrong pairing must fail closed.

**One cost to record.** Two codes now mean "completed". A reader that tests for code 0 alone will call a good read a failure. That is the safe direction. P-B must search every such test.

---

# Step 3. ADR-038, clause by clause

| Clause | Kind |
|---|---|
| Context: "completed, or one of four failures" | **untrue.** Codes 1 to 4 include cancelled, which ADR-018 does not call a failure |
| "A failure carries text"; "A completed end carries nothing" | true today |
| ADR-034 Decision 4 "allows a row that cannot be read to be counted" | imprecise. Decision 4 speaks of a row of a **type** the engine does not read |
| "One engine statement … is ruled to do so" | true by the rulings, in code only after P-A |
| Count known only at the last row; mint's answer sent before; batch metadata is about its batch | true today |
| ADR-021 decision 10 kept the data plane unchanged for its own cut | true today |
| Decision 1 | rule; true after P-A |
| Decision 2 | rule; true after P-A |
| Decision 3 | rule. Its reason is true today (`SinkPoisoned` in the shell's reader) |
| Decision 4 | rule; true today and after |
| Decision 5 | rule; true after P-A |
| Decision 6 | rule; true after P-A |
| Decision 7, name kept, old reader fails closed | rule. The fail-closed part is true of the shell today |
| Decision 7, sent only for a request that asked | true after P-A |
| Consequence: "The shell's terminal kinds gain one" | true only after P-B |
| Consequence: readers must look at the count | rule, held by P-B |
| Consequence: pump gains one item, one arm in each place | true after P-A |
| Consequence: the raw-parameter server never asks | true after P-A |
| Consequence: a further fact needs a new code or amendment | rule |
| What it does not decide, four entries | true |

**The decisions stand.** None contradicts an accepted ADR:
- ADR-021 decision 10 bound its own cut.
- ADR-019 is Proposed and says only that the ticket needs no data-plane change.
- ADR-020 governs who is admitted, not how a stream ends.
- ADR-004 Amendment 4 forbids instrument facts on the wire. The count is a result of the read, as a row count is. The ADR should say so, because the code reads it from `StreamStats`. Text A does.

**The instrument is right.** This is a contract of the data plane for any later statement. ADR-034 governs geometry types, and ADR-019 governs admission and is not accepted. A note on either would hide a wire rule. Status stays Proposed through the build.

# Text A. ADR-038 whole

```
# ADR-038 — A completed stream may carry a count

**Status:** Proposed

**Drafted by:** the architect agent, 2026-12-22, by reading at main 3e6e5ffc; corrected at the form gate, by reading at main fe42488c.

**Related:** ADR-004 (binary data plane; Amendment 4), ADR-010 rules 6 and 7, ADR-018, ADR-019, ADR-020, ADR-021 decision 10, ADR-034 Decision 4; docs/02, docs/10.

## Context

A stream on the data plane ends with exactly one terminal: completed, cancelled, or one of the failures. A failure carries text. A completed end carries nothing: the source ends (`BatchSource::next_into` gives none) and the frame is code 0 with an empty detail.

ADR-034 Decision 4 allows a row of a type the engine does not read to be counted and shown. The Note on that ADR extends this, for one engine statement, to a row whose bytes the decoder refuses. The statement is the one that reads the rows a stored box cannot place. Its count is known only when the last row has been read. The mint's response was sent long before, and a batch's metadata is about that batch. No existing member can carry it.

ADR-021 decision 10 kept the data plane unchanged for its own cut. That is a precedent for care, not a rule against this change.

## The ways weighed

1. **A completed terminal of its own that carries typed facts.** Chosen.
2. **More bytes on code 0.** Refused: a reader that does not know them reads "complete" and never learns that rows were not read.
3. **A typed failure.** Refused: the stream did not fail, and a reader told of a failure may retry and meets the same rows.
4. **Metadata inside a last batch.** Refused: it needs an empty batch where no row was readable, and hides an end-of-stream fact in a payload the data plane does not read.
5. **A new control-plane command** to ask for the count afterwards. Refused: a second round trip, a registry of ended streams, and a new command for one number.
6. **Text in the completed terminal's detail.** Refused: a number would be parsed out of prose.

## Decision

1. A source may state, once and only at a clean end, a completion: the rows it could not read, and whether a declared row limit stopped it.
2. It is sent as its own terminal code, **6**, in a fixed binary layout of 10 bytes: the code; the count, 8 bytes, big-endian; one byte, 0 or 1. No JSON and no text.
3. Code **5** is reserved and never sent, because the shell's reader already uses that place for a condition of its own.
4. A stream whose source states nothing ends with code 0, byte for byte as before.
5. Code 6 is a completed end. No cancelled, failed or source-changed end carries a completion, and a completion left unsent after a cancel is not reported as completed.
6. A statement that states a completion states one at every clean end, both facts zero included. If the facts are missing at its end, the source reports a failure. It never lets such a stream end with code 0.
7. The data plane does not interpret the facts. Which statement states them, and what they mean, belongs to the module that owns the statement.
8. The facts are results of the read, as a row count is. They are not instrument surface, and ADR-004 Amendment 4 is not widened by them.
9. The subprotocol name stays `spatial-dp.v0`. A reader that does not know code 6 must take it as an unknown terminal and never as a complete stream. A source sends it only for a request that asked for that statement, and that request exists only from the control-plane version that adds it.

## Consequences

- A client that asks for such a statement needs a reader for code 6 and a terminal kind for it. Every reader that treats "completed" as "nothing was left out" must look at the count.
- Two codes mean a completed end. A reader that tests for code 0 alone takes a good read of this statement as a failure.
- The pump gains one item, and its reader one arm in each place that ends a stream.
- The raw-parameter server never asks for the statement and sends no code 6.
- A further fact at a stream's end needs a new code or an amendment here; the layout is not open-ended.

## What this ADR does not decide

- which rows are counted, or for which statements (ADR-034);
- what a user is shown;
- the value of any row limit;
- tickets, origins or sessions (ADR-019, ADR-020).
```

---

# Step 4. The Note for ADR-034

**Does Decision 4 cover damaged bytes?** No. It speaks of a row of a type the engine does not read, and by its letter only under an empty `geometry_types`. O2 is the same row under a list that is not empty. Bytes that are not a well-formed geometry are neither. The Note must extend treatment (b) in so many words, and text B does.

| Clause of the draft | Kind |
|---|---|
| 1, treatment (b), counted, stream goes on | true after P-A, but see above: Decision 4 alone does not reach damaged bytes |
| 1, "reads, once for a generation" | true only after P-B. P-A lets the read be asked any number of times |
| 1, every other statement keeps (a); "a projected query" | rule, true today. The words are imprecise: this statement can carry a projection too |
| 2, what is not counted | true after P-A. It should say that short bytes may be damaged ones |
| 3, on the completed terminal, not in `describe` | true after P-A |
| 4, what it may not imply | rule, held by P-B |
| 5, Decision 5 unchanged | true |
| 6, "and O2" stays open | **untrue.** Refusals 5, 11, 18, 22 and 26 are rows of a type the open's encoding does not read. In a file with a non-empty list that is O2, and this statement counts them |

**Does the form say when it lands?** No. Pair 14.

# Text B. The Note whole

```
## Note <date> — open items O1 and O2, for one statement: a row the decoder refuses is counted

*Appended under the advisor's ruling <id>, under the human's delegation of 2026-11-13, not the human's words. The text above is unchanged, the Status line, the Acceptance and its quoted words included. Implementation: `governance/forms/engine/COVERING-UNPLACED-ROWS-STATEMENT-AND-COUNT-FULL-PREREGISTRATION.md`.*

1. **Scope.** One engine statement takes treatment (b) of Decision 4: the one that reads the rows whose stored box is missing, not finite or out of order. A row it hands to the decoder and the decoder refuses is counted, and the stream goes on. This holds for a row of a type the open's encoding does not read, whether the file's `geometry_types` is empty (O1) or not (O2). For this statement it is extended to a row whose bytes are not a geometry the decoder accepts, which Decision 4 does not speak of.
2. **Every other statement** keeps treatment (a), as the Acceptance's item 5 has it: a tile, the first look, any other query with or without columns, every export.
3. **What is not counted.** A NULL geometry, a geometry of fewer than 21 bytes, sound or damaged, and an empty Point in its usual form are left out by that statement and are not in the count. Where the statement stops at its row limit, the count is of the rows it read.
4. **Where the count is.** On the statement's completed terminal (ADR-038). It is not a member of `describe`, and nothing is read for it at open.
5. **What it may not imply.** Decision 4's (b) binds the client: while the count is above zero, or the statement stopped at its row limit, nothing shown may imply that every row is drawn.
6. **Decision 5 is unchanged.** A counted row gives no wire row, and no part becomes a row.
7. **Still open.** O1 and O2 for every other statement.
```

| Clause | Held by |
|---|---|
| 1 | U5, K1 |
| 2 | U14, U15; the plan field that is `None` elsewhere |
| 3 | U7, U9 |
| 4 | K1, K2; no edit to `describe` |
| 5 | **P-B's named test.** In the draft this was clause 4, and ADV-2026-12-22-14 item 5 names it by that number |
| 6 | U5 |
| 7 | nothing in the piece touches another statement |

If the renumbering is unwelcome, join clauses 1 and 2; nothing else changes.

---

# Step 5. The refusal

**Code:** `skp.unplaced_rows_with_bbox`, built by `SkpError::protocol`, with no fields.

**Words:**

```
refused: `unplaced_rows` is true and `bbox` is not null. This read takes no area, so `bbox` must be null when `unplaced_rows` is true.
```

| Clause | The code fact |
|---|---|
| "`unplaced_rows` is true and `bbox` is not null" | the exact condition tested; in Rust, `unplaced_rows && bbox.is_some()` |
| "This read takes no area" | `stream_unplaced_rows_with_cancel(filter, projection, limit, cancel)` has no area parameter (§2.2) |
| "`bbox` must be null when `unplaced_rows` is true" | the one other value of `bbox` that passes this check |

It states kernel facts and no consequence for the map. It is a message of a request the shipped app would send only by a fault in P-B. The words are the advisor's to rule.

**Its place:** the first check in `build_viewport_query`, before the projection, the filter's `Admission` lease, the `Stream` lease and the ticket. A `bbox_crs` beside a null `bbox` is not read today and stays so; SKP-V0.md should say that.

---

# Step 6. The protocol literal

**One literal: yes.** The member and the code reach an old party only together: code 6 is sent only when the member asked for it. SKP moves once. The data plane keeps its name, by ADR-038.

**Each side fails safely:**
- An older client's request lacks the member, a plain `bool` with no default, and is refused at deserialization.
- An older kernel has `deny_unknown_fields` and refuses the member.
- On the Tauri binding both arrive as a deserialization error, not as the version refusal. The form's table says so correctly.
- An older reader takes code 6 as a decode failure, never as complete.

**Places with exact lists that §7 does not name:**

| # | File | What it holds | Effect |
|---|---|---|---|
| 1 | frontends/shell/src/skp/__tests__/fixtures.test.ts | three exact key lists for `viewport_query` | red |
| 2 | frontends/shell/src/console/renderTruth.test.ts | `REQUEST_KEY_SETS.viewport_query` | red |
| 3 | frontends/shell/e2e/console.mjs | `expectedKeys` in `stepHexlim` | the step HEXLIM' throws in the app |
| 4 | frontends/shell/e2e/README.md | the same key set in prose | stale |
| 5 | protocol/data-plane/README.md | "A closed pump channel is `TERM_COMPLETED`" (verbatim part) | still true, no longer the whole of a completed end |

Number 3 is not seen by any unit suite. It runs only when the app runs, so P-B's app run must include it.

**Inside a file already listed:** SKP-V0.md names the literal also in later sections (its §10 to §15), beyond §4 item 3. Pair 11 covers them.

**Searched and complete:** the 17 kernel test files, kernel/src/skp.rs's own tests, commands.rs, the SKP fixtures, the conformance files, and every other holder of `skp/0.18` outside state/ and governance/. MANUAL-WALKTHROUGH.md mentions it as a past record; no change.

---

# Step 7. The claims against the design

**What each row meets:**

| Row, box of the first kind | Outcome by design | Form's claim |
|---|---|---|
| sound geometry | delivered | right |
| NULL geometry | left out, not counted | C1 too wide |
| under 21 bytes, sound or damaged | left out, not counted | C1, C2 too wide |
| empty Point, the usual bits | left out, not counted | C1, C2 too wide |
| empty Point, other NaN bits | counted (refusal 19) | right; U5 or U7 should hold it |
| a type the encoding does not read | counted | right |
| damaged, 21 bytes or more | counted | right |
| the 100,000th row past the guards | read | right |
| the next row past the guards | not read; the limit is said | C1, C2 too wide |
| further rows, all guarded | the limit is not said | right (§2.8) |
| NULL or negative id | ends by name | C1 too wide |
| a NULL id on a **guarded** row in a chunk that is read | also ends by name, since `column_u64` runs over the chunk first | nowhere said; in pair 16 |
| a feature over the batch ceiling | ends by name | C1 too wide |
| the filter's answer is NULL | left out | right (U3) |

**The other claims:**
- **C3, C4, C6, C8, C9:** the design gives them. C4 rests on the rollback of 2.3 for refusals 4 to 16; the Point and line builders append only after decoding.
- **C5:** given once F5's rule is in.
- **C7:** F3.
- **§2.1, complement:** right. `m - m = 0` is true only for a finite value, and the six terms negate the tile clause after P-C, NULL included.
- **§2.8:** right. docs/08's Polygons set has 100,000 features and 10 million vertices.

---

# Step 8. The lease, the cancel, the pool

**What is held, and for how long:**

| Moment | Held |
|---|---|
| the filter's admission, only with a filter | one `Admission` connection, for the check |
| from the mint to the producer's end | one of four `Stream` connections |
| from START to the terminal | one of the data plane's four streams |
| the reader stops granting credit | both stay held, with no time limit |

**What a cancel does:**

| Moment | Effect |
|---|---|
| before START | the ticket's own rules; nothing new |
| before or during execution | the token interrupts DuckDB; the end is cancelled, no count |
| between rows | seen at the row's check |
| in a long run of guarded or counted rows | seen, because the check is step 1 for every row. The order in §2.2 is right |
| after the last row, completion queued | D3: cancelled or failed as today, never completed |
| after the terminal was sent | no effect; the read was complete |

**What a user can notice.** Three tiles, the untiled first look and this read are five candidates for four connections. The fifth is refused as `engine.connections_exhausted`, and a tile is retried once. kernel/README.md also reasons that admissions "cannot collide" at three tiles and one baseline (paraphrase); a fifth filtered request breaks that. Both are P-B's to settle, since only P-B issues the read. Pair 13 binds P-B to say how.

---

# Step 9. The figures

| Figure in the form | In the trial's report | Limits beside it |
|---|---|---|
| S p95 30.890 | yes | §0 |
| P p95 250.632 | yes | §0 |
| BA p50 438.904, p95 521.246, 100,000 rows | yes | §0, and §2.8 says nothing above it is measured |
| stops 61.8, 501.3, 1,563.8 | derived correctly | – |

The form speaks of no gain. It uses the figures only for the limit and the stops. §0 carries ADV-2026-12-22-08 item 4's limits, and block-on-sight 11 guards later text. No figure in the form or here is new.

---

# Step 10. Posture

**(a) Anything docs/09 covers: changes nothing.** No network use, socket, origin, credential, grant or file access is added. The filter passes the same admission. The statement's text is fixed in the engine, with only the file's own column names quoted in.

**(b) How the data plane admits a consumer, ADR-019 and ADR-020: changes nothing.** The member is read at the mint. START still carries only the ticket. Ticket life, single use, the pending ceiling, the origin check, session and token are untouched. The data-plane crate does change, at a stream's end only.

**(c) What the page may call, its commands and `capabilities/`: changes.** The existing `viewport_query` request takes one more member. No command is added or removed. No file under `capabilities/` changes.

**The terms of ADV-2026-12-22-13 item 2:**

| Term | Holds |
|---|---|
| no command is added or removed | yes |
| no file under `capabilities/` changes | yes |
| the member reaches only rows of a file that is already open | yes; the handle is resolved as today |
| under the same filter checks | yes; the same calls, in the same order |
| nothing changes in who may connect | yes |
| nothing changes in how a consumer is admitted | yes |

**What the draft for the human does not say** (facts, for the advisor to weigh):
1. The count is not of every row left out. Rows with no geometry, with very short bytes or with an empty point are left out and not counted.
2. Where the read stops at its limit, the count is only of what was read.
3. The member is in every such request, so the version of the interface moves by one step for both sides.
4. The read uses one of four connections, so a map tile may be refused while it runs.
5. "Reads those rows once" is what P-B will do. P-A alone does not prevent a second read.
6. The page can already read these rows with a request that has no area, so no new data is opened to it.

None of the six contradicts a term.

---

# Step 11. KNOWN-LIMITATIONS

**In the shipped app nothing becomes untrue with P-A alone,** because nothing asks for the statement until P-B, and the two merge together.

| Item | Whose wording | With P-A's code, of the engine | With P-B, in the app |
|---|---|---|---|
| 31 | the human's | its sentences that nothing is skipped and no row counted, that a null geometry stops any stream that reads it, and that an unread type stops the stream | the same three |
| 90 | the advisor's | – | that nothing says rows were left out, for the map. The export part stays true |
| 105 | the advisor's | – | its account of what the map reads under such a filter gains one read |
| 56 | the human's, with spans by the advisor | – | the list of what may hold the four connections |
| new item | the advisor's to rule | – | the limit; the uncounted geometries |
| 8, 9, 28, 58, 104 | – | unchanged | unchanged |

Form §10 names the right items and the right place. Item 31 is the human's wording: the wording-block rule applies, with the exact words drafted in P-B's form.

---

# Step 12. P-B and P-C

**Nothing here has to be undone.**
- `viewportQuery` sends `false` and P-B turns it into an argument, as §2.6 says.
- Repeats before P-C are P-B's to drop by id; §2.1 says so.
- P-C's clause must be the exact complement. §2.1 gives the six terms, and P-C's form should test the pair.

**What P-B's form must carry because of P-A:**
1. The test that holds the Note's clause on what may not be implied, by name.
2. When the read is issued, and how it stays within four streams and the admission connections, with items 56 and kernel/README.md corrected.
3. A code 0 on this statement is taken as a fault.
4. Every reader that tests for `completed` alone, searched and changed.
5. HEXLIM' in its app run.
6. It asks only where `describe` says `covering_bbox` is true. The text of `NoCoveringBbox` speaks of a viewport filter, which this read does not have. It should not reach a user from here.

---

# The pairs

Each OLD line stands once in form-pa.md. Every pair is "before the commit" and needs no further read by me. Pair 10 waits also for the advisor's word on the refusal.

**1.**
OLD
```
- C1. The statement returns every first-kind row the filter keeps, and no other row.
```
NEW
```
- C1. The statement selects every first-kind row the filter keeps, and no other row. At a completed end each selected row was delivered, left out by a guard, counted, or not reached because of the limit. A NULL or negative id, or one feature over the batch ceiling, ends the stream by name instead.
```

**2.**
OLD
```
- C2. With an area over the whole file, it misses no row that has a geometry, before P-C and after.
```
NEW
```
- C2. Take an area that contains every stored box that is finite and in order. Every row the filter keeps then meets the condition of the area's statement, of this statement, or of both, before P-C and after. Where both end completed, a row is in neither answer only by this statement's guards, its count or its limit.
```

**3.**
OLD
```
- C7. The statement is cancellable like every other stream, and holds one lease of class `Stream`.
```
NEW
```
- C7. The statement is cancellable like every other stream, and holds one lease of class `Stream`. With a filter, the mint first takes and gives back one lease of class `Admission`, as for every filtered query.
```

**4.**
OLD
```
| C2 | an id in neither set in U2 |
```
NEW
```
| C2 | an id in neither set in U2 that is not a guarded or a counted row of its fixture |
```

**5.**
OLD
```
- *Before P-C:* a tile under main's clause may also return some first-kind rows, for example an inverted box that passes the comparisons. Such a row can come from both. Repeats are then the holder's to drop by id, which P-B states and proves. None is lost: C2 holds with either clause.
```
NEW
```
- *Before P-C:* a tile under main's clause may also return some first-kind rows, for example an inverted box that passes the comparisons. Such a row can come from both. Repeats are then the holder's to drop by id, which P-B states and proves. No row falls between the two conditions: C2 holds with either clause.
```

**6.**
OLD
```
- **`StreamPlan` gains one private field:** the row limit of this statement. It is `None` on every other plan, and `Some` is what puts `produce` in counted mode.
```
NEW
```
- **`StreamPlan` gains one private field:** the row limit of this statement. It is `None` on every other plan, and `Some` is what puts `produce` in counted mode.
- **`compact_attribute_retention`** is true for this plan when a projection is given, as for `stream_projected_with_cancel`, and false without one. The doc and code comments that name that entry as the only one are corrected.
```

**7.**
OLD
```
  5. `push_wkb`. `EngineError::Wkb` adds one to the count and cuts the attribute run. Any other error returns.
```
NEW
```
  5. `push_wkb`. `EngineError::Wkb` adds one to the count and cuts the attribute run. Any other error returns. The 31 refusals counted, and the 11 causes that stop the stream, are the two tables of part 2 of state/drafts/2026-12-22-covering-value-fault-piece-p-a-the-carrier-with-the-file-statement-and-its-count-form-architect-draft.md, at main fe42488c; U5 takes its rows from the first by number.
```

**8.**
OLD
```
- **Refused by name** as `NoCoveringBbox`, with the same detail as an area query, before any lease.
```
NEW
```
- **Refused by name** as `NoCoveringBbox`, with the same detail as an area query, before any `Stream` lease. With a filter, the filter's admission has by then taken and given back its `Admission` lease, as for an area query.
```

**9.**
OLD
```
- `lib.rs`: `open_unplaced_rows_stream` beside `open_engine_stream`; `EngineSource::completion` reads the stats' outcome.
```
NEW
```
- `lib.rs`: `open_unplaced_rows_stream` beside `open_engine_stream`; `EngineSource::completion` reads the stats' outcome.
- **This statement's clean end is always code 6,** also when both facts are zero. `EngineSource` knows that it was opened for this statement. If the stream ends and the stats hold no outcome, which is what a producer that died leaves, `next_into` gives a failure through `EngineError::InternalInconsistency` and never a plain end. The detail's words are the advisor's. No ordinary input reaches this branch: M21 is its proof.
```

Words proposed for that detail, for the advisor: `the read ended without its count of unread rows`. Clause check: the sender was dropped (the read ended), and the stats' outcome is `None` (without its count).

**10.**
OLD
```
- `skp.rs`: `viewport_query_mint` chooses between the two by the member. A request with the member true and an area is refused before any lease or ticket, by a new `skp.*` code. The code and its text are open point 8. Filter and projection admission are the same calls, in the same order.
```
NEW
```
- `skp.rs`: `viewport_query_mint` chooses between the two by the member. Filter and projection admission are the same calls, in the same order.
- **An area with the member** is refused as `skp.unplaced_rows_with_bbox`, with no fields. It is the first check of `build_viewport_query`: before the projection, the filter, a lease of either class and the ticket. The words, proposed by the architect at the form gate and ruled by the advisor before the code: "refused: `unplaced_rows` is true and `bbox` is not null. This read takes no area, so `bbox` must be null when `unplaced_rows` is true." A `bbox_crs` beside a null `bbox` is not read, as today.
```

**11.**
OLD
```
- SKP-V0.md: §1's request; the literal in §4 item 3; a §8 entry that says the data plane does change; the terminal's code 6.
```
NEW
```
- SKP-V0.md: §1's request; the literal in §4 item 3 and in every later section that names the current one; the new refusal beside the protocol-level codes; a §8 entry that says the data plane does change; the terminal's code 6.
```

**12.**
OLD
```
All fixtures on both sides change in the commit that changes the literal: `requests-accept.json`, `refusals-at-deserialize.json`, `refusals-any-layer.json`, the twelve `v0-*.json` files, `fixtures.rs`, the conformance README, and the shell's four test files. The fixture that names the next unsupported version moves to `skp/0.20`.
```
NEW
```
All fixtures on both sides change in the commit that changes the literal: `requests-accept.json`, `refusals-at-deserialize.json`, `refusals-any-layer.json`, the twelve `v0-*.json` files, `fixtures.rs`, the conformance README, and the shell's four test files. The fixture that names the next unsupported version moves to `skp/0.20`.

Three more files hold an exact list of the request's members and change in the same commit: `skp/__tests__/fixtures.test.ts` (three lists), `console/renderTruth.test.ts` (`REQUEST_KEY_SETS`) and `e2e/console.mjs` (`stepHexlim`), with its passage in `e2e/README.md`. No unit suite reads the e2e list. Its step HEXLIM' runs in P-B's app run.
```

**13.**
OLD
```
- **Lease:** one `Stream`-class lease, held from the mint, one of `MAX_STREAM_CONNECTIONS` (4). A fifth is refused, never queued.
```
NEW
```
- **Lease:** one `Stream`-class lease, held from the mint, one of `MAX_STREAM_CONNECTIONS` (4). A fifth is refused, never queued. With a filter, one `Admission`-class lease comes first and is given back before the `Stream` lease. ADR-033 and kernel/README.md size both classes for three tiles and one baseline. P-B, which issues the statement beside them, states how it stays within both and corrects kernel/README.md.
```

**14.**
OLD
```
- **Commit order in the range:** this form; ADR-038 and the Note; the data plane; the engine; then the control plane, kernel and shell literal together; then the timed series and its record.
```
NEW
```
- **Commit order in the range:** this form; ADR-038, Proposed; the data plane; the engine; then the control plane, kernel and shell literal together; then the timed series and its record.
- **The Note for ADR-034** is committed in P-A's range only once P-B's committed form names the test that holds its clause on what the count may not imply (ADV-2026-12-22-14 item 5). Until then it is not in the range, and P-A's closing amendment waits for it.
```

**15.**
OLD
```
| U2 | `an_area_over_the_whole_file_and_the_unplaced_rows_together_miss_no_row_with_a_geometry` | absent |
```
NEW
```
| U2 | `an_area_over_the_whole_file_and_the_unplaced_rows_together_miss_only_the_guarded_and_counted_rows` (below the limit; the missing ids equal a list written in the test) | absent |
```

**16.**
OLD
```
| U8 | `a_failure_that_is_not_a_decoders_refusal_stops_the_unplaced_rows_by_name` (a NULL id; a feature over the ceiling) | absent |
```
NEW
```
| U8 | `a_failure_that_is_not_a_decoders_refusal_stops_the_unplaced_rows_by_name` (a NULL id; a negative id; a NULL id on a row a guard would leave out, since ids are read a chunk at a time before the guards; a feature over the ceiling) | absent |
```

**17.**
OLD
```
| U10 | `a_statement_stopped_at_its_limit_gives_up_its_connection_and_the_next_query_runs` | absent |
```
NEW
```
| U10 | `a_statement_stopped_at_its_limit_gives_up_its_connection_and_the_next_query_runs` (the next stream's `connection_facts().physical_id` differs from the stopped one's, and its rows are right) | absent |
```

**18.**
OLD
```
| K1 | `the_unplaced_rows_and_their_count_arrive_through_a_ticket_and_a_real_socket` | absent |
```
NEW
```
| K1 | `the_unplaced_rows_and_their_count_arrive_through_a_ticket_and_a_real_socket` (a file with counted rows; the same with a small limit; and a file with no first-kind row, whose end is code 6 with both facts zero and no batch) | absent |
```

**19.**
OLD
```
| K3 | `unplaced_rows_with_an_area_are_refused_by_name_before_any_ticket` | absent |
```
NEW
```
| K3 | `unplaced_rows_with_an_area_are_refused_by_name_before_any_ticket` (also with an unknown column and a filter that is not admitted in the same request: the answer is this refusal, so it comes first) | absent |
```

**20.**
OLD
```
- P2. Every test green on main stays green with no change but the one-line member and the literal.
```
NEW
```
- P2. Every test green on main stays green with no change but the member, in requests and in the exact member lists of §2.6, and the literal.
```

**21.**
OLD
```
| the member in 17 kernel test files, and in two product files' tests | 17 | 30 |
```
NEW
```
| the member in 17 kernel test files, and in two product files' tests; K6 in one of the 17, wire_bytes_invariant.rs, 90 | 17 | 120 |
```

**22.**
OLD
```
| shell tests: RefusalBlock, admitDataset, saveProject, client | 4 | 46 |
```
NEW
```
| shell tests: RefusalBlock, admitDataset, saveProject, client 46; fixtures.test.ts, renderTruth.test.ts, e2e/console.mjs 14 | 7 | 60 |
```

**23.**
OLD
```
| **Tests** | **42** | **1,601** |
| **Documents:** ADR-038 110, ADR-034 22, docs/README.md 2, kernel/RESULTS.md 60 | **4** | **194** |
| **Total** | **63** | **2,418** |
```
NEW
```
| **Tests** | **45** | **1,705** |
| **Documents:** ADR-038 110, ADR-034 22, docs/README.md 2, kernel/RESULTS.md 60, protocol/data-plane/README.md 10, frontends/shell/e2e/README.md 4 | **6** | **208** |
| **Total** | **68** | **2,536** |
```

**24.**
OLD
```
**Ceilings:** product 750 lines, tests 1,900, files 66. Over any of them is class 8, and this section is not edited.
```
NEW
```
**Ceilings:** product 750 lines, tests 2,000, files 72. Over any of them is class 8, and this section is not edited.
```

The line counts in 21 to 24 are my estimates. The arithmetic: files 17 + 45 + 6 = 68; tests 1,601 + 90 + 14 = 1,705; total 623 + 1,705 + 208 = 2,536. The form is not committed, so this is not an overrun.

**25.**
OLD
```
| M20 | a serde default put on the member | S1 |
```
NEW
```
| M20 | a serde default put on the member | S1 |
| M21 | the outcome not set at the clean end | U9, and K1 by a failure, never by code 0 |
| M22 | the completion given only while no trace runs | K6 |
```

**26.**
OLD
```
- **Each form gate says in so many words,** for docs/09, for the data plane's admission under ADR-019 and ADR-020, and for the page's calls, commands and `capabilities/`, whether this piece changes it (ADV-2026-12-21-10 item 4).
```
NEW
```
- **Each of the four gates says in so many words,** for docs/09, for the data plane's admission under ADR-019 and ADR-020, and for the page's calls, commands and `capabilities/`, whether this piece changes it (ADV-2026-12-21-10 item 4). It also says whether each term of ADV-2026-12-22-13 item 2 holds, once the human's word on it is filed (ADV-2026-12-22-14 item 8).
```

**27.**
OLD
```
- **Merge order:** P-A and P-B together; item 90's node before P-C; P-C last. No state on main is worse than today's: after P-A and P-B, tiles still leave rows out, and the statement brings them.
```
NEW
```
- **Merge order:** P-A and P-B together; item 90's node before P-C; P-C last. No state on main leaves out a row that is brought today: after P-A and P-B, tiles still leave rows out, and the statement brings those it can read. The cost is one more read of the file and one more of the four stream connections while it runs, so a tile may be refused that would run today. P-B states how it keeps that small.
```

**28.**
OLD
```
**Before the closing amendment:** the workspace tests, clippy and fmt; the shell's tests and build; the 20 mutations, each with its changed line in the report; `verify-cites`; the generated ADR index.
```
NEW
```
**Before the closing amendment:** the workspace tests, clippy and fmt; the shell's tests and build; the 22 mutations, each with its changed line in the report; `verify-cites`; the generated ADR index.
```

**29.**
OLD
```
| K5 | `a_reader_that_gives_no_credit_holds_the_unplaced_rows_lease_and_a_cancel_frees_it` | absent |
```
NEW
```
| K5 | `a_reader_that_gives_no_credit_holds_the_unplaced_rows_lease_and_a_cancel_frees_it` | absent |
| K6 | `wire_bytes_invariant_holds_for_the_unplaced_rows_case_too`, in `kernel/tests/wire_bytes_invariant.rs`: every frame, the counted terminal included, is the same with tracing on and off (ADR-004 Amendment 4) | absent |
```

**30.** (for pair 9)
OLD
```
2. A count or a limit fact on a terminal that is not a clean end.
```
NEW
```
2. A count or a limit fact on a terminal that is not a clean end, or a clean end of this statement sent as code 0.
```

**31.** (for pair 14; the class line)
OLD
```
- `SUBPROTOCOL` stays `spatial-dp.v0` (ADR-038).
```
NEW
```
- `SUBPROTOCOL` stays `spatial-dp.v0` (ADR-038).
- `protocol/data-plane/README.md` says that a completed end is code 0 or, where the source gives a completion, code 6.
```

Texts A and B replace the drafts of parts 4 and 5 of the architect's draft. Text A can be committed with no further read by me. Text B waits for the advisor's fence and for P-B's form.

---

# Files read

**Whole:**
- In D:/wt-data/pa-fgate-1222/a/: form-pa.md, adv-14.md, adv-13-draft.md.
- In D:/wt/read-main-fe42488c:
  - ADV-2026-12-22-08 and ADV-2026-12-21-10;
  - docs/01, 02, 04, 08, 09, 10; ADR-004, 018, 019, 033, 034;
  - protocol/data-plane/src: pump.rs, wire.rs, transport.rs, adapter_ws.rs;
  - engine/src/pool.rs; frontends/shell/src/streaming/transport.ts;
  - the architect's draft of P-A.

**In part:**
- engine/src: stream.rs, wkb.rs, dataset.rs, error.rs
- kernel/src: lib.rs, skp.rs; kernel/tests/wire_bytes_invariant.rs; engine/tests/connection_reuse.rs (by search)
- protocol/skp/src/v0: commands.rs, error.rs; SKP-V0.md
- ADR-010 (rules 5 to 7), ADR-020, ADR-021
- governance/AUTONOMY.md §21 and §22; docs/PREREGISTRATION-TEMPLATE.md
- KNOWN-LIMITATIONS items 8, 9, 28, 31, 56, 58, 90, 104, 105
- protocol/data-plane/README.md; kernel/README.md
- frontends/shell: src/streaming/wire.ts, src/skp/__tests__/fixtures.test.ts, src/console/renderTruth.test.ts, e2e/console.mjs, e2e/README.md, MANUAL-WALKTHROUGH.md

**By search only:** every holder of the literal, the members and the codes; the trial's report for the figures above; ADV-2026-12-22-04 to -07; the conformance files.

**Not read:** the reviewer's report; the rest of the files above; ADV-2026-12-17-09, the design packet, and Section D of lead-data's draft, so the form's "byte copy" of statement B is not checked against its source by me; P-B's and P-C's forms. No test was run and no figure recomputed from raw data.

Departures from the brief:
- ADR-038's draft has seven decisions, not five. I judged all seven. The first line's "5 of 5" follows the brief's form.
- Texts A and B have more clauses than the drafts. In text A, decisions 6 and 8 and the second way weighed are new. In text B the draft's clause 1 is split in two, so its clause 4 is now clause 5.
- One proposed string beyond the refusal: the detail under pair 9. It is the advisor's to rule.
- Quotation marks round the form's, the ADR's and the Note's words quote those files as read. Other statements about sources are paraphrase unless marked verbatim.
- My first part of this work was summarized before the report was written. For the pairs I read form-pa.md, both rulings and the draft's parts 2 to 9 again. The other findings rest on the summary's notes and the searches made after it.
- I did not time the work, so I cannot say whether it kept within the 60 minutes.
- Two prints were longer than the tool showed. I did not open the saved copies; one was read again in parts, and the other's needed lines were visible.

REPORT PATH: state/consults/gates/2026-12-22-covering-piece-p-a-form-gate-architect.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's form gate for piece P-A, as it arrived, its lines without the two-space indent the message frame adds (46141 bytes, sha256 918719bdbac00dc8541ead4be66308894befbbb90882a6f975e8c8ec646ec0d3). The custodian checked by script that each of the thirty-one places its pairs name is found once in the form's text, which is filed as a draft in ledger 1222g. The places that both gates correct are set side by side in a file beside the consults of this day.*
