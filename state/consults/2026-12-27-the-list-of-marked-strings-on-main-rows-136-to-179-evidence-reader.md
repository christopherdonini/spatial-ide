THE LIST OF MARKED STRINGS, ROWS 136 TO 179 at d56b60457: rows read 44 of 44; second column holds 44, differs 0; state (a) 32, (b) 11, (c) 1, no mark any more 0, not known 0; states that differ from the draft 1; rows not read 0.

Status: complete. "Second column holds" is about place and what raises the string, not the draft's line numbers. Separately from these counts, row 149's string has changed on main.

**Rows 148 and 149, the "[B1 close placeholder]" mark**
- **Row 148 still stands on main**, in `filter_surrogate` (engine/src/predicate.rs). By reading, no type reaches its branch.
  - `filterable_column_type` refuses a dictionary before the type gate runs.
  - `admit_attribute_type` otherwise admits only Utf8, Boolean, Int8 to Int64, UInt8 to UInt64, Float64, Float32 and Date32.
  - `duckdb_type_name` has a name for each of those.
  - The draft's example, Date32, now maps to "DATE".
- **Row 149 still carries the mark**, in `type_check` (engine/src/attributes.rs), **but its words differ from the draft's.** Main reads "[B1 close placeholder] type is {}; not in the admissible set for a live projection (utf8, boolean, the 8/16/32/64-bit integers, float32, float64, a dictionary over one of those, or date32)". The draft's example, Date32, is now admitted and no longer raises it.

**The words behind each (b)**
All are in state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md, under "P7(c) / T6(d) — source-only messages": "Keep the EWKB flags, unexpected WKB type, trailing bytes, minimum two positions, zero parts, and wrong part type messages." In the table, "K:" gives which of those words applies.

| No. | Shown by | Brought up by | State and record |
|---|---|---|---|
| 136 | as the draft | | (a) |
| 137 | as the draft | | (a) |
| 138 | as the draft | | (a) |
| 139 | as the draft | | (a) |
| 140 | as the draft | | (a) |
| 141 | as the draft | | (a) |
| 142 | as the draft | | (a) |
| 143 | as the draft | | (a) |
| 144 | as the draft | | (a) |
| 145 | as the draft | | (a) |
| 146 | as the draft | | (a) |
| 147 | as the draft | | (a) |
| 148 | `filter_surrogate` | no admitted type lacks a DuckDB name (`duckdb_type_name`) | (c); differs from the draft's (a) |
| 149 | as the draft | | (a); words changed, see above |
| 150 | as the draft | | (b) K: "EWKB flags" |
| 151 | as the draft | | (a) |
| 152 | as the draft | | (b) K: "EWKB flags" |
| 153 | as the draft | | (a) |
| 154 | as the draft | | (a) |
| 155 | as the draft | | (b) K: "unexpected WKB type" |
| 156 | as the draft | | (b) K: "unexpected WKB type" |
| 157 | as the draft | | (b) K: "unexpected WKB type" |
| 158 | as the draft | | (a) |
| 159 | as the draft | | (b) K: "wrong part type" |
| 160 | as the draft | | (a) |
| 161 | as the draft | | (b) K: "zero parts" |
| 162 | as the draft | | (a) |
| 163 | as the draft | | (b) K: "minimum two positions" |
| 164 | as the draft | | (b) K: "trailing bytes" |
| 165 | as the draft | | (b) K: "trailing bytes" |
| 166 | as the draft | | (b) K: "trailing bytes" |
| 167 | as the draft | | (a) |
| 168 | as the draft | | (a) |
| 169 | as the draft | | (a); copied by the human in block (vi), once followed by "cle(ar)", as the draft says |
| 170 | as the draft | | (a) |
| 171 | as the draft | | (a) |
| 172 | as the draft | | (a) |
| 173 | as the draft | | (a) |
| 174 | as the draft | | (a) |
| 175 | as the draft | | (a) |
| 176 | as the draft | | (a) |
| 177 | as the draft | | (a) |
| 178 | as the draft | | (a) |
| 179 | as the draft | | (a) |

**Carrier and what raises it, with the symbols checked**

