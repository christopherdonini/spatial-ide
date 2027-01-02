// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! A human-legible reader over the audit log's own `spatial-audit/1` JSONL.
//!
//! **ADR-017's Exposure review, 2026-08-17, condition 2**, in paraphrase of the custodian's record
//! of the human's ruling there: the audit record must be human-legible without a decoder in the
//! loop; the raw JSONL was honest but unreadable by its own audience (G6). This module is that
//! reader; `publish-bundle --audit-show` (`kernel/src/bin/publish-bundle.rs`) is its one caller.
//!
//! **Read-only.** Nothing here ever opens the log for write, rotates it, or otherwise touches it —
//! [`render_audit_log`] takes the file's own bytes and returns sentences, nothing more. It also
//! **redacts nothing of its own**: every field it prints is one the record already carries, having
//! already passed through `AuditLog::classify`'s own `docs/09` scan at write time
//! (`super::log`'s own module docs). This reader performs no scan and can therefore never *un*redact
//! anything the writer withheld — there is nothing here capable of reconstructing a `credential`
//! finding the log itself refused to write in the first place.
//!
//! ## Corruption is visible, not silent
//!
//! The same doctrine `super::log`'s own module docs state for the write side (in paraphrase: an
//! interleaved line fails to parse and is visible as corrupt, rather than silently changing a valid
//! record's meaning) governs the read side too.
//! A line that is not valid UTF-8, that does not
//! parse as JSON, that does not carry the `spatial-audit/1` schema tag, or that is missing a field
//! this reader needs to say anything about it, is reported as its own `CORRUPT` line in the output
//! — **never dropped, never merged into a neighbour, never silently skipped.**
//!
//! A line that is not valid UTF-8 is never repaired and then read. Its bytes are not replaced, its
//! `CORRUPT` line prints none of them, and it is never rendered as a record: a record that read
//! well after a replacement would be shown as sound when it is not. The log is split into lines as
//! bytes where `str::lines` splits a string (at each `\n`, with one `\r` before it removed), so a
//! log that is valid UTF-8 gives the same lines, under the same numbers, as it did when it was read
//! as a string.
//!
//! ## Two schema generations on one machine, and this reader tolerates both
//!
//! `super::record`'s doc on `AUDIT_SCHEMA`, in paraphrase: the log is append-only, so generation N
//! and generation N+1 coexist in one file forever, and a reader will meet both. This is not
//! hypothetical for `approval_route`: the field was named `approval` before it was renamed
//! (`kernel/src/permission/audit/record.rs`'s own git history), and a real, still-live log on this
//! project's own development machine carries lines from both spellings. Reading `approval` as a
//! fallback when `approval_route` is absent is exactly the tolerance the schema's own append-only
//! design calls for — it is not corruption, and is not reported as any.
//!
//! ## Pairing
//!
//! Records are paired by `attempt`. An outcome met with a pending intent renders one sentence at
//! that point (which is also the point the file's own natural order presents it, since
//! [`super::log::AuditLog`] always appends an outcome after its own intent for one attempt). An
//! intent with no outcome by end of file is an **orphan intent** — reported honestly as "intent
//! recorded, no outcome (interrupted?)" rather than dropped, which is also what an
//! `OutcomeNotAudited` boundary result looks like from this reader's side, since that case is
//! precisely an outcome that was never written. An outcome met with no pending intent (should not
//! occur given the write-side invariant, but a corrupted or otherwise-lost intent line can produce
//! one) is reported as its own case too, rather than silently attached to nothing.

use std::collections::HashMap;

use super::record::AUDIT_SCHEMA;

