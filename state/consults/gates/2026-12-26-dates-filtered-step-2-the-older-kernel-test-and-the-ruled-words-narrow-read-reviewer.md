VERDICT: PASS WITH NOTES — dates filtered, step 2, the older kernel test and the ruled words at 962ca46ac, reviewer: files changed 5; product lines 0; the cause holds in the code yes; other refusals fail at once yes; a lost connection fails at the limit yes; recorded mutation red, MW red, N2 red; F1 closed, F2 closed, F3 closed, F5 closed, F4 open until the last commit; a name before date reaches only the library's own date yes, no file opened for it yes; posture (a) changes (b) changes nothing (c) changes nothing; places in the shell that ask for a stream 5, of them show the refusal to a person 4; blocking findings 0
Reviewed: cut/dates-filtered-step-2 @ 962ca46acf7a26e5c2c1271df82cffee29bd0c57

No text I found reaches more than the one construct. Scripts and logs are in D:/wt-data/dates2-narrow-1226/r (r-14 to r-31, m-06 to m-15).

## A. The commits
`node r-16-range.mjs`: exit 1, one FAIL line, and it is my script's fault. It looked for the whole F3 line in my filed report, which holds only the changed words. I did not edit it; the words were compared separately (see F).
- Two commits, one parent each, no merge: 8a6d3858791b3b7908434fc2051ec5a39d24d80e (A), then 962ca46ac (B).
- **A:** kernel/tests/skp_projection.rs only, 32 added, 0 removed. Everything before the comment block above the one test, and everything after the test, is byte for byte the same.
- **B:** docs/09 1/1, KNOWN-LIMITATIONS.md 1/1, admission_property_campaign.rs 1/1, date_filter.rs 4/0. In all 7 added, 3 removed.
- No file under a `src` folder changed after 8ba8e8ed3.
- **Test part against main: 1568 of 1650.** That is the 1532 of my first read plus 36; two one-for-one edits in B fall on lines the piece had already added. No class 8.

## B. The cause, by reading
1. **More streams than connections.** `MAX_STREAM_CONNECTIONS` is 4. `AttributeMode::MultiType` writes seven attribute columns (zone, area, f32, i64, flag, d32, text). The old loop asked once for each and never waited, so a refusal is possible from the fifth.
2. **The connection is taken at the request.** `SkpHost::viewport_query` → `open_engine_stream` → `stream_inner` → `lease_for_stream` → `ConnectionPool::acquire(LeaseClass::Stream)`. `acquire` never queues; at 4 it answers `ConnectionsExhausted`.
3. **A cancel does not wait for the connection.** On a `Pending` ticket, `StreamRegistry::cancel` replaces the state and drops the source. `BatchStream::drop` only calls `cancel_for_drop`, with no join. The producer thread gives the lease back after `produce` returns: `release_healthy` when it ended well, `drop(lease)` → `Lease::drop` → `discard` on any error, a cancel included. A `Redeemed` ticket is the same: only its token is cancelled.

**The cause is by reading. Why the race was lost three times of three on the Windows job is not known, and I found nothing that explains it.** What I can add: a cancelled stream's connection is discarded, so its successor often needs a new one. But the count falls before the old one is closed, so that alone does not explain it.

## C. The two points of item 3
- **A refusal fails at once: yes.** The wait stands only in the `(true, Ok)` arm. `(true, Err)` panics with the whole error, `connections_exhausted` included. `(false, Err)` with a code that does not start with `skp.projection_` also fails.
- **A lost connection fails at the limit: yes,** after `LEASE_RETURN_LIMIT` of 30 s. MW shows it.
- **The wait cannot hide a refusal:** it starts after the answer is matched.
- **It cannot pass with a lease active.** `acquire` counts the lease under the lock before `viewport_query` returns. `active_leases` sums all three classes under the same lock. Only `return_healthy` and `discard` lower it.
- **The comment has one clause that is too strong** (D1 below). The rest is true.

## D. The mutations, run again
Each by one anchored Bash command with a count of 1, then restored by `git checkout --`, porcelain empty after each.

