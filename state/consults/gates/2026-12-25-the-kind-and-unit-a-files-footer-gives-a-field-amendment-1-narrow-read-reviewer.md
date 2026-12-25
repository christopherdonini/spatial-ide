VERDICT: PASS WITH NOTES — Amendment 1 of the kind and the unit, reviewer: sentences true 35 of 41; the rulings' terms kept 17 of 17; the way of the limit holds yes; E12 holds as described yes, M27 seen by it yes; a hostile key over one second inside the limits none; an honest file that loses its units found; blocking findings 4; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: amendment-1.md (sha256 c9954cac6b5fa7ff15449d5012bd43668b8531f5f05502413a51a66ef82de7cd) against main @ c2c7bb365c24b7bcc4848c37494d1816945efa73. There is no branch and no code yet.

- **Blocking:** all four findings are the words of one sentence each. None changes the limits, the test or the mutation. The replacement words are below, each checked. The sentences are the custodian's, not the human's, so they can be applied with no new read by me.
- **The honest file** that loses its units loses them at the first limit only (over 1,048,576 bytes of key text). Item 11 already discloses that.
- **How I checked:** I read the sources and wrote a node model of the verifier's counting. The model gives exactly the apparent size in w-06 for all five rows I compared: 16,517,653; 16,595,589; 14,749,561; 16,593,181; 16,611,541. No Rust code was run.

## 1. Sentence by sentence (41, table cells of item 8 counted)

| Place | Answer | Source |
|---|---|---|
| Title, and three sentences before item 1 | true (4) | The form's section 5 predicts "H0 passes." (verbatim); the first run's report says STOP. Main holds no `arrow_schema_key.rs`, and no branch of that name is in the reader |
| 1, first | **not true** | The "Case 5" part of the first report: 3,003.188 ms is the whole reader. The verifier alone took up to 3,084.101 ms |
| 1, the other two | true | Row H0 of section 6; the first report |
| 2, three | true | `Vector<ForwardsUOffset<T>>::run_verifier` keeps no record of visits. S4: a key of 2,444 bytes is cut at 2^31 (w-06, CONTROL lines) |
| 3, two | true as a rule | matches item 4 |
| 4, four | true | see check 3 |
| 5, first | **nearly** | `range_in_buffer` adds before the read. The closing zero byte of a text is read and never counted (`&str::run_verifier`) |
| 5, second | **not true** | see F1 |
| 5, third | **not shown** | "nor held up by it". No open was run, and a refused key took up to 94.8 ms (S3, L=12, +5%, Mix) |
| 6, two | true | `TableVerifier::visit_union`, last arm; `_ => Ok(())` in `Field::run_verifier`; case 3d in w-05. A type without its number is from the source only |
| 7, two | true | the accessors `Duration::unit`, `Date::unit`, `Time::unit`, `Time::bitWidth`, `Timestamp::unit` |
| 8, first sentence and five in the row | true | see check 4 |
| 9, two | true | same figures as items 3 and 4 |
| 10 | a sound rule, but too wide | it catches E12's own control, see F7 |
| 11, first two | true | H2: 14,976 columns fit in 1,048,432 bytes |
| 11, third | **not whole** | short texts do it too, see F6 |
| 12, "it passes" | true | w-05 and w-06 rc 0; no stop reached |
| 12, 95.1 ms | true | my script over all rows of w-06: worst 95.1 (S1 N=42, Mix), S4's control apart |
| 12, 3.2 s and 25.0 ms | true | 3,232.5 and 25.0 in w-06 |
| 12, eight kinds, two keys, 1.65 | true | 1,293,611 / 786,316 = 1.645 of the message; 1.23 of the key text |
| 12, no panic, memory | true | w-05: 0 panics in every family. Most held over three quarters of the key text is 1,000 bytes, the result for 1,000 fields |
| 12, last | **not true as a whole** | w-07: of 15 refused rows, 5 are read again (S1 N=63, five widths). The other 10 stay refused by the library's own limit |

**Figures recomputed**
- 46 / 8 = 5.75, and 5.75 × 786,424 = 4,521,938.
- 2^24 = 16,777,216, which is 3.71 times that.
- Section 2.3 step 3 also admits a prefix of 4 bytes, so a message can have 786,428 bytes. The figure still holds: my fullest such message counts 4,521,585.

## 2. The two rulings

ADV-2026-12-24-68, what -69 leaves standing:

