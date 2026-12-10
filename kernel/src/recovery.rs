// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! **The recovery offer** (`protocol/skp/SKP-V0.md` §13 to §15; B2 piece 1c, step 3,
//! `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md` §2.3 as its amendments
//! leave it): what a crashed run left in the session store, offered at a start (the `unsaved-`
//! records) and at a project's open (that project's record), and what accepting or declining one
//! does. Three entry points on [`StepRecorder`], which owns the state they read and push into:
//! [`StepRecorder::list_recoverable`], [`StepRecorder::recover_session`] and
//! [`StepRecorder::discard_recoverable`].
//!
//! - **A record is read through its own handle, under its own lock** (H1: on Windows a held lock
//!   makes a read through any other handle fail). A record whose lock a probe finds held is never
//!   offered, read or removed. This run's three entry points probe one at a time, under one gate.
//!   A listing skips by name the records this run holds or is working on, and Recover and Discard
//!   refuse such a record as unknown. The candidate check, in a start's dedupe and in Recover's
//!   twin check, reads this run's names after the `<hex>` names and takes a project's record this
//!   run holds for no twin, without probing it. A twin that this run holds, which a crash or a
//!   failed removal inside a save's move can leave, is then not seen. A start's listing removes
//!   nothing. A listing at an open clears the project's record that holds nothing its project file
//!   lacks, and the twin search, which `recover_session` and `discard_recoverable` run for a
//!   project's record too, removes its `unsaved-` twins: that search skips no record by name, probes
//!   each of the first 256 `unsaved-` records whose `locations.json` matches, and so leaves any
//!   record a live run holds, this run's included.
//! - **No reply carries a path, but for an engine refusal's own message.** The data's place is
//!   read from `locations.json`, and only its last name crosses, cut and marked as
//!   `open_project`'s `not_found` is. A refused open at Recover keeps the engine's message
//!   unedited (SKP-V0 §5), and that message may name that place.
//! - **The state lock is never held across a probe, a read, `metadata` or the open.**

use std::fs::{File, OpenOptions, TryLockError};
use std::io::{ErrorKind, Read, Seek, SeekFrom};
use std::path::{Path, PathBuf};
use std::sync::{Mutex, MutexGuard};

use serde_json::{json, Value};
use spatial_engine::EngineError;
use spatial_renderer::style::{self, Rgb};
use spatial_skp::v0::{
    AdmissionChange, CannotBeOfferedReason, CloseDatasetRequest, DatasetHandle,
    DiscardRecoverableRequest, DiscardRecoverableResponse, ListRecoverableRequest,
    ListRecoverableResponse, ObservedChange, OpenDatasetRequest, RecoverSessionRequest,
    RecoverSessionResponse, RecoverableData, RecoverableRecord, RecoveredOpen, ReopenCheck,
    SkpError, StepIntent, StyleSetParams, SKP_VERSION,
};

use crate::dataset_ref::{DatasetRef, DatasetUri, RefCheck};
use crate::project::store::{self, LOCATIONS_LIMITS};
use crate::project::ProjectUri;
use crate::session_history::{
    match_wire, read_through, recover_bytes, recover_head, History, Holder, Reached, Record,
    Recovered, State, StepRecorder, ACTIONS, HISTORY, LOCATIONS, MAX_SESSION_HISTORY_BYTES,
};
use crate::skp::{check_version, error_of, SkpHost};

/// The `unsaved-` records one start's listing takes (a draft value; the gates check it). A folder
/// the walk skips, or a `<hex>` folder, does not count.
const MAX_RECOVERABLE_RECORDS: usize = 64;
/// The `<hex>` folders holding a `locations.json` that one dedupe examines (a draft value; the
/// gates check it). One more makes the dedupe incomplete, and every record it examined is then
/// withheld.
const MAX_DEDUPE_RECORDS: usize = 256;
const UNSAVED: &str = "unsaved-";

fn lock<T>(m: &Mutex<T>) -> MutexGuard<'_, T> {
    m.lock().unwrap_or_else(|e| e.into_inner())
}

/// The gate, one for the process: a record's lock is probed, and read through, only under it, so one
/// run's probes never meet one another's lock and read it as another run's. A twin search probes, so
/// it runs under it too. `list_recoverable` takes it before the state lock and holds it until its
/// own locks are released, a clear and its twin search among them; `discard_recoverable` takes it
/// before its reservation and keeps it through file removals. `recover_session` takes it before its
/// reservation and lets it go before an open (an `unsaved-` record's) or, for a project's record,
/// which starts no open, after step 4a's twin search and before the cut. The order is always the
/// gate, then the state lock; it is never held across an open, and it touches no lock of another
/// process.
static GATE: Mutex<()> = Mutex::new(());

// ---------------------------------------------------------------------------------------------
// Names and words
// ---------------------------------------------------------------------------------------------

/// The two shapes of a record's folder name: `unsaved-` and 32 lowercase hex characters (an open
/// that never saved), or 32 lowercase hex characters (a project's record).
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Shape {
    Unsaved,
    Project,
}

fn shape_of(name: &str) -> Option<Shape> {
    let hex = |s: &str| s.len() == 32 && s.bytes().all(|b| matches!(b, b'0'..=b'9' | b'a'..=b'f'));
    match name.strip_prefix(UNSAVED) {
        Some(rest) if hex(rest) => Some(Shape::Unsaved),
        None if hex(name) => Some(Shape::Project),
        _ => None,
    }
}

/// A text taken from a file or a request, as it may reach the wire: every control character
/// replaced by U+FFFD, then, past 256 bytes, cut at the last character boundary within them and
/// marked with ` [cut]` (`open_project`'s `file_name`, SKP-V0 §12.2).
fn bounded(text: &str) -> String {
    const MAX: usize = 256;
    let mut out: String = text
        .chars()
        .map(|c| if c.is_control() { '\u{fffd}' } else { c })
        .collect();
    if out.len() > MAX {
        let cut = (0..=MAX).rev().find(|&i| out.is_char_boundary(i));
        out.truncate(cut.unwrap_or(0));
        out.push_str(" [cut]");
    }
    out
}

fn unknown(record: &str) -> SkpError {
    SkpError::recoverable_record_unknown(&bounded(record))
}

fn refused(record: &str, file: &str, rule: &str) -> SkpError {
    SkpError::recoverable_record_refused(&bounded(record), file, rule)
}

/// The file and the rule a record that cannot be offered is refused with at `recover_session`.
fn refusal_of(record: &str, reason: CannotBeOfferedReason) -> SkpError {
    match reason {
        CannotBeOfferedReason::NoStep => refused(
            record,
            HISTORY,
            "the history holds no step the reader keeps",
        ),
        CannotBeOfferedReason::LaterVersion => refused(
            record,
            HISTORY,
            "the history was written by a later version, or holds a restored mark",
        ),
        CannotBeOfferedReason::LocationsRefused => refused(
            record,
            LOCATIONS,
            "the record of the data's place is refused, or holds none for the dataset",
        ),
    }
}

// ---------------------------------------------------------------------------------------------
// Reading one record
// ---------------------------------------------------------------------------------------------

/// What probing a record's history found.
enum Probe {
    /// No `history.jsonl`, or one of 0 bytes: a run creates its history empty and locks it before
    /// the header is written, so a 0-byte history may be another run's. Nothing was locked.
    Gone,
    /// Another handle holds the lock: a live run's record.
    Busy,
    /// A metadata, open or lock call failed in any other way.
    Failed,
    /// The history, open for reading and writing and locked by this handle.
    Held(File),
}

fn probe(dir: &Path) -> Probe {
    let path = dir.join(HISTORY);
    match std::fs::metadata(&path) {
        Ok(m) if m.len() > 0 => {}
        Ok(_) => return Probe::Gone,
        Err(e) if e.kind() == ErrorKind::NotFound => return Probe::Gone,
        Err(_) => return Probe::Failed,
    }
    // Read and write, not read alone: Windows refuses to lock an append-only handle, and the
    // accept cuts the file to its kept steps through this handle.
    let opened = OpenOptions::new().read(true).write(true).open(&path);
    let file = match opened {
        Ok(file) => file,
        Err(e) if e.kind() == ErrorKind::NotFound => return Probe::Gone,
        Err(_) => return Probe::Failed,
    };
    match file.try_lock() {
        Ok(()) => Probe::Held(file),
        Err(TryLockError::WouldBlock) => Probe::Busy,
        Err(TryLockError::Error(_)) => Probe::Failed,
    }
}