/// Render one `spatial-audit/1` JSONL file's bytes as plain-language lines, one per intent/outcome
/// pair (or per orphan, or per corrupt line) — [`publish-bundle --audit-show`'s][1] entire output.
///
/// It takes bytes, not a string: a read into a string fails for the whole file over one byte that
/// is not valid UTF-8, and here such a line is its own `CORRUPT` line.
///
/// [1]: ../../../bin/publish-bundle.rs
pub fn render_audit_log(log: &[u8]) -> Vec<String> {
    let mut pending: HashMap<String, Intent> = HashMap::new();
    // First-seen order of attempt ids that still have a pending intent when the loop below ends —
    // walked afterward to emit orphan intents in the order their attempts first appeared, rather
    // than in `HashMap`'s own unspecified iteration order.
    let mut order: Vec<String> = Vec::new();
    let mut out: Vec<String> = Vec::new();

    for (i, raw) in split_lines(log).enumerate() {
        let line_no = i + 1;
        // Checked before anything reads the line as text: its bytes are never replaced and parsed.
        let Ok(raw) = std::str::from_utf8(raw) else {
            out.push(format!(
                "line {line_no}: CORRUPT — not valid UTF-8; reported, not skipped"
            ));
            continue;
        };
        if raw.trim().is_empty() {
            continue;
        }

        let value: serde_json::Value = match serde_json::from_str(raw) {
            Ok(v) => v,
            Err(e) => {
                out.push(format!(
                    "line {line_no}: CORRUPT — does not parse as JSON ({e}); reported, not skipped"
                ));
                continue;
            }
        };

        let schema = value.get("schema").and_then(|v| v.as_str());
        if schema != Some(AUDIT_SCHEMA) {
            out.push(format!(
                "line {line_no}: CORRUPT — not a {AUDIT_SCHEMA} record (schema is {}); reported, \
                 not skipped",
                describe(schema)
            ));
            continue;
        }

        let Some(attempt) = value.get("attempt").and_then(|v| v.as_str()) else {
            out.push(format!(
                "line {line_no}: CORRUPT — a {AUDIT_SCHEMA} record with no `attempt` id; reported, \
                 not skipped"
            ));
            continue;
        };
        let attempt = attempt.to_string();

        match value.get("phase").and_then(|v| v.as_str()) {
            Some("intent") => match Intent::from_json(&value) {
                Some(intent) => {
                    if !pending.contains_key(&attempt) {
                        order.push(attempt.clone());
                    }
                    pending.insert(attempt, intent);
                }
                None => out.push(format!(
                    "line {line_no}: CORRUPT — an intent record missing `at` or `destination`; \
                     reported, not skipped"
                )),
            },
            Some("outcome") => match Outcome::from_json(&value) {
                Some(outcome) => match pending.remove(&attempt) {
                    Some(intent) => out.push(render_pair(&intent, &outcome)),
                    None => out.push(render_orphan_outcome(&attempt, &outcome)),
                },
                None => out.push(format!(
                    "line {line_no}: CORRUPT — an outcome record missing `at` or `outcome`; \
                     reported, not skipped"
                )),
            },
            other => out.push(format!(
                "line {line_no}: CORRUPT — a {AUDIT_SCHEMA} record with an unrecognized `phase` \
                 ({}); reported, not skipped",
                describe(other)
            )),
        }
    }

    for attempt in order {
        if let Some(intent) = pending.remove(&attempt) {
            out.push(render_orphan_intent(&intent));
        }
    }

    out
}

/// The log's bytes split into lines where `str::lines` splits a string: at each `\n`, with one
/// `\r` directly before it removed. The last line needs no `\n` after it and keeps a `\r` it ends
/// with, a `\n` at the very end starts no further line, and an empty log has no line. A `\n` or a
/// `\r` byte never occurs inside a multi-byte UTF-8 character, so for a log that is valid UTF-8
/// each line here is the same bytes as the matching line of `str::lines`, under the same number.
fn split_lines(log: &[u8]) -> impl Iterator<Item = &[u8]> {
    log.split_inclusive(|&b| b == b'\n').map(|line| {
        let Some(line) = line.strip_suffix(b"\n") else {
            return line;
        };
        line.strip_suffix(b"\r").unwrap_or(line)
    })
}

fn describe(s: Option<&str>) -> String {
    match s {
        Some(s) => format!("`{s}`"),
        None => "absent".to_string(),
    }
}

struct Intent {
    at: String,
    destination: String,
}

impl Intent {
    fn from_json(v: &serde_json::Value) -> Option<Self> {
        Some(Self {
            at: v.get("at")?.as_str()?.to_string(),
            destination: v.get("destination")?.as_str()?.to_string(),
        })
    }
}

struct Outcome {
    at: String,
    outcome: String,
    error_kind: Option<String>,
    approval_route: Option<String>,
    rows: Option<u64>,
    partitions: Option<u64>,
}

impl Outcome {
    fn from_json(v: &serde_json::Value) -> Option<Self> {
        Some(Self {
            at: v.get("at")?.as_str()?.to_string(),
            outcome: v.get("outcome")?.as_str()?.to_string(),
            error_kind: v
                .get("error_kind")
                .and_then(|v| v.as_str())
                .map(str::to_string),
            // `approval_route` is the current field name; `approval` is the same domain's earlier
            // spelling — see this module's own top doc comment on why both are read.
            approval_route: v
                .get("approval_route")
                .or_else(|| v.get("approval"))
                .and_then(|v| v.as_str())
                .map(str::to_string),
            rows: v.get("rows").and_then(|v| v.as_u64()),
            partitions: v.get("partitions").and_then(|v| v.as_u64()),
        })
    }
}

