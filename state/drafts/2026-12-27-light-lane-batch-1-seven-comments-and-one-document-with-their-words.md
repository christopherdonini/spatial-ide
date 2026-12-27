# The first batch of the light lane: seven comments and one document, with their words

*Draft of the custodian, 2026-12-27, for the advisor's word under ADV-2026-12-18-42 item 2 and `governance/forms/root/LIGHT-LANE-STANDING-FORM.md`. Nothing is built. Read at main 5f579778d. No compiler, linter or test reads any of these comments, as far as I could see by reading; the reviewer says so for each.*

One branch from main, one pull request, eight items, nine files. By an estimate under a hundred lines added plus removed, of the three hundred. None of the nine files is changed by pull request 474, 469, 477 or 493, by the plan-check repair or by the first-look repair (compared by script with the pull requests' lists of files).

| Item | Kind | File | Node | Words |
|---|---|---|---|---|
| 1 | comment | `kernel/src/permission/approval.rs` | `kernel-approval-module-source-comment-for-the-debug-only-case` | ruled: ADV-2026-12-18-34, its fence |
| 2 | comment | `engine/tests/lod_tier_builder.rs` | `main-t-d-comment-mutation-clause` | the reviewer's, by ADV-2026-12-06-21 item 5 |
| 3 | comment | `kernel/src/publish/mod.rs` | `a-kernel-test-comment-says-the-live-gate-refuses-date32` | below |
| 4 | comment | `engine/src/predicate.rs` | `a-comment-of-the-filter-check-says-what-becomes-of-a-schema-name-before-date` | below; you asked for the fence |
| 5 | comment | `kernel/src/permission/audit/normalize.rs` | `audit-normalize-comment-quotes-docs-09-for-words-it-does-not-hold` | below; you asked to see them |
| 6 | comment | `frontends/shell/src/canvas/limits.ts` | `after-the-tag-docs-two-notes-left-open-on-g-vi`, its first note | below |
| 7 | comment | `frontends/shell/src-tauri/src/origin.rs`, `frontends/shell/e2e/admission-remediation.mjs` | `comment-line-cites-kin-docs-audit-c`, without `engine/src/error.rs`, which 493 changes | below |
| 8 | document | `kernel/README.md` | `module-readme-moved-form-paths`, without `engine/README.md`, which 474 and 493 change | by `governance/MOVED.tsv`, by script |

**Item 1.** `approval.rs` on main still has the size and the hash that the ruling names, so its script and its result hash hold as they are.

**Item 2.** The old line ends in "→ the open succeeds and this test fails."

```text
OLD
// removed from the one function in `engine/src/dataset.rs` → the open succeeds and this test fails.
NEW
// removed from the one function in `engine/src/dataset.rs` → the schema probe lists a `year` column
// the footer lacks, so `check_names_align` refuses the open `InternalInconsistency` and this test
// fails at its `Err(other)` arm.
```

**Item 3.** Since step 1 of dates the live gate admits `Date32` and refuses a dictionary over it.

```text
OLD
    /// **X4 (Amendment 5, row 5.6): extended to `Dict(Int8, Date32)`** — a dictionary whose value
    /// type is itself refused by the live gate — so this test also proves `admit_bundle_format`
NEW
    /// **X4 (Amendment 5, row 5.6): extended to `Dict(Int8, Date32)`** — a dictionary over dates,
    /// which the live gate refuses — so this test also proves `admit_bundle_format`
```

```text
OLD
            // X4: a dictionary whose *value* type the live gate would itself refuse — still
            // refused here by source type alone, never by asking the live gate first.
NEW
            // X4: a dictionary over dates, which the live gate would itself refuse — still
            // refused here by source type alone, never by asking the live gate first.
```

**Item 4.** One sentence more in the doc of `bind_admit`, after "the library drops the part again at the bind and at the scan.", from the clauses b, c and d that the architect signed on 2026-12-26 (`state/consults/gates/2026-12-26-dates-filtered-step-2-the-four-clauses-on-a-schema-name-short-read-architect.md`):

```text
OLD
/// the bind and at the scan. This function must never run on text stage 1 has not approved.
NEW
/// the bind and at the scan. A schema or catalogue name before `date` in a cast, as in
/// `CAST('2024-03-15' AS main.date)`, was not walked either, and is not dropped: the library
/// looks it up among its types at the bind, and looks up no function for it. This function must
/// never run on text stage 1 has not approved.
```

**Item 5.** docs/09 does not hold the quoted words; section 13 of ADR-017 has the rule, for bundles.

```text
OLD
//! `docs/09` names "usernames and machine identifiers" as things that do not belong in artifacts,
//! and ADR-017 §13 applies that to bundles. The audit log is **not** a bundle — it never leaves this
NEW
//! ADR-017 §13 lets no local filesystem path, username, machine identifier or credential appear
//! anywhere in a bundle. The audit log is **not** a bundle — it never leaves this
```

**Item 6.** The lockfile has 9.3.9; the worker of G-VI read the count again there and both build gates name it.

```text
OLD
 * raised** (ADR-010 rule 6, read from deck.gl 9.3.7 source).
NEW
 * raised** (ADR-010 rule 6, read from deck.gl 9.3.7 source, and again with the same count from
 * 9.3.9, which the lockfile pins).
```

**Item 7.** Two pointers to lines that have moved; a name does not move.

```text
OLD
//! block or pump inside Tauri's `setup()`" mechanic, `AI_DEVELOPMENT.md:147`, added the same day
NEW
//! block or pump inside Tauri's `setup()`" mechanic, in `governance/`, added the same day
```

```text
OLD
  // claimed the engine "emits (easting, northing) only"; `crs.rs:122-123` has always admitted
  // `LongitudeLatitude` too, so the corrected wording names both x-first orders. Read from the
NEW
  // claimed the engine "emits (easting, northing) only"; `is_x_first` in `crs.rs` has always
  // admitted `LongitudeLatitude` too, so the corrected wording names both x-first orders. Read from the
```

**Item 8.** Forty-two form paths of before the move, each found once in `governance/MOVED.tsv` with a file standing at its new path. The script puts the new path in place of the old one and changes nothing else.

**Not in this batch, and why:** the three other kernel module docs that quote docs/09 altered (the architect reads them first); the doc of `Dataset::stream` (474 changes the file); the mark of six strings (the list for the human comes first); walkthrough rows L5 and L6 and the e2e README (469 and 477 change both files).