/// What was read of one record: its history through its own locked handle, and its
/// `locations.json` (`None` when it could not be read within its bound).
struct Seen {
    recovered: Recovered,
    locations: Option<Vec<u8>>,
    /// The reader's failing line is the file's last segment and ends in no LF: a torn last write,
    /// which `History::append` never acknowledged. A read cut at its bound is never torn.
    torn: bool,
}

fn read_seen(dir: &Path, file: &File) -> Option<Seen> {
    let bytes = read_through(file, MAX_SESSION_HISTORY_BYTES + 1).ok()?;
    let recovered = recover_bytes(&bytes);
    let segments = bytes.split_inclusive(|b| *b == b'\n').count();
    let last = recovered
        .failure
        .as_ref()
        .is_some_and(|f| f.line == segments);
    let torn =
        last && bytes.last() != Some(&b'\n') && bytes.len() as u64 <= MAX_SESSION_HISTORY_BYTES;
    let bound = LOCATIONS_LIMITS.max_bytes as u64 + 1;
    let locations = read_locations_bytes(&dir.join(LOCATIONS), bound);
    Some(Seen {
        recovered,
        locations,
        torn,
    })
}

/// `locations.json`, bounded to `limit` bytes: the reader's own limit and one byte more, which the
/// reader then refuses, or an equal length and one byte more in the twin search.
fn read_locations_bytes(path: &Path, limit: u64) -> Option<Vec<u8>> {
    let file = File::open(path).ok()?;
    let mut bytes = Vec::new();
    file.take(limit).read_to_end(&mut bytes).ok()?;
    Some(bytes)
}

/// How a record reads, from what was read of it.
enum Say {
    /// Offered with Recover and Discard.
    Offer,
    /// Listed with Discard only.
    Only(CannotBeOfferedReason),
}

struct Judged {
    say: Say,
    steps: u64,
    last_at: Option<String>,
    /// The dataset's place, from `locations.json`'s entry for the header's dataset.
    place: Option<PathBuf>,
    file_name: Option<String>,
    /// Judged for a project's open: its offered entry is `found`, with no look at `place`.
    at_open: bool,
}

/// The steps and marks of the kept lines.
struct Scan {
    steps: u64,
    last_at: Option<String>,
    first_step: Option<String>,
    /// The kept step ids, in order.
    ids: Vec<String>,
    restored: bool,
    marked: bool,
    after_mark: u64,
}

fn scan(lines: &[String]) -> Scan {
    let mut out = Scan {
        steps: 0,
        last_at: None,
        first_step: None,
        ids: Vec::new(),
        restored: false,
        marked: false,
        after_mark: 0,
    };
    for line in lines.iter().skip(1) {
        let Ok(v) = serde_json::from_str::<Value>(line) else {
            continue;
        };
        if let Some(step) = v.get("step") {
            out.steps += 1;
            out.after_mark += 1;
            out.last_at = step["at"].as_str().map(str::to_string);
            let id = step["id"].as_str().map(str::to_string);
            out.first_step = out.first_step.take().or(id.clone());
            out.ids.extend(id);
        } else if v["mark"]["kind"] == "saved-here" {
            (out.marked, out.after_mark) = (true, 0);
        } else if v["mark"]["kind"] == "restored" {
            out.restored = true;
        }
    }
    out
}

/// Judge a record. The order is the listing's: no kept step, then a later version (a header's
/// `actions` over this kernel's, or a `restored` mark, which no product code writes), then a
/// `locations.json` that is refused or holds no entry for the header's one dataset. At a project's
/// open, a record with no step after its last `saved-here` mark that is judged here was not cleared
/// (`clearable`): the reader's failing line has bytes after it, so it is listed `no-step`, ahead of
/// the `locations.json` check.
fn judge(seen: Option<&Seen>, at_open: bool) -> Judged {
    let only = |reason| Judged {
        say: Say::Only(reason),
        steps: 0,
        last_at: None,
        place: None,
        file_name: None,
        at_open,
    };
    let Some(seen) = seen else {
        return only(CannotBeOfferedReason::NoStep);
    };
    let found = scan(&seen.recovered.lines);
    let header = seen.recovered.header.as_ref();
    let uri = header
        .filter(|h| h.datasets.len() == 1)
        .map(|h| h.datasets[0].uri());
    let entries = seen
        .locations
        .as_deref()
        .and_then(|bytes| store::read_locations(bytes).ok());
    let place = entries
        .zip(uri)
        .and_then(|(entries, uri)| entries.into_iter().find(|l| &l.dataset == uri))
        .map(|l| l.path);
    let file_name = place.as_ref().and_then(|p| p.file_name());
    let file_name = file_name.and_then(|n| n.to_str()).map(bounded);
    let say = if found.steps == 0 {
        Say::Only(CannotBeOfferedReason::NoStep)
    } else if header.is_some_and(|h| h.actions > ACTIONS) || found.restored {
        Say::Only(CannotBeOfferedReason::LaterVersion)
    } else if at_open && found.marked && found.after_mark == 0 {
        Say::Only(CannotBeOfferedReason::NoStep)
    } else if place.is_none() {
        Say::Only(CannotBeOfferedReason::LocationsRefused)
    } else {
        Say::Offer
    };
    if let Say::Only(reason) = say {
        let mut judged = only(reason);
        judged.file_name = file_name;
        return judged;
    }
    Judged {
        say,
        steps: found.steps,
        last_at: found.last_at,
        place,
        file_name,
        at_open,
    }
}

/// An entry of the list, from a judged record. At a start, `metadata` of the data's place is the
/// only look at the data (no byte of it is read), and is taken by the caller after every lock is
/// released. At a project's open, an offered record is `found` with no look at the data: the
/// reopen that gave the handle opened the project's data, and `recover_session` with that
/// handle opens nothing.
fn entry(record: &str, judged: &Judged) -> RecoverableRecord {
    let data = match &judged.say {
        Say::Only(reason) => RecoverableData::CannotBeOffered { reason: *reason },
        Say::Offer if judged.at_open => RecoverableData::Found {},
        Say::Offer => match judged.place.as_deref().map(std::fs::metadata) {
            Some(Ok(_)) => RecoverableData::Found {},
            _ => RecoverableData::NotFound {},
        },
    };
    RecoverableRecord {
        record: record.to_string(),
        file_name: judged.file_name.clone(),
        last_step_at: judged.last_at.clone(),
        steps: judged.steps,
        data,
    }
}

// ---------------------------------------------------------------------------------------------
// A project's open: the clear, and the twin search
// ---------------------------------------------------------------------------------------------

/// The project's record `<root>/<name>` at its open, read by name and none walked (Amendment 4
/// item 2, as Amendments 6 to 9 leave it). `None` lists nothing: there is no folder, the history
/// is empty (a run may be making it), a live run holds it, or the record was cleared here. A folder
/// with no history is cleared; so is a record with nothing after its last `saved-here` mark,
/// which a normal end would have removed, with its twins. Under the gate, as the caller holds it.
fn at_open(root: &Path, name: &str) -> Option<Judged> {
    let dir = root.join(name);
    let listed = || Some(judge(None, true));
    match std::fs::metadata(&dir) {
        Ok(_) => {}
        Err(e) if e.kind() == ErrorKind::NotFound => return None,
        Err(_) => return listed(),
    }
    match std::fs::metadata(dir.join(HISTORY)) {
        Ok(_) => {}
        Err(e) if e.kind() == ErrorKind::NotFound => return clear_folder(&dir),
        Err(_) => return listed(),
    }
    // A history of 0 bytes is `probe`'s `Gone`: a run may be making it, so it is left unlocked.
    let file = match probe(&dir) {
        Probe::Held(file) => file,
        Probe::Gone | Probe::Busy => return None,
        Probe::Failed => return listed(),
    };
    let Some(seen) = read_seen(&dir, &file) else {
        return listed();
    };
    if !clearable(&seen) {
        return Some(judge(Some(&seen), true));
    }
    remove_twins(root, &seen);
    remove_record(&dir, file);
    None
}

