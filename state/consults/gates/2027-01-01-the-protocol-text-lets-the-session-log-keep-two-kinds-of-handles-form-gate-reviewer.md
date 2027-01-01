VERDICT: PASS WITH NOTES - the protocol's exception for the session log, form gate, reviewer: wider than the approval no; counts agree; a way for a cancel key or a session reference beyond the two none; another file with a handle none that the app writes (standard error and the page's console hold handles, and neither is a file); T1 to T4 all green, faults red 4 of 4; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read at main @ 4ebd30797eded8726323379a6a5cdc458673a278. Reads and my own scripts only.

## 1. The new paragraph of §3, clause by clause

| Clause | Verdict | Ground |
|---|---|---|
| the app's own session log alone | as approved | item 4 |
| may hold the two named kinds | as approved; true | items 3, 4; the 24 calls |
| so that one stream can be followed | as approved | item 3 |
| no other file, no other log | as approved; true as a bound | item 4; two other outputs break the rule today (answer 5) |
| no handle used again after a restart | true | `StreamRegistry`, `Catalog`: memory only |
| the whole rule stays for the other two | as approved | item 4 |
| no line is written to hold one | true | answer 3 |
| last sentence | true, but incomplete, and it reads as a second exception | answer 4, F1 |

- A line with only one handle: covered. "May hold" permits each.
- A text with a handle inside it: covered. The clause speaks of what a line holds.
- No word is wider than the message. Only the last sentence can be read so.

## 2. Counts

My script gives 53, 20, 4 and 12. Each of the 24 passes a handle in its own text. `candidate-unplaced-rows-gave-way` does so only once its ticket exists.

No 25th line holds one in ordinary use. In a race, when a dataset closes during a call, `SkpError::unknown_dataset` can put a dataset handle into admission-refused, reopen-refused, recover-refused, recover-describe-refused or recover-list-refused. `stream-sink-onterminal-threw` repeats a terminal's detail, and a refusal from `StreamRegistry::redeem` names the ticket. NEW covers all of these.

## 3. Cancel key and session reference

There is no third way.

- **Session reference:** no command takes one. `decodeDatasetSessionEnded` and `routeDatasetSessionEndedEvent` leave it out. The host's emitter prints only the error.
- **Cancel key:** the draft's two ways are right. Both page functions named `newCancelKey` make a random key, so neither typed refusal is expected.
- The second way has one more door than the draft names (F3). `cancel` carries the key in its `handle` field, and `requestOpenCancel` catches no rejection, so a failure reaches `unhandledrejection`. The field is a string and the host refuses only a wrong version, so I found no path that repeats the key.
- "No line of the app is written to hold one" is true.
- **The publish's key:** I agree that it is no protocol `CancelKey`; the colon is outside the alphabet. §3 names the type in code letters, so a reader can tell. No log line writes that key.

## 4. The last sentence

It grants nothing that docs/09 does not already grant, but I would not keep it as written:
- It speaks only of errors the app did not expect. The one typed way for a cancel key is an expected refusal, which three lines write whole.
- Under "One exception" it reads as a second one, beside an approval that says "never".

I would replace it with F1's words, which state the limit and permit nothing. Striking it is the second choice.

## 5. Other writers

**Files.** I read every non-test file writer in kernel, engine, protocol and the host: audit log, step record, recovery, project and machine files, bundle, level-of-detail cache. None holds a handle. The Console's Copy button can put a request with a handle on the clipboard, at the user's press; that is no file.

**Standard error.** One line, in `EngineSource::end_session_if_source_changed`. It prints the dataset handle, the change, the count of cancelled streams and the bytes checked. It runs in every build when a stream finds its source changed.
- A debug build shows it in its terminal. A release build has no console (`windows_subsystem`), but a starter can lead standard error into a file, and our own suites' launcher is written to do so (`attachOrLaunch`).
- The rule is broken there today: §3 says "logged", without naming where.
- I would take the handle out in a small later piece. The watcher's line in `open_attempt` already leaves it out on purpose. No suite matches the line's text; one comment in `source-changed.mjs` names it.

**The page's console.** The rule is broken there too, in every build, because the calls are always on. My count in `renderTrace.ts`:

| Kind | Functions | Calls outside tests |
|---|---|---|
| both | `traceStreamIssued` | 5, in the four files you name |
| dataset | `traceDescribeBounds` 1, `traceViewportQuery` 5, `traceCandidateResidencyStatus` 1, `traceCoveringTruncated` 1, `traceCanvasLifecycle` 2 | 10 |
| stream | `traceStreamBatch` 2, `traceResidency` 2, `tracePositionsSample` 2 | 6 |

That is 9 functions and 21 calls; the other five write none. `emitDecodeLine` in `stallTrace.ts` also writes a stream handle, in instrumented builds only, at one call. A release build has no developer tools (the `tauri` features are empty), so the console reaches a reader only in development and measuring builds.