| Term | Kept by |
|---|---|
| 1, no code before the amendment | the title and the lines before item 1 |
| 4, the chosen bound | items 3, 4, 9 |
| 4, the second run's figures | item 12 |
| 4, the correction on a type number | item 6 |
| 4, to the advisor before it is appended | the route; it is not on main |
| 5, facts for item 111 | item 11, first limit, with its figure |
| 6, the order | nothing in the amendment touches the form's 2.8 |

ADV-2026-12-24-69:

| Term | Kept by |
|---|---|
| 1, which lever, each figure, from what an honest key needs | items 2, 4, 5 |
| 1, what a file loses | item 11 |
| 2, no dependency, no Cargo or lockfile change | item 4 |
| 2, through the verifier, never without | items 4 and 10 |
| 2, a refused key gives nothing, never refuses, delays or crashes an open | items 5 and 8 (E12). Shown in the probe, not yet in an open; F4 corrects the words |
| 2, the architect says each term and the posture | its narrow read, sections 4 and 5 |
| 3, the stop of one second, the shapes and widths | items 1 and 12; w-06 |
| 3, eight kinds and one key near the bound read right | item 12; H1 and H2 |
| 4, one refused key with its mutation | item 8 |
| 4, the reviewer reads it | this read |

## 3. The way of item 4

**It holds.**
- **Counting before reading.** Every read in the verifier goes through `range_in_buffer`, which adds and compares first. The one exception is the closing zero byte, one byte for each counted text.
- **The options.** `root_as_message_with_opts` takes `&flatbuffers::VerifierOptions`. `let mut o = Default::default();`, one call with `&o`, then the field: the call fixes the type before the field is named. The probe compiled it so (w-05). Clippy cannot name a missing crate here, and nothing of flatbuffers is imported.
- **The empty slice.** `get_uoffset(0)` ends in `RangeOutOfBounds`. No panic.
- **Nothing else changes.** The default is depth 64, 1,000,000 tables, 2^31 bytes, and a missing zero byte is refused. Only the third is set.
- **No way round the verifier.** `root_with_opts` runs it and returns on an error before `root_unchecked`. The two unchecked functions are unsafe, and section 8 item 10 blocks them.
- **Refused means nothing.** The error is a value; `.ok()` turns it into no answer. That an open then goes on is for E12 to show.

## 4. E12 and M27

**It can be written without a new crate.**
- The writer's `metadata_to_fb` makes one table for each entry and then the vector. The tables therefore lie after it, and every offset stays forward.
- A test can find the places by public names: `_tab.loc()` of a `KeyValue`, and the address of `Vector::bytes()`. It needs a small base64 reader and writer of its own.

**The sums.** One visit counts 8 (vector entry, and again as offset) + 4 + 2 + 8 (vtable) + 4 (two slots) + 8 (two offsets) + 8 (two lengths) + key + value = 42 + key + value. I took 1,001 entries, a key of 1 byte and twelve columns. All the rest of the schema counts 1,093.

| Value | Counted | At 2^24 | At 2^31 | Tables | Key text |
|---|---|---|---|---|---|
| 10,000 | 10,054,136 | passes | passes | 1,026 | about 62,000 |
| 20,000 | 20,064,136 | refused | passes | 1,026 | about 76,000 |

- `root_as_message` takes both. No other limit is near: 2.2 b, tables, depth 4 of 64, or the memory of the footer read.
- **M27 turns E12 red by name:** the second file is then told its kinds.

**Other slips in that line**

| Slip | Seen? |
|---|---|
| set after the check, or on another options value | yes, the second file is told |
| ten times too large | yes, the second file is told |
| ten times too small | yes, the first file is silent |
| set on the tables limit instead | yes |
| any wrong value from 10,054,136 to 20,064,135 | **no** |

Smallest change that closes most of the last row: values of **16,000 and 17,000** instead of 10,000 and 20,000. They count 16,060,136 and 17,061,136, so a slip of more than about 4 percent down or 2 percent up turns the test red.

## 5. What the amendment leaves out

**Sentences of the form now untrue or short, and not replaced**
1. **Section 2.3, "What the verifier allows":** the default limits stand there as what the reader runs under ("up to those limits"). Item 5 only adds to the paragraph. See F8.
2. **Section 5, first invalidator:** it runs H0, E1 and E4 again. E12 rests on the same counting, and H0 now means the second run's shapes and limits. See F9.

Sections 1, 2.2 (but for c), 2.9, 3 and 9 stay true. Section 7 is served by item 9. The added test fits its ceiling by the architect's estimate.