/// Whether a record read holds nothing that the project file it was saved to lacks: its header's
/// `actions` is one this kernel has, its kept lines hold a `saved-here` mark and no step after the
/// last one and no `restored` mark, and the reader found no failing line but a torn last one.
fn clearable(seen: &Seen) -> bool {
    let found = scan(&seen.recovered.lines);
    let header = seen.recovered.header.as_ref();
    let whole = seen.recovered.failure.is_none() || seen.torn;
    let known = header.is_some_and(|h| h.actions <= ACTIONS);
    known && whole && found.marked && found.after_mark == 0 && !found.restored
}

/// A folder with no `history.jsonl`: its `locations.json`, any temporary history and the folder are
/// removed, and a removal that fails is ignored. It lists nothing.
fn clear_folder(dir: &Path) -> Option<Judged> {
    let tmp = format!("{HISTORY}.tmp-");
    let entries = std::fs::read_dir(dir).into_iter().flatten().flatten();
    let names = entries.filter_map(|e| e.file_name().into_string().ok());
    for name in names.filter(|n| n == LOCATIONS || n.starts_with(&tmp)) {
        let _ = std::fs::remove_file(dir.join(name));
    }
    let _ = std::fs::remove_dir(dir);
    None
}

/// A record's two files removed while `file`, its history's handle, holds the lock (H2); then the
/// handle is dropped and the folder removed. A removal that fails is ignored, as `end_session`'s
/// are, and stops the rest, so a record is never left with its places gone and its history kept.
fn remove_record(dir: &Path, file: File) {
    let gone = |name: &str| match std::fs::remove_file(dir.join(name)) {
        Ok(()) => true,
        Err(e) => e.kind() == ErrorKind::NotFound,
    };
    let _ = [HISTORY, LOCATIONS].into_iter().all(gone);
    drop(file);
    let _ = std::fs::remove_dir(dir);
}

/// The twin search (Amendment 4 item 3, with Amendments 6 and 79): the `unsaved-` records that hold
/// only what the project's record `seen` holds are removed. The caller holds the gate and the
/// project's record's lock, and no state lock is held; nothing is refused. At most
/// [`MAX_DEDUPE_RECORDS`] `unsaved-` folders are examined, in name order, and the rest stay. A
/// record is a candidate when its `locations.json` holds the same bytes, and a record a live run
/// holds (this run included, by H1 and H3) is left by its probe, unread, as is any record the
/// probe cannot lock.
fn remove_twins(root: &Path, seen: &Seen) {
    let (Some(mine), Ok(names)) = (seen.locations.as_deref(), folder_names(root)) else {
        return;
    };
    let ids = scan(&seen.recovered.lines).ids;
    let unsaved = names.iter().filter(|n| shape_of(n) == Some(Shape::Unsaved));
    for name in unsaved.take(MAX_DEDUPE_RECORDS) {
        let dir = root.join(name);
        if !same_places(&dir, mine) {
            continue;
        }
        match probe(&dir) {
            Probe::Held(file) if is_twin(&file, &ids) => remove_record(&dir, file),
            _ => {}
        }
    }
}

/// Whether `dir`'s `locations.json` holds exactly `mine`: its length by `metadata` first, and only
/// an equal length is read, bounded to that length and one byte more.
fn same_places(dir: &Path, mine: &[u8]) -> bool {
    let path = dir.join(LOCATIONS);
    let equal = std::fs::metadata(&path).is_ok_and(|m| m.len() == mine.len() as u64);
    equal && read_locations_bytes(&path, mine.len() as u64 + 1).as_deref() == Some(mine)
}

/// Whether the history behind `file`, locked by this handle, is a twin of the record whose kept
/// step ids are `ids`: it holds a header, and either at least one kept step and its kept step ids
/// are the first of `ids`, or neither holds a step. Its header and first step are read first, and
/// the whole history only when that first step is the project's record's first.
fn is_twin(file: &File, ids: &[String]) -> bool {
    let Ok(head) = recover_head(file) else {
        return false;
    };
    let first = scan(&head.lines).first_step;
    if head.header.is_none() || first.as_deref() != ids.first().map(String::as_str) {
        return false;
    }
    let Ok(bytes) = read_through(file, MAX_SESSION_HISTORY_BYTES + 1) else {
        return false;
    };
    let mine = scan(&recover_bytes(&bytes).lines).ids;
    if mine.is_empty() {
        ids.is_empty()
    } else {
        ids.starts_with(&mine)
    }
}

// ---------------------------------------------------------------------------------------------
// A start's listing: the walk, then the dedupe
// ---------------------------------------------------------------------------------------------

/// One `unsaved-` record the walk took: its lock is kept (in `_lock`) until the dedupe ends.
struct Taken {
    name: String,
    _lock: Option<File>,
    seen: Option<Seen>,
}

struct Walked {
    taken: Vec<Taken>,
    more: bool,
    /// `Some` when the store's folder is there and could not be read, in which case nothing was taken.
    unreadable: Option<std::io::Error>,
}

/// The names of the folders under `root`, in name order. A root that is not there holds none; a
/// root that is there and cannot be read gives the error `read_dir` gave. Any error but `NotFound`,
/// as a file at the store's path can give, refuses a start's list; no test plants such a file, and
/// K-C43 makes the folder unreadable by other means.
fn folder_names(root: &Path) -> std::io::Result<Vec<String>> {
    let entries = match std::fs::read_dir(root) {
        Ok(entries) => entries,
        Err(e) if e.kind() == ErrorKind::NotFound => return Ok(Vec::new()),
        Err(e) => return Err(e),
    };
    let names = entries.filter_map(|e| e.ok()?.file_name().into_string().ok());
    let mut names: Vec<String> = names.collect();
    names.sort();
    Ok(names)
}

/// The walk of a start: the `unsaved-` folders in name order that this run does not hold, each
/// probed and, where its lock is taken, read. At most [`MAX_RECOVERABLE_RECORDS`] are taken; a
/// folder with no history, an empty one or a locked one is skipped before it counts.
fn walk(root: &Path, held: &[String]) -> Walked {
    let mut walked = Walked {
        taken: Vec::new(),
        more: false,
        unreadable: None,
    };
    let names = folder_names(root).unwrap_or_else(|e| {
        walked.unreadable = Some(e);
        Vec::new()
    });
    for name in names {
        if shape_of(&name) != Some(Shape::Unsaved) || held.contains(&name) {
            continue;
        }
        let dir = root.join(&name);
        let (file, seen) = match probe(&dir) {
            Probe::Gone | Probe::Busy => continue,
            Probe::Failed => (None, None),
            Probe::Held(file) => {
                let seen = read_seen(&dir, &file);
                (Some(file), seen)
            }
        };
        if walked.taken.len() == MAX_RECOVERABLE_RECORDS {
            walked.more = true;
            break;
        }
        walked.taken.push(Taken {
            name,
            _lock: file,
            seen,
        });
    }
    walked
}

/// A start's refusal when the store's folder is there and cannot be read: an empty list would say
/// that no record was left out, and the kernel does not know that. It is built as `cut` builds its
/// own, and the error's text names no path.
fn unreadable_store(e: std::io::Error) -> SkpError {
    let detail = format!("read_dir: {e}");
    SkpError::protocol_with_fields(
        "session_history_unwritable",
        format!("[P6 placeholder] the session store could not be read, so no record is listed: {detail}"),
        [("detail", detail)],
    )
}

/// What the dedupe says of one taken record.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Verdict {
    Offer,
    /// A `<hex>` record already holds it: the project's record is the one offered, at its open.
    Twin,
    /// A live run's lock stands between this record and an answer.
    Locked,
    /// The dedupe could not be made, so this record is not offered.
    Withheld,
}

/// The `<hex>` folders that hold a `locations.json`, with its length: read afresh from the root,
/// after the walk's locks are held. `None` when the dedupe cannot be completed, by a failure or by
/// finding more than [`MAX_DEDUPE_RECORDS`].
fn hex_folders(root: &Path) -> Option<Vec<(String, u64)>> {
    let mut found = Vec::new();
    for name in folder_names(root).ok()? {
        if shape_of(&name) != Some(Shape::Project) {
            continue;
        }
        match std::fs::metadata(root.join(&name).join(LOCATIONS)) {
            Ok(_) if found.len() == MAX_DEDUPE_RECORDS => return None,
            Ok(m) => found.push((name, m.len())),
            Err(e) if e.kind() == ErrorKind::NotFound => {}
            Err(_) => return None,
        }
    }
    Some(found)
}

