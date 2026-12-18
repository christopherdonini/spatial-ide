**A lead, not gate evidence:** by the human's two messages of 2026-12-18 on the second and third batches (`state/directives/2026-12-18-the-humans-message-the-second-batch-of-platform-runs-are-leads-the-wide-decimal-reproduced-g-vi-has-no-node.md`, `state/directives/2026-12-18-the-humans-second-message-on-the-platform-runs-the-wide-decimal-decided-before-the-tag-a-run-an-assessment-one-question.md`) and the advisor's rulings ADV-2026-12-18-35 item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-35-the-second-batch-of-platform-runs-leads-g-vi-gets-a-node-the-wide-decimal-s1-v0-2s-items-104-and-105.md`) and ADV-2026-12-18-37 item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-37-the-wide-decimal-decided-before-the-tag-a-run-at-release-v0-2-and-main-and-the-architects-assessment.md`), these reports are filed as consults in the way of the day's first batch, and no merge, gate or build waits for them; each is a lead.
*Custodian's filing note (2026-12-18): a Claude Platform session's report, filed under that message and that ruling; a reading and not Authority. A run of the third batch, filed the same way with no further ruling by ADV-2026-12-18-35 item 2; the one fault it names, the wide decimal, is unconfirmed in it and is the one ADV-2026-12-18-35 item 6 already grades. It was read for a personal matter before filing (ADV-2026-11-26-07) by a script's screen for the kinds that ruling names and for names, accounts, addresses, paths and figures of the laptop, with every line the screen flagged read, and by a search for the words ADV-2026-12-18-35 item 2 names; none was a personal matter. Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-18/PRE-READ-E-EXPLAINING-A-FILTER-RESULT-2026-12-18.md` (22154 bytes, sha256 14541e2b5fee4454370a466764dae56336c3721e8b6cf41bf802e34d5c1a5662; modified 2026-12-18T17:10:18Z), named in that folder's INDEX.md as run 11: session sesn_016wWhTte7oVUDE6gk8RgjfT, agent spatial-ide-drift-sweeper (claude-fable-5-2, effort high), US$ 5.29 of a US$ 13.00 limit, 601 s active, ended on end_turn; the INDEX.md as it stood at filing: 5663 bytes, sha256 3153571a33e38622d722732437aea8413514a129f7f27190e27546aed4734035, modified 2026-12-18T17:17:15Z, which also names a handoff file written by the Cowork chat, not filed here.*

---

# Pre-read E: explaining why a feature matches a filter or does not, 2026-12-18 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-fable-5-2, effort high; agent `spatial-ide-drift-sweeper` version 2, system prompt replaced for the session (SYSTEM-OVERRIDE-READ in REQUESTS.md)) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was efa079a6 when the first batch of the day started; the report names the commit it checked out). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_016wWhTte7oVUDE6gk8RgjfT) through the platform API at 2026-12-18T16:50Z at the human's request and fetched the agent's final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$5.29 of a US$13.00 limit, 601 active seconds, 1 agent message(s) of which the last is filed. The request is in `REQUESTS.md` (run 11). The report below the rule: 20999 bytes, sha256 2fe715a23968a9c4f30e0988aa2175b232ff01a620cf7a90883ed4fcdbb3d5a5. It is a reading and a lead, not a gate and not a ruling.

---

**Commit read: `23048f316071c426bea52956589e836451c2a300` (head of `main`, 2026-12-18). Every citation below is `path:line @ 23048f3`.**

Read-only. I built and ran nothing, so every statement about what DuckDB returns is by reading or from knowledge, and is marked. I found no record of the 2026-12-18 run at fa36dc45 in the repository, so I checked its leads against the code only. I have no cost meter here; I stopped reading once parts 1 to 6 were supported.

## The short version

