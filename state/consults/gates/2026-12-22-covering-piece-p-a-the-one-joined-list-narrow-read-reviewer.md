VERDICT: PASS WITH NOTES — piece P-A, narrow read of the one joined list: pairs accepted 38 of 44, changed 6, refused 0; own corrections 7, blocking 2; facts lost 1; ruled texts equal byte for byte 4 of 4; sums right yes; contradictions left 3; points for the advisor 3; posture (a) changes nothing (b) changes nothing (c) changes one member on the existing `viewport_query` request

Reviewed: main @ fe42488c98f6ee9a0a6384fd64d20121fe93189b (HEAD read and equal), with joined-form.md (33,643 B, sha256 c0e62e27…e594). Every outcome of a test or a mutation is a prediction.

The three contradictions, the lost fact and all six changes are closed by pairs N1 to N7. With those in, the form can be committed. Nothing below needs a new ruling first.

By class: N1 is Correctness and N2 is Evidence; both block the commit until entered. N3 to N7 are must-fix in the same commit.

# 1. Each pair

My script applied all 44 pairs to form-pa.md. Every OLD stands once, and the result equals joined-form.md byte for byte. 39 are marked blocking, as the list says.

| Pairs | Say | Reason |
|---|---|---|
| J1, J2, J4 | accepted | rulings cited; C1 and C7 are true of `viewport_query_mint` and the design |
| J3 | changed, N3 | "a row is in neither answer only by…" is untrue of a row the filter drops. The addition on `limit` is right |
| J5 | changed, N2 | U3 and U4 have a filter, so a first-kind row it drops is absent and falsifies C1 with no fault |
| J6, J7, J8, J9 | accepted | J8's values are those of `stream_with_cancel` and `stream_projected_with_cancel`. J9's bytes stand in the earlier covering form's §7 |
| J10 | accepted | both tables stand in part 2 of the named draft at fe42488c, 31 and 11 |
| J11 | accepted | the pool pops an idle connection first and opens one only when none is idle |
| J12, J13 | accepted | `build_sql` runs before the lease. The README's line on a closed pump channel is the place |
| J14 | changed, N5 | the ruled detail is equal; the advisor's word on the mark is not said |
| J15 | accepted | ruled words equal; place right (topic 5) |
| J16, J18, J19, J20 | accepted | no number left. `expectedKeys` stands in `stepHexlim`. ADR-033 and kernel/README.md both say three tiles and one baseline |
| J17 | changed, N6 | carries the one lost fact |
| J21 | changed, N7 | sizes, hashes, path and clause 5 are right; the ADR's hash holds only without a final line break |
| J22 to J31 | accepted | topic 7 |
| J32 | accepted | `produce` has one test caller in stream.rs; `wrap_for_data_plane` has five in skp.rs |
| J33 to J42 | accepted | sums and stops right |
| J43 | changed, N1 | its guarantee is untrue once P-C is in |
| J44 | accepted | as ADV-2026-12-22-35 item 7 |

**Ruled texts, by script against adv-35.md and gate-architect.md:**

| Text | Bytes | sha256 | Equal |
|---|---|---|---|
| refusal's words | 236 | 74acfa43…f7a2 | yes |
| failure's detail | 47 | b0c28668…26db | yes |
| ADR-038 (Text A) | 4264 | d86c416c…38ed | yes, with no final line break; with one it is 4265 B |
| Note for ADR-034 | 1849 | 467e8bfb…cbba | yes; its path is the form's path |

**"send `bbox` as null":** true. A null `bbox` passes the check, `build_viewport_query` then builds a query with no area, and any `bbox_crs` is not read. The request can still meet the other refusals.

**The advisor's three answers by message:**
- *Gates wait for P-B's form:* agrees, §2.9.
- *engine/README.md by amendment:* agrees. §11 is open, and 69 files stay under 72. No pair given.
- *No mark on the failure's detail:* the form is silent, so it does not contradict. N5 says it.

# 2. The table of the fifty-five