/// The dedupe, once per start, after the walk and while the walk's locks are held: the verdict on
/// each taken record, in the walk's order. It reads the folder names itself, and then this run's
/// names under a brief state lock: a `<hex>` folder this run holds is no candidate.
fn dedupe(root: &Path, taken: &[Taken], state: &Mutex<State>) -> Vec<Verdict> {
    let Some(mut folders) = hex_folders(root) else {
        return vec![Verdict::Withheld; taken.len()];
    };
    let held = held_names(&lock(state));
    folders.retain(|(name, _)| !held.contains(name));
    let verdict = |t: &Taken| {
        let seen = t.seen.as_ref();
        let first = seen.and_then(|s| scan(&s.recovered.lines).first_step);
        let locations = seen.and_then(|s| s.locations.as_deref());
        verdict_of(root, locations, first.as_deref(), &folders)
    };
    taken.iter().map(verdict).collect()
}

/// The verdict on one record whose `locations.json` is `locations` and whose first step is
/// `first`: each `<hex>` folder whose `locations.json` holds the same bytes is a candidate, and is
/// a twin when its history's first step is the same step, or neither holds one.
fn verdict_of(
    root: &Path,
    locations: Option<&[u8]>,
    first: Option<&str>,
    folders: &[(String, u64)],
) -> Verdict {
    let Some(mine) = locations else {
        return Verdict::Offer;
    };
    let mut twin = false;
    for (hex, _) in folders.iter().filter(|(_, len)| *len == mine.len() as u64) {
        match candidate(&root.join(hex), mine, first) {
            Verdict::Offer => {}
            Verdict::Twin => twin = true,
            other => return other,
        }
    }
    if twin {
        Verdict::Twin
    } else {
        Verdict::Offer
    }
}

fn candidate(dir: &Path, mine: &[u8], first: Option<&str>) -> Verdict {
    let bound = LOCATIONS_LIMITS.max_bytes as u64 + 1;
    match read_locations_bytes(&dir.join(LOCATIONS), bound) {
        Some(theirs) if theirs == mine => {}
        Some(_) => return Verdict::Offer,
        None if !dir.join(LOCATIONS).exists() => return Verdict::Offer,
        None => return Verdict::Withheld,
    }
    let file = match probe(dir) {
        Probe::Gone => return Verdict::Offer,
        Probe::Busy => return Verdict::Locked,
        Probe::Failed => return Verdict::Withheld,
        Probe::Held(file) => file,
    };
    match recover_head(&file) {
        Ok(head) if head.header.is_some() => {
            let theirs = scan(&head.lines).first_step;
            if theirs.as_deref() == first {
                Verdict::Twin
            } else {
                Verdict::Offer
            }
        }
        _ => Verdict::Withheld,
    }
}

// ---------------------------------------------------------------------------------------------
// The entry points
// ---------------------------------------------------------------------------------------------

/// A record's name held by one `recover_session` or `discard_recoverable` call, so that a second
/// call on it is `unknown` and not `locked`. Released when the call ends.
struct Reservation<'a> {
    recorder: &'a StepRecorder,
    name: String,
}

impl Drop for Reservation<'_> {
    fn drop(&mut self) {
        lock(&self.recorder.state)
            .reserved
            .retain(|n| *n != self.name);
    }
}

/// The names of the records this run holds or is working on.
fn held_names(state: &State) -> Vec<String> {
    let dirs = state.records.iter().filter_map(|r| r.dir.file_name());
    let names = dirs.map(|n| n.to_string_lossy().into_owned());
    names.chain(state.reserved.iter().cloned()).collect()
}

impl StepRecorder {
    /// `list_recoverable` (SKP-V0 §13). With no `dataset`, a start's list: the `unsaved-` records
    /// left by runs that ended without `end_session`. With one, that open's project's record, when
    /// the open is a reopen, and clears that record, with its twins, when it holds nothing the
    /// project file lacks (`at_open`). A start removes nothing, and no record another run holds is
    /// offered or cleared. At a start, a session store that is there and cannot be read refuses the
    /// list.
    pub fn list_recoverable(
        &self,
        req: ListRecoverableRequest,
    ) -> Result<ListRecoverableResponse, SkpError> {
        check_version(&req.skp)?;
        if let Some(handle) = &req.dataset {
            let name = handle.as_str();
            if self.host.catalog().get(name).is_none() {
                return Err(SkpError::unknown_dataset(name));
            }
        }
        let gate = lock(&GATE);
        let (held, project) = {
            let state = lock(&self.state);
            let project = req.dataset.as_ref().and_then(|h| {
                let open = state.opens.iter().find(|o| o.name == h.as_str());
                open.and_then(|o| o.reopened_as.clone())
            });
            (held_names(&state), project)
        };
        let mut judged = Vec::new();
        let mut more = false;
        match (&req.dataset, project) {
            (None, _) => {
                let Walked {
                    taken,
                    more: over,
                    unreadable,
                } = walk(&self.root, &held);
                if let Some(e) = unreadable {
                    return Err(unreadable_store(e));
                }
                let verdicts = dedupe(&self.root, &taken, &self.state);
                more = over;
                for (t, verdict) in taken.iter().zip(verdicts) {
                    match verdict {
                        Verdict::Offer => {
                            judged.push((t.name.clone(), judge(t.seen.as_ref(), false)))
                        }
                        Verdict::Twin => {}
                        Verdict::Locked | Verdict::Withheld => more = true,
                    }
                }
                drop(taken);
            }
            (Some(_), Some(project)) => {
                let name = project.hex().to_string();
                if !held.contains(&name) {
                    let seen = at_open(&self.root, &name);
                    judged.extend(seen.map(|j| (name, j)));
                }
            }
            (Some(_), None) => {}
        }
        drop(gate);
        // Every lock is released: only now is the data's place looked at, and only for a start's
        // entries. An open's offered record is `found` with no look.
        let records = judged.iter().map(|(name, j)| entry(name, j));
        Ok(ListRecoverableResponse {
            records: records.collect(),
            more,
        })
    }