- **Nothing today tells "false" from "NULL" for one feature.** The engine delivers only rows where the predicate is true; the shell's "failed" means "a complete result lacks it". Confirmed by reading.
- **The inspector does not know whether its feature passes the filter at all.** Only the Table's Selected scope holds the three states. Confirmed by reading.
- **There is no path that reads one feature by id.** The inspector shows values copied from the batch at the click. The only data path is `viewport_query`. Confirmed by reading.
- **The smallest piece that answers all three questions** is one engine query for one feature id, returning true, false or NULL for each card and for the whole filter. It needs a new SKP command, which the migration plan reserves to the human.
- **A shell-only first slice exists** that answers "does it pass, and from what evidence" and "why can the app not say". It cannot say why a feature fails.

## 1. What exists

**Admission** (all confirmed by reading). `AdmittedPredicate::admit` runs three stages, each gating the next (engine/src/predicate.rs:116-208 @ 23048f3). It keeps only the text and the column names; the parsed tree is dropped (predicate.rs:89-93, :207 @ 23048f3).

- **Parser.** DuckDB's own `json_serialize_sql`, with the text bound as data (predicate.rs:496-506 @ 23048f3). The text is wrapped as `SELECT 1 WHERE (<text>) AND 1=1` and parsed again with `2=2`; both parses must agree (predicate.rs:486-488, :675-716 @ 23048f3).
- **Admitted constructs** (predicate.rs:953-1105 @ 23048f3):
  - literals;
  - one unqualified column name;
  - `AND` and `OR`;
  - every comparison, including `IS [NOT] DISTINCT FROM` (:2374-2383);
  - `BETWEEN`;
  - `NOT`, `IS NULL`, `IS NOT NULL`;
  - `IN` with a literal list;
  - `+ - * /`;
  - `LIKE` and `ILIKE` with a literal pattern.
- **Literals:** integer, decimal, double, string, NULL (predicate.rs:1807-1880 @ 23048f3). `TRUE` and `FALSE` parse as a cast and are refused (predicate.rs:1497-1499; engine/tests/filter_type_admission.rs:294-296 @ 23048f3).
- **Ceilings:** 4,096 bytes and depth 32 (predicate.rs:59, :70 @ 23048f3).
- **Refusals**, eleven codes, mapped one to one in kernel/src/skp.rs:2447-2513 @ 23048f3:

| Code `skp.filter_…` | Raised when |
|---|---|
| `unparsable` | DuckDB's parser rejects the text |
| `not_a_single_expression` | more than one statement |
| `construct_not_admitted` | function call, `CAST`, subquery, parameter, star, any unknown node (predicate.rs:1068-1126) |
| `unknown_column` | name not in the file's schema (:1185-1245) |
| `column_not_filterable` | geometry column, dictionary column, refused type, unaddressable name (:1253-1284) |
| `identity_alias_ambiguous` | `id` means two things (:1151-1171) |
| `not_boolean` | inferred type is not BOOLEAN (:1348-1401) |
| `too_long`, `too_deep` | the two ceilings |
| `rejected_by_binder` | DuckDB's binder refuses |
| `type_not_admitted` | operand types outside the declared rules, five reasons (:1421-1448, :2225-2331) |

A pool shortage is a separate error, not a filter code (predicate.rs:412-428 @ 23048f3).

**Composition** (confirmed by reading).
- The panel sends the typed text verbatim; empty means no filter (frontends/shell/src/filter/predicateInput.ts:16-21 @ 23048f3).
- Cards that are on are joined as `(a) AND (b)`; one card goes as its own text (frontends/shell/src/workspace/filterClauses.ts:35-40 @ 23048f3).
- A card that is not one of five simple forms must be on alone (filterClauses.ts:45-61, :84-108 @ 23048f3).
- The view's filter always equals the combination of its cards (frontends/shell/src/workspace/workspaceState.ts:85-87 @ 23048f3).

**Sending and applying** (confirmed by reading).
- Apply and card changes both go through `applyFilter`, which issues a `viewport_query` with no bbox (frontends/shell/src/App.tsx:380-385, :1210-1213, :2313-2333 @ 23048f3).
- The kernel admits the predicate again on every `viewport_query`; it holds no applied filter (kernel/src/skp.rs:2006-2060, call at :2053-2054 @ 23048f3).
- The engine composes `WHERE (<text>) AND <bbox>` (engine/src/stream.rs:1454-1468 @ 23048f3).
- Each delivered batch is stamped with the filter of its stream (frontends/shell/src/canvas/decodeBatch.ts:186-188 @ 23048f3).