- The counts are right: architect 16 used and 15 merged; reviewer 8 used, 14 merged and 2 left out. 15 + 16 + 8 + 5 = 44.
- My pairs 9 and 10 are rightly left out. Their figures lack K6 and the two READMEs.
- **One fact lost.** The architect's step 5 says SKP-V0.md should state that a `bbox_crs` beside a null `bbox` is not read. No pair carries it. N6 does.
- Two facts for P-B stand only in the architect's step 12 (points 4 and 6). They are not P-A's to carry: see points for the advisor.
- My N10 stays for the build's brief, as the list says.

# 3. Where a fact gave way

| # | Holds? |
|---|---|
| 1 | yes; an area query's `limit` goes into its SQL and that stream ends plainly complete |
| 2 | yes, by the pool's code |
| 3 | yes; the README is in §7 |
| 4 | yes. A producer that died after setting the outcome ends counted, and its read was then complete |
| 5 | yes; both places give the same order |
| 6, 7 | yes, by the rulings |
| 8 | yes, 1 and 5 callers found |
| 9, 10, 11 | estimates and their sums; no fact lost |

U2's name also gave way to mine. That is wording, by the ruling's choice.

# 4. The rule of the counted end

Every place agrees: C5 and its falsifier, 2.4, 2.5, the last row of 2.6's table, 2.7, K1's third file, K4, M21, §8 line 2, and ADR-038 decision 6.
- 2.2's accessor "is `None` otherwise" fits the rule.
- 2.4's "where the source gives a completion" speaks of any source and does not contradict it.
- The failure branch has no ordinary input. The form says so and gives M21 as its proof.

# 5. The order of checks

It is worded once, in 2.5. The code today runs: version, ticket sweep, catalog, `require_live`, [the new check], projection, filter admission, source check and SQL, `Stream` lease, ticket. C7, 2.2, 2.7 and K3 all agree with that.

# 6. The sums

By script from joined-form.md:

| What | Count |
|---|---|
| Tests | 29: 27 in the tables, T1 and R1; no name twice |
| Mutations | 22 |
| Timed cells | 6 |
| Product | 17 files, 623 lines |
| Tests, by files and lines | 45 files, 1,705 lines |
| Documents | 6 files, 208 lines |
| Total | 68 files, 2,536 lines |

The ceilings (750, 2,000, 72) hold what the tables ask. The 17 kernel test files are 17 by search, and `wire_bytes_invariant.rs` is one of them.

# 7. Tests and mutations

**Tests.** All 29 can be made.
- *Red on main:* V2, S1 and T1. S1 is red once the member is in its control request.
- *Absent on main:* all others but three, with the reason given.
- *U14, U15 and K2 say "passes",* but they stand in files that do not compile on main. As written, "it passes at the merge base" cannot be seen. N4 says how.

Three conditions for the build's brief, no pair:
- U9's effective limit "at and above" needs a file of more than 100,000 first-kind rows.
- K4 and K5 need more output than the queue and the pump hold. Otherwise the producer finishes and frees the lease first.
- K6 needs its own file with broken boxes and more than one batch.

**Mutations.** 22 of 22 turn their named test red.
- M1: some forms are also caught by the order terms, for example a NaN smallest value. The NULL and minus-infinity forms in the same member are not, and §3 has both.
- M13: the pool reuses by default and takes the last returned connection, so the next stream would get the same `physical_id`. This rests on the pool's check passing after an early close.
- M21: U9 loses its outcome, and K1 gets a failure instead of code 6.
- M22: the terminal frame differs under a trace, and K6 compares it.

# 8. Promises to others

| Promise | Said | Contradicted |
|---|---|---|
| Note only after P-B's form names its test | §2.9 | no |
| ADR-038 as Proposed | §2.9, the order of commits | no |
| no protocol number | §2.6 | no; `skp/0` stands nowhere in the form |
| no worker before the human's word on ADV-2026-12-22-13 | §9 | no |
| items 31 and 56 untouched by this worker | §10 | no |

# 9. Contradictions left

1. **§10 against C2.** §10 says no state on main leaves out a row that is brought today. C2 says a row past the limit is in neither answer.
   - Today a tile brings some first-kind rows, for example an inverted box that passes the comparisons (2.1 says so).
   - Once P-C is in, no tile does. Such a row past 100,000 is then left out.
   - Closed by N1.