    /// Reserve `record` for one call: `unknown` when this run holds it or another call has it.
    fn reserve(&self, record: &str) -> Result<Reservation<'_>, SkpError> {
        let mut state = lock(&self.state);
        if held_names(&state).iter().any(|n| n == record) {
            return Err(unknown(record));
        }
        state.reserved.push(record.to_string());
        Ok(Reservation {
            recorder: self,
            name: record.to_string(),
        })
    }

    /// `discard_recoverable` (SKP-V0 §15): the record's two files are removed under its lock (H2:
    /// a removal made while the locking handle is open takes effect when it closes), the handle is
    /// dropped, and the folder is removed. A folder's removal that fails is ignored; a file's is
    /// refused.
    pub fn discard_recoverable(
        &self,
        req: DiscardRecoverableRequest,
    ) -> Result<DiscardRecoverableResponse, SkpError> {
        check_version(&req.skp)?;
        let record = req.record.as_str();
        let shape = shape_of(record).ok_or_else(|| unknown(record))?;
        let gate = lock(&GATE);
        let _reserved = self.reserve(record)?;
        let dir = self.root.join(record);
        let file = match probe(&dir) {
            Probe::Held(file) => file,
            Probe::Busy => return Err(SkpError::recoverable_record_locked(record)),
            Probe::Gone => return Err(unknown(record)),
            Probe::Failed => {
                return Err(refused(record, HISTORY, "the history could not be locked"))
            }
        };
        // Step 3a: a project's record takes its twins with it. The listing's conditions are not
        // checked again; an `unsaved-` record gets no search. A record that cannot be read has none.
        let seen = (shape == Shape::Project).then(|| read_seen(&dir, &file));
        if let Some(Some(seen)) = seen {
            remove_twins(&self.root, &seen);
        }
        for name in [HISTORY, LOCATIONS] {
            match std::fs::remove_file(dir.join(name)) {
                Ok(()) => {}
                Err(e) if e.kind() == ErrorKind::NotFound => {}
                Err(e) => {
                    return Err(refused(
                        record,
                        name,
                        &format!("the file could not be removed: {e}"),
                    ))
                }
            }
        }
        drop(file);
        drop(gate);
        let _ = std::fs::remove_dir(&dir);
        Ok(DiscardRecoverableResponse {})
    }

    /// `recover_session` (SKP-V0 §14), in the form's order: the name, the reservation, the lock and
    /// the read, the listing's conditions again, for an `unsaved-` record the dedupe for it alone,
    /// then the open (or the check of the open given), for a project's record the twin search
    /// (step 4a, under the gate), the cut to the kept steps and the push into this run's records. A refusal releases the record's lock and leaves the record as it was, except after a failure of the cut's seek or sync_all, which can leave the history already cut to its kept steps.
    pub fn recover_session(
        &self,
        req: RecoverSessionRequest,
    ) -> Result<RecoverSessionResponse, SkpError> {
        check_version(&req.skp)?;
        let record = req.record.as_str();
        let shape = shape_of(record).ok_or_else(|| unknown(record))?;
        let gate = lock(&GATE);
        let _reserved = self.reserve(record)?;
        let dir = self.root.join(record);
        let file = match probe(&dir) {
            Probe::Held(file) => file,
            Probe::Busy => return Err(SkpError::recoverable_record_locked(record)),
            Probe::Gone => return Err(unknown(record)),
            Probe::Failed => {
                return Err(refused(record, HISTORY, "the history could not be locked"))
            }
        };
        let Some(seen) = read_seen(&dir, &file) else {
            return Err(refused(record, HISTORY, "the history could not be read"));
        };
        let judged = judge(Some(&seen), false);
        if let Say::Only(reason) = judged.say {
            return Err(refusal_of(record, reason));
        }
        if shape == Shape::Unsaved {
            self.twin_check(record, &seen)?;
        }
        let (Some(header), Some(place)) = (&seen.recovered.header, judged.place) else {
            return Err(refusal_of(record, CannotBeOfferedReason::LocationsRefused));
        };
        let kept_intents = read_kept_intents(&seen.recovered.lines).ok_or_else(|| {
            refused(
                record,
                HISTORY,
                "a kept step does not read back as an intent",
            )
        })?;
        let kept: u64 = seen
            .recovered
            .lines
            .iter()
            .map(|l| l.len() as u64 + 1)
            .sum();
        let adopt = Adopt {
            record: record.to_string(),
            dir,
            cancel_key: req.cancel_key.clone(),
            reference: header.datasets[0].clone(),
            place,
            kept,
            kept_intents,
        };
        match (shape, &req.dataset) {
            (Shape::Unsaved, None) => {
                drop(gate);
                self.adopt_new(&adopt, file)
            }
            (Shape::Project, Some(handle)) => self.adopt_bound(&adopt, file, handle, &seen, gate),
            _ => Err(SkpError::recoverable_record_not_for_this_open(record)),
        }
    }

    /// Step 3a: the dedupe for this record alone, its names read after its lock. A twin is
    /// `unknown`; a project's record this run holds is no candidate; a candidate whose lock is held
    /// is `locked`; any other withheld case, or a dedupe that could not be completed, is `unknown`.
    fn twin_check(&self, record: &str, seen: &Seen) -> Result<(), SkpError> {
        let first = scan(&seen.recovered.lines).first_step;
        let mut folders = hex_folders(&self.root).ok_or_else(|| unknown(record))?;
        let held = held_names(&lock(&self.state));
        folders.retain(|(name, _)| !held.contains(name));
        let locations = seen.locations.as_deref();
        match verdict_of(&self.root, locations, first.as_deref(), &folders) {
            Verdict::Offer => Ok(()),
            Verdict::Locked => Err(SkpError::recoverable_record_locked(record)),
            Verdict::Twin | Verdict::Withheld => Err(unknown(record)),
        }
    }
}

// ---------------------------------------------------------------------------------------------
// Accepting a record
// ---------------------------------------------------------------------------------------------

/// What the kept lines of a record hold that the accept needs.
struct KeptIntents {
    last_step: Option<String>,
    reached: Reached,
    /// The last `StepIntent` for each key, in the order filter, fillColor, outlineColor,
    /// fillOpacity, outlineWidth.
    intents: [Option<StepIntent>; 5],
}

/// The fill colour a `fillColor` step sets, as the renderer's `parse` holds it (the one place a
/// colour or a match is read, as `record_step` reads it).
fn fill_of(intent: &StepIntent) -> Option<style::Value<Rgb>> {
    let leaf = match intent {
        StepIntent::StyleSet(StyleSetParams::FillColor { value }) => json!({ "literal": value }),
        StepIntent::StyleSet(StyleSetParams::FillColorMatch { value }) => match_wire(value),
        _ => return None,
    };
    let document = json!({ "style_version": 1, "layer": {
        "geometry": "polygon", "fill_color": leaf, "fill_opacity": {"literal": 1.0},
        "outline_color": {"literal": "#000000"}, "outline_width": {"literal": 0.0}
    }});
    style::parse(&document.to_string())
        .ok()
        .map(|p| p.fill_color)
}

fn key_of(intent: &StepIntent) -> usize {
    match intent {
        StepIntent::FilterApply(_) => 0,
        StepIntent::StyleSet(StyleSetParams::FillColor { .. })
        | StepIntent::StyleSet(StyleSetParams::FillColorMatch { .. }) => 1,
        StepIntent::StyleSet(StyleSetParams::OutlineColor { .. }) => 2,
        StepIntent::StyleSet(StyleSetParams::FillOpacity { .. }) => 3,
        StepIntent::StyleSet(StyleSetParams::OutlineWidth { .. }) => 4,
    }
}

/// The kept lines read back: a `StepIntent` is serialized as the `intent` member of a step line,
/// so deserializing that member inverts it. `None` when a kept step's intent does not read back.
fn read_kept_intents(lines: &[String]) -> Option<KeptIntents> {
    let mut out = KeptIntents {
        last_step: None,
        reached: Reached::default(),
        intents: Default::default(),
    };
    for line in lines.iter().skip(1) {
        let v: Value = serde_json::from_str(line).ok()?;
        let Some(step) = v.get("step") else {
            continue;
        };
        let intent: StepIntent = serde_json::from_value(step["intent"].clone()).ok()?;
        out.last_step = step["id"].as_str().map(str::to_string);
        out.reached.note(&intent, fill_of(&intent));
        let key = key_of(&intent);
        out.intents[key] = Some(intent);
    }
    Some(out)
}

/// A record read and judged, ready to be adopted.
struct Adopt {
    record: String,
    dir: PathBuf,
    cancel_key: String,
    reference: DatasetRef,
    place: PathBuf,
    /// The byte length of the kept lines, each with its LF.
    kept: u64,
    kept_intents: KeptIntents,
}

/// Closes the open this call started, on every exit that is not the reply: a refusal or an unwind.
struct CloseOnDrop<'a> {
    host: &'a SkpHost,
    handle: Option<DatasetHandle>,
}

impl Drop for CloseOnDrop<'_> {
    fn drop(&mut self) {
        if let Some(dataset) = self.handle.take() {
            let skp = SKP_VERSION.to_string();
            drop(
                self.host
                    .close_dataset(CloseDatasetRequest { skp, dataset }),
            );
        }
    }
}

/// The history cut to its kept steps: `set_len`, a seek to the new end so that the next append
/// leaves no gap, and `sync_all`. A failure is `skp.session_history_unwritable`, its `detail`
/// naming the failed call.
fn cut(mut file: &File, kept: u64) -> Result<(), SkpError> {
    let failed = |call: &str, e: std::io::Error| {
        let detail = format!("{call}: {e}");
        SkpError::protocol_with_fields(
            "session_history_unwritable",
            format!(
                "[P6 placeholder] the cut of the history to its kept steps did not complete, so the record was not recovered: {detail}"
            ),
            [("detail", detail)],
        )
    };
    file.set_len(kept).map_err(|e| failed("set_len", e))?;
    file.seek(SeekFrom::End(0)).map_err(|e| failed("seek", e))?;
    file.sync_all().map_err(|e| failed("sync_all", e))
}