/// `"2026-08-17T08:44:08Z"` → `"2026-08-17 08:44"` — `clock::rfc3339_utc`'s own fixed-width shape
/// (`YYYY-MM-DDTHH:MM:SSZ`, 20 bytes, `T` at index 10), sliced rather than parsed with a date
/// crate, the same "no date crate is pulled in for one string" reasoning `clock.rs` states for the
/// write side.
///
/// The check is that byte 10 is `T` and byte 16 is a char boundary (which also means the value has
/// at least 16 bytes). Only 16 needs the boundary check: the ASCII `T` at byte 10 makes bytes 10
/// and 11 boundaries. A hand-edited or corrupted log can put a multi-byte character across byte 16.
/// A value that passes the check is sliced whether or not its other bytes are digits. Any other
/// value is returned unchanged.
fn plain_date(at: &str) -> String {
    if at.is_char_boundary(16) && at.as_bytes().get(10) == Some(&b'T') {
        format!("{} {}", &at[0..10], &at[11..16])
    } else {
        at.to_string()
    }
}

fn plain_route(route: &str) -> String {
    match route {
        "shell-dialog" => "shell dialog".to_string(),
        // G3 (preregistration §2, K-c; string S-13): an advisor-ruled P6 placeholder, not the
        // human's words, until the sitting.
        "shell-picker" => "the app's Save picker".to_string(),
        "interactive" => "an interactive prompt".to_string(),
        "flag" => "the --approve flag".to_string(),
        other => other.to_string(),
    }
}

/// `error_kind`'s stable variant name (`boundary.rs::error_kind`'s own doc comment, in paraphrase:
/// a variant name, never a rendered message) turned into a plain-language fragment for a reader
/// with no Rust source open beside them. Every arm here is a real variant this tree's own
/// `error_kind` function can write (`kernel/src/permission/boundary.rs`); an unrecognized string —
/// a future variant this reader has not been told about yet — is shown as itself rather than
/// guessed at.
fn plain_reason(kind: &str) -> String {
    match kind {
        "NoGrant" => "no grant authorized this publish".to_string(),
        "GrantScopeMismatch" => "the grant did not cover this operation".to_string(),
        "GrantExpired" => "the matching grant had expired".to_string(),
        "GrantCeilingExceeded" => "the declared grant ceiling was reached".to_string(),
        "GrantLifetimeExceeded" => {
            "the requested grant lifetime exceeded the declared ceiling".to_string()
        }
        "DestinationUnresolvable" => "the destination could not be resolved".to_string(),
        "ApprovalRefused" => {
            "the confirmation did not match the destination (wrong phrase, or none given)"
                .to_string()
        }
        "ApprovalUnavailable" => {
            "the approval channel failed (not an operator decision)".to_string()
        }
        "AuditUnwritable" => "the audit log itself could not be written".to_string(),
        "AuditLogInsideDestination" => {
            "the audit log path resolved inside the destination".to_string()
        }
        "AuditRotationFailed" => "the audit log could not be rotated".to_string(),
        "AuditControlCharacterInField" => {
            "a record field contained a control character".to_string()
        }
        "AuditCredentialInRecord" => "a credential was found in the record and refused".to_string(),
        "AuditCanonical" => "the record could not be serialized".to_string(),
        "DestinationExists" => "the destination already exists".to_string(),
        "DestinationNotWritable" => "the destination was not writable".to_string(),
        "InsufficientSpace" => "there was not enough disk space".to_string(),
        "Io" => "an I/O error occurred".to_string(),
        "SourceNotPinned" => "the source was not content-pinned before publishing".to_string(),
        "LicenseNotCarryable" => "the source's license could not be carried forward".to_string(),
        "LicenseDeclaredTwice" => "a license was declared twice".to_string(),
        "OperatorLicenseEmpty" => "an empty operator license was declared".to_string(),
        "ViewerAssetPathRejected" => "a viewer asset path was rejected".to_string(),
        "ViewerLicenseIncomplete" => "the viewer license was incomplete".to_string(),
        "ViewerLicenseNoticeMissing" => "the viewer's own notice file was missing".to_string(),
        "CorrespondingSourceNotDurable" => {
            "the corresponding-source route was not durable".to_string()
        }
        "DatasetNameRejected" => "the dataset name was rejected".to_string(),
        "RowFilterNotRecordable" => {
            "the active row filter cannot be recorded in this bundle format".to_string()
        }
        "GeographicCrsNotPublishable" => {
            "the dataset's coordinates are in degrees, which the bundled viewer cannot render"
                .to_string()
        }
        "CeilingExceeded" => "a declared ceiling was exceeded".to_string(),
        "RedactionFinding" => {
            "the redaction scan found a local filesystem path, user name, machine identifier or \
             credential in the staged bundle"
                .to_string()
        }
        "StagingNotRemoved" => {
            "the operation failed and may have left a staging directory behind".to_string()
        }
        "DestinationMoved" => {
            "the destination's folder was moved, renamed, removed or replaced after it was read"
                .to_string()
        }
        "Engine" => "an engine-level error occurred".to_string(),
        "Style" => "a style error occurred".to_string(),
        "Canonical" => "the operation could not be serialized".to_string(),
        other => format!("`{other}` (not one of the reasons this reader recognizes)"),
    }
}