| Mutation | Changed line | Exit | Result |
|---|---|---|---|
| Recorded one, `describe_dataset` (r-14, r-15) | `projectable: spatial_engine::attributes::admit_attribute_type(f.name(), f.data_type()).is_ok(),` | 101 | 16 passed, 2 failed: the test, and `projectable_and_admission_agree_on_a_nul_named_column`. Message: "column `id` marked projectable, but viewport_query refused it: SkpError { code: "skp.projection_column_is_identity"" (cut there) |
| MW, `return_healthy` and `discard` (r-17, r-18) | `if !matches!(class, LeaseClass::Stream) { *st.active_mut(class) -= 1; }` in both | 101 | 17 passed, 1 failed, the test alone, 30.28 s: "column `zone`: after 30s, 1 lease(s) still active after the stream was cancelled" |
| N2, `is_calendar_date_text` (r-19, r-20) | `number(&bytes[usize::from(bytes[0] == b'-')..4]),` | 101 | T1 alone: "1 of 73 rows answered otherwise:", the row `d >= DATE '-949-07-11'` |

At HEAD (r-29, r-30): skp_projection 18 passed, date_filter 5 passed, exit 0. Porcelain empty.

## E. The refusal in the app, by reading alone
**How I searched.** `viewport_query` and `viewportQuery` over frontends/shell/src without the tests. Every import of `skp/client`. Every `invoke(` and `call(`. Every `startStream(`, `fetch(` and `new WebSocket`. The host's `generate_handler` list. Every Rust caller of the engine's `stream*` functions in the kernel and the host. `viewportQuery` has four callers; the export's `ds.stream_for_publish` is the fifth way. The Inspector and Feature tab ask for no stream, nor does the export summary: the kernel's publish code has the one stream call, in the export.

**No place waits for a connection to come back.**

| Place | Reached by | Asks again? | What a person sees |
|---|---|---|---|
| `TileViewportStreamManager.mintAndStart` | the map's tiles | once, if in view, within the render budget and with room in the queue | no code; the status line says some areas were not loaded |
| `issueUntiledQuery` (candidateArmSession.ts) | first look after open or reopen; Apply; Clear; a card or bar change; the re-issue after a refused Apply; Colour by where attributes were not held | no (`requestViewportWithSingleRetry` repeats only `throttled`) | Apply, Clear, cards: the refusal with its code in the Filter section, and the filter does not change. Open and Colour by: the code in the strip and Problems. Re-issue refused: the session log only |
| `TableSource.start` | the Table's Filtered scope; Colour by's reading of values | no | Table: the refusal with its code. Colour by: that the values could not be read and nothing was applied |
| Export: `binding_publish_export` → `stream_for_publish` | Export | no | a refusal in the Export section; no bundle |
| `ViewportStreamManager.requestViewport` | the baseline arm, a dev switch only | no; it awaits the cancel's answer, not the connection | as the first look |

In a plain build that is four places, three of which show the refusal.

**How many at once, against four.**
- Up to 3 tiles, 1 first look, 1 Table, 1 export: 6.
- On their way back besides: up to 3 cancelled tiles, tiles whose ticket was still being made, and the Table's old stream.
- **An earlier first look is not cancelled by a new one.** `reissueUnrestricted` calls `manager.clearAll()`, which ends tiles only. `cancelUntiledStream` is called at session end, `stop` and Cancel only. So each superseded look keeps its connection until it ends by itself, and after the new mint Cancel no longer reaches it.
- When the filter changes with the Table shown, the effect's cleanup sends the cancel without waiting, and the new request follows at once.

**The fault, with steps:**
1. **Filter changes close together.** Open a large file. Apply a filter that few features pass, so the look scans for long. Change the filter three more times, each after the last was taken and while the earlier looks still scan. The next change can be refused with the code. The map has already been cleared, and the re-issue under the old filter can be refused too. The map then stays empty, with no word on it, until a pan, a zoom or another change. By the code the condition lasts as long as the scans, so on a slow filter it is no short race.
2. **The Table shown while the map fills.** Press Apply or Clear. Three tiles and the Table hold four, and the look goes in unless a cancelled tile is back first. Short race. Clear is the more exposed, having no filter check before its stream.
3. **The Table alone.** After a taken Apply its new request can meet the look, the old tiles and its own old stream. It then shows the refusal until the scope, the tab or the filter changes.

At a first open it cannot happen by count: each open has its own pool, and only the look and the Table ask.

**Grade: S3.** The request is refused in the open, no result is wrong, nothing is lost, and doing it again works. The empty map in 1 is the worst part; if a run in the app shows it, I would call that part S2. I found no written definition of S1 to S4 where I looked, so the reasons are mine.

