// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! T-SCAN (open-path-hive-key-and-footer-column-alignment): the engine's source holds one spelling of
//! a read of a user's file. Every `.rs` file under `engine/src` is read line by line; a line holding
//! `read_parquet(` (lower-cased for the match) counts unless it is a comment line or sits inside a
//! test module (a line exactly `#[cfg(test)]` at column 0 whose next non-blank line starts with
//! `mod ` at column 0 and ends with `{`, through the first later line that is exactly `}`). Exactly
//! one line counts: in `dataset.rs`, holding `hive_partitioning = 0`.

use std::path::{Path, PathBuf};

fn rs_files(dir: &Path, out: &mut Vec<PathBuf>) {
    for entry in std::fs::read_dir(dir).expect("a source folder reads") {
        let path = entry.expect("an entry").path();
        if path.is_dir() {
            rs_files(&path, out);
        } else if path.extension().is_some_and(|x| x == "rs") {
            out.push(path);
        }
    }
}

/// The counted lines of one file, each with its 1-based number.
fn counted(path: &Path) -> Vec<(usize, String)> {
    let text = std::fs::read_to_string(path).expect("a source file reads");
    let lines: Vec<&str> = text.lines().collect();
    let (mut found, mut i) = (Vec::new(), 0);
    while i < lines.len() {
        let line = lines[i];
        let next = lines[i + 1..].iter().find(|l| !l.trim().is_empty());
        let opens = line == "#[cfg(test)]"
            && next.is_some_and(|n| n.starts_with("mod ") && n.trim_end().ends_with('{'));
        if opens {
            let close = lines[i + 1..].iter().position(|l| *l == "}");
            let close =
                close.unwrap_or_else(|| panic!("{}: a test module never closes", path.display()));
            i += close + 2;
            continue;
        }
        if !line.trim_start().starts_with("//") && line.to_lowercase().contains("read_parquet(") {
            found.push((i + 1, line.to_string()));
        }
        i += 1;
    }
    found
}

#[test]
fn the_engine_source_reads_a_users_file_through_one_spelling() {
    let mut files = Vec::new();
    rs_files(
        &Path::new(env!("CARGO_MANIFEST_DIR")).join("src"),
        &mut files,
    );
    files.sort();
    let all: Vec<(PathBuf, usize, String)> = files
        .iter()
        .flat_map(|f| counted(f).into_iter().map(move |(n, l)| (f.clone(), n, l)))
        .collect();
    assert_eq!(all.len(), 1, "counted lines: {all:#?}");
    let (file, _, line) = &all[0];
    assert_eq!(file.file_name().unwrap(), "dataset.rs");
    assert!(line.contains("hive_partitioning = 0"), "{line}");
}