fn render_pair(intent: &Intent, outcome: &Outcome) -> String {
    let date = plain_date(&outcome.at);
    let head = format!("{date} — publish to {} —", intent.destination);
    match outcome.outcome.as_str() {
        "success" => {
            let rows = match outcome.rows {
                Some(r) => r.to_string(),
                None => "an unrecorded number of".to_string(),
            };
            let partitions = outcome.partitions.unwrap_or(0);
            let noun = if partitions == 1 {
                "partition"
            } else {
                "partitions"
            };
            let route = outcome
                .approval_route
                .as_deref()
                .map(plain_route)
                .unwrap_or_else(|| "an unrecorded route".to_string());
            format!("{head} APPROVED via {route} and SUCCEEDED ({rows} rows, {partitions} {noun})")
        }
        "refused" => {
            let reason = match (
                outcome.error_kind.as_deref(),
                outcome.approval_route.as_deref(),
            ) {
                // G3 (preregistration §2, K-c; string S-17, a P6 placeholder, not the human's
                // words, until the sitting): a refused approval on the Save picker's route is not a
                // typed confirmation, so `plain_reason`'s words for `ApprovalRefused` (a phrase) do
                // not describe it. Every other route keeps those words. The reader alone changes:
                // no record field and no check.
                (Some("ApprovalRefused"), Some("shell-picker")) => "the approval from the app's \
                     Save picker did not hold for this export (it no longer matched what was \
                     shown, its destination was not the one picked, or the folder's name began or \
                     ended with a space)"
                    .to_string(),
                (kind, _) => kind
                    .map(plain_reason)
                    .unwrap_or_else(|| "no reason was recorded".to_string()),
            };
            format!("{head} REFUSED: {reason}")
        }
        "cancelled" => format!(
            "{head} CANCELLED — the operation was stopped before it finished (an operator's own \
             cancel, or a Ctrl-C)"
        ),
        "failed" => {
            let reason = outcome
                .error_kind
                .as_deref()
                .map(plain_reason)
                .unwrap_or_else(|| "no reason was recorded".to_string());
            format!("{head} FAILED: {reason}")
        }
        other => format!(
            "{head} outcome `{other}` (not one of success/refused/cancelled/failed this reader \
             recognizes — reported as itself, not guessed at)"
        ),
    }
}

fn render_orphan_intent(intent: &Intent) -> String {
    let date = plain_date(&intent.at);
    format!(
        "{date} — publish to {} — intent recorded, no outcome (interrupted?)",
        intent.destination
    )
}

fn render_orphan_outcome(attempt: &str, outcome: &Outcome) -> String {
    let date = plain_date(&outcome.at);
    format!(
        "{date} — attempt {attempt} — outcome recorded with no matching intent (destination \
         unknown) — outcome: {}",
        outcome.outcome
    )
}

#[cfg(test)]
mod tests {
    use super::*;