**Who decides the three states** (confirmed by reading). Only `secondScope`, for the Table's Selected scope (frontends/shell/src/table/tableScope.ts:40-52 @ 23048f3).

| State | Decided from |
|---|---|
| listed | no filter; or the member was clicked under this filter; or its id is in a batch on the map streamed under this filter; or the Filtered scope's result for this filter holds it (tableScope.ts:47; frontends/shell/src/canvas/WorkingCanvas.tsx:1673-1679) |
| failed | the Filtered scope's result for this filter is complete and lacks the id (tableScope.ts:48); complete means Completed with fewer than 1,000 rows (frontends/shell/src/table/tableSource.ts:55-57) |
| not established | everything else (tableScope.ts:49) |

Tests pin all three (frontends/shell/src/table/tableScope.test.ts:30, :41, :61 @ 23048f3).

**The inspector** (confirmed by reading).
- It shows drawn, outside the view, or in the view and not drawn. It never gives a filter reason (frontends/shell/src/feature/FeaturePanel.tsx:49-65; frontends/shell/src/workspace/selection.ts:162-178 @ 23048f3).
- The click knows the filter of its batch, but the inspected feature drops it (frontends/shell/src/canvas/clickPick.ts:35-38; frontends/shell/src/workspace/viewTransitions.ts:152; workspaceState.ts:57-63 @ 23048f3).

## 2. Three-valued logic as it reaches a user

Nothing tells false from NULL (confirmed by reading). The text goes to DuckDB unchanged (stream.rs:1450-1455 @ 23048f3), so the "returns" column is DuckDB's behaviour at the locked version 1.10505.0 (Cargo.lock:567-568 @ 23048f3). "Admitted" is by reading the type walk.

| Case | Example | Admitted? | Row delivered? | Basis |
|---|---|---|---|---|
| Comparison against NULL | `zone = NULL` | yes (test: filter_type_admission.rs:305) | never; NULL for every row | admission by test; result suspected |
| `<>` against NULL | `zone <> NULL` | yes (predicate.rs:2225-2233) | never | suspected |
| NOT over NULL | `NOT (zone = 'a')`, zone NULL | yes | no; NOT NULL is NULL | suspected |
| AND, one NULL side | `flag AND zone = 'a'` | yes | no, whatever the other side | suspected |
| OR, one NULL side | `flag OR zone = 'a'` | yes | only when the other side is true | suspected |
| Value absent | `zone IS NULL` | yes (:1026) | yes; the only test that sees NULL | suspected |
| NaN under `>` | `f > 0` | yes | yes; DuckDB orders NaN above every value | suspected; matches the lead |
| NaN under `=` | `f = 0`; `f = f` | yes | `f = 0` no; `f = f` yes | suspected |
| Testing for NaN | `isnan(f)` | no: `construct_not_admitted` | not applicable | code (:1068-1105); test with `random()` (:2823-2831) |
| -0.0 | `f = 0` | yes | both 0.0 and -0.0 | suspected; matches the lead |
| Case | `zone = 'A'` vs `'a'` | yes | distinct; `ILIKE` folds; `COLLATE` refused | suspected; refusal by the final arm (:1120-1126), listed as hostile at engine/tests/admission_property_campaign.rs:360 |
| Trailing spaces | `zone = 'a '` | yes | distinct from `'a'` | suspected |
| Normalisation | NFC vs NFD | yes | distinct; nothing normalises | suspected; matches the lead |
| Integer vs decimal literal | `i32 = 1.5` | yes (rule 4, :2262-2286) | never true; the integer is widened to DECIMAL, not rounded | cast direction by test (filter_type_admission.rs:1238-1250); result suspected |
| Integer vs double literal | `i64 = 1e3` | no: `type_not_admitted` | not applicable | test's recorded mutation (filter_type_admission.rs:1547-1548) |
| Float32 vs a large integer | `f32 = 16777217` | yes | matches a stored 16777216 | test (filter_type_admission.rs:122-126) |
| Boolean literal | `flag = TRUE` | no: refused as `CAST` | not applicable | test (filter_type_admission.rs:294-296) |
| Overflow in admitted arithmetic | `i64 * i64 > 0` | yes | the whole stream ends in an error | test (engine/tests/admitted_integer_overflow.rs:4-7, :41) |