2. **C1's falsifier against C1** under a filter. Closed by N2.
3. **"Passes" against "cannot compile"** in §4. Closed by N4.

# 10. Posture

- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call: changes one member on the existing `viewport_query` request, which can meet one new refusal. No command and no file under `capabilities/` changes.

The architect's lines stand.

# My pairs

None of these sentences is the human's wording, and none is shown to a user.

**Clause check of N1:**
- "tiles keep the clause they have": `build_sql` is declared unchanged (§5).
- "up to its limit": 2.2 step 3.
- "only the statement brings a first-kind row, of the two": 2.1, the two conditions are complements once P-C is in.
- "in neither answer (C2)": C2's last clause.

**N1** — §10, merge order — BLOCKING
OLD
```
- **Merge order:** P-A and P-B together; item 90's node before P-C; P-C last. No state on main leaves out a row that is brought today: after P-A and P-B, tiles still leave rows out, and the statement brings those it can read. The cost is one more read of the file and one more of the four stream connections while it runs, so a tile may be refused that would run today. P-B states how it keeps that small.
```
NEW
```
- **Merge order:** P-A and P-B together; item 90's node before P-C; P-C last. Until P-C is in, no condition leaves out a row that is brought today: tiles keep the clause they have and still leave rows out, and the statement brings those it can read, up to its limit. Once P-C is in, only the statement brings a first-kind row, of the two. One that a tile brings today and that lies past the row limit is then in neither answer (C2); P-C's form states that. The cost is one more read of the file and one more of the four stream connections while it runs, so a tile may be refused that would run today. P-B states how it keeps that small.
```

**N2** — §1, C1's falsifier — BLOCKING
OLD
```
| C1 | in U1, U3 or U4: a sound row present, or a first-kind row absent that is not a guarded or a counted row of its fixture, by the list the test holds beforehand |
```
NEW
```
| C1 | in U1, U3 or U4, by the list the test holds beforehand: a row present that is not of the first kind or that the filter does not keep; or a row absent that is of the first kind, that the filter keeps, and that is not a guarded or a counted row of its fixture |
```

**N3** — §1, C2 — NOT BLOCKING
OLD
```
- C2. Take a query with an area that contains every stored box that is finite and in order. Every row the filter keeps then meets the condition of the area's statement, of this statement, or of both, before P-C and after. Where both end completed and the area's query gave no `limit`, a row is in neither answer only by this statement's guards, its count or its limit.
```
NEW
```
- C2. Take a query with an area that contains every stored box that is finite and in order. Every row the filter keeps then meets the condition of the area's statement, of this statement, or of both, before P-C and after. Where both end completed and the area's query gave no `limit`, such a row is in neither answer only by this statement's guards, its count or its limit.
```

**N4** — §4, what "On main" means — NOT BLOCKING
OLD
```
"Absent" means the test cannot compile on main, because the interface does not exist there.
```
NEW
```
"Absent" means the test cannot compile on main, because the interface does not exist there. U14, U15 and K2 use only what main has, but they stand in files that do not compile there. At the merge base each is run from a copy that holds it alone, K2's without the member.
```

**N5** — §2.5, the failure's detail — NOT BLOCKING
OLD
```
No ordinary input reaches this branch: M21 is its proof.
```
NEW
```
This detail carries no placeholder mark. No ordinary input reaches this branch: M21 is its proof.
```

**N6** — §2.6, SKP-V0.md — NOT BLOCKING
OLD
```
- SKP-V0.md: §1's request; the literal in §4 item 3 and in every later section that names the current one; the new refusal beside the protocol-level codes; a §8 entry that says the data plane does change; the terminal's code 6.
```
NEW
```
- SKP-V0.md: §1's request, and that a `bbox_crs` beside a null `bbox` is not read; the literal in §4 item 3 and in every later section that names the current one; the new refusal beside the protocol-level codes; a §8 entry that says the data plane does change; the terminal's code 6.
```