/// The check word of the engine's comparison, as `open_project` words it.
fn check_of(found: RefCheck) -> ReopenCheck {
    let (observed, admission) = match found {
        RefCheck::NoChangeDetected => (Vec::new(), Vec::new()),
        RefCheck::Differs {
            observed,
            admission,
        } => (observed, admission),
    };
    let observed = observed.into_iter().map(|w| match w {
        "size" => ObservedChange::Size,
        "mtime" => ObservedChange::Mtime,
        "footer-length" => ObservedChange::FooterLength,
        "footer-hash" => ObservedChange::FooterHash,
        other => unreachable!("an observation component the wire has no word for: {other}"),
    });
    let admission = admission.into_iter().map(|w| match w {
        "crs" => AdmissionChange::Crs,
        "identity" => AdmissionChange::Identity,
        other => unreachable!("an admission claim the wire has no word for: {other}"),
    });
    ReopenCheck {
        observed: observed.collect(),
        admission: admission.collect(),
    }
}

impl StepRecorder {
    /// Steps 4 to 6 for an `unsaved-` record (a null `dataset`): the kernel opens the data at the
    /// record's place with the header's admission claims, runs the check, cuts the history to its
    /// kept steps and pushes the record into this run's, held by the new open. `file` is the
    /// history's handle, by value: every exit that is not the reply closes the open (the guard),
    /// then drops the handle, then (in the caller) releases the reservation.
    fn adopt_new(&self, a: &Adopt, file: File) -> Result<RecoverSessionResponse, SkpError> {
        let (_end_open_on_drop, cancel) = self.host.begin_open(&a.cancel_key)?;
        let path = a.place.to_str().ok_or_else(|| {
            refused(
                &a.record,
                LOCATIONS,
                "the dataset's place is not valid Unicode",
            )
        })?;
        let admission = a.reference.admission().clone();
        let req = OpenDatasetRequest {
            skp: SKP_VERSION.to_string(),
            path: path.to_string(),
            cancel_key: a.cancel_key.clone(),
            crs_assertion: admission.crs_assertion,
            identity: admission.identity,
            set_aside_file_id: false,
        };
        let opened = self.host.open_under(req, &cancel).map_err(|e| {
            if cancel.is_cancelled() {
                error_of(&EngineError::Cancelled)
            } else {
                e
            }
        })?;
        let handle = opened.dataset;
        let mut guard = CloseOnDrop {
            host: &self.host,
            handle: Some(handle.clone()),
        };
        // The handle was minted inside `open_under` and no client holds it, so a catalog miss here
        // leaves nothing open that a client could name: the guard closes the open it started.
        let Some(ds) = self.host.catalog().get(handle.as_str()) else {
            return Err(SkpError::unknown_dataset(handle.as_str()));
        };
        let check = check_of(a.reference.check(&ds));
        drop(ds);
        cut(&file, a.kept)?;
        self.push(
            a,
            file,
            Holder::Open(handle.as_str().to_string()),
            &handle,
            None,
        );
        let reply = RecoverSessionResponse {
            dataset: handle,
            opened: Some(RecoveredOpen {
                session: opened.session,
                check,
            }),
            steps: a.kept_intents.intents.iter().flatten().cloned().collect(),
        };
        guard.handle = None;
        Ok(reply)
    }

    /// Steps 4 to 6 for a project's record, at the open `handle`: the open must be the reopen of
    /// this record's project, of this record's dataset, and hold no record and no binding.
    fn adopt_bound(
        &self,
        a: &Adopt,
        file: File,
        handle: &DatasetHandle,
        seen: &Seen,
        gate: MutexGuard<'static, ()>,
    ) -> Result<RecoverSessionResponse, SkpError> {
        let project: ProjectUri = format!("spatial://project/{}", a.record)
            .parse()
            .map_err(|_| unknown(&a.record))?;
        let not_here = || SkpError::recoverable_record_not_for_this_open(&a.record);
        if self.host.catalog().get(handle.as_str()).is_none() {
            return Err(SkpError::unknown_dataset(handle.as_str()));
        }
        if !self.bindable(&lock(&self.state), handle, &project, a.reference.uri()) {
            return Err(not_here());
        }
        // Step 4a: the twins are removed, under the gate, which starts no open here, after the last
        // check and before the first change to the record. This step refuses nothing.
        remove_twins(&self.root, seen);
        drop(gate);
        cut(&file, a.kept)?;
        let holder = Holder::Project(project.clone());
        if !self.push(a, file, holder, handle, Some(project)) {
            return Err(not_here());
        }
        Ok(RecoverSessionResponse {
            dataset: handle.clone(),
            opened: None,
            steps: a.kept_intents.intents.iter().flatten().cloned().collect(),
        })
    }

    /// Whether the open `handle` is the reopen of `project`, of the dataset `uri`, holding no record
    /// and no binding.
    fn bindable(
        &self,
        state: &State,
        handle: &DatasetHandle,
        project: &ProjectUri,
        uri: &DatasetUri,
    ) -> bool {
        let name = handle.as_str();
        let Some(open) = state.opens.iter().find(|o| o.name == name) else {
            return false;
        };
        let holds = state.records.iter().any(|r| match &r.holder {
            Holder::Open(n) => n == name,
            Holder::Project(p) => p == project,
        });
        open.reopened_as.as_ref() == Some(project)
            && open.uri == *uri
            && open.bound.is_none()
            && !holds
    }

    /// Step 6: under the state lock, the open takes the header's dataset identity (and the
    /// project, for a project's record), and the record joins this run's, with the history handle
    /// at the kept length. `false` when the open stopped being bindable since step 4.
    fn push(
        &self,
        a: &Adopt,
        file: File,
        holder: Holder,
        handle: &DatasetHandle,
        bind: Option<ProjectUri>,
    ) -> bool {
        let mut state = lock(&self.state);
        if let Some(project) = &bind {
            if !self.bindable(&state, handle, project, a.reference.uri()) {
                return false;
            }
        }
        let open = state.open(handle.as_str());
        open.uri = a.reference.uri().clone();
        open.bound = bind;
        let mut history = History::new(file, |f| f.sync_all());
        history.bytes = a.kept;
        state.records.push(Record {
            dir: a.dir.clone(),
            holder,
            history,
            last_step: a.kept_intents.last_step.clone(),
            reached: a.kept_intents.reached.clone(),
        });
        true
    }
}

#[cfg(test)]
mod tests {
    use std::sync::Arc;
    use std::time::{Duration, Instant};

    use spatial_engine::fixture::{write_geoparquet, AttributeMode, FixtureSpec};
    use spatial_skp::v0::{OpenDatasetRequest, RecordStepRequest};

    use super::*;
    use crate::skp::{session_end_channel, StreamRegistry};
    use crate::Catalog;

    /// A watch arm that arms none, as `crate::skp`'s own `NoWatchArm`, which is private to that
    /// module, has it.
    struct ChecksOnly;

    impl spatial_engine::SourceWatchArm for ChecksOnly {
        fn arm(&self, _: &Path, _: spatial_engine::WatchSink) -> spatial_engine::ArmOutcome {
            spatial_engine::ArmOutcome::ChecksOnly {
                reason: "test fixture: no watch armed".to_string(),
            }
        }
    }

    /// A real host and recorder over one folder, with one step recorded against a small fixture,
    /// and that record's two files copied, as a crashed run leaves them, to a second folder of the
    /// same store: the recorder's own record is held (its lock is its own), the copy is not.
    struct Rig {
        dir: PathBuf,
        host: Arc<SkpHost>,
        recorder: StepRecorder,
        handle: DatasetHandle,
        copy: String,
    }

    impl Drop for Rig {
        fn drop(&mut self) {
            drop(std::fs::remove_dir_all(&self.dir));
        }
    }