The fixture holds NaN and infinity, but the test only checks that the stream ends without error, not which rows it returns (filter_type_admission.rs:1539-1563 @ 23048f3). So no test pins the NaN, -0.0 or text rows above.

The other two leads:
- **A column of a refused type** is left out of the filter namespace, and a filter naming it is refused by name with a reason (predicate.rs:1195-1207, :1235-1241 @ 23048f3). Confirmed by reading. The wire carries only `projectable: true/false`, and the Feature tab lists names only (frontends/shell/src/skp/types.ts:170-179; frontends/shell/src/feature/FeatureTab.tsx:63-69 @ 23048f3). I could not confirm "shown with a reason".
- **decimal256 as Float64** is not confirmed. The gates see whatever type DuckDB's own read reports (engine/src/dataset.rs:1166-1172 @ 23048f3), so nothing in them would catch it. If true, an explanation would be right about a wrong value.

## 3. An explanation without a second evaluator

**What the admission parser produces** (confirmed by reading).
- A JSON tree for each top-level `AND` operand, private and dropped after admission (predicate.rs:512-515, :553 @ 23048f3).
- DuckDB flattens `AND`, so for simple cards the operands line up with the cards in order (the module's own measured note, predicate.rs:638 @ 23048f3).
- **No clause bounds.** The code never reads `query_location` (no match in engine/src). A recorded tree shows it is one offset per node, the operator's for a comparison, not a start and end (state/consults/2026-12-16-covering-value-fault-p0-and-r0-tester-report.md:1940 @ 23048f3). Suspected for the general case.
- No use of `json_deserialize_sql` anywhere in the Rust code.

**The path a one-feature query would ride** (confirmed by reading).
- No such path exists. The eleven client calls are in frontends/shell/src/skp/client.ts:88-210 @ 23048f3.
- The engine already writes `<id source column> = <n>` conditions, but only in two index seams the product plan does not use (stream.rs:1500-1516, :1594, :1668 @ 23048f3).
- It already puts an admitted predicate in a SELECT list, at bind admission (predicate.rs:1368 @ 23048f3).
- A scan needs a connection: four for streams, one for maintenance, four for admission (engine/src/pool.rs:99, :106, :132 @ 23048f3). The map and the Table already contend for the four stream connections (KNOWN-LIMITATIONS.md:499-500 @ 23048f3).

| Option | What it adds | Cost of one ask | Cannot explain |
|---|---|---|---|
| **A. Engine, per card** | Request: dataset, feature id, the card texts. Engine admits each text, then one query selecting `(card)` for each and the whole, where the id matches | One admission per card, plus one scan of the id column and the referenced columns. Whether the scan can skip row groups on the id is unmeasured, so no speed claim. New SKP command, so full gating (governance/AUTONOMY.md:317-328) | Inside an expression card: one value only. Why a value is NULL, unless column names come back too |
| **B. Engine, per sub-expression** | As A, plus SQL text for every node | As A, plus a printer from the tree to SQL (new engine code, checked by re-parsing), or `json_deserialize_sql` if the bundled build has it (not checked) | Little; larger and riskier on the security boundary |
| **C. Shell only, state and source** | Inspector shows passes / does not pass / not established, with the evidence that decided it | No query. No engine, kernel or protocol change | False vs NULL; which card; anything for a feature with no evidence |
| **D. Probes through `viewport_query`** | Shell sends `(card) AND id = n`, and `(card) IS NULL AND id = n` | Two streams per card, each a scan on a stream connection | Row-position identity (no column to name). Unsafe wrapping, below |

Three cautions.

- **Wrapping a card's text by hand is unsafe outside `(text) AND …`.** A text such as `a = 1) AND (b = 2` appears to pass admission, since it parses as a top-level `AND` ending in the sentinel (rules at predicate.rs:630-640 @ 23048f3). Wrapped as `(text) IS NULL` it would mean something else. Suspected by reading, not run. Option A only needs `(text)` in a SELECT list, which admission already does.
- **The engine must return the whole filter's value too.** If the shell combined card values with AND itself, that would be a small second evaluator.
- **Overflow in one card fails the whole query** (admitted_integer_overflow.rs:4-7 @ 23048f3). That is a "cannot say", not a "false".

## 4. The cases of "cannot say"

| Case | Known today? Where | What an explanation must say |
|---|---|---|
| Not loaded, or outside the view | Yes: outside view, or in view and not drawn (FeaturePanel.tsx:56-63). The reason is never given, because the needed engine fact is not established (governance/forms/frontends/SHELL-MIGRATION-MILESTONE-2-PREREGISTRATION.md:886-892; KNOWN-LIMITATIONS.md:451-452) | "Not drawn" is not "does not match" |
| Table stopped at 64 MiB | Yes: phase `stopped` (tableSource.ts:224-231) | The result is partial; absence proves nothing |
| Table at its first 1,000 | Yes: Completed at the limit is not complete (tableSource.ts:55-57) | Same |
| Table cancelled | Yes: phase `cancelled` (tableSource.ts:171-180) | Same |
| Table never asked | Yes, implicitly: it runs only while shown with the Filtered scope (frontends/shell/src/table/TableTab.tsx:63-67) | No complete result exists |
| Filter refused for some tiles at wide zooms | Partly: a dropped tile reaches the status line (frontends/shell/src/streaming/tileViewportStreamManager.ts:979-1061; KNOWN-LIMITATIONS.md:188-196). Not tied to a feature | That area was not queried |
| Identity by row position | Yes: `set_aside_column` and the summary line (frontends/shell/src/admission/describeSummaryText.ts:61). A filter naming `id` is refused (predicate.rs:1162-1168) | The id holds for this session only. Whether a by-id query works on this tier I did not read: suspected |
| Column set aside or not shown | Yes: not projectable, over the cap of 32, or not held past 256 MiB (FeatureTab.tsx:59-69; frontends/shell/src/attributes/projection.ts:8; frontends/shell/src/canvas/limits.ts:84) | The value is not shown here; that is not NULL |
| A stream that failed | Yes: scan state `failed`, table phase `refused` (App.tsx:472-479; tableSource.ts:252-258) | The evidence is missing |
| The ask itself fails (option A) | New | Refused, cancelled, overflowed or session ended: cannot say |
| The id matches no row, or several | New. Uniqueness can be declared and not verified (engine/src/identity.rs:119) | Cannot say |

With option A, the first six rows stop mattering for the one feature asked about, because the engine answers for that id whatever is loaded.

## 5. Counting

Nothing counts pass, fail and NULL under a filter (confirmed by reading).
- The only whole-file count is the identity scan at open, with no filter (dataset.rs:2149 @ 23048f3).
- The Table counts delivered rows, at most 1,000 (tableSource.ts:60-67 @ 23048f3).
- The map's scan state counts rows delivered for one stream (App.tsx:476 @ 23048f3).

A count would cost:
- one whole-file scan of the referenced columns with three filtered counts;
- a new engine function, a new SKP command and a connection-class choice;
- a cancel path and a progress report;
- a measurement before any speed is stated.

It shares the admission and wire work with option A but is a separate piece.

## 6. The smallest piece

**Option A on the Feature tab, for the inspected feature, on demand.** In pieces of the plan's kind (each a PLAN.yaml task with its form):

1. **A ruling and a full form.** The plan says no new SKP command without the human's ruling (state/directives/SHELL-MIGRATION-PLAN-2026-10-07.md:241 @ 23048f3). It touches the wire, so both gates apply (AUTONOMY.md:317-332 @ 23048f3).
2. **Engine piece.** One function: admit each card text, run one query for one id, return true, false or NULL per card and for the whole, plus each card's column names. Admission rules do not change. Files: `engine/src/predicate.rs` or a new module beside it, `engine/src/stream.rs` or the new module, `engine/src/lib.rs`, perhaps `engine/src/pool.rs`, one new test file.
3. **Protocol and kernel piece.** A new command and the version after `skp/0.18` (types.ts:15 @ 23048f3). It reuses the eleven filter codes. Files: `protocol/skp/src`, `protocol/skp/SKP-V0.md`, `kernel/src/skp.rs`, the Tauri command table (not read), one kernel test file.
4. **Shell piece.** A client call, a pure module that turns the reply and the local states into lines, and the Feature tab section. It keeps the click's filter on the inspected feature. Files: `skp/client.ts`, `skp/types.ts`, a new `feature/filterExplanation.ts`, `feature/FeatureTab.tsx`, `App.tsx`, `workspace/viewTransitions.ts`, `workspace/workspaceState.ts`.
5. **Records.** KNOWN-LIMITATIONS items 41 and 55 change meaning; the wording is the human's.

A first slice that stands alone is option C, with piece 4's files only. It changes no engine, kernel or protocol file, which is what the plan requires of shell milestones (SHELL-MIGRATION-PLAN-2026-10-07.md:26 @ 23048f3). It is still over the small-piece threshold because it adds user-visible behaviour (AUTONOMY.md:349-355 @ 23048f3).

**Strings**, each a marked placeholder (plan rule 7, SHELL-MIGRATION-PLAN-2026-10-07.md:28 @ 23048f3). Drafts for the human's sight:

- `[P6 placeholder] Filter`
- `[P6 placeholder] Check this feature against the filter`
- `[P6 placeholder] Checking…` and `[P6 placeholder] Cancel`
- `[P6 placeholder] Passes the filter.`
- `[P6 placeholder] Does not pass the filter.`
- `[P6 placeholder] <card>: true`
- `[P6 placeholder] <card>: false`
- `[P6 placeholder] <card>: no answer, because a value it compares is missing`
- `[P6 placeholder] This expression was checked as a whole.`
- `[P6 placeholder] Not checked: <reason>.` The reasons are: no filter is applied; the check was refused; the check was cancelled; the check failed while it ran; the dataset's session ended; no feature, or more than one, has this id.
- `[P6 placeholder] The app has not checked this feature against the filter.`
- `[P6 placeholder] Known from: the map loaded it under this filter / the table's complete result / the click.` (for option C)

**Tests.**

- Engine: each card's value on rows holding NULL, NaN and -0.0. The fixture already carries them (filter_type_admission.rs:1553-1563 @ 23048f3).
- Engine: the whole value is true exactly when the id is in the filtered stream's id set, using the existing drain (filter_type_admission.rs:87 @ 23048f3). This ties the explanation to the real filter path.
- Engine: an overflow gives a failure, never false. Zero rows and two rows give "cannot say". A refused card runs no query. The text is never rewritten. Cancel works.
- Kernel: each refusal keeps its existing code; a refusal happens before any connection is taken; an ended session refuses.
- Shell: the pure module never yields "does not pass" without an engine false or NULL for the whole, or a complete table result. It never combines card values.
- Each with a recorded mutation, as the existing tests do.

**Left out:**
- sub-expressions inside an expression card;
- counts;
- the Table's rows and multi-selection;
- hover;
- showing values the row does not hold;
- notes on NaN or -0.0;
- drafts not yet applied;
- anything in a published bundle.

## 7. Questions for the maintainer

1. May the piece propose one new SKP command, yes or no?
2. Is one value per card enough for the first piece, with an expression card getting one value for the whole?
3. Which connection does the one-feature query take: a stream connection, the maintenance one, or a new class?
4. Is the check asked by a button, or automatically at each inspect?
5. Does the reply carry each card's column names, so the tab can show the values it already holds beside the card?
6. Should the user see false and NULL as two different lines, or one "does not pass" with a note?
7. When the id matches no row, or more than one, is "cannot say" the answer?
8. Is the check allowed on a dataset identified by row position, for the session?
9. Does "no second evaluator" also forbid the shell writing probe predicates (option D)?
10. Should the shell-only slice (option C) go first as its own piece?
11. Does the check cover the applied filter only, or a draft as well?
12. Is a count wanted at all, as a later piece?