**N7** — §2.9, ADR-038's size and hash — NOT BLOCKING
OLD
```
- **ADR-038** is the text ADV-2026-12-22-35 item 5 names: 4264 bytes, sha256 d86c416c3afecc8b03cf2dca847e60142857477eb06e956d3989f3f7ef5838ed. Its status is ruled after P-A's build gates.
```
NEW
```
- **ADR-038** is the text ADV-2026-12-22-35 item 5 names: 4264 bytes, sha256 d86c416c3afecc8b03cf2dca847e60142857477eb06e956d3989f3f7ef5838ed, counted with no line break at its end; the committed file ends with one. Its status is ruled after P-A's build gates.
```

Last line of my script (D:/wt-data/pa-join-1222/r/w/b.mjs, over pairs.md beside it):
`pairs 7, bad 0, after 34328 bytes, sha256 235071b5e9802454d090416cb70d857166f12e954ec46470fa88d1e5702d977b`

# Points for the advisor

None holds the commit.

1. **The text of `NoCoveringBbox` is untrue of this statement in one clause.** `engine/src/error.rs` says "refused: viewport filter needs a covering bbox column", and this read has no viewport filter. A user meets it only if P-B asks for the read on a file whose `describe` says `covering_bbox` is false. Either P-B's form binds it to ask only where that is true, as the architect's step 12 point 6 has it, or the words are yours.
2. **N1 puts one sentence on P-C's form:** once P-C is in, a first-kind row past the limit that a tile brings today is in neither answer. Whether P-C may merge with that is a question for its own gates.
3. **P-B's form should take the architect's step 12 point 4:** every reader that tests for `completed` alone is searched and changed. No text of P-A carries it.

# Files read

**In D:/wt-data/pa-join-1222/r/:**
- whole: joined-form.md, joined-list.md, gate-architect.md, gate-reviewer.md, adv-35.md, adv-29.md, adv-14.md, adv-13-draft.md;
- form-pa.md by script only; side-by-side.md, its first lines.

**In D:/wt/read-main-fe42488c, in part:**
- engine/src: stream.rs, pool.rs, error.rs, predicate.rs;
- kernel/src: lib.rs, skp.rs; kernel/tests/wire_bytes_invariant.rs;
- protocol/data-plane/src: pump.rs, adapter_ws.rs, wire.rs, transport.rs, and its README;
- protocol/skp: commands.rs, error.rs, SKP-V0.md by search;
- the shell's e2e/console.mjs and e2e/README.md;
- kernel/README.md, ADR-004 Amendment 4, ADR-033;
- part 2 and parts 7 to 9 of the architect's draft of P-A; the earlier covering form's §7;
- ADV-2026-12-22-08 item 4: §0's quote of it was searched and stands there.

# What I did not read

The trial's report, Section D, docs/09, ADR-019 and ADR-020 again, KNOWN-LIMITATIONS.md, `engine/src/wkb.rs` again, the drafts of P-B and P-C, and the rest of the files above. For those I rest on my own form gate. No build and no test was run.

# Departures

- My scripts and the pairs file are in D:/wt-data/pa-join-1222/r/w. I wrote nowhere else.
- Several prints together were longer than 200 lines; no single one was cut.

REPORT PATH: state/consults/gates/2026-12-22-covering-piece-p-a-the-one-joined-list-narrow-read-reviewer.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the reviewer's narrow read of the one joined list for piece P-A, ordered by ADV-2026-12-22-35 item 2, as it arrived, its lines without the two-space indent the message frame adds (15430 bytes, sha256 ab4ba3e3103da8e3f427e194afd0066c9c3f8a237a1e14cfd7255694233dd623). The custodian checked by script that each of its seven old blocks stands once in the joined form (33643 bytes, sha256 c0e62e27251313e4cc0544d1dcc18dddeb470189176843fe1b60a81e009fe594), that no two pairs name one line, and applied them: 34328 bytes, sha256 235071b5e9802454d090416cb70d857166f12e954ec46470fa88d1e5702d977b, the size and hash the report gives. The advisor's three answers it speaks of came by message on 2026-12-22, without a ruling file.*