**Facts for item 111**
- Over 1,048,576 bytes of key text, no column of the file gets a kind or a unit. About 15,000 columns with names of eight characters fit. Text in the metadata counts too: with 180 bytes of table text for each column about 3,400 columns fit. One text of about 786,000 bytes fills it alone.
- A key that points to the same parts very many times gives nothing. No writer that does so is known.
- One fault in one column's entry (a type number without its type) silences every column.
- The library's own limits silence the whole key too: 1,000,000 tables, or one column nested deeper than 62 levels (case 3d).
- The app gives no sign that a limit was the reason. It looks like a file without a key.

**The class** is right. Class 1 asks that the first line say it was written after the result, and it does. The failed prediction of section 5 is also class 2, a deviation from a registered prediction. Items 1 and 2 give its reason and evidence, so naming both classes would be exact.

**At the commit:** item 12 cites the second run's report, which is not on main yet. It has to be filed in the same commit.

## 6. My attempt to break the limits

**Time: none found over one second.** Every unit of work is paid from two purses.
- *Tables:* 990,002 tables cost 73 to 95 ms and use 13.9 million of the count.
- *Bytes:* mixed text costs about 5 ns for each counted byte.
- *Both at once:* the full table purse leaves about 2.8 million bytes, so about 90 to 110 ms together. A machine five times slower stays near half a second.
- *Outside the verifier:* the walk compares names whose bytes the verifier has already counted. The base64 step is linear in at most 1,048,576 bytes.

**Without the new limit** the case is worse than item 1 says. In w-07 a key inside the bound with a random mix of widths took up to 10,845 ms. The lever is needed.

**Memory: none found.** One buffer of three quarters of the text, one small value for each column, and an error trace no longer than the depth.

**Honest files**
- *First limit: found.* 4,000 columns with 180 bytes of table text each in the schema's metadata: about 4,000 × (52.5 + 180) = 930,000 bytes of message, over 786,424. Item 11 discloses it.
- *Second limit: none.* The arrow writer creates every text anew (`create_string`, never the shared kind), so only vtables are shared, and those have the schema's own length. The two honest keys count 1.65 and 1.28 times. A later schema with one or two more slots for a field would count at most 6.0 or 6.25 times, which still passes.

## 7. Posture

- Posture (a): changes nothing. docs/09 (searched, not read whole) treats metadata as untrusted input; the amendment only tightens how one such value is read.
- Posture (b): changes nothing. No ticket, origin or token is touched. I did not open ADR-019 or ADR-020 for this.
- Posture (c): changes nothing. No call, command or capability is added. I did not open `capabilities/` for this.

## Findings

| | Class | Blocks | Finding |
|---|---|---|---|
| F1 | Correctness | yes, closed by words | Item 5, second sentence: a limit claimed too widely. A vtable may be far longer than the schema's and is counted whole at each visit. My model: 17,000 empty fields sharing one vtable of 1,000 bytes make a message of 137,056 bytes that counts 17,476,061 (127.5 times) and is refused, though it shares nothing but a vtable. Safe for the app; the sentence is untrue |
| F2 | Evidence | yes, closed by words | Item 1: 3.003 seconds is the whole reader's figure, not the verifier's |
| F3 | Evidence | yes, closed by words | Item 12, last sentence: only 5 of the 15 refused rows are read again |
| F4 | Correctness | yes, closed by words | Item 5, third sentence: "nor held up" is a guarantee that no run gives. The check costs time, up to 94.8 ms for a refused key |
| F5 | Documentation | no, fix before the commit | Item 5, first sentence: one closing byte escapes the count |
| F6 | Documentation | no, fix before the commit | Item 11: S2 with a text of 12 bytes is refused too, so "long text" is too narrow |
| F7 | Architecture | no, fix before the commit | Item 10 read to the letter blocks E12's own control, which calls `root_as_message` |
| F8 | Documentation | no, fix before the commit | Section 2.3's old sentence stands beside the new limit |
| F9 | Documentation | no, fix before the commit | Section 5's invalidator misses E12 and the new H0 |
| F10 | Evidence | no | E12 leaves wrong limits from about 10 to 20 million unseen; 16,000 and 17,000 narrow it |

## The replaced words