    fn rig(test: &str) -> Rig {
        let dir = std::env::temp_dir()
            .join("spatial-ide-recovery-unit")
            .join(test);
        let _ = std::fs::remove_dir_all(&dir);
        let data = dir.join("data").join("parcels.parquet");
        let spec = FixtureSpec {
            features: 50,
            avg_vertices: 8,
            attributes: AttributeMode::CategoricalZone,
            ..Default::default()
        };
        write_geoparquet(&data, &spec).expect("the fixture");
        let host = Arc::new(SkpHost::new(
            Arc::new(Catalog::new()),
            StreamRegistry::new(),
            Arc::new(ChecksOnly),
            session_end_channel().0,
        ));
        let recorder = StepRecorder::new(dir.join("sessions"), host.clone());
        let open = OpenDatasetRequest {
            skp: SKP_VERSION.to_string(),
            path: data.display().to_string(),
            cancel_key: "k".to_string(),
            crs_assertion: None,
            identity: None,
            set_aside_file_id: false,
        };
        let dataset = host.open_dataset(open).expect("open").dataset;
        let intent = StepIntent::StyleSet(StyleSetParams::FillOpacity { value: 0.5 });
        let step = RecordStepRequest {
            skp: SKP_VERSION.to_string(),
            dataset: dataset.clone(),
            intent,
        };
        recorder.record_step(step).expect("recorded");

        let copy = format!("unsaved-{}", "11".repeat(16));
        let (bytes, from) = {
            let state = lock(&recorder.state);
            let rec = &state.records[0];
            let bytes = read_through(&rec.history.out, MAX_SESSION_HISTORY_BYTES + 1);
            (bytes.expect("read through its own handle"), rec.dir.clone())
        };
        let made = dir.join("sessions").join(&copy);
        std::fs::create_dir(&made).expect("the copy's folder");
        std::fs::write(made.join(HISTORY), bytes).expect("the copy's history");
        std::fs::copy(from.join(LOCATIONS), made.join(LOCATIONS)).expect("the copy's places");
        Rig {
            dir,
            host,
            recorder,
            handle: dataset,
            copy,
        }
    }

    impl Rig {
        fn root(&self) -> PathBuf {
            self.dir.join("sessions")
        }

        fn held(&self) -> Vec<String> {
            held_names(&lock(&self.recorder.state))
        }
    }

    /// **K-C27.** The start's two private steps are called in the product's order: the walk, which
    /// takes and locks the `unsaved-` record and returns no folder names; then, after the test
    /// makes the record's twin `<hex>` folder with its history held by the test, the dedupe, which
    /// reads the names itself. The record is not listed.
    ///
    /// Mutation: the walk's first names passed to the dedupe and used for its `<hex>` side.
    /// Expected failure: this test, at the verdict on the record, which is then `Offer`.
    #[test]
    fn the_project_side_is_read_after_the_unsaved_locks_not_from_the_first_names() {
        let r = rig("k-c27");
        let root = r.root();
        let walked = walk(&root, &r.held());
        let taken: Vec<&str> = walked.taken.iter().map(|t| t.name.as_str()).collect();
        assert_eq!(
            taken,
            [r.copy.as_str()],
            "the walk takes the copy and not the held record"
        );
        assert!(!walked.more);

        // The project side appears only now, after the walk's locks are taken.
        let twin = root.join("2".repeat(32));
        std::fs::create_dir(&twin).expect("the twin's folder");
        let from = root.join(&r.copy);
        let places = std::fs::read(from.join(LOCATIONS)).expect("places");
        std::fs::write(twin.join(LOCATIONS), places).expect("the twin's places");
        let header = walked.taken[0]
            .seen
            .as_ref()
            .and_then(|s| s.recovered.lines.first().cloned())
            .expect("the copy's header");
        std::fs::write(twin.join(HISTORY), format!("{header}\n")).expect("the twin's history");
        let mut options = OpenOptions::new();
        let held = options
            .read(true)
            .write(true)
            .open(twin.join(HISTORY))
            .expect("open");
        held.try_lock().expect("the test holds the twin's history");

        let verdicts = dedupe(&root, &walked.taken, &r.recorder.state);
        assert_eq!(verdicts, [Verdict::Locked]);
        drop(held);
    }

    /// **K-C42.** The private body that runs steps 4 to 6 for a null `dataset` is called with the
    /// history handle of a crashed `unsaved-` record that the test opened without write access and
    /// locked itself, so step 5's `set_len` refuses after step 4's real open through the test's own
    /// host. The refusal is `skp.session_history_unwritable`; the host's catalog holds no name; the
    /// history is as it was; and after the call a lock taken through a new handle succeeds.
    ///
    /// Mutation: the guard's close removed from the refusal exit, which leaves the open in the
    /// catalog. Expected failure: this test, at the catalog's names.
    #[test]
    fn a_refused_cut_after_the_open_closes_the_open_and_leaves_the_record() {
        let r = rig("k-c42");
        // The recorder's own open is closed first, so that the catalog is empty before the call.
        let (skp, dataset) = (SKP_VERSION.to_string(), r.handle.clone());
        r.host
            .close_dataset(CloseDatasetRequest { skp, dataset })
            .expect("closed");
        assert_eq!(r.host.catalog().names(), Vec::<String>::new());
        let dir = r.root().join(&r.copy);
        let before = std::fs::read(dir.join(HISTORY)).expect("the history");
        let recovered = recover_bytes(&before);
        let header = recovered.header.as_ref().expect("the header");
        let places = std::fs::read(dir.join(LOCATIONS)).expect("places");
        let place = store::read_locations(&places).expect("read").remove(0).path;
        let adopt = Adopt {
            record: r.copy.clone(),
            dir: dir.clone(),
            cancel_key: "recover".to_string(),
            reference: header.datasets[0].clone(),
            place,
            kept: before.len() as u64,
            kept_intents: read_kept_intents(&recovered.lines).expect("kept_intents"),
        };
        let read_only = File::open(dir.join(HISTORY)).expect("opened without write access");
        read_only.try_lock().expect("the test locks it itself");

        let refused = r
            .recorder
            .adopt_new(&adopt, read_only)
            .expect_err("the cut is refused");
        assert_eq!(refused.code, "skp.session_history_unwritable");
        assert!(
            refused.fields["detail"].starts_with("set_len"),
            "{:?}",
            refused.fields
        );
        assert_eq!(
            r.host.catalog().names(),
            Vec::<String>::new(),
            "nothing is left open"
        );
        assert_eq!(
            std::fs::read(dir.join(HISTORY)).expect("the history"),
            before
        );
        let again = OpenOptions::new()
            .read(true)
            .write(true)
            .open(dir.join(HISTORY));
        again
            .expect("a new handle")
            .try_lock()
            .expect("the lock is free");
    }

    /// The tests below look at the process's gate, so they run one at a time: a test that finds the
    /// gate taken must find it taken by its own call. No other test in this crate's unit tests calls
    /// `list_recoverable`, `recover_session` or `discard_recoverable`; one that does must take this
    /// lock too, or these tests' reds and their checks that the gate is free stop being certain.
    static ONE_AT_A_TIME: Mutex<()> = Mutex::new(());

    /// How long a test waits to see its call take the gate. In the build under test the call takes it
    /// as soon as its thread runs, so the wait ends then; it runs out when the call does not take the
    /// gate, or when the call's thread does not reach the gate within this bound.
    const SEEN_WITHIN: Duration = Duration::from_secs(10);

    /// How long K-C51 looks for the failure while the call waits at a lock the test holds. The
    /// failure is the gate let go too early: the look finds it not taken by `gate_is_taken` and
    /// then, in that order, finds the folder of one of the two twins still there. A correct build
    /// lets the gate go only after `remove_twins` has returned, so it never gives those two
    /// findings together, however the threads fall. The look ends when it finds the gate not taken,
    /// and runs the whole of `HELD_FOR` only while the call holds the gate.
    const HELD_FOR: Duration = Duration::from_secs(2);

    fn gate_is_taken() -> bool {
        matches!(GATE.try_lock(), Err(std::sync::TryLockError::WouldBlock))
    }

    /// Runs `call` on a second thread while this thread holds the recorder's state lock, which each
    /// entry point takes after the gate and none takes before it. The call goes as far as that lock
    /// and stops there. This thread waits until the gate is taken, lets the call go on and finishes
    /// it. It gives whether the gate was seen taken, and the call's reply. No product code is
    /// asked to pause: the stop is the state lock, which the entry points take in any case.
    fn taken_before_the_state_lock<R: Send>(
        recorder: &StepRecorder,
        call: impl FnOnce(&StepRecorder) -> R + Send,
    ) -> (bool, R) {
        std::thread::scope(|scope| {
            let state = lock(&recorder.state);
            let reply = scope.spawn(|| call(recorder));
            let until = Instant::now() + SEEN_WITHIN;
            let mut seen = gate_is_taken();
            while !seen && Instant::now() < until {
                std::thread::yield_now();
                seen = gate_is_taken();
            }
            drop(state);
            (seen, reply.join().expect("the call ends"))
        })
    }