| Rows | Symbols |
|---|---|
| 136, 137 | `ArmOutcome::ChecksOnly` reason from the directory watch's `arm` (engine/src/watch.rs): parent or grandparent will not open |
| 138, 139 | `await_first_read`: the first read fails (138), or the watch thread exits without reporting (139) |
| 140 | `spawn_watch_thread`: the thread cannot be spawned |
| 141 | `SourceCoverage` reason in kernel/src/skp.rs when no watch was armed |
| 142 | `Display` of `EngineError::SourceCoverageLost` (engine/src/error.rs) |
| 143 | `require_live` (kernel/src/skp.rs) |
| 144 | `TicketLiveness::EndedByCoverageLoss` (kernel/src/lib.rs) |
| 145 | `viewport_query_attribute` (kernel/src/skp.rs) |
| 146, 147 | `TypeRefusalReason::sentence`, `ConversionRounds`, split by `names_text_or_boolean` |
| 148, 149 | as above; `filter_surrogate` is called from `namespace_admit`, and `type_check` from `admit_projection_column` and `admit_projection` |
| 150 | `EngineError::Wkb` from `push_wkb` of `MultiPolygonBuilder`, `PointBuilder`, `LineStringBuilder`, `MultiLineStringBuilder` |
| 151, 154, 158, 160, 162 | `MultiPolygonBuilder::push_wkb` |
| 153 | `PolygonBuilder::push_wkb` |
| 155, 165 | `PointBuilder::push_wkb` |
| 156, 166 | `LineStringBuilder::push_wkb` |
| 152, 157, 159, 161 | `MultiLineStringBuilder::push_wkb` |
| 163 | `read_line` |
| 164 | `push_wkb` of the multipolygon and multilinestring builders |
| 167 | `OUT_OF_RANGE_DETAIL`, from `classify` when `is_out_of_range` |
| 168 | `discard_queued` (protocol/data-plane/src/adapter_ws.rs), when the source ends without a failure |
| 169, 170, 171 | `PublishError` `GeometryEncodingNotPublishable`, `SessionIdentityNotPublishable`, `RedactionFinding`, raised in kernel/src/publish/mod.rs |
| 172 | `read_build_record` (frontends/shell/src-tauri/src/publish.rs) |
| 173 to 176 | `SkpError::recoverable_record_locked`, `_unknown`, `_refused`, `_not_for_this_open` (protocol/skp/src/v0/error.rs), raised in kernel/src/recovery.rs |
| 177 | `unreadable_store`, from `list_recoverable` |
| 178 | `cut` (kernel/src/recovery.rs), when a recover cuts the history |
| 179 | `session_store_unusable`, from `list_recoverable`, `recover_session`, `discard_recoverable` (src-tauri/src/commands.rs) |

**Differences**
- Row 148: the draft had (a) and said it had not read whether any admitted type lacks a surrogate. By the reading above none does, so (c).
- Row 149: the state holds, but the string's list of admitted types now ends with date32, so the draft's quoted string and example are out of date.

**The human's messages of 2026-12-18 and later**
- Searches of the files named the-humans for these strings' openings, both marks included, found quotes only in the block (vi) answers of 2026-12-06.
- A word search of those files dated 2026-12-18 to 2026-12-29 (EWKB, WKB, trailing bytes, zero parts, redaction, session store, advisory watch, out of range, B1 close and the like) found nothing.
- These were phrase and word searches, not one search for each whole string.

**Files read**
All under D:/wt/read-main-d56b6045. Most were read in part or only searched.
- state/consults/2026-12-18-platform-drafts-list-of-marked-strings.md, rows 136 to 179 (and D:/wt-data/marks-1227/compare.txt, read earlier)
- state/directives: the block (vi) answers, and the searches above
- engine/src: watch.rs, predicate.rs, attributes.rs, stream.rs, error.rs, wkb.rs
- kernel/src: skp.rs, lib.rs, recovery.rs, publish/error.rs, publish/mod.rs (search)
- protocol/data-plane/src/adapter_ws.rs, protocol/skp/src/v0/error.rs
- frontends/shell/src-tauri/src: commands.rs, publish.rs

One search of mine failed on a malformed file pattern and I ran it again in another form.

REPORT PATH: state/consults/2026-12-27-the-list-of-marked-strings-on-main-rows-136-to-179-evidence-reader.md

No call was refused.

---

*Filed by the custodian as the evidence-reader gave it, unchanged.*