**F1.** Old: "A message that shares nothing but vtables counts at most 5.75 times its length, so at most 4,521,938 inside 2.2 b, and passes."
New: "A message that shares nothing but vtables, none of them longer than the 18 bytes of a field's own, counts at most 5.75 times its length, so at most 4,521,938 inside 2.2 b, and passes. A longer vtable is counted whole at each visit, so such a message can be refused."
*Check:* the last slot of `Field` is 16, so its vtable is 4 + 2 × 7 = 18. An empty field then counts 46 for 8 bytes, the highest of the schema's tables. The second sentence is `visit_table`, which counts `vtable_len`.

**F2.** Old: "kept the library's verifier busy for up to 3.003 seconds in a release build."
New: "kept the whole reader busy for up to 3.003 seconds in a release build, and the library's verifier alone for up to 3.084."
*Check:* the first report, shape c3, both maxima.

**F3.** Old: "With the line of the limit taken out, the refused keys are read again and the long times come back."
New: "With the line of the limit taken out, the refused keys that stay under the library's own limit are read again (one shape, in all five widths), and the long times come back, up to 10.8 seconds."
*Check:* w-07, S1 N=63 in five widths; S1 N=98,203 Mix, 10,845.0 ms.

**F4.** Old: "gives no unit to any column, and the open is neither refused nor held up by it."
New: "gives no unit to any column. The open is not refused; it waits only for the check, which took at most 95.1 ms in the probe."
*Check:* 2.2 says a failure never refuses the open, and E12 is to show it; 95.1 is the worst whole-reader run of w-06, read or refused.

**F5.** Old: "the verifier counts every byte each time it visits it, before it reads it."
New: "the verifier counts every byte each time it visits it, before it reads it, but for the one closing zero byte of a text."
*Check:* `&str::run_verifier`.

**F6.** Old: "Above the second: a key that points to the same long text a great many times."
New: "Above the second: a key that points to the same parts a great many times, such as one long text, or short ones shared at several levels."
*Check:* S1 N=63, and S2 L=12 N=660, both refused in w-06.

**F7.** Old: "the message read by `arrow::ipc::root_as_message`, or with a limit of apparent size other than that of 2.3."
New: "in product code, the message read by `arrow::ipc::root_as_message`, or with a limit of apparent size other than that of 2.3."
*Check:* E12's control is in `engine/tests/`.

**F8.** Added to item 5. Old in the form: "so a key inside the bound of 2.2 b can cost more time than its length suggests, up to those limits."
New: "so a key inside the bound of 2.2 b can cost more time than its length suggests, up to the limits on depth and tables and the limit of step 4."
*Check:* item 4.

**F9.** Added as an item. New: "Section 5, the first invalidator: H0 with the shapes and limits of item 12, E1, E4 and E12 run again."
*Check:* E12 parts its two files by the library's counting alone.

**F10.** Old: "With a value of 10,000 ASCII bytes every kind is told; with one of 20,000 the file opens"
New: "With a value of 16,000 ASCII bytes every kind is told; with one of 17,000 the file opens"
*Check:* 16,060,136 and 17,061,136 on the two sides of 16,777,216, with room for longer entry names (up to about 700 more bytes for each entry).

## Files read

- D:/wt-data/types-am1-1225/a/: amendment-1.md and h0-again.md whole; schema_key_probe.rs, its reader and shape builders.
- D:/wt-data/types-h0-1224/w/: w-05-debug.log, w-06-release.log, w-07-mutation.log, m-05 to m-07.
- D:/wt/read-main-c2c7bb36/: the form whole; the first run's report and the architect's narrow read whole; ADV-2026-12-24-68, -69 and -66 whole; both form gates in part; docs/PREREGISTRATION-TEMPLATE.md, its classes; docs/09 by search; `engine/src/dataset.rs` and `engine/Cargo.toml` in part.
- Registry source: flatbuffers 25.12.19 (verifier.rs, get_root.rs, parts of vector.rs and table.rs); arrow-ipc 58.4.0 (parts of gen/Message.rs, gen/Schema.rs, convert.rs, lib.rs); arrow 58.4.0 (lib.rs, one line).
- My scripts: D:/wt-data/types-am1-1225/r/r-01-count.mjs, r-02-shapes.mjs, r-03-e12.mjs, r-04-logs.mjs. Their output went to the screen and was not saved.

The floor held at the start. Nothing of mine still runs.

REPORT PATH: state/consults/gates/2026-12-25-the-kind-and-unit-a-files-footer-gives-a-field-amendment-1-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian as it arrived, (17535 bytes, sha256 871d4a8010aebc4f6d210c1eee0364f759f05fed8d60d6d1759482b1ae0a9e5e). The amendment it reads is not on the form; its text after this read is in the paper filed beside it.*