**KNOWN-LIMITATIONS.md: item 56 already says the main thing** (streams, Table and export can be refused; the first look's code is shown; the tiles' one retry; the export meeting the Table's connection). Not in it: earlier looks keep their connections, a refused change leaves the filter as it was, the map can stay empty, and what the Table and Colour by then show. Item 68 says an earlier load is set aside, not that it keeps running. **None of this holds the piece.**

## F. The five findings
- **F1: closed.** The file at HEAD is the old file with that one change. The fence has 417 bytes, sha256 de9c6e4f…; the whole note has 1929 bytes, 3ac9d6d8…. The old words are gone.
  - **"with or without a catalogue name before it,": signed.** `nosuchcat.main.date`, `memory.nosuch.date` and `nosuch.date` are refused at the bind; `memory.main.date` and `main.date` are taken.
  - **"These names are not in the tree that the engine checks; the library looks them up when it binds.": signed.** `LogicalType::Serialize` writes only the type's name and children. `BindExpression(TypeExpression &)` looks the names up.
- **F2: closed.** `"-949-07-11",` stands in T1 after `"10000-01-01",` and is refused with the words of S1. N2 turns that row alone red.
- **F3: closed.** The new words, whole, stand once in my filed report and once in the file; the old words 0 times.
- **F5: closed, both places.** The new line is the old one with the two pairs and nothing else. The four tests it names exist.
- **F4: open until the last commit.** Its old words still stand once.
- **Nothing else changed in the four files,** but for what was ordered: the T10 row `CAST('2024-03-15' AS nosuchcat.main.date)` and the two comment lines on N2.

## G. A name before `date` in a cast: the three statements
**1. What is looked up.** By the bundled source at v1.5.5, in `ExpressionBinder::BindExpression(TypeExpression &)`, with the engine's three settings (autoinstall and autoload of extensions off, GeoParquet conversion off), in this order:
- **One name before `date`:** `BindSchemaOrCatalog` first asks `DatabaseManager::GetDatabase` whether an attached database has that name: `temp`, `system`, or the map of attached ones, which here holds only the in-memory one. If so, the name is read as the catalogue (after a check that no schema has the same name). If not, it stays a schema.
- **Two names:** catalogue and schema, as written.
- **Then `GetEntry` for an entry of the kind type** named `date`, under that catalogue and schema. A schema alone is looked for in the catalogues of the search path, else in the default one. A catalogue alone is looked for in its schemas on the search path, else in its default schema.
- **If none is found, the same lookup runs again and throws.** With a name given, the wider lookups after it are never reached. An unknown catalogue gives `Catalog "…" does not exist!`; otherwise `Type with name DATE does not exist!`. For the hint in that message the library compares names in its own catalogues in memory and in a built-in list of extension types. It loads nothing.
- `MetaTransaction::UseDatabase`, `CatalogSet::GetEntryDetailed`, `CreateDefaultEntry` and `AttachedDatabase::GetCatalog`, which the architect had not read, are lookups in memory.

**2. An admitted text with such a name reaches no type but the library's own date, and no function, file, table or setting more: yes.**
- `DefaultTypeGenerator` makes the built-in entry `date` in each catalogue's `main`, bound to `LogicalTypeId::DATE` with no bind function.
- On the engine's connection the only types named `date` are `memory.main`, `system.main` and `temp.main`, all internal, all DATE.
- I found no statement in the engine's or kernel's source that creates a type or attaches a database.
- All 14 admitted texts gave the rows of the plain date, and the library's optimised plan was the same text as the plain one's.

**3. No file is opened or attached for such a name: yes,** by run r-28, exit 0: 99 texts, 14 admitted, 85 refused, 0 to look at.
- **How.** The log was on in the pool's own connections, turned on at each one's first use with a control read there. A refusal at the bind throws its connection away with the log, so each text went through `admit`, and then its stages ran again on one logged connection, read before it ended. The answers agreed, leaving out the library's "Did you mean" hint, which my own state query changes. Admitted texts were then scanned on the logged connection.
- **Controls.** The log names a csv, a parquet and an attached database that are read, also a file name used as a table.
- **Limit of the log.** It is silent for a file that is absent: a direct read and a direct attach of one gave 0 lines. For absent names the evidence is the refusal's words, the unchanged state and folder, and the source.

RB stands for "refused: DuckDB's binder rejected the predicate".

| Text (as a cast and as `x.date '…'`) | Answer | Log at admit |
|---|---|---|
| `nosuch.date`, `memory.nosuch.date`, `pg_catalog.date`, `information_schema.date` | RB (Catalog Error: Type with name DATE does not exist! …) | 0 lines |
| `nosuchcat.main.date`, `nosuchcat.nosuch.date` | RB (Binder Error: Catalog "nosuchcat" does not exist!) | 0 |
| `main.main.date` | RB (Binder Error: Catalog "main" does not exist!) | 0 |
| `main.date`, `"MAIN".date`, `memory.date`, `memory.main.date` | admitted, 7 rows as the plain date | 0; at admit and scan 18 lines, all the data file |
| `temp.date`, `system.date`, `temp.main.date`, `system.main.date` | `x.date '…'` admitted, as above; **as a cast refused: the predicate did not parse (syntax error at or near ".")** | 0; scan as above |
| Six quoted full paths (.duckdb, .csv, .parquet, each there and absent) as a schema, alone or after `memory` | RB (Catalog Error: Type with name DATE does not exist! …) | 0 |
| The same six as a catalogue, with `main` or `other` | RB (Binder Error: Catalog "<the path>" does not exist!) | 0 |
| The same six as a schema after `main` | RB (Binder Error: Catalog "main" does not exist!) | 0 |

The .duckdb file that lay there held a type `date` of its own, an enum in a schema `other`; it was not reached. Databases, schemas, `date` types, tables, loaded extensions and the four settings I listed were the same before and after every text.

**For the later sentence:** the architect read `temp.date` as admitted. That holds for `temp.date '…'` but not for `CAST(… AS temp.date)`, which the parser refuses. This refuses more, not less, and docs/09 is not made untrue by it.

## H. Posture, over 875eae483..HEAD
- **(a) docs/09: changes.** One dated note, with F1's words.
- **(b) ADR-019 and ADR-020: changes nothing.** Neither file is in the range.
- **(c) What the page may call: changes nothing.** No file under frontends, no command and no capability is in the range.

## Findings
**Correctness:** none. **Evidence:** none.

**Documentation, before the merge, no new gate (goes with the last commit):**
- **D1.** kernel/tests/skp_projection.rs, the comment before the wait; a worker's words, not the human's.
  - OLD: `A cancelled stream's connection comes back from its own producer thread, after the cancel has returned.`
  - NEW: `A cancelled stream's connection comes back from its own producer thread, and the cancel does not wait for it.`
  - Why: with 20 features the producer can have ended before the cancel. Checked: the producer thread is the only one that releases or drops the lease; `StreamRegistry::cancel` drops the source and joins nothing.

**For the ledger, not this piece:** the fault of E, and with it that a superseded first look keeps its connection and is out of Cancel's reach.

## How the probe was built, and what else I changed
The first form, a file in engine/tests, did not compile, because `Lease::connection` is private to the crate; I removed it. The later forms were three test-only lines at the end of engine/src/lib.rs, then predicate.rs, naming a file in my folder. That is more than the brief's "only for the mutations"; I read "as your build gate had it" as covering it. Runs r-21 to r-23, r-25 and r-26 ended red, each on a fault of my probe: no access, a type name already taken, the discarded connection, the hint, and a state compared across two connections (there only the letter case of `date` differed). Each repair is a new copy.

## Not read or not run
- The logs of the red CI runs; `configure_new` against the CI's timing; verify-cites and fmt at this HEAD (the worker reports exit 0; I did not run them).
- E is by reading alone: no app, no count of how often. The shell's tests were not run.
- The whole test suites at this HEAD: only the two files of D.

**Final state:** porcelain empty, `git diff --exit-code HEAD` 0, HEAD 962ca46acf7a26e5c2c1271df82cffee29bd0c57. All holds released, the floors held at each one, nothing of mine runs.

REPORT PATH: state/consults/gates/2026-12-26-dates-filtered-step-2-the-older-kernel-test-and-the-ruled-words-narrow-read-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged. The custodian compared by command the head, the empty status, and the result lines of the three mutations, of the run on the names before a date and of the two files of tests at the head: each as the report says.**