    /// One success pair, one refused pair, one orphan intent, and one unparseable line — the exact
    /// fixture shape this piece's own scope names. Every line here is a real `spatial-audit/1`
    /// record shape (`record.rs`'s own fixed key sets), typed by hand rather than produced by
    /// [`super::super::log::AuditLog`], so this test proves the READER against the schema
    /// independent of the writer that happens to share this crate.
    fn fixture() -> String {
        [
            // Attempt A: intent + a successful outcome.
            r#"{"schema":"spatial-audit/1","attempt":"aaa1","phase":"intent","at":"2026-08-17T08:44:08Z","operation":"publish-static-bundle","class":3,"reversibility":"irreversible","principal_kind":"os-user","principal_name":"someone","source_name":"parcels","source_content_hash":"sha256:aa","destination":"C:/dev/out/parcels","style_hash":"sha256:bb","residual_classes":["local-filesystem-path"]}"#,
            r#"{"schema":"spatial-audit/1","attempt":"aaa1","phase":"outcome","at":"2026-08-17T08:44:09Z","outcome":"success","error_kind":null,"grantor_kind":"os-user","grantor_name":"someone","grant_lifetime_s":120,"grant_remaining_s":99,"approval_route":"shell-dialog","operation_digest":"sha256:cc","manifest_hash":"sha256:dd","rows":2000,"partitions":1,"residual_classes":[]}"#,
            // Attempt B: intent + a refused outcome.
            r#"{"schema":"spatial-audit/1","attempt":"bbb2","phase":"intent","at":"2026-08-17T09:00:00Z","operation":"publish-static-bundle","class":3,"reversibility":"irreversible","principal_kind":"os-user","principal_name":"someone","source_name":"parcels","source_content_hash":"sha256:aa","destination":"C:/dev/out/refused-one","style_hash":"sha256:bb","residual_classes":["local-filesystem-path"]}"#,
            r#"{"schema":"spatial-audit/1","attempt":"bbb2","phase":"outcome","at":"2026-08-17T09:00:00Z","outcome":"refused","error_kind":"ApprovalRefused","grantor_kind":"os-user","grantor_name":"someone","grant_lifetime_s":120,"grant_remaining_s":118,"approval_route":"shell-dialog","operation_digest":null,"manifest_hash":null,"rows":null,"partitions":null,"residual_classes":[]}"#,
            // Attempt C: intent only -- interrupted, never reached an outcome.
            r#"{"schema":"spatial-audit/1","attempt":"ccc3","phase":"intent","at":"2026-08-17T09:15:00Z","operation":"publish-static-bundle","class":3,"reversibility":"irreversible","principal_kind":"os-user","principal_name":"someone","source_name":"parcels","source_content_hash":"sha256:aa","destination":"C:/dev/out/interrupted","style_hash":"sha256:bb","residual_classes":[]}"#,
            // An unparseable line -- truncated mid-object, as an interrupted write would leave one
            // (`log.rs`'s own module docs, in paraphrase: an interleaved line fails to parse).
            r#"{"schema":"spatial-audit/1","attempt":"ddd4","phase":"intent","at":"2026-08-17T09:2"#,
        ]
        .join("\n")
    }

    #[test]
    fn a_success_pair_reads_as_one_plain_sentence() {
        let lines = render_audit_log(fixture().as_bytes());
        let line = lines
            .iter()
            .find(|l| l.contains("C:/dev/out/parcels"))
            .expect("the pair is present");
        assert!(line.starts_with("2026-08-17 08:44"), "{line}");
        assert!(line.contains("APPROVED via shell dialog"), "{line}");
        assert!(line.contains("SUCCEEDED"), "{line}");
        assert!(line.contains("2000 rows"), "{line}");
        assert!(
            line.contains("1 partition)"),
            "{line} (singular noun expected for exactly one)"
        );
    }

    #[test]
    fn a_refused_pair_names_the_plain_reason_not_the_bare_variant() {
        let lines = render_audit_log(fixture().as_bytes());
        let line = lines
            .iter()
            .find(|l| l.contains("C:/dev/out/refused-one"))
            .expect("the pair is present");
        assert!(line.contains("REFUSED:"), "{line}");
        assert!(line.contains("did not match the destination"), "{line}");
        assert!(
            !line.contains("ApprovalRefused"),
            "the raw variant name must not leak: {line}"
        );
    }

    #[test]
    fn a_redaction_refusal_reads_as_its_plain_reason() {
        let text = [
            r#"{"schema":"spatial-audit/1","attempt":"r1","phase":"intent","at":"2026-08-17T09:30:00Z","destination":"C:/dev/out/redacted"}"#,
            r#"{"schema":"spatial-audit/1","attempt":"r1","phase":"outcome","at":"2026-08-17T09:30:01Z","outcome":"refused","error_kind":"RedactionFinding"}"#,
        ]
        .join("\n");
        let lines = render_audit_log(text.as_bytes());
        assert_eq!(lines.len(), 1, "{lines:#?}");
        assert!(lines[0].contains("REFUSED:"), "{}", lines[0]);
        assert!(
            lines[0].contains(
                "the redaction scan found a local filesystem path, user name, machine identifier or \
                 credential in the staged bundle"
            ),
            "{}",
            lines[0]
        );
        assert!(!lines[0].contains("not one of the reasons"), "{}", lines[0]);
    }

    #[test]
    fn an_orphan_intent_is_reported_honestly_not_dropped() {
        let lines = render_audit_log(fixture().as_bytes());
        let line = lines
            .iter()
            .find(|l| l.contains("C:/dev/out/interrupted"))
            .expect("the orphan intent is present");
        assert!(
            line.contains("intent recorded, no outcome (interrupted?)"),
            "{line}"
        );
    }

