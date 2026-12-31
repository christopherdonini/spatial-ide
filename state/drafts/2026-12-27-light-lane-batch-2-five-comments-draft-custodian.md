# Draft: five items for a later batch of the light lane (ADV-2026-12-27-30, items 2 and 3, and one lead node)

*By the custodian, 2026-12-27. Words for the advisor to rule; nothing is committed. By reading, nothing run.*

**A. The comment of the filter check,** `engine/src/predicate.rs`: OLD and NEW as the reviewer's report of batch 1 fences them, at the place where item 4 stood.

**B. The recorded mutation above the dictionary test,** `kernel/src/publish/mod.rs`. A line is added; the record of the run stays as it was.

OLD
```text
    // `kernel/src/publish/mod.rs:1694`. Reverted.
    #[test]
    fn admit_bundle_format_refuses_a_dictionary_column_with_todays_admit_attribute_type_text() {
```
NEW
```text
    // `kernel/src/publish/mod.rs:1694`. Reverted.
    // 2026-12-27: since `THE-BUNDLE-CHECK-NAMES-ITS-LIST-PREREGISTRATION.md` the last arm of
    // `admit_bundle_format` refuses as well. With the recorded mutation a dictionary is refused
    // with the text of `not_publishable`, so this test would fail at its comparison of the text and
    // no longer with Ok(()) (by reading, not run).
    #[test]
    fn admit_bundle_format_refuses_a_dictionary_column_with_todays_admit_attribute_type_text() {
```

**C. The pointer by line,** `frontends/shell/e2e/admission-remediation.mjs`. The arm is named without a line, since the line has moved.

OLD
```text
  // provenance class"): `engine/src/error.rs:238`'s `AxisOrderUnsupported` `Display` arm was
```
NEW
```text
  // provenance class"): `engine/src/error.rs`'s `AxisOrderUnsupported` `Display` arm was
```

**D. A quotation of docs/09 in the module doc of the publish step,** `kernel/src/publish/mod.rs` (node `kernel-module-docs-other-altered-quotations-of-docs-09`, a lead). It stands in quotation marks but leaves out "(ADR-006)" and changes the start. The new words quote only what docs/09 has.

OLD
```text
//! approval-gated, and **never called undoable**. `docs/09` is more specific — "Export and publish
//! are distinct capabilities, never implied by write. Class-3 side effects always require
//! approval."
```
NEW
```text
//! approval-gated, and **never called undoable**. `docs/09` is more specific: "Export and publish
//! are distinct capabilities", which a grant to write never implies, and "Class-3 side effects
//! (ADR-006) always require approval."
```

**E. A quotation of docs/09 that joins two passages,** `kernel/src/publish/error.rs`, the doc of `DestinationExists` (the same node). The second half is not in docs/09 in those words. The new words quote each passage for itself.

OLD
```text
    /// `docs/09` ("Export and publish are distinct capabilities … Irreversible actions declare their
    /// reversibility class before approval"), and destroying an already-published bundle as a side
    /// effect of re-running a command is what that gate exists to prevent. A `--replace` capability
```
NEW
```text
    /// `docs/09` ("Export and publish are distinct capabilities"; "Publishing, exports, and remote
    /// writes declare their reversibility class (ADR-006) before approval."), and destroying an
    /// already-published bundle as a side effect of re-running a command is what that gate exists
    /// to prevent. A `--replace` capability
```

**Not in this draft:** the same node's third place, the module doc of `kernel/src/permission/mod.rs`. The form of `publish-approval-kernel-parity` names that file, so the place waits until that piece has merged.

**The paths against open work:** none of the four files is changed by an open pull request or named by the parity form. Kind of every item: comment (kind 3). All five stand in files of Rust or of a test script, so the batch waits for its macOS result.