**Cost of taking them out**, under `frontends/shell/e2e`:
- 32 suites read the render trace through `lib.mjs`, most only to wait for quiet.
- 13 suites read a line type that carries a handle: broken-row, complete-sentence-on-a-move, debug-session, failed-connection, layout, open-fills-fit-view, refusal-contract-baseline, regression, residency-harness, source-changed, source-watch-idle, table, unplaced-rows-timing. The modules `gapKinds.mjs`, `receiveSplit.mjs` and `lib.mjs` do too.
- **6 need the handle's value:** broken-row, layout, open-fills-fit-view, refusal-contract-baseline, table, unplaced-rows-timing (with `receiveSplit.mjs`). `residency-harness.mjs` strips it before comparing.
- 9 suites can write the trace to a file of their own. That is test output, not the app's.

A short label per stream in place of the handle would keep these six working after small edits. **The form should name the console beside standard error (F2).** It does not widen this piece.

## 6. Worth of a handle

Every clause is true. `upgrade` asks for origin and token first. `redeem` sweeps first, refuses a second use and refuses a cancelled ticket. `TICKET_TTL` is 30 seconds. The shell installs `ticket_only`.

## 7. Note, pointer, other texts

- Pair 2 is true and needed: that comment repeats the rule in full.
- Pair 3 is true and in the right place. The last notes of §8 have this form, and §1 to §7 are updated in place.
- No version is raised: right by §4 item 13, since no field changes.
- I searched docs, kernel, engine, protocol, renderer and frontends. No sentence contradicts §3 afterwards. ADR-036's context sentence says handles may not be persisted and cites `handles.rs`; it gives the reason for a lasting reference and stands. The comment on `PoolPollTasks`, the doc of `SessionRef`, §4 item 10 and ADR-037 stand.

## 8. T1 to T4

On copies with the pairs in, all four are green. Each OLD stands once. Added lines: 10 and 1.

| Fault | Red |
|---|---|
| one letter of NEW | T1, T2, T3 |
| one other line | T2 |
| note before the one above it | T1, T2, T3 |
| a third file | T4 |

## 9. Ceiling, scope, stops

11 of 16 lines; fewer with F1. The scope holds. The stops are enough; I miss none.

## 10. Posture

- (a) docs/09: changes nothing. Its section already names handles; §3 now agrees for two kinds.
- (b) How the data plane admits a consumer: changes nothing. Origin, token and ticket are asked as before.
- (c) What the page may call: changes nothing. No command or grant is touched.

## Findings

None blocks. None of these words is the human's.

**F1, Documentation, wording alone (pair 1, in the draft).** Reason: answer 4.
OLD
```
The text of an error that the app did not expect is written as it came (docs/09), and is not searched
for either of them.
```
NEW
```
The text of an error is not searched for either; a text that holds one breaks this rule.
```
Clauses: not searched, `append_redacted` takes out the session token alone; breaks this rule, item 4 of the approval. It also covers the typed refusals. Section 2.1's last two table rows and its note on striking, section 4's answer, section 9's count (five in §3) and section 11's architect question follow.

**F2, Documentation (section 6, in the draft).** The console is not named, and standard error can reach a file.
OLD
```
Standard error is not a file, and a release build on Windows has no console for it. The approval does not name it, so NEW does not cover it.
```
NEW
```
Standard error is not a file, and a release build on Windows has no console for it; whoever starts the app can lead it into a file, as the suites' launcher is written to do. The page's own console also gets handles: nine functions of `renderTrace.ts` write one or both kinds, at 21 calls, in every build, and `emitDecodeLine` in `stallTrace.ts` writes a stream's in instrumented builds. It is no file either. The approval names neither, so NEW covers neither, and §3's rule is not kept there today.
```
Sections 1, 9 (out of scope) and 14 should name the console where they name standard error.

**F3, Documentation (section 4, in the draft).**
OLD
```
The page sends the key as a string and the request takes a string, so
```
NEW
```
The `cancel` command carries the key too, in `handle`, and `requestOpenCancel` catches no rejection of it. The page sends the key as a string and each request takes a string, so
```

**Suggestion.** The exception lands in the middle of a paragraph, before the sentence on `OperationId`. An empty line before and after it would make it its own paragraph; the ceiling allows both.

## Not established

- How the framework words a refusal of each command; only a run shows it.
- What WebView2 keeps in its own profile folder, and whether it stores console lines. That place is outside my order; I did not look.
- Whether the launcher's capture of standard error arrives: a comment in `residency-harness.mjs` says not reliably.
- CI on these changes.

REPORT PATH: state/consults/gates/2027-01-01-the-protocol-text-lets-the-session-log-keep-two-kinds-of-handles-form-gate-reviewer.md

No call was refused. Three reads did not run because your message came first; I made them again after it.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