    #[test]
    fn an_unparseable_line_is_reported_as_corrupt_not_skipped_silently() {
        let lines = render_audit_log(fixture().as_bytes());
        let corrupt = lines.iter().find(|l| l.starts_with("line 6:")).expect(
            "the sixth fixture line (truncated mid-object) must produce its own reported line, not \
             vanish",
        );
        assert!(corrupt.contains("CORRUPT"), "{corrupt}");
        assert!(corrupt.contains("does not parse as JSON"), "{corrupt}");
    }

    #[test]
    fn exactly_four_output_lines_for_four_attempts_nothing_merged_nothing_lost() {
        let lines = render_audit_log(fixture().as_bytes());
        assert_eq!(lines.len(), 4, "{lines:#?}");
    }

    #[test]
    fn a_record_declaring_an_unrecognized_schema_is_reported_as_corrupt() {
        let text = r#"{"schema":"spatial-audit/2","attempt":"x","phase":"intent","at":"2026-08-17T00:00:00Z","destination":"d"}"#;
        let lines = render_audit_log(text.as_bytes());
        assert_eq!(lines.len(), 1, "{lines:#?}");
        assert!(lines[0].contains("CORRUPT"), "{}", lines[0]);
        assert!(
            lines[0].contains("not a spatial-audit/1 record"),
            "{}",
            lines[0]
        );
    }

    /// **The append-only property named in this module's own top doc comment, exercised directly**:
    /// a line using the pre-rename `approval` field (`record.rs`'s own git history) is not corrupt
    /// -- it is an earlier, still-valid generation of the same schema tag, and this reader must
    /// read its route exactly as it would read `approval_route`.
    #[test]
    fn a_pre_rename_approval_field_is_read_as_approval_route_not_reported_as_corrupt() {
        let text = [
            r#"{"schema":"spatial-audit/1","attempt":"e1","phase":"intent","at":"2026-08-07T10:02:29Z","destination":"C:/dev/out/legacy"}"#,
            r#"{"schema":"spatial-audit/1","attempt":"e1","phase":"outcome","at":"2026-08-07T10:02:29Z","outcome":"success","approval":"interactive","rows":5,"partitions":1}"#,
        ]
        .join("\n");
        let lines = render_audit_log(text.as_bytes());
        assert_eq!(lines.len(), 1, "{lines:#?}");
        assert!(
            lines[0].contains("APPROVED via an interactive prompt"),
            "{}",
            lines[0]
        );
        assert!(!lines[0].contains("CORRUPT"), "{}", lines[0]);
    }

    #[test]
    fn blank_lines_are_ignored_without_being_reported_as_corrupt() {
        let text = format!("{}\n\n\n", fixture());
        assert_eq!(
            render_audit_log(text.as_bytes()).len(),
            render_audit_log(fixture().as_bytes()).len()
        );
    }

    /// Mutation M1 observed at 256154c: with the condition restored to its base text, this test
    /// panics at its first value (the standard library's char-boundary panic, byte index 16 inside
    /// a 2-byte character); the change was reverted.
    #[test]
    fn a_timestamp_cut_by_a_multibyte_character_at_byte_16_is_returned_verbatim_not_sliced() {
        // S1 first: a 2-byte character at bytes 15-16, so byte 16 is not a char boundary.
        for cut in [
            "2026-08-17T08:4\u{e9}",
            "2026-08-17T08:\u{20ac}Z",
            "2026-08-17T08:4\u{1f600}",
        ] {
            assert_eq!(plain_date(cut), cut);
        }
        // S4: byte 16 is a boundary, so the value is sliced as before.
        assert_eq!(plain_date("2026-08-17T08:44\u{e9}"), "2026-08-17 08:44");
    }

