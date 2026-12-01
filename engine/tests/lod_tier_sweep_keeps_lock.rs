// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors
#![cfg(windows)]
//! The tier sweep keeps a finished run's lock file until that run's folder is gone. A finished run is
//! a lock file nobody holds and a folder with one file the test holds open with no sharing.

#[allow(dead_code)]
mod common;

use std::fs::{self, File, OpenOptions};
use std::os::windows::fs::OpenOptionsExt;
use std::path::{Path, PathBuf};

const RUNS: &str = concat!(env!("CARGO_TARGET_TMPDIR"), "/sweep-keeps-lock-");

/// A finished run in a runs folder of this test's own, made empty: (runs, folder, lock, held file).
fn finished_run(test: &str, held: bool) -> (PathBuf, PathBuf, PathBuf, Option<File>) {
    let runs = PathBuf::from(format!("{RUNS}{test}"));
    let _ = fs::remove_dir_all(&runs);
    fs::create_dir_all(&runs).unwrap();
    let (folder, lock) = (runs.join("finished"), runs.join("finished.lock"));
    fs::write(&lock, b"").unwrap();
    let file = held.then(|| {
        fs::create_dir(&folder).unwrap();
        let mut o = OpenOptions::new();
        o.write(true).create(true).share_mode(0);
        o.open(folder.join("held")).unwrap()
    });
    (runs, folder, lock, file)
}

/// A sweep under an id that is neither this process's nor the finished run's.
fn sweep(runs: &Path, id: u32) {
    let root = runs.join(id.to_string());
    drop(common::take_folder_and_sweep(runs, &root, id));
}

#[test]
fn a_folder_that_cannot_be_removed_keeps_its_lock() {
    let (runs, folder, lock, _held) = finished_run("keeps", true);
    sweep(&runs, 4_000_000_001);
    assert!(folder.exists(), "the held folder stays");
    assert!(lock.exists(), "its lock file stays");
}

#[test]
fn a_later_sweep_removes_it_once_released() {
    let (runs, folder, lock, held) = finished_run("later", true);
    sweep(&runs, 4_000_000_001);
    assert!(
        folder.exists() && lock.exists(),
        "the first sweep leaves both"
    );
    drop(held);
    sweep(&runs, 4_000_000_002);
    assert!(!folder.exists(), "the later sweep removes the folder");
    assert!(!lock.exists(), "and then its lock file");
}

#[test]
fn an_absent_folder_loses_its_lock() {
    let (runs, folder, lock, _) = finished_run("absent", false);
    assert!(!folder.exists());
    sweep(&runs, 4_000_000_001);
    assert!(!lock.exists(), "a run with no folder loses its lock file");
}
