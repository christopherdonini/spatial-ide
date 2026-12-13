# lod-tier-identity-binds-file-name: the build gate at 1c14e4c5, the architect (PASS WITH NOTES)

*Filed by the custodian from the architect's final message, below the rule, with the two-space indent the harness adds removed. The architect was dispatched as logged at 2026-12-03T09:01:36Z, and its message was received before 2026-12-03T09:07:08Z (date -u, the hold note). By the facts script, its records run from 2026-12-03T09:01:30.019Z to 2026-12-03T09:06:27.202Z, 66 on claude-opus-5-5; its calls: Read 42, Grep 38, Glob 4, SubagentHandback 1; none names the main checkout. Nothing is changed or masked. Below the rule, 14057 bytes, sha256 e3d8633696a4c8078a2c96471631b2bb840120abcc684ba04aa8be5c9e9e4be1. Its words are the architect's.*

---

PASS WITH NOTES AT 1c14e4c5 (architect); POSTURE (a) changes nothing (b) changes nothing (c) changes nothing. Branch and commit: cut/lod-tier-identity-binds-file-name @ 1c14e4c59de2a13235ba35fbf8958b7aae07d79f

Head: 1c14e4c59de2a13235ba35fbf8958b7aae07d79f. Base: 52cc6a9d. Records read at main e35328b476151520f4b32dfa8c51c0306b9f3694 (D:/wt/read-1201h). Code read in D:/wt/lodid. I read engine/src/lod.rs at lines 1349-1449 and 1814-1889 of the worktree, and those lines match the diff's hunks exactly, so no reviewer mutation was in place when I read them. I have no shell, so I did not recompute the byte count (13596) or the sha256 of gate-diff.txt. Its content matches the files I read, and gate-numstat.txt reads 36/2 for engine/src/lod.rs and 159/21 for engine/tests/lod_tier_builder.rs. I ran nothing. Everything below is my paraphrase unless it is marked verbatim.

## 1. The open path's alignment

- **Is it the field admit_identity bound?** Yes, for all three kinds of identity.
  - Dataset::open_inner passes the one `file_schema` from probe_schema to admit_identity (engine/src/dataset.rs:431, :565) and stores that same SchemaRef (:608). Dataset::file_schema returns it (:1052-1054).
  - admit_identity takes the first byte-equal match of the column name (dataset.rs:1984). identity_file_index takes the first byte-equal match of `source_column()` over the same schema (lod.rs:1838-1839). Both use first match on the same schema, so they land on the same position even if the name occurred twice.
  - Native id: the name is `id`. Declared identity: the declared column. Session ordinal: refused before any name lookup (lod.rs:1823-1827).
- **Can the resident schema hold the name twice?** Among the file's own columns, no. The P0 recorded in the route read, section "What the P0 settles", shows DuckDB renames the later of two names that differ only by case. Whether a k=v key that shares a file column's name produces a second resident field is not settled in the record (open item O1 below). Because of first-match on both sides, the answer does not change which field is taken.
- **Is that position the file's own column in the footer arrow-rs reads?** Yes, for every dataset the open admits, provided the file has not changed since the open (note N1).
  - **What makes it so:** the resident schema comes from DuckDB's `SELECT * FROM read_parquet` export plus DESCRIBE's names (probe_schema, dataset.rs:1115-1171). DuckDB lists the file's columns first, in footer order, and puts trailing fields such as a k=v key after them. check_names_align's doc states this premise (dataset.rs:1484-1485), but its code refuses only m < n (:1487-1495). The ordering itself is DuckDB's binder, pinned by the covering-case P0 and by CC-6 (engine/tests/covering_case_collision.rs:396-413).
  - field_path_exists (:1625-1675) and check_geometry_column (:2166-2214) already rely on the same positional premise.
  - arrow-rs's top-level fields and ProjectionMask::roots both index the parquet root columns in footer order (lod.rs:1385). Since write_tier now reads by position, the route read's question about embedded Arrow-schema names no longer matters: read_ids looks up a name taken from the same builder's schema, inside a two-column projection (lod.rs:1392, :1421). That name cannot be confused with the geometry column, because check_geometry_column refuses a primary column with more than one case-insensitive match.
  - **k=v key:** covered. It sits at position n or later and is refused (lod.rs:1840-1843), which the new test pins with file D.
  - **Nested column:** cannot be an identity. admit_identity matches top-level fields only, and admit_column_type requires an integer type.
  - **Footer and DuckDB names that differ beyond case or collision** (for example a name truncated in the Arrow export): covered, because the mapping is positional and never compares names. admit_identity also refuses a declared name that is not addressable (dataset.rs:2019-2025).