    /// Mutation M2 observed at efe19e6: with the new condition's index 16 changed to 15, this test
    /// panics at its first record (the standard library's char-boundary panic, byte index 16 inside
    /// a 2-byte character); the change was reverted.
    ///
    /// Mutation M1 observed on this text at efe19e6: with the condition restored to its base
    /// text (`at.len() >= 16`), this test panics (end byte index 16 is not a char boundary, inside
    /// the character at bytes 15..17), and so does M2 on this text (index 16 changed to 15); each
    /// change was reverted.
    #[test]
    fn each_sentence_whose_at_cuts_a_character_at_byte_16_starts_with_the_stored_value() {
        let at = r"2026-08-17T08:4\u00e9";
        let stored = "2026-08-17T08:4\u{e9}";
        let text = [
            format!(r#"{{"schema":"spatial-audit/1","attempt":"p1","phase":"intent","at":"{at}","destination":"out/pair"}}"#),
            format!(r#"{{"schema":"spatial-audit/1","attempt":"p1","phase":"outcome","at":"{at}","outcome":"success","approval_route":"flag","rows":1,"partitions":1}}"#),
            format!(r#"{{"schema":"spatial-audit/1","attempt":"o2","phase":"outcome","at":"{at}","outcome":"failed"}}"#),
            format!(r#"{{"schema":"spatial-audit/1","attempt":"i3","phase":"intent","at":"{at}","destination":"out/orphan"}}"#),
        ]
        .join("\n");
        let lines = render_audit_log(text.as_bytes());
        assert_eq!(lines.len(), 3, "{lines:#?}");
        let markers = [
            "SUCCEEDED",
            "outcome recorded with no matching intent",
            "intent recorded, no outcome (interrupted?)",
        ];
        for (line, marker) in lines.iter().zip(markers) {
            assert!(line.starts_with(stored), "{line}");
            assert!(line.contains(marker), "{line}");
            assert!(!line.contains("CORRUPT"), "{line}");
        }
    }

    /// The byte split gives the lines, and the numbers, that `str::lines` gives the same text:
    /// `\r\n` and `\n` endings, a bare `\r` inside a line and at the end, blank lines, a final `\n`,
    /// an empty log and non-ASCII characters.
    ///
    /// Mutation M3 observed at 1e68d3426c38e970129cdcf8397e80bd0a9d4f71:
    /// with the `\r` strip in `split_lines` removed, this test fails at its `"a\r\nb"` sample
    /// (`[97, 13]` against `[97]`); the change was reverted.
    #[test]
    fn the_byte_split_gives_the_lines_and_numbers_str_lines_gives() {
        for text in [
            "",
            "a",
            "a\n",
            "a\n\n",
            "\n",
            "a\r\nb",
            "a\r\nb\r\n",
            "a\r\n\r\nb",
            "a\rb\n",
            "a\r",
            "a\n\r",
            "a\r\r\n",
            "caf\u{e9}\r\n\u{1f600}",
        ] {
            let split: Vec<(usize, &[u8])> = split_lines(text.as_bytes()).enumerate().collect();
            let lines: Vec<(usize, &[u8])> = text.lines().map(str::as_bytes).enumerate().collect();
            assert_eq!(split, lines, "{text:?}");
        }
    }

    /// An intent or an outcome whose partner line is not valid UTF-8 is read by the rule a line that
    /// does not parse has today: the outcome left without its intent is an orphan outcome, the
    /// intent left without its outcome is an orphan intent, and neither is ever shown as a sound
    /// pair.
    ///
    /// Mutation M2 observed at 1e68d3426c38e970129cdcf8397e80bd0a9d4f71:
    /// with the line's bytes replaced (`String::from_utf8_lossy`) and then parsed in place of the
    /// CORRUPT line, this test fails at its first assertion (both attempts render as SUCCEEDED);
    /// the change was reverted.
    #[test]
    fn a_record_whose_partner_line_is_not_valid_utf8_is_an_orphan_never_a_sound_pair() {
        let parts: &[&[u8]] = &[
            br#"{"schema":"spatial-audit/1","attempt":"a1","phase":"intent","at":"2026-08-17T08:44:08Z","destination":"out/kept"}"#,
            b"\n",
            br#"{"schema":"spatial-audit/1","attempt":"a1","phase":"outcome","at":"2026-08-17T08:44:09Z","outcome":"success","grantor_name":"some"#,
            b"\xff",
            br#"one","approval_route":"flag","rows":1,"partitions":1}"#,
            b"\n",
            br#"{"schema":"spatial-audit/1","attempt":"b2","phase":"intent","at":"2026-08-17T09:00:00Z","destination":"out/lost-"#,
            b"\xff",
            br#""}"#,
            b"\n",
            br#"{"schema":"spatial-audit/1","attempt":"b2","phase":"outcome","at":"2026-08-17T09:00:01Z","outcome":"success","approval_route":"flag","rows":1,"partitions":1}"#,
        ];
        let lines = render_audit_log(&parts.concat());
        assert!(
            !lines.iter().any(|l| l.contains("SUCCEEDED")),
            "a record line that is not valid UTF-8 must never complete a pair: {lines:#?}"
        );
        assert_eq!(
            lines,
            [
                "line 2: CORRUPT — not valid UTF-8; reported, not skipped",
                "line 3: CORRUPT — not valid UTF-8; reported, not skipped",
                "2026-08-17 09:00 — attempt b2 — outcome recorded with no matching intent (destination unknown) — outcome: success",
                "2026-08-17 08:44 — publish to out/kept — intent recorded, no outcome (interrupted?)",
            ]
        );
    }

    /// The rendered lines of one intent and one outcome (`outcome`, `error_kind`, `approval_route`)
    /// as the writer produces them for G3's picker route (`record.rs`'s fixed key sets).
    fn rendered(outcome: &str, kind: Option<&str>, route: &str) -> Vec<String> {
        let kind = kind.map_or("null".to_string(), |k| format!("\"{k}\""));
        let text = [
            r#"{"schema":"spatial-audit/1","attempt":"p1","phase":"intent","at":"2026-12-10T10:00:00Z","destination":"C:/dev/out/picked"}"#.to_string(),
            format!(r#"{{"schema":"spatial-audit/1","attempt":"p1","phase":"outcome","at":"2026-12-10T10:00:01Z","outcome":"{outcome}","error_kind":{kind},"approval_route":"{route}","rows":null,"partitions":null}}"#),
        ]
        .join("\n");
        render_audit_log(text.as_bytes())
    }

    /// **G3, K-c, test K2.** A success on the picker route reads as "APPROVED via" S-13 and not as
    /// the raw value through `plain_route`'s catch-all arm.
    // RECORDED MUTATION: K2, the new `"shell-picker"` arm of `plain_route` deleted. Observed over 5cf18082e38dbfcf8f3bd1fae72b7f3ef4b73f65 on the uncommitted tree of the kernel commit, applied alone, then reverted with its own reverse patch.
    // This test FAILED by name at its `contains` assertion; the rendered line read "APPROVED via shell-picker and SUCCEEDED" (the raw value through the catch-all arm). Reverted.
    #[test]
    fn plain_route_names_the_picker_route() {
        let lines = rendered("success", None, "shell-picker");
        assert_eq!(lines.len(), 1, "{lines:#?}");
        assert!(
            lines[0].contains("APPROVED via the app's Save picker and SUCCEEDED"),
            "{}",
            lines[0]
        );
        assert!(!lines[0].contains("shell-picker"), "{}", lines[0]);
    }

    /// **G3, K-c, test K5.** A refused approval on a `"shell-picker"` record with `ApprovalRefused`
    /// reads in S-17's words; the same pair on `"shell-dialog"` keeps `plain_reason`'s words as
    /// they were, and a `"shell-picker"` refusal of another kind keeps its own kind's words.
    // RECORDED MUTATION: K5, the new `(Some("ApprovalRefused"), Some("shell-picker"))` arm of `render_pair` deleted. Observed over 5cf18082e38dbfcf8f3bd1fae72b7f3ef4b73f65 on the uncommitted tree of the kernel commit, applied alone, then reverted with its own reverse patch.
    // This test FAILED by name at its first `ends_with` assertion; the rendered line ended "REFUSED: the confirmation did not match the destination (wrong phrase, or none given)". Reverted.
    #[test]
    fn a_refused_picker_approval_reads_in_its_own_words() {
        // S-17, byte-copied from the preregistration's strings list (a P6 placeholder).
        const S17: &str = "the approval from the app's Save picker did not hold for this export (it no longer matched what was shown, its destination was not the one picked, or the folder's name began or ended with a space)";
        const OLD: &str =
            "the confirmation did not match the destination (wrong phrase, or none given)";
        let refused = |kind, route| rendered("refused", Some(kind), route).remove(0);
        let picker = refused("ApprovalRefused", "shell-picker");
        assert!(picker.ends_with(&format!("REFUSED: {S17}")), "{picker}");
        let dialog = refused("ApprovalRefused", "shell-dialog");
        assert!(dialog.ends_with(&format!("REFUSED: {OLD}")), "{dialog}");
        let other = refused("DestinationExists", "shell-picker");
        assert!(
            other.ends_with("REFUSED: the destination already exists"),
            "{other}"
        );
    }

    /// A moved destination and a work folder that may be left each read in their approved words.
    // RECORDED MUTATION: the `DestinationMoved` arm of `plain_reason` taken out, and for `StagingNotRemoved` today's words put back; expected failure: the assert_eq of that kind.
    #[test]
    fn a_moved_destination_reads_as_its_plain_reason() {
        assert_eq!(
            plain_reason("DestinationMoved"),
            "the destination's folder was moved, renamed, removed or replaced after it was read"
        );
        assert_eq!(
            plain_reason("StagingNotRemoved"),
            "the operation failed and may have left a staging directory behind"
        );
    }
}