    /// **K-C44a** (Amendment 56 item 4). A listing takes the gate before it takes the state lock,
    /// which it takes before it probes any record, and the gate is free once the listing has returned.
    /// The test holds the state lock, so that the listing stops there, and finds the gate taken by the
    /// listing at that point; then, once the listing has returned, finds it free. It asks a start's
    /// listing, which walks and dedupes, and a listing with an open that is not a reopen, which probes
    /// nothing. It does not show that the gate is released only after the probed records are dropped.
    ///
    /// Mutation (M-K44): the gate not taken in `list_recoverable`. Expected failure: this test, at
    /// its first assertion, at each run: the call never takes the gate, so no timing is in it.
    #[test]
    fn a_listing_takes_the_gate_before_it_probes_a_record() {
        let _one = lock(&ONE_AT_A_TIME);
        let r = rig("k-c44a");
        let list = |at: Option<DatasetHandle>| {
            move |recorder: &StepRecorder| {
                let skp = SKP_VERSION.to_string();
                recorder.list_recoverable(ListRecoverableRequest { skp, dataset: at })
            }
        };
        let (seen, reply) = taken_before_the_state_lock(&r.recorder, list(None));
        assert!(
            seen,
            "a start's listing takes the gate before the state lock, and so before any probe"
        );
        let offered: Vec<String> = reply
            .expect("a start's listing")
            .records
            .into_iter()
            .map(|e| e.record)
            .collect();
        assert_eq!(offered, [r.copy.as_str()]);
        assert!(
            !gate_is_taken(),
            "the gate is free once the start's listing returned"
        );

        let (seen, reply) = taken_before_the_state_lock(&r.recorder, list(Some(r.handle.clone())));
        assert!(
            seen,
            "a project's open's listing takes the gate before the state lock, and so before any probe"
        );
        assert!(reply.expect("an open's listing").records.is_empty());
        assert!(
            !gate_is_taken(),
            "the gate is free once the open's listing returned"
        );
    }

    /// **K-C45** (Amendment 56 item 4). `recover_session` probes the record's lock, reads it and
    /// checks its twin only under the gate: it takes the gate before its reservation, which takes the
    /// state lock, and so before the probe. The call is an unsaved record asked for at an open, which
    /// runs the whole probe section and is then refused as not for that open, before any open is
    /// made. Same shape as K-C44a.
    ///
    /// Mutation (M-K45): the gate not taken in `recover_session`. Expected failure: this test, at
    /// its first assertion, at each run.
    #[test]
    fn recover_takes_the_gate_before_it_probes_the_record() {
        let _one = lock(&ONE_AT_A_TIME);
        let r = rig("k-c45");
        let (record, dataset) = (r.copy.clone(), Some(r.handle.clone()));
        let (seen, reply) = taken_before_the_state_lock(&r.recorder, move |recorder| {
            let (skp, cancel_key) = (SKP_VERSION.to_string(), "recover".to_string());
            recorder.recover_session(RecoverSessionRequest {
                skp,
                record,
                cancel_key,
                dataset,
            })
        });
        assert!(
            seen,
            "Recover takes the gate before its reservation, and so before its probe"
        );
        let refused = reply.expect_err("an unsaved record is not for an open");
        assert_eq!(refused.code, "skp.recoverable_record_not_for_this_open");
        assert!(!gate_is_taken(), "the gate is free once Recover returned");
    }

    /// **K-C46** (Amendment 56 item 4). `discard_recoverable` probes the record's lock and removes
    /// its files only under the gate. Same shape as K-C45; the call discards the copy.
    ///
    /// Mutation (M-K46): the gate not taken in `discard_recoverable`. Expected failure: this test,
    /// at its first assertion, at each run.
    #[test]
    fn discard_takes_the_gate_before_it_probes_the_record() {
        let _one = lock(&ONE_AT_A_TIME);
        let r = rig("k-c46");
        let record = r.copy.clone();
        let (seen, reply) = taken_before_the_state_lock(&r.recorder, move |recorder| {
            let skp = SKP_VERSION.to_string();
            recorder.discard_recoverable(DiscardRecoverableRequest { skp, record })
        });
        assert!(
            seen,
            "Discard takes the gate before its reservation, and so before its probe"
        );
        reply.expect("discarded");
        assert!(!r.root().join(&r.copy).join(HISTORY).exists());
        assert!(!gate_is_taken(), "the gate is free once Discard returned");
    }

    /// **K-C51** (Amendment 79 item 6). `recover_session` runs a project's twin search, its step 4a,
    /// only under the gate: the gate is let go after that step and not before. The record is a
    /// project's, its open is the reopen of that project and holds no record, and the store holds two
    /// twins of it (the copy, and the folder of the record the recorder held, whose handle the test
    /// drops). The test lets the call get past its reservation, then holds the state lock, which the
    /// call next takes at its first check of the open, before step 4a: the call waits there. The
    /// test then looks, for as long as `HELD_FOR`, for the gate let go too early: it finds the gate
    /// not taken and then, in that order, finds the folder of one of the two twins still there.
    /// When the test lets the call go on, the twins are removed and the record is adopted.
    ///
    /// The green does not depend on how the threads fall: a correct build lets the gate go only
    /// after `remove_twins` has returned, and by then both twins' folders are removed, as the last
    /// assertion requires, so the two findings never hold together. The red is not certain: under
    /// M-K51 the test fails when its thread takes the state lock before the call's check of the
    /// open, and the call's thread lets the gate go within `HELD_FOR`.
    ///
    /// Mutation (M-K51): the gate let go before step 4a, as at 3989179e. Expected failure: this test,
    /// at its first assertion: the call lets the gate go before it waits, so the test finds it not
    /// taken and a twin's folder still there.
    #[test]
    fn recover_runs_a_projects_twin_search_only_under_the_gate() {
        let _one = lock(&ONE_AT_A_TIME);
        let r = rig("k-c51");
        let (hex, root) = ("22".repeat(16), r.root());
        let project: ProjectUri = format!("spatial://project/{hex}")
            .parse()
            .expect("a project");
        let (copy, made) = (root.join(&r.copy), root.join(&hex));
        let bytes = std::fs::read(copy.join(HISTORY)).expect("the history");
        let header = recover_bytes(&bytes).header.expect("the header");
        std::fs::create_dir(&made).expect("the project's folder");
        std::fs::write(made.join(HISTORY), &bytes).expect("the project's history");
        std::fs::copy(copy.join(LOCATIONS), made.join(LOCATIONS)).expect("its places");
        let own = lock(&r.recorder.state).records.remove(0).dir;
        r.recorder.reopened(
            r.handle.as_str(),
            header.datasets[0].uri().clone(),
            &project,
        );

        let recorder = &r.recorder;
        let (record, dataset) = (hex.clone(), Some(r.handle.clone()));
        let (early, reply) = std::thread::scope(|scope| {
            let reply = scope.spawn(move || {
                let (skp, cancel_key) = (SKP_VERSION.to_string(), "recover".to_string());
                recorder.recover_session(RecoverSessionRequest {
                    skp,
                    record,
                    cancel_key,
                    dataset,
                })
            });
            let until = Instant::now() + SEEN_WITHIN;
            let state = loop {
                let state = lock(&recorder.state);
                if state.reserved.contains(&hex) {
                    break state;
                }
                assert!(Instant::now() < until, "the call reaches its reservation");
                drop(state);
                std::thread::yield_now();
            };
            let until = Instant::now() + HELD_FOR;
            let early = loop {
                if !gate_is_taken() {
                    break copy.exists() || own.exists();
                }
                if Instant::now() >= until {
                    break false;
                }
                std::thread::yield_now();
            };
            drop(state);
            (early, reply.join().expect("the call ends"))
        });
        assert!(
            !early,
            "the gate is held through step 4a, so it is not let go while a twin's folder is there"
        );
        reply.expect("recovered");
        assert!(!gate_is_taken(), "the gate is free once Recover returned");
        assert_eq!(
            (made.exists(), copy.exists(), own.exists()),
            (true, false, false)
        );
    }
}