- **Does the tier read the identity ADR-016 admitted?** Yes. The tier now reads exactly the column DuckDB scanned for uniqueness under the bound name (dataset.rs:2045-2050), so its ids are the verified values. The tier keeps the bound name for its id column (lod.rs:1393).
- **OPEN-4's yardstick** (split, per the human's ruling of 2026-10-23): it holds. A declared `ID_1` means the column the app reads under `ID_1`, which is the file's `ID`, and test (1) asserts that by value (id+1000).

## 2. The refusals

- **When they fire:** all three refusals happen in identity_file_index, which write_tier calls at lod.rs:1366. That is before the tier file is created at :1399. It is after the free-disk preflight and after the tier folder is created (:1095-1101), the same place the old by-name lookup sat, so the refusal order is unchanged.
- **Kinds:**
  - session ordinal: EngineError::Source (:1824);
  - footer with more top-level columns than the resident schema: EngineError::InternalInconsistency (:1831);
  - bound name not among the first n fields: EngineError::Source (:1841).
- **Details:** each states engine facts only (docs/01's rule for engine messages): what the identity is, and the column counts. None states a consequence that belongs to another module.
- **Is the session-ordinal refusal only what ADV-2026-12-03-04 item 2 records?** Yes.
  - The only build that succeeded before and is refused now is a keyless file with a real column named `file_row_number`.
  - The B-shaped case changes the other way: a build that was refused before now succeeds. That is the node's own fix.
  - The k=v case was refused before and is still refused; only the detail text differs.
  - The refusal agrees with ADR-016 Amendment 1 item 1: the session tier is never persisted.

## 3. Declared values and the Out-of-scope line

- **Unchanged:** the diff touches only write_tier (hunks at old lines 1363, 1389 and 1417) and adds one private function. It leaves unchanged:
  - LOD-PREREGISTRATION §7's declared values (lod.rs:62-210 region, including LOD_BUILDER_VERSION = 1 at :88);
  - LodTierKey (~:264-280);
  - tier_schema (:1685);
  - tier_footer_metadata;
  - write_manifest (:1204-1239);
  - TierRecord (:619);
  - the tier's id column name (the bound name, :1393).
- **The Out-of-scope claims, one by one:**
  - **ADR none:** true (section 1).
  - **security none:** true. No path, permission, scan or dependency is changed.
  - **wire none:** true. No SKP command calls build_tiers (section 4), and error_of already has arms for Source (kernel/src/skp.rs:2141) and InternalInconsistency (:2196).
  - **guarantees none touched:** true. The refusal comes before the cancellable loop (:1410). The preflight, the ceilings, the source row order and the tier's format and key are untouched.
  - **CRS none:** true.
  - **persistence format none:** true. Schema, footer keys and manifest are unchanged. The content changes only for renamed-identity files, and section 4 shows that no product path reads that content.
  - **builder version not raised:** true at this head (section 4).

## 4. ADV-2026-12-03-04 items 1 and 3

I searched D:/wt/lodid under engine/src, kernel/src, protocol, renderer and frontends/shell/src-tauri.

- **Pattern `build_tiers`:**
  - engine/src/lib.rs:57 and :64 are doc comments;
  - engine/src/lod.rs:98, 604, 768, 818 and 907 are doc comments, and :1007 is the definition;
  - kernel/src/skp.rs:2285 and :2728 are comments, and :2763 is a call inside `mod tests`, which is `#[cfg(test)]` from :2465-2466.
  - **There is no product caller of build_tiers at 1c14e4c5.**
- **Pattern `tiers\.json|tier-\{|tier_cache_dir|LOD_TIER_ROOT|spatial_engine::lod|engine::lod|lod::`:** every hit is in engine/src/app_dirs.rs, lib.rs or lod.rs, plus the skp.rs comment and test lines above.
- **Pattern `tiers|\.parquet"|TierSet|TierRecord`** over kernel/src, protocol, renderer and src-tauri: only test fixture paths, and no tier reader.
- In lod.rs, the only code that reads tiers.json or a tier file is read_manifest and the reuse path inside build_tiers itself (:1033, :1057-1075).
- **No product path reads a tier file or tiers.json, so a tier with the old content cannot be read by the app.**

## 5. Scope

- **Files:** the two files the Scope line allows, and nothing else.
- **engine/src/lod.rs:** only write_tier's identity lookup, the new footer_id_name line, the read_ids call, and the private identity_file_index with its doc comment.
- **engine/tests/lod_tier_builder.rs:**
  - write_source now only delegates, and its files are byte-identical to before (`("id", 0)`);
  - write_source_with_ids is new;
  - the two tests come with their mutation comments;
  - one import (IdentityDeclaration), one section banner and the helper identity_source were also added. I read these as part of the two tests, not as design growth.
- **Block-on-sight list, item by item, all absent:**
  - no other file, and none of dataset.rs, identity.rs, error.rs, kernel/, protocol/, KNOWN-LIMITATIONS, engine/README.md, a Cargo.toml, a lockfile or a CI workflow;
  - no new EngineError variant, refusal identifier, wire code or pub item;
  - no change to tier_schema, tier_footer_metadata, write_manifest, LodTierKey, TierRecord, LOD_BUILDER_VERSION or any other §7 value;
  - the geometry lookup is unchanged (:1367), and linear_unit_of still runs first (:1018);
  - no new statement, connection or second footer read (only in-memory schemas are read);
  - no existing test assertion changed;
  - write_source does nothing beyond delegating.
- **Size:** 218 lines against the declared 150, recorded as class 6 in Amendment 1 under ADV-2026-12-03-06 item 1. That is recorded correctly.

## 6. Posture (ADV-2026-11-29-06 item 2)

- (a) "changes nothing". I checked docs/09, whole, against the diff: no network, grant, credential, log redaction, listening socket, predicate admission or class-3 side effect. The tier root and the file writes are unchanged. What would refute it: a diff line that adds a path, a permission, a network call, or a new data-borne string reaching an AI or a log.
- (b) "changes nothing". No protocol/ path and no data-plane admission code (ADR-019, ADR-020) is in the diff. What would refute it: any hunk under protocol/ or in data-plane token or origin handling.
- (c) "changes nothing". No frontends/shell file, Tauri command or `capabilities/` file is in the diff, and build_tiers has no command caller (section 4). What would refute it: a hunk in frontends/shell/src-tauri or capabilities/, or a command that reaches build_tiers.

## Findings

- **N1, Architecture.** No code change in this piece; it is to be carried to build_tiers' first-caller node.
  - The position comes from the schema resident at open. It is applied to a footer that write_tier reads at build time (lod.rs:1361-1366), and build_tiers runs no R-D2 check: grep finds no check_source_unchanged or descriptor use in lod.rs.
  - A source rewritten after open with the same column count but a different order would be tiered from another column under the bound name.
  - A source rewritten with more columns reaches the InternalInconsistency arm. That arm is unreachable through Dataset::open only while the file is unchanged, and on this path its kind would misname a source change.
  - The old by-name lookup had the same gap in another shape. The Scope here forbids the second footer read a fix would need.
  - No ordinary use can reach this today, because there is no product caller.
- **N2, Documentation, must be fixed before the merge.** This is a doc comment, not the human's wording, so the worker applies these words with no re-gate and the PR body lists them.
  - The comment at lod.rs:1816-1817 cites check_names_align for the column order, but check_names_align checks only the count.
  - In engine/src/lod.rs, old text (occurs once, byte-copied, verbatim):
    `(`check_names_align`), so`
  - New text:
    `(DuckDB's binding order, which `check_names_align`'s doc states; it checks only the count), so`
  - Clause check:
    - "DuckDB's binding order": the resident schema is probe_schema's DuckDB export plus DESCRIBE (dataset.rs:1115-1171);
    - "which check_names_align's doc states": dataset.rs:1484-1485;
    - "it checks only the count": dataset.rs:1487-1495 refuses only m < n.
- **N3, Evidence, note only.** No code change. The Change line's claim that the refusals fire before any tier file is created is supported by the code (lod.rs:1366 comes before :1399). Test (2)'s no-parquet assertion would also pass if a tier file were created and then removed by build_one_tier's error arm (:1322-1335). So the ordering is proven by reading the code, not by the test.
- **N4, Evidence, note only.** No code change. The form's sentence that D passes against the unchanged code was not observed: the worker's report says the red run stopped at C. It holds by reading the old code, where the by-name lookup sat at the same line and refused with Source before the file was created. M3 was observed turning D red.
- **N5, note, ADV-2026-12-03-04 item 1.** No code change. A tier set already on disk and admitted by key is reused without calling write_tier (lod.rs:1057-1075), so the new refusals do not fire for tiers built before this change under an equal key. Section 4 shows no such tiers exist outside one-run test folders.

## Open (left open by the record)

- **O1.** For a k=v key that shares a file column's name: which values DuckDB binds under that name, and whether it appends a second field. The record pins only a key with no such clash (CC-6).
- **O2.** Whether DuckDB ever leaves a footer top-level column out of its bind while appending a key, so that m == n hides a shift. check_names_align would not see it.

Both bear on the open path's own positional checks, not on this piece alone. Both are unreachable through build_tiers today.

No ADR is needed: the change reads the identity ADR-016 and its Amendment 1 already admit.

REPORT PATH: state/consults/gates/2026-12-03-lod-tier-identity-binds-file-name-build-gate-at-1c14e4c5-architect.md
