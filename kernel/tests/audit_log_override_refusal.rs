// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! The audit log's override, as `resolve_log_path` answers it.
//!
//! `governance/forms/kernel/AUDIT-LOG-RELATIVE-OVERRIDE-REFUSAL-TEST-PREREGISTRATION.md`
//! sections 2 and 3. Pins that a value of `SPATIAL_IDE_AUDIT_LOG` that `Path::is_absolute` does
//! not take as absolute (a relative one, the empty one) is refused as `AuditError::Unwritable`
//! carrying the value, and that an absolute one is returned unchanged. Pins nothing about the
//! default location, a value that is not valid Unicode, or any value outside the table. No row
//! touches the file system. One test function, so no other test in this binary reads the variable.

use spatial_kernel::permission::audit::resolve_log_path;
use spatial_kernel::permission::{AuditError, AUDIT_LOG_ENV};
use std::ffi::OsString;

/// Puts the variable back as it was found, set or unset, even when a row fails.
struct Restore(Option<OsString>);

impl Drop for Restore {
    fn drop(&mut self) {
        match self.0.take() {
            Some(v) => std::env::set_var(AUDIT_LOG_ENV, v),
            None => std::env::remove_var(AUDIT_LOG_ENV),
        }
    }
}

/// (id, value, true when the value must be refused).
#[cfg(windows)]
const ROWS: &[(&str, &str, bool)] = &[
    ("W1", "rel.jsonl", true),
    ("W2", "", true),
    ("W3", r"\l", true),
    ("W4", "/l", true),
    ("W5", "C:l", true),
    ("W6", r"C:\l", false),
    ("W7", "C:/l", false),
    ("W8", r"\\srv\share\l", false),
    ("W9", r"\\?\C:\l", false),
    // W10's expected answer is the gate's prediction (a UNC prefix needs a share), not a
    // documented fact; the run decides it.
    ("W10", r"\\srv", true),
];

#[cfg(not(windows))]
const ROWS: &[(&str, &str, bool)] = &[
    ("X1", "rel.jsonl", true),
    ("X2", "", true),
    ("X3", "/l", false),
];

#[test]
fn the_audit_log_override_is_refused_unless_absolute_and_returned_unchanged_when_absolute() {
    let _restore = Restore(std::env::var_os(AUDIT_LOG_ENV));
    let mut failures: Vec<String> = Vec::new();

    for &(id, value, refused) in ROWS {
        std::env::set_var(AUDIT_LOG_ENV, value);
        let read_back = std::env::var(AUDIT_LOG_ENV);
        assert_eq!(
            read_back.as_deref(),
            Ok(value),
            "{id}: the variable did not read back as {value:?}"
        );

        let answer = resolve_log_path();
        let verdict = match (&answer, refused) {
            (Err(AuditError::Unwritable { path, detail }), true) => {
                let wanted = format!("{AUDIT_LOG_ENV} must be an absolute path");
                if path == value && detail.contains(&wanted) {
                    None
                } else {
                    Some(format!("refused with path {path:?}, detail {detail:?}"))
                }
            }
            (Ok(p), false) => {
                if p.as_os_str() == value {
                    None
                } else {
                    Some(format!("returned {p:?}"))
                }
            }
            (Ok(p), true) => Some(format!("returned {p:?}")),
            (Err(e), false) => Some(format!("refused: {e:?}")),
            (Err(e), true) => Some(format!("refused as another error: {e:?}")),
        };
        if let Some(got) = verdict {
            let want = if refused {
                "refused"
            } else {
                "returned unchanged"
            };
            failures.push(format!("{id} value {value:?}: expected {want}, got {got}"));
        }
    }

    assert!(
        failures.is_empty(),
        "{} row(s) disagree:\n{}",
        failures.len(),
        failures.join("\n")
    );
}
