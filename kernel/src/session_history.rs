// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! **The session history**: the kernel's command log for workspace mutations (ADR-006 class 2),
//! written by `record_step` (`protocol/skp/SKP-V0.md` §10) in ADR-036's step format (Accepted
//! 2026-10-22, §6 and §9; `kernel/B2-1B-RECORDING-PREREGISTRATION.md` §2.3). It replays nothing
//! and applies nothing; it holds in memory what the steps last set and a reopen's saved filter.
//!
//! - **Crash safety.** One `write_all` and one `sync_all` per line, no buffer in the process, and
//!   the file locked exclusively while the session lives (the operating system frees the lock when
//!   its holder ends abnormally). A power loss is not claimed to preserve a line: the kernel only
//!   asks the operating system to flush, as the audit log does.
//! - **A normal end clears; a crash leaves.** [`StepRecorder::end_session`] removes this run's
//!   records and nothing else; [`recover`] reads one back, the longest valid prefix (§9).
//! - **The home** is the per-user data directory the audit log resolves ([`default_root`]), never a
//!   project folder. `locations.json` beside a history is the only file that holds a path.
//!
//! The recovery offer (`crate::recovery`) reads `locations.json`, and reads a history through its
//! locked handle with `recover_bytes`. [`recover`] reads a history by its folder; only tests call
//! it, for example `an_aborted_process_keeps_every_step_it_was_told_was_recorded` in
//! `kernel/tests/session_history_crash.rs`, which must read what the shipped writer left on disk.

use std::fs::{File, OpenOptions};
use std::io::{ErrorKind, Read, Seek, SeekFrom, Write};
use std::path::{Path, PathBuf};
use std::sync::{Arc, Mutex};

use serde_json::Value;
use spatial_engine::crs::MAX_CRS_DEFINITION_BYTES;
use spatial_engine::{AdmittedPredicate, Dataset, MAX_PREDICATE_BYTES};
use spatial_renderer::canonical::{sha256_hex, to_canonical_string, Json};
use spatial_renderer::style::{self, Rgb, MAX_MATCH_CASES, MAX_OUTLINE_WIDTH};
use spatial_skp::v0::{
    ColourMatch, RecordStepRequest, RecordStepResponse, SkpError, StepIntent, StyleSetParams,
};

use crate::dataset_ref::{
    bounded, closed, join, malformed, observed_json, parse_observed, state_json, DatasetRef,
    DatasetUri, RefParseError,
};
use crate::permission::audit::{log::data_dir, rfc3339_utc_now};
use crate::project::file::Lineage;
use crate::project::store;
use crate::project::strict_json::{self, Layout, Limits, StrictError};
use crate::project::ProjectUri;
use crate::skp::{check_version, predicate_admit_error_of, require_live, SkpHost};

/// Declared ceilings (ADR-010 rule 6; ADR-036 §9), checked before any write: a step's line, the
/// header's line, and the whole history.
pub(crate) const MAX_STEP_LINE_BYTES: usize = 262_144;
pub(crate) const MAX_HEADER_LINE_BYTES: usize = 1_048_576;
pub(crate) const MAX_SESSION_HISTORY_BYTES: u64 = 33_554_432;
/// The action vocabulary this kernel registers (ADR-036 §3, §6): a header's `actions`.
pub(crate) const ACTIONS: u64 = 2;
/// What the strict reader bounds in one line (ADR-036 §2). The line's own ceiling is checked by
/// the caller, before the reader sees it.
const LINE_LIMITS: Limits = Limits {
    max_bytes: usize::MAX,
    max_depth: 32,
    max_string_bytes: MAX_CRS_DEFINITION_BYTES,
};
pub(crate) const HISTORY: &str = "history.jsonl";
pub(crate) const LOCATIONS: &str = "locations.json";

// ---------------------------------------------------------------------------------------------
// The writer
// ---------------------------------------------------------------------------------------------

/// One history's append path, generic over where the bytes go and how they are flushed. After a
/// write or a flush fails it takes no later line.
pub(crate) struct History<W: Write> {
    pub(crate) out: W,
    sync: fn(&mut W) -> std::io::Result<()>,
    pub(crate) bytes: u64,
    stopped: bool,
    /// A step's line, the header's line, the whole history.
    ceilings: [u64; 3],
}

impl<W: Write> History<W> {
    pub(crate) fn new(out: W, sync: fn(&mut W) -> std::io::Result<()>) -> Self {
        let ceilings = [
            MAX_STEP_LINE_BYTES as u64,
            MAX_HEADER_LINE_BYTES as u64,
            MAX_SESSION_HISTORY_BYTES,
        ];
        Self {
            out,
            sync,
            bytes: 0,
            stopped: false,
            ceilings,
        }
    }

    /// Check the line against its ceilings, then write it and its LF in one `write_all` and flush.
    /// Every refusal before the write writes nothing.
    fn append(&mut self, line: &str, header: bool) -> Result<(), SkpError> {
        let [step, head, whole] = self.ceilings;
        let (saw, ceiling) = (line.len() as u64, if header { head } else { step });
        if self.stopped {
            return Err(SkpError::session_history_stopped());
        } else if saw > ceiling && header {
            return Err(SkpError::session_history_unwritable(&format!(
                "the header is {saw} bytes"
            )));
        } else if saw > ceiling {
            return Err(SkpError::step_line_over_ceiling(saw, ceiling));
        } else if self.bytes + saw + 1 > whole {
            return Err(SkpError::session_history_full(whole));
        }
        let bytes = [line.as_bytes(), b"\n"].concat();
        if let Err(e) = self
            .out
            .write_all(&bytes)
            .and_then(|()| (self.sync)(&mut self.out))
        {
            self.stopped = true;
            return Err(SkpError::session_history_unwritable(&e.to_string()));
        }
        self.bytes += saw + 1;
        Ok(())
    }
}

/// What holds a record: one open (by its catalog name) until a save, or a reopen in the run that
/// holds the project's record, binds that open to a project, then that project. The name is held
/// in memory only and is never written to disk.
#[derive(Clone, Debug, PartialEq, Eq)]
pub(crate) enum Holder {
    Open(String),
    Project(ProjectUri),
}

/// One open dataset as the recorder knows it, from the first time the recorder is asked about it.
pub(crate) struct Open {
    /// The catalog name the commands carry. Memory only.
    pub(crate) name: String,
    /// The open's one dataset identity: minted at its first mention, or for a reopened open the
    /// project file's ([`StepRecorder::reopened`]), and carried by the history's header, by every
    /// step's `data.dataset` and by the project file's dataset entry.
    pub(crate) uri: DatasetUri,
    /// The project this open is bound to: by a save ([`StepRecorder::adopt_project`]), or by a
    /// reopen in the run that holds the project's record ([`StepRecorder::reopened`]).
    pub(crate) bound: Option<ProjectUri>,
    /// The project this open was reopened as ([`StepRecorder::reopened`]), whether or not this run
    /// holds its record: what `list_recoverable` and `recover_session` read at an open.
    pub(crate) reopened_as: Option<ProjectUri>,
    /// The filter of the workspace the reopen read from the project file; `None` for a file with
    /// none and for every other open. Set by [`StepRecorder::reopened`] alone: a save never
    /// changes it. Memory only.
    pub(crate) started_filter: Option<String>,
    /// What the user has not set since a reopen that found the file changed. Memory only.
    pub(crate) unanswered: Unanswered,
}

/// The two parts of a reopened workspace that a changed file can turn to other features: its filter
/// and its colour match. Both are set by [`StepRecorder::reopened`] alone; a written step ends its
/// part.
#[derive(Clone, Copy, Debug, Default)]
pub(crate) struct Unanswered {
    filter: bool,
    colours: bool,
}

impl Open {
    /// The holder of this open's record: the project once bound, the open until then.
    fn holder(&self) -> Holder {
        match &self.bound {
            Some(project) => Holder::Project(project.clone()),
            None => Holder::Open(self.name.clone()),
        }
    }
}

/// One record: the history of the steps of one holder, from the holder's first step. An open has a
/// record of its own until a save binds it to a project, and from then on its steps go to the
/// project's record. A reopen in the run that holds the project's record is bound at the
/// reopen and makes no record of its own; any other open of the same file is another open and
/// has its own record.
pub(crate) struct Record {
    pub(crate) dir: PathBuf,
    pub(crate) holder: Holder,
    pub(crate) history: History<File>,
    pub(crate) last_step: Option<String>,
    pub(crate) reached: Reached,
}

/// What the recorder holds in memory: the opens it has been asked about and the records it made.
pub(crate) struct State {
    pub(crate) opens: Vec<Open>,
    pub(crate) records: Vec<Record>,
    /// The record names a `recover_session` or `discard_recoverable` of this run is working on,
    /// from its step 2 to its end (`recovery.rs`).
    pub(crate) reserved: Vec<String>,
}

impl State {
    /// The open named `name`; the first mention adds it, with a dataset identity minted then.
    pub(crate) fn open(&mut self, name: &str) -> &mut Open {
        let at = match self.opens.iter().position(|o| o.name == name) {
            Some(at) => at,
            None => {
                self.opens.push(Open {
                    name: name.to_string(),
                    uri: DatasetUri::mint(),
                    bound: None,
                    reopened_as: None,
                    started_filter: None,
                    unanswered: Unanswered::default(),
                });
                self.opens.len() - 1
            }
        };
        &mut self.opens[at]
    }
}

/// What the steps recorded in one record reach: the last value each one set. A save compares
/// the workspace it is given with this (ADR-036 §6's saved-here mark; piece 1c's OPEN-9 (A)), and
/// where no step set a filter, the filter with the one the project was opened with.
#[derive(Clone, Debug, Default, PartialEq)]
pub struct Reached {
    /// The last `filter.apply`: the outer `None` is no such step, and the inner `None` is a step
    /// that cleared the filter.
    pub filter: Option<Option<String>>,
    /// The last `fillColor` a step set: a colour, or the match, as the renderer holds it.
    pub fill_color: Option<style::Value<Rgb>>,
    pub outline_color: Option<String>,
    pub fill_opacity: Option<f64>,
    pub outline_width: Option<f64>,
}

impl Reached {
    /// `fill_color` is what `prepare` read from a `fillColor` step, and is not looked at for any
    /// other intent.
    pub(crate) fn note(&mut self, intent: &StepIntent, fill_color: Option<style::Value<Rgb>>) {
        match intent {
            StepIntent::FilterApply(p) => {
                self.filter = Some(p.filter.as_ref().map(|f| f.predicate.clone()));
            }
            StepIntent::StyleSet(
                StyleSetParams::FillColor { .. } | StyleSetParams::FillColorMatch { .. },
            ) => {
                self.fill_color = fill_color;
            }
            StepIntent::StyleSet(StyleSetParams::OutlineColor { value }) => {
                self.outline_color = Some(value.clone());
            }
            StepIntent::StyleSet(StyleSetParams::FillOpacity { value }) => {
                self.fill_opacity = Some(*value);
            }
            StepIntent::StyleSet(StyleSetParams::OutlineWidth { value }) => {
                self.outline_width = Some(value.value);
            }
        }
    }
}

/// What [`StepRecorder::mark_saved_here`] did.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum SavedHere {
    /// One `saved-here` line was written after the last step.
    Written,
    /// The project's record holds no step, or no record is held by the project, so there is
    /// nothing for a mark to follow.
    NoStep,
    /// The workspace differs from what the steps reach, in the member named; no mark was written.
    /// Where no step set a filter, it is compared with the one the project was opened with.
    Differs(&'static str),
}

/// Records committed steps. Built once by the shell's binding with the store root and the host it
/// reads the catalog and the generations from; `SkpHost::new` is unchanged.
pub struct StepRecorder {
    pub(crate) host: Arc<SkpHost>,
    pub(crate) root: PathBuf,
    pub(crate) state: Mutex<State>,
}

/// The default store root, `<per-user data directory>/spatial-ide/sessions`, from the one resolver
/// the audit log uses (PORTABILITY R2's application-directory boundary).
pub fn default_root() -> Option<PathBuf> {
    data_dir().map(|d| d.join("spatial-ide").join("sessions"))
}

impl StepRecorder {
    pub fn new(root: PathBuf, host: Arc<SkpHost>) -> Self {
        Self {
            host,
            root,
            state: Mutex::new(State {
                opens: Vec::new(),
                records: Vec::new(),
                reserved: Vec::new(),
            }),
        }
    }

    /// The host this recorder reads the catalog and the generations from, for the save, which
    /// makes the same checks of a handle that `record_step` does.
    pub(crate) fn host(&self) -> &Arc<SkpHost> {
        &self.host
    }

    /// The dataset identity of the open the catalog names `open`: the one `record_step` writes in
    /// the history, minted here if neither it nor a save has asked for it yet. A first save gives
    /// the project file's dataset entry this same identity, whether the save comes before or after
    /// the open's first step.
    pub(crate) fn dataset_uri(&self, open: &str) -> DatasetUri {
        let mut state = self.state.lock().unwrap_or_else(|e| e.into_inner());
        state.open(open).uri.clone()
    }

    /// `record_step` (SKP-V0 §10.3), the checks in order: the version, the catalog entry, the live
    /// check (the one point it linearizes at), the action and its admission, then the record (the
    /// one held by the open the handle names, or by the project the open is bound to; created at
    /// that holder's first step), the line, its bounds and its members against the reader's rules,
    /// one write and one flush, and the reply.
    pub fn record_step(&self, req: RecordStepRequest) -> Result<RecordStepResponse, SkpError> {
        check_version(&req.skp)?;
        let name = req.dataset.as_str();
        let ds = self
            .host
            .catalog()
            .get(name)
            .ok_or_else(|| SkpError::unknown_dataset(name))?;
        require_live(&self.host.generations(), name)?;
        let prepared = prepare(&ds, &req.intent)?;
        let intent = Json::obj([
            ("action", Json::str(prepared.action)),
            ("params", prepared.params),
        ]);
        let dependencies = dependencies_json(&ds, &prepared.referenced)?;
        let observed = Json::obj([("observed", observed_json(&ds.descriptor().observation()))]);
        let mut state = self.state.lock().unwrap_or_else(|e| e.into_inner());
        let open = state.open(name);
        let (uri, holder) = (open.uri.clone(), open.holder());
        // Unreachable through `SkpHost::open_dataset`, which gives every assertion a definition.
        let reference = DatasetRef::linked(uri, &ds).map_err(|e| {
            SkpError::session_history_unwritable(&format!("no reference can be built: {e}"))
        })?;

        let records = &mut state.records;
        let same = |r: &Record| r.holder == holder;
        let at = match records.iter().position(same) {
            Some(i) => i,
            None => {
                records.push(self.create(&reference, &ds, holder)?);
                records.len() - 1
            }
        };
        let rec = &mut records[at];
        let id = format!("step_{}", hex32());
        let data = Json::obj([
            ("dataset", Json::str(reference.uri().as_str())),
            ("identity", observed),
        ]);
        let parent = rec.last_step.as_deref();
        let at = rfc3339_utc_now();
        let step = step_object(&id, parent, &at, prepared.kind, intent, dependencies, data);
        let line = canonical(&Json::obj([("step", step)]))?;
        reader_accepts(&line, false)?;
        rec.history.append(&line, false)?;
        rec.last_step = Some(id);
        rec.reached.note(&req.intent, prepared.fill_color);
        let unanswered = &mut state.open(name).unanswered;
        match &req.intent {
            StepIntent::FilterApply(_) => unanswered.filter = false,
            StepIntent::StyleSet(
                StyleSetParams::FillColor { .. } | StyleSetParams::FillColorMatch { .. },
            ) => unanswered.colours = false,
            _ => {}
        }
        Ok(RecordStepResponse {})
    }

    /// A save's first move (piece 1c; ADR-036 Amendment 1, item 5): the open named `open` is bound
    /// to `project`. If the open has a record of its own, that record becomes the project's record,
    /// `<store root>/<project hex>/`: the kept lines are copied under a header whose `project` is
    /// the project's URI, with one write and one sync, into a new file that is locked before it is
    /// renamed into place, so it is never visible unlocked. The `unsaved-` record is removed last,
    /// after this record holds the new file. If the open has no record, none is made here: its
    /// first step creates the project's record. Later steps continue the project's record. Nothing
    /// happens when the open is already bound. When the move fails the open stays unbound and the
    /// error is returned, so the next save tries again.
    ///
    /// An open with no record of its own is not bound when this recorder holds no record for the
    /// project and `<store root>/<project hex>` is there, or cannot be looked at: another run left
    /// that folder, and `create` would refuse it at the open's first step. The open stays unbound,
    /// the error is returned, and the open's steps go to a record of its own (the form's Amendment
    /// 36, item 5 (g), as ADV-2026-11-19-04 ruled it).
    pub fn adopt_project(&self, open: &str, project: &ProjectUri) -> Result<(), SkpError> {
        let mut state = self.state.lock().unwrap_or_else(|e| e.into_inner());
        if state.open(open).bound.is_some() {
            return Ok(());
        }
        let own = Holder::Open(open.to_string());
        let held = Holder::Project(project.clone());
        let left = || match std::fs::symlink_metadata(self.root.join(project.hex())) {
            Err(e) => e.kind() != ErrorKind::NotFound,
            Ok(_) => true,
        };
        if let Some(at) = state.records.iter().position(|r| r.holder == own) {
            let rec = &mut state.records[at];
            let dir = self.root.join(project.hex());
            let (file, length) = copy_under(rec, &dir, project)?;
            let moved = std::mem::replace(&mut rec.dir, dir);
            let mut history = History::new(file, |f| f.sync_all());
            history.bytes = length;
            // The old handle is dropped here, which frees the old file's lock before it is removed.
            rec.history = history;
            rec.holder = Holder::Project(project.clone());
            let _ = std::fs::remove_file(moved.join(HISTORY));
            let _ = std::fs::remove_file(moved.join(LOCATIONS));
            let _ = std::fs::remove_dir(&moved);
        } else if !state.records.iter().any(|r| r.holder == held) && left() {
            let left = "another run left a record there";
            return Err(unwritable("the project's record folder", &left));
        }
        state.open(open).bound = Some(project.clone());
        Ok(())
    }

    /// A reopen's call, before any step of the open the catalog names `open` (the form's Amendment
    /// 36, item 5 (f)): the open takes `uri`, the project file's dataset identity, in place of one
    /// minted for it, so that its steps and its saves carry the file's. It is bound to `project`
    /// only when this recorder holds the project's record, so that its first step continues that
    /// record; otherwise it stays unbound until a save binds it. `filter` is the project file's,
    /// which a save compares with where no step set one. `file_differs` says that the reopen's check
    /// named a difference in the file: the filter and the colours are then both unanswered
    /// ([`StepRecorder::leaves_time_out`]).
    pub(crate) fn reopened(
        &self,
        open: &str,
        uri: DatasetUri,
        project: &ProjectUri,
        filter: Option<&str>,
        file_differs: bool,
    ) {
        let mut state = self.state.lock().unwrap_or_else(|e| e.into_inner());
        let held = Holder::Project(project.clone());
        let holds = state.records.iter().any(|r| r.holder == held);
        let open = state.open(open);
        open.uri = uri;
        open.reopened_as = Some(project.clone());
        open.started_filter = filter.map(str::to_string);
        open.unanswered = Unanswered {
            filter: file_differs,
            colours: file_differs,
        };
        if holds {
            open.bound = Some(project.clone());
        }
    }

    /// Whether a save of the open the catalog names `open` leaves the modification time out: a part
    /// of the workspace being saved, a filter (`filter`) or a colour match (`colours`), is
    /// unanswered since the reopen. Reads only.
    ///
    /// On a file that reports no time stamp the save cannot be marked: `not-reported` is what such a
    /// file records anyway, and the next open of that file names nothing. After a save that left the
    /// time out, an open over a file that has a time stamp names `mtime`. An open over a file of the
    /// recorded size and footer that reports none names nothing.
    ///
    /// Not covered, with no test (AUTONOMY section 31, timing inside one request): a step recorded
    /// while a save sent just before it is under way, so that the save writes the old filter or
    /// match with current facts.
    pub(crate) fn leaves_time_out(&self, open: &str, filter: bool, colours: bool) -> bool {
        let state = self.state.lock().unwrap_or_else(|e| e.into_inner());
        state.opens.iter().any(|o| {
            o.name == open && ((o.unanswered.filter && filter) || (o.unanswered.colours && colours))
        })
    }

    /// A save's second move: one `{"mark":{"kind":"saved-here","after":<last step>,"at":…}}` line
    /// through the same append path as a step (one write, one flush), in the record the project
    /// `project` that is saving holds. When the project holds no record, or its record has no
    /// step, nothing is written ([`SavedHere::NoStep`]). `differs` is given what the steps reach and
    /// the filter the open `open` was reopened with, which counts where no step set one, under the
    /// same lock the line is written under, and names a member of the workspace that the
    /// steps do not reach; then nothing is written. The line is checked against the reader's own
    /// rules before it is written.
    pub fn mark_saved_here(
        &self,
        open: &str,
        project: &ProjectUri,
        differs: impl FnOnce(&Reached, Option<&str>) -> Option<&'static str>,
    ) -> Result<SavedHere, SkpError> {
        let mut state = self.state.lock().unwrap_or_else(|e| e.into_inner());
        let started = state.open(open).started_filter.clone();
        let held = Holder::Project(project.clone());
        let Some(rec) = state.records.iter_mut().find(|r| r.holder == held) else {
            return Ok(SavedHere::NoStep);
        };
        let Some(after) = rec.last_step.clone() else {
            return Ok(SavedHere::NoStep);
        };
        if let Some(member) = differs(&rec.reached, started.as_deref()) {
            return Ok(SavedHere::Differs(member));
        }
        let mark = Json::obj([
            ("kind", Json::str("saved-here")),
            ("after", Json::str(&after)),
            ("at", Json::str(rfc3339_utc_now())),
        ]);
        let line = canonical(&Json::obj([("mark", mark)]))?;
        mark_accepted(&line)?;
        rec.history.append(&line, false)?;
        Ok(SavedHere::Written)
    }

    /// Normal end of the application: delete this run's records, their files and folders, and
    /// nothing else. A record another run left is never touched.
    pub fn end_session(&self) {
        let records =
            std::mem::take(&mut self.state.lock().unwrap_or_else(|e| e.into_inner()).records);
        for Record { dir, history, .. } in records {
            drop(history);
            let _ = std::fs::remove_file(dir.join(HISTORY));
            let _ = std::fs::remove_file(dir.join(LOCATIONS));
            let _ = std::fs::remove_dir(&dir);
        }
    }

    /// A new record for `holder`: its folder, `locations.json`, and the locked history with its
    /// header. A record held by an open is `unsaved-<hex>/` and its header says the session has not
    /// saved a project; a record held by a project is `<project hex>/` and its header names the
    /// project, as a moved record's does. `create_dir` refuses a folder that exists, so a folder
    /// another run left is never written into or removed. The header is checked against the
    /// reader's rules before anything is made, and a failure after this call made the folder
    /// removes what was written before it is returned, so a refusal leaves no record that no run
    /// owns (`end_session` clears only the records in `state.records`).
    ///
    /// The removal is driven by the test named below, in `kernel/tests/session_history.rs`, through
    /// `StepRecorder::new` and `record_step` alone:
    ///
    /// `on_windows_a_record_whose_locations_write_is_denied_is_removed_and_the_root_is_empty`
    ///
    /// Its seam is the store root the caller supplies: the record's folder inherits the root's
    /// ACL, so an inheritable deny-write ACE on the root lets the `create_dir` below succeed and
    /// makes the write of `locations.json` fail, and the folder must then be gone. The test
    /// returns at once on any other operating system.
    fn create(
        &self,
        reference: &DatasetRef,
        ds: &Dataset,
        holder: Holder,
    ) -> Result<Record, SkpError> {
        let project = match &holder {
            Holder::Project(project) => Some(project),
            Holder::Open(_) => None,
        };
        let header = canonical(&header_object(reference.to_json(), project))?;
        reader_accepts(&header, true)?;
        let folder = match project {
            Some(project) => project.hex().to_string(),
            None => format!("unsaved-{}", hex32()),
        };
        let dir = self.root.join(folder);
        std::fs::create_dir_all(&self.root)
            .and_then(|()| std::fs::create_dir(&dir))
            .map_err(|e| unwritable("the record folder", &e))?;
        // Every handle `write_record` opened is closed when it returns an error, so the removal
        // below meets no open file.
        self.write_record(&dir, reference, ds, &header, holder)
            .inspect_err(|_| drop(std::fs::remove_dir_all(&dir)))
    }

    /// The files of a new record, in the folder `create` made.
    fn write_record(
        &self,
        dir: &Path,
        reference: &DatasetRef,
        ds: &Dataset,
        header: &str,
        holder: Holder,
    ) -> Result<Record, SkpError> {
        let locations = locations_file(reference.uri(), ds.path())?;
        std::fs::write(dir.join(LOCATIONS), locations).map_err(|e| unwritable(LOCATIONS, &e))?;
        // Read and write, not append: Windows refuses to lock an append-only handle. Nothing else
        // writes the file while it is locked, so each `write_all` lands at its end.
        let mut options = OpenOptions::new();
        let file = options
            .read(true)
            .write(true)
            .create_new(true)
            .open(dir.join(HISTORY));
        let file = file.map_err(|e| unwritable(HISTORY, &e))?;
        file.try_lock()
            .map_err(|e| unwritable("the history lock", &e))?;
        let mut rec = Record {
            dir: dir.to_path_buf(),
            holder,
            history: History::new(file, |f| f.sync_all()),
            last_step: None,
            reached: Reached::default(),
        };
        rec.history.append(header, true)?;
        Ok(rec)
    }
}

/// The bytes of a record's `locations.json`: the store's writer ([`store::locations_to_bytes`]),
/// given the dataset's absolute path. A path that writer refuses (not valid Unicode, or over the
/// reader's string bound) is refused as `skp.session_history_unwritable` naming `locations.json`,
/// and never written altered.
fn locations_file(uri: &DatasetUri, path: &Path) -> Result<Vec<u8>, SkpError> {
    let absolute = std::path::absolute(path).map_err(|e| unwritable(LOCATIONS, &e))?;
    store::locations_to_bytes(uri, &absolute).map_err(|e| unwritable(LOCATIONS, &e.rule))
}

/// The record `rec` holds, copied into `dir` (a new folder) under a header whose `project` is
/// `project`: the new file, locked and holding the copy, and its length. A failure removes `dir`.
fn copy_under(rec: &mut Record, dir: &Path, project: &ProjectUri) -> Result<(File, u64), SkpError> {
    let file = &mut rec.history.out;
    let mut kept = Vec::new();
    file.seek(SeekFrom::Start(0))
        .and_then(|_| Read::take(&*file, MAX_SESSION_HISTORY_BYTES + 1).read_to_end(&mut kept))
        .and_then(|_| file.seek(SeekFrom::End(0)))
        .map_err(|e| unwritable(HISTORY, &e))?;
    let copy = with_project(&kept, project)?;
    let own = |what: &str| {
        let what = what.to_string();
        move |e: std::io::Error| unwritable(&what, &e)
    };
    std::fs::create_dir(dir).map_err(own("the project's record folder"))?;
    let made: Result<File, SkpError> = (|| {
        std::fs::copy(rec.dir.join(LOCATIONS), dir.join(LOCATIONS)).map_err(own(LOCATIONS))?;
        let temp = dir.join(format!("{HISTORY}.tmp-{}", hex32()));
        let mut options = OpenOptions::new();
        let file = options.read(true).write(true).create_new(true).open(&temp);
        let mut file = file.map_err(own(HISTORY))?;
        file.try_lock()
            .map_err(|e| unwritable("the history lock", &e))?;
        file.write_all(&copy)
            .and_then(|()| file.sync_all())
            .and_then(|()| std::fs::rename(&temp, dir.join(HISTORY)))
            .map_err(own(HISTORY))?;
        Ok(file)
    })();
    match made {
        Ok(file) => Ok((file, copy.len() as u64)),
        Err(e) => {
            drop(std::fs::remove_dir_all(dir));
            Err(e)
        }
    }
}

/// The bytes of a history with its header's `project` member replaced by the project's URI, the
/// header checked against the reader's rules, and every line after it as it was written.
fn with_project(kept: &[u8], project: &ProjectUri) -> Result<Vec<u8>, SkpError> {
    let refuse = |what: &str| unwritable("the record to move", &what);
    let end = kept.iter().position(|b| *b == b'\n');
    let end = end.ok_or_else(|| refuse("it holds no header line"))?;
    let parsed = strict_json::parse(&kept[..end], &LINE_LIMITS);
    let Json::Obj(mut members) = parsed.map_err(|e| refuse(&e.to_string()))? else {
        return Err(refuse("its header is not an object"));
    };
    let slot = members.iter_mut().find(|(k, _)| k == "project");
    slot.ok_or_else(|| refuse("its header has no `project`"))?.1 = Json::str(project.as_str());
    let header = canonical(&Json::Obj(members))?;
    reader_accepts(&header, true)?;
    Ok([header.as_bytes(), &kept[end..]].concat())
}

/// A `saved-here` line, checked against the reader's own rules before it is written.
fn mark_accepted(line: &str) -> Result<(), SkpError> {
    let refuse = |rule: String| {
        SkpError::session_history_unwritable(&format!(
            "the mark line breaks a rule the reader holds, so it is not written: {rule}"
        ))
    };
    let parsed = strict_json::parse(line.as_bytes(), &LINE_LIMITS)
        .map_err(|e: StrictError| refuse(format!("not JSON: {e}")))?;
    let v = strict_json::to_value(&parsed);
    check(&v["mark"], "$.mark", &MARK)
        .and_then(|()| in_writers_form(&parsed, line, false))
        .map_err(|e| refuse(e.to_string()))
}

/// A filesystem call failed while a record was being made.
fn unwritable(what: &str, e: &dyn std::fmt::Display) -> SkpError {
    SkpError::session_history_unwritable(&format!("{what}: {e}"))
}

/// Refuse a line the reader would refuse, before it is written (ADR-036 §9: the reader stops at the
/// first line that fails, so a line it refuses loses the rest of the history). The member rules are
/// the reader's own, [`check_header`] and [`check_step`], so the two cannot drift. The refusal is
/// `skp.session_history_unwritable`, its `detail` naming the member's path and the rule it breaks.
fn reader_accepts(line: &str, header: bool) -> Result<(), SkpError> {
    let which = if header {
        "the header line"
    } else {
        "the step line"
    };
    let refuse = |rule: String| {
        SkpError::session_history_unwritable(&format!(
            "{which} breaks a rule the reader holds, so it is not written: {rule}"
        ))
    };
    let parsed = strict_json::parse(line.as_bytes(), &LINE_LIMITS)
        .map_err(|e: StrictError| refuse(format!("not JSON: {e}")))?;
    let v = strict_json::to_value(&parsed);
    let found = if header {
        check_header(&v).map(drop)
    } else {
        check_step(&v["step"], ACTIONS)
    };
    found
        .and_then(|()| in_writers_form(&parsed, line, header))
        .map_err(|e| refuse(e.to_string()))
}

/// ADR-036 §6's header for a session history: its `project` is the project the record belongs to,
/// and, for a record that no save has bound to a project, the state that this session has not saved
/// one.
fn header_object(dataset_entry: Json, project: Option<&ProjectUri>) -> Json {
    let project = match project {
        Some(project) => Json::str(project.as_str()),
        None => state_json(("not-yet-saved", "this session has not saved a project")),
    };
    Json::obj([
        ("format", Json::str("spatial-steps")),
        ("version", Json::Int(1)),
        ("purpose", Json::str("session-history")),
        ("project", project),
        ("actions", Json::UInt(ACTIONS)),
        ("datasets", Json::Arr(vec![dataset_entry])),
        ("lineage", Json::Null),
    ])
}

fn canonical(j: &Json) -> Result<String, SkpError> {
    to_canonical_string(j)
        .map_err(|e| SkpError::session_history_unwritable(&format!("no canonical spelling: {e}")))
}

fn hex32() -> String {
    let mut bytes = [0u8; 16];
    getrandom::fill(&mut bytes).expect("OS CSPRNG unavailable");
    bytes.iter().map(|b| format!("{b:02x}")).collect()
}

/// What `record_step` takes from an intent before anything is written.
struct Prepared {
    action: &'static str,
    /// The registry's `kind`.
    kind: &'static str,
    params: Json,
    /// The file columns the step names: a filter's, or a fill colour match's column.
    referenced: Vec<String>,
    /// What a `fillColor` step sets, as the renderer holds it; `None` for every other intent.
    fill_color: Option<style::Value<Rgb>>,
}

/// The action, its registry `kind` and `params`, and the columns the step names. A filter is
/// admitted as `viewport_query` admits it; a style value as the style model admits it.
fn prepare(ds: &Dataset, intent: &StepIntent) -> Result<Prepared, SkpError> {
    let p = match intent {
        StepIntent::StyleSet(p) => return style_params(ds, p),
        StepIntent::FilterApply(p) => p,
    };
    let filter_step = |filter: Json, referenced: Vec<String>| Prepared {
        action: "filter.apply",
        kind: "data",
        params: Json::obj([("filter", filter)]),
        referenced,
        fill_color: None,
    };
    let Some(f) = &p.filter else {
        return Ok(filter_step(Json::Null, Vec::new()));
    };
    let admitted =
        AdmittedPredicate::admit(f.predicate.clone(), ds).map_err(predicate_admit_error_of)?;
    let filter = Json::obj([
        ("predicate", Json::str(&f.predicate)),
        ("dialect", Json::str(&f.dialect)),
    ]);
    Ok(filter_step(filter, admitted.referenced_columns().to_vec()))
}

/// A style value is checked by wrapping it in a whole style document and calling the renderer's
/// `parse` (ADR-022 decision 2: the one Rust implementation), plus the kernel's own rules: a colour
/// is lowercase, and the value has a canonical spelling. A match is also compiled by the renderer
/// against the open's own columns, with its column as the published projection, so the renderer's
/// rules for a match column (it exists, and it is a text column) are the only ones applied and none
/// is written here. A match names that column as the step's one dependency.
fn style_params(ds: &Dataset, p: &StyleSetParams) -> Result<Prepared, SkpError> {
    let literal = |wire: Value| serde_json::json!({ "literal": wire });
    let colour = |v: &String| (literal(Value::from(v.clone())), Json::str(v));
    let (property, key, (leaf, value)) = match p {
        StyleSetParams::FillColor { value } => ("fillColor", "fill_color", colour(value)),
        StyleSetParams::FillColorMatch { value } => (
            "fillColor",
            "fill_color",
            (match_wire(value), match_json(value)),
        ),
        StyleSetParams::OutlineColor { value } => ("outlineColor", "outline_color", colour(value)),
        StyleSetParams::FillOpacity { value: v } => (
            "fillOpacity",
            "fill_opacity",
            (literal(Value::from(*v)), Json::Double(*v)),
        ),
        StyleSetParams::OutlineWidth { value: w } => {
            let width = Json::obj([("value", Json::Double(w.value)), ("unit", Json::str("px"))]);
            (
                "outlineWidth",
                "outline_width",
                (literal(Value::from(w.value)), width),
            )
        }
    };
    let refuse = |detail: String| SkpError::style_value_not_admitted(property, &detail);
    let mut layer = serde_json::json!({
        "geometry": "polygon", "fill_color": {"literal": "#000000"},
        "fill_opacity": {"literal": 1.0}, "outline_color": {"literal": "#000000"},
        "outline_width": {"literal": 0.0}
    });
    layer[key] = leaf;
    let document = serde_json::json!({ "style_version": 1, "layer": layer }).to_string();
    let parsed = style::parse(&document).map_err(|e| refuse(e.to_string()))?;
    let mut referenced = Vec::new();
    if let StyleSetParams::FillColorMatch { value } = p {
        let schema: Vec<(String, _)> = ds
            .file_schema()
            .fields()
            .iter()
            .map(|f| (f.name().clone(), f.data_type().clone()))
            .collect();
        referenced.push(value.spec.column.clone());
        spatial_renderer::compile(&document, &schema, &referenced)
            .map_err(|e| refuse(e.to_string()))?;
    }
    let colours: Vec<&String> = match p {
        StyleSetParams::FillColor { value } | StyleSetParams::OutlineColor { value } => {
            vec![value]
        }
        StyleSetParams::FillColorMatch { value } => {
            let spec = &value.spec;
            let then = spec.cases.iter().map(|c| &c.then);
            then.chain([&spec.on_null, &spec.on_unmatched]).collect()
        }
        StyleSetParams::FillOpacity { .. } | StyleSetParams::OutlineWidth { .. } => Vec::new(),
    };
    if colours.iter().any(|c| **c != c.to_ascii_lowercase()) {
        return Err(refuse("a colour is `#rrggbb` in lowercase".into()));
    }
    to_canonical_string(&value).map_err(|e| refuse(e.to_string()))?;
    let sets_fill = matches!(
        p,
        StyleSetParams::FillColor { .. } | StyleSetParams::FillColorMatch { .. }
    );
    Ok(Prepared {
        action: "style.set",
        kind: "style",
        params: Json::obj([("property", Json::str(property)), ("value", value)]),
        referenced,
        fill_color: sets_fill.then_some(parsed.fill_color),
    })
}

/// A match as the style document spells it: the value of `fill_color` in a layer.
pub(crate) fn match_wire(m: &ColourMatch) -> Value {
    let spec = &m.spec;
    let case =
        |c: &spatial_skp::v0::ColourCase| serde_json::json!({"when": c.when, "then": c.then});
    serde_json::json!({ "match": {
        "column": spec.column,
        "cases": spec.cases.iter().map(case).collect::<Vec<_>>(),
        "on_null": spec.on_null,
        "on_unmatched": spec.on_unmatched,
    }})
}

/// The same match as the step line holds it, its members in the order the reader's shape declares.
fn match_json(m: &ColourMatch) -> Json {
    let spec = &m.spec;
    let case = |c: &spatial_skp::v0::ColourCase| {
        Json::obj([("when", Json::str(&c.when)), ("then", Json::str(&c.then))])
    };
    Json::obj([(
        "match",
        Json::obj([
            ("column", Json::str(&spec.column)),
            ("cases", Json::Arr(spec.cases.iter().map(case).collect())),
            ("on_null", Json::str(&spec.on_null)),
            ("on_unmatched", Json::str(&spec.on_unmatched)),
        ]),
    )])
}

/// ADR-036 §6's `dependencies`, from the open's own accessors: no file is read.
fn dependencies_json(ds: &Dataset, referenced: &[String]) -> Result<Json, SkpError> {
    let unwritable = |what: String| SkpError::session_history_unwritable(&what);
    let schema = ds.file_schema();
    let mut fields = Vec::new();
    for name in referenced {
        let field = schema.fields().iter().find(|f| f.name() == name);
        let field = field.ok_or_else(|| unwritable(format!("`{name}` is not a file column")))?;
        let ty = Json::str(field.data_type().to_string());
        fields.push(Json::obj([("name", Json::str(name)), ("type", ty)]));
    }
    // `describe`'s `crs.provenance`, from the admission record every opened dataset has.
    let admission = ds
        .admission()
        .ok_or_else(|| unwritable("the open has no admission record".into()))?;
    let crs = ds.crs();
    let hash = |d: &str| Json::str(sha256_hex(d.as_bytes()));
    let none = state_json(("none-admitted", "the engine admitted no definition"));
    let undeclared = state_json(("not-declared", "the file declares no geometry_types"));
    let types = ds.declared_geometry_types();
    let crs = Json::obj([
        ("identifier", Json::str(crs.identifier())),
        ("provenance", Json::str(admission.crs_provenance.as_str())),
        ("definition", crs.definition_json().map_or(none, hash)),
    ]);
    let types = types.map_or(undeclared, |t| Json::Arr(t.iter().map(Json::str).collect()));
    Ok(Json::obj([
        ("fields", Json::Arr(fields)),
        ("crs", crs),
        ("geometry_types", types),
    ]))
}

/// ADR-036 §6's step line, members in the table's order.
fn step_object(
    id: &str,
    parent: Option<&str>,
    at: &str,
    kind: &str,
    intent: Json,
    dependencies: Json,
    data: Json,
) -> Json {
    let one = |k: &str, v: &str| Json::obj([(k, Json::str(v))]);
    Json::obj([
        ("id", Json::str(id)),
        ("parent", parent.map_or(Json::Null, Json::str)),
        ("at", Json::str(at)),
        ("kind", Json::str(kind)),
        ("effect", one("class", "workspace-mutation")),
        ("actor", one("kind", "user")),
        ("intent", intent),
        ("dependencies", dependencies),
        ("data", data),
        ("scope", one("kind", "layer")),
        ("links", Json::Arr(Vec::new())),
    ])
}

// ---------------------------------------------------------------------------------------------
// The reader
// ---------------------------------------------------------------------------------------------

/// What [`recover`] found: the header, the kept lines (from the header on, as written, without
/// their LF) and the first line that failed, if any. Nothing after a failing line is recovered.
#[derive(Debug)]
pub struct Recovered {
    pub header: Option<Header>,
    pub lines: Vec<String>,
    pub failure: Option<Failure>,
}

#[derive(Debug)]
pub struct Header {
    pub actions: u64,
    pub datasets: Vec<DatasetRef>,
}

/// `line` is 1-based, and 0 when the file could not be read at all.
#[derive(Debug)]
pub struct Failure {
    pub line: usize,
    pub rule: String,
}

type Res<T> = Result<T, RefParseError>;
const MAX_TEXT: usize = 4_096;
const MAX_ITEMS: usize = 1_024;

/// A member's shape under ADR-036 §2 and §3: closed key sets, named words, named states.
enum S {
    Null,
    Any,
    Text(usize),
    /// A prefix and this many lowercase hex characters.
    Hex(&'static str, usize),
    /// `YYYY-MM-DDTHH:MM:SSZ`: RFC 3339, UTC, whole seconds (the shape only).
    At,
    Observed,
    /// A dataset entry: read by `DatasetRef::parse`.
    Entry,
    Word(&'static [&'static str]),
    Int(u64, u64),
    Num(f64),
    State(&'static [&'static str]),
    Obj(&'static [(&'static str, S)]),
    /// A closed object whose tag member picks the other members.
    Tagged(
        &'static str,
        &'static [(&'static str, &'static [(&'static str, S)])],
    ),
    List(&'static S, usize),
    Or(&'static S, &'static S),
    /// A named state when the object has a `state` member, the shape otherwise.
    StateOr(&'static S),
}

const TEXT: S = S::Text(MAX_TEXT);
const ID: S = S::Hex("step_", 32);
const HASH: S = S::Hex("sha256:", 64);
const COLOUR: S = S::Hex("#", 6);
/// ADR-017 §5a's categorical match for a colour, `fillColor`'s other value (ADR-036 §6).
const MATCH: S = S::Obj(&[(
    "match",
    S::Obj(&[
        ("column", TEXT),
        (
            "cases",
            S::List(
                &S::Obj(&[("when", TEXT), ("then", COLOUR)]),
                MAX_MATCH_CASES,
            ),
        ),
        ("on_null", COLOUR),
        ("on_unmatched", COLOUR),
    ]),
)]);
const FILL_COLOUR: S = S::Or(&COLOUR, &MATCH);
const WIDTH: S = S::Obj(&[
    ("value", S::Num(MAX_OUTLINE_WIDTH)),
    ("unit", S::Word(&["px"])),
]);
const FILTER: S = S::Obj(&[
    ("predicate", S::Text(MAX_PREDICATE_BYTES)),
    ("dialect", S::Word(&["duckdb-expr/0"])),
]);
/// The registry: each registered action's name, its `kind` (both are workspace mutations) and the
/// shape of its `params`. The collapse key and the wide collapse are ADR text only (block C);
/// compaction is piece 2's.
const REGISTRY: [(&str, &str, S); ACTIONS as usize] = [
    (
        "filter.apply",
        "data",
        S::Obj(&[("filter", S::Or(&S::Null, &FILTER))]),
    ),
    (
        "style.set",
        "style",
        S::Tagged(
            "property",
            &[
                ("fillColor", &[("value", FILL_COLOUR)]),
                ("outlineColor", &[("value", COLOUR)]),
                ("fillOpacity", &[("value", S::Num(1.0))]),
                ("outlineWidth", &[("value", WIDTH)]),
            ],
        ),
    ),
];
const HEADER: S = S::Obj(&[
    ("format", S::Word(&["spatial-steps"])),
    ("version", S::Int(1, 1)),
    ("purpose", S::Word(&["session-history"])),
    (
        "project",
        S::Or(
            &S::State(&["not-yet-saved"]),
            &S::Hex("spatial://project/", 32),
        ),
    ),
    ("actions", S::Int(1, 1_000_000)),
    ("datasets", S::List(&S::Entry, 8)),
    ("lineage", S::Null),
]);
const REVERSIBILITY: S = S::Word(&["reversible", "compensatable", "irreversible"]);
const DEPENDENCIES: S = S::Obj(&[
    (
        "fields",
        S::StateOr(&S::List(
            &S::Obj(&[("name", TEXT), ("type", TEXT)]),
            MAX_ITEMS,
        )),
    ),
    (
        "crs",
        S::StateOr(&S::Obj(&[
            ("identifier", TEXT),
            (
                "provenance",
                S::Word(&["crs:declared", "crs:asserted", "crs:format-default"]),
            ),
            ("definition", S::Or(&S::State(&["none-admitted"]), &HASH)),
        ])),
    ),
    (
        "geometry_types",
        S::Or(&S::State(&["not-declared"]), &S::List(&TEXT, MAX_ITEMS)),
    ),
]);
const LINK: S = S::Tagged(
    "rel",
    &[
        (
            "audit-record",
            &[("ref", TEXT), ("held", S::Word(&["machine"]))],
        ),
        ("snapshot", &[("ref", HASH)]),
    ],
);
const STEP: S = S::Obj(&[
    ("id", ID),
    ("parent", S::Or(&S::Null, &ID)),
    ("at", S::At),
    (
        "kind",
        S::Word(&["data", "scope", "style", "snapshot", "export"]),
    ),
    (
        "effect",
        S::Tagged(
            "class",
            &[
                ("workspace-mutation", &[]),
                ("pure-transformation", &[]),
                ("external-side-effect", &[("reversibility", REVERSIBILITY)]),
            ],
        ),
    ),
    (
        "actor",
        S::Tagged(
            "kind",
            &[
                ("user", &[]),
                ("ai", &[("id", TEXT)]),
                ("plugin", &[("id", TEXT)]),
            ],
        ),
    ),
    ("intent", S::Obj(&[("action", TEXT), ("params", S::Any)])),
    ("dependencies", DEPENDENCIES),
    (
        "data",
        S::Obj(&[
            ("dataset", S::Hex("spatial://dataset/ref/", 32)),
            (
                "identity",
                S::Or(
                    &S::Obj(&[("observed", S::Observed)]),
                    &S::Obj(&[("content_hash", HASH)]),
                ),
            ),
        ]),
    ),
    ("scope", S::Obj(&[("kind", S::Word(&["layer"]))])),
    ("links", S::List(&LINK, 16)),
]);
const STEP_LINE: S = S::Obj(&[("step", STEP)]);
const MARK_LINE: S = S::Obj(&[("mark", MARK)]);
const MARK: S = S::Tagged(
    "kind",
    &[
        ("saved-here", &[("after", ID), ("at", S::At)]),
        ("restored", &[("to", ID), ("at", S::At)]),
    ],
);
/// ADR-036 §6's header of a lineage file: `project` is a project URI only, and `lineage` holds
/// §8's properties.
const LINEAGE_HEADER: S = S::Obj(&[
    ("format", S::Word(&["spatial-steps"])),
    ("version", S::Int(1, 1)),
    ("purpose", S::Word(&["lineage"])),
    ("project", S::Hex("spatial://project/", 32)),
    ("actions", S::Int(1, 1_000_000)),
    ("datasets", S::List(&S::Entry, 8)),
    (
        "lineage",
        S::Obj(&[("completeness", COMPLETENESS), ("starts", STARTS)]),
    ),
]);
const COMPLETENESS: S = S::Tagged(
    "state",
    &[
        ("complete", &[]),
        (
            "incomplete",
            &[
                ("withheld", S::Int(0, (1 << 53) - 1)),
                ("kinds_not_recorded", S::List(&KINDS, 5)),
            ],
        ),
    ],
);
const STARTS: S = S::Tagged(
    "state",
    &[("at-first-save", &[]), ("later", &[("basis", TEXT)])],
);
const KINDS: S = S::Word(&["data", "scope", "style", "snapshot", "export"]);
/// ADR-036 §6's withheld line: it stands in for a step, keeping the chain and the count.
const WITHHELD_LINE: S = S::Obj(&[(
    "withheld",
    S::Obj(&[("id", ID), ("parent", S::Or(&S::Null, &ID))]),
)]);

/// Check `v` against `shape`, naming the member's path on a failure.
fn check(v: &Value, path: &str, shape: &S) -> Res<()> {
    let bad = |what: String| Err(malformed(path, what));
    let text = |max| bounded(v, path, max);
    let lower_hex =
        |h: &str, n| h.len() == n && h.bytes().all(|b| matches!(b, b'0'..=b'9' | b'a'..=b'f'));
    match shape {
        S::Null if v.is_null() => Ok(()),
        S::Null => bad("expected null".into()),
        S::Any => Ok(()),
        S::Text(max) if text(*max)?.is_empty() => bad("expected text".into()),
        S::Text(_) => Ok(()),
        S::Hex(prefix, n) => match text(MAX_TEXT)?.strip_prefix(prefix) {
            Some(h) if lower_hex(h, *n) => Ok(()),
            _ => bad(format!(
                "expected `{prefix}` and {n} lowercase hex characters"
            )),
        },
        S::At => {
            let at = text(32)?;
            let mark = |i| match i {
                4 | 7 => Some(b'-'),
                10 => Some(b'T'),
                13 | 16 => Some(b':'),
                19 => Some(b'Z'),
                _ => None,
            };
            let digits = at
                .bytes()
                .enumerate()
                .all(|(i, c)| mark(i).map_or(c.is_ascii_digit(), |m| m == c));
            if at.len() == 20 && digits {
                Ok(())
            } else {
                bad("expected RFC 3339, UTC, whole seconds".into())
            }
        }
        S::Observed => parse_observed(v, path).map(drop),
        S::Entry => Ok(()),
        S::Word(words) => {
            let w = text(MAX_TEXT)?;
            if words.contains(&w) {
                Ok(())
            } else {
                bad(format!("`{w}` is not one of {words:?}"))
            }
        }
        S::Int(lo, hi) => match v.as_u64() {
            Some(n) if (*lo..=*hi).contains(&n) => Ok(()),
            _ => bad(format!("expected an integer from {lo} to {hi}")),
        },
        S::Num(max) => match v.as_f64() {
            Some(n) if (0.0..=*max).contains(&n) => Ok(()),
            _ => bad(format!("expected a number from 0 to {max}")),
        },
        S::State(words) => {
            let o = closed(v, path, &["state", "basis"])?;
            let word = bounded(&o["state"], &join(path, "state"), MAX_TEXT)?;
            if word.is_empty() || !(words.is_empty() || words.contains(&word)) {
                return bad(format!("`{word}` is not a state word here"));
            }
            check(&o["basis"], &join(path, "basis"), &TEXT)
        }
        S::Obj(members) => {
            let keys: Vec<&str> = members.iter().map(|m| m.0).collect();
            let o = closed(v, path, &keys)?;
            members
                .iter()
                .try_for_each(|(k, m)| check(&o[*k], &join(path, k), m))
        }
        S::Tagged(tag, variants) => {
            let w = bounded(&v[*tag], &join(path, tag), MAX_TEXT)?;
            let Some((_, members)) = variants.iter().find(|(name, _)| *name == w) else {
                return Err(malformed(
                    &join(path, tag),
                    format!("`{w}` is not a known {tag}"),
                ));
            };
            let keys: Vec<&str> = std::iter::once(*tag)
                .chain(members.iter().map(|m| m.0))
                .collect();
            let o = closed(v, path, &keys)?;
            members
                .iter()
                .try_for_each(|(k, m)| check(&o[*k], &join(path, k), m))
        }
        S::List(item, max) => {
            let items = v.as_array().filter(|a| a.len() <= *max);
            let items =
                items.ok_or_else(|| malformed(path, format!("expected at most {max} entries")))?;
            items
                .iter()
                .enumerate()
                .try_for_each(|(i, x)| check(x, &format!("{path}[{i}]"), item))
        }
        S::Or(a, b) => check(v, path, a).or_else(|_| check(v, path, b)),
        S::StateOr(_) if v.get("state").is_some() => check(v, path, &S::State(&[])),
        S::StateOr(inner) => check(v, path, inner),
    }
}

/// The longest valid prefix of the history in `dir` (ADR-036 §9 as amended): the lines, from the
/// header on, that end in LF, hold no NUL, parse under §2 and §3, and chain.
pub fn recover(dir: &Path) -> Recovered {
    let mut bytes = Vec::new();
    let file = File::open(dir.join(HISTORY));
    match file.and_then(|f| {
        f.take(MAX_SESSION_HISTORY_BYTES + 1)
            .read_to_end(&mut bytes)
    }) {
        Ok(_) => recover_bytes(&bytes),
        Err(e) => {
            let rule = format!("{HISTORY} could not be read: {e}");
            Recovered {
                header: None,
                lines: Vec::new(),
                failure: Some(Failure { line: 0, rule }),
            }
        }
    }
}

/// Up to `limit` bytes of `file` from its start, read through the handle itself (on Windows a held
/// lock makes a read through any other handle fail), with the handle's position left at its end.
pub(crate) fn read_through(file: &File, limit: u64) -> std::io::Result<Vec<u8>> {
    let mut file = file;
    file.seek(SeekFrom::Start(0))?;
    let mut bytes = Vec::new();
    Read::take(&mut file, limit).read_to_end(&mut bytes)?;
    file.seek(SeekFrom::End(0))?;
    Ok(bytes)
}

/// What [`recover_bytes`] keeps of the first two lines of `file`: the header and the first step.
/// The read is bounded by the two lines' own ceilings and cut after the second LF.
pub(crate) fn recover_head(file: &File) -> std::io::Result<Recovered> {
    let bytes = read_through(
        file,
        (MAX_HEADER_LINE_BYTES + MAX_STEP_LINE_BYTES + 2) as u64,
    )?;
    let mut lfs = bytes.iter().enumerate().filter(|(_, b)| **b == b'\n');
    let end = lfs.nth(1).map_or(bytes.len(), |(i, _)| i + 1);
    Ok(recover_bytes(&bytes[..end]))
}

/// Where a line chains: the header's `actions`, the step ids seen, the last step, and the id the
/// next step's `parent` must be (the last step, or after a restored mark the mark's `to`).
#[derive(Default)]
struct Chain {
    actions: u64,
    seen: Vec<String>,
    last: Option<String>,
    parent: Option<String>,
}

pub(crate) fn recover_bytes(bytes: &[u8]) -> Recovered {
    let mut out = Recovered {
        header: None,
        lines: Vec::new(),
        failure: None,
    };
    let mut chain = Chain::default();
    let mut total = 0u64;
    let mut n = 0;
    for raw in bytes.split_inclusive(|b| *b == b'\n') {
        n += 1;
        total += raw.len() as u64;
        let line = if total > MAX_SESSION_HISTORY_BYTES {
            Err(malformed(
                "$",
                format!("the history passes {MAX_SESSION_HISTORY_BYTES} bytes"),
            ))
        } else {
            read_line(raw, n == 1, &mut chain, &mut out.header)
        };
        match line {
            Ok(line) => out.lines.push(line),
            Err(e) => {
                out.failure = Some(Failure {
                    line: n,
                    rule: e.to_string(),
                });
                return out;
            }
        }
    }
    if n == 0 {
        out.failure = Some(Failure {
            line: 1,
            rule: "the file holds no header line".into(),
        });
    }
    out
}

fn read_line(
    raw: &[u8],
    first: bool,
    chain: &mut Chain,
    header: &mut Option<Header>,
) -> Res<String> {
    let (text, parsed) = framed(raw, first)?;
    let v = strict_json::to_value(&parsed);
    let text_of = |v: &Value| v.as_str().map(str::to_string);
    let key = v
        .as_object()
        .filter(|o| o.len() == 1)
        .and_then(|o| o.keys().next());
    match (first, key.map(String::as_str)) {
        (true, _) => {
            let datasets = check_header(&v)?;
            chain.actions = v["actions"].as_u64().unwrap_or(0);
            *header = Some(Header {
                actions: chain.actions,
                datasets,
            });
        }
        (false, Some("step")) => {
            let step = &v["step"];
            check_step(step, chain.actions)?;
            if text_of(&step["parent"]) != chain.parent {
                let rule = "a step's parent is the id of the step before it or, after a restored mark, the mark's `to`";
                return Err(malformed("$.step.parent", rule));
            }
            chain.last = text_of(&step["id"]);
            chain.seen.extend(chain.last.clone());
            chain.parent = chain.last.clone();
        }
        (false, Some("mark")) => {
            let mark = &v["mark"];
            check(mark, "$.mark", &MARK)?;
            if mark["kind"] == "saved-here" && text_of(&mark["after"]) != chain.last {
                return Err(malformed(
                    "$.mark.after",
                    "`after` is the last step before the mark",
                ));
            } else if mark["kind"] == "restored" {
                let to = text_of(&mark["to"]).unwrap_or_default();
                if !chain.seen.contains(&to) {
                    return Err(malformed(
                        "$.mark.to",
                        "`to` is the id of a step before the mark",
                    ));
                }
                chain.parent = Some(to);
            }
        }
        _ => {
            return Err(malformed(
                "$",
                "a line holds exactly one of `step` or `mark`",
            ))
        }
    }
    in_writers_form(&parsed, text, first)?;
    Ok(text.to_string())
}

/// A line's framing (ADR-036 §9): it ends in LF, is within its ceiling (the header's for the first
/// line, a step's for any other), holds no NUL, is UTF-8 and parses strictly. The session history's
/// reader and the lineage reader both frame a line with this.
fn framed(raw: &[u8], first: bool) -> Result<(&str, Json), Framing> {
    let Some(body) = raw.strip_suffix(b"\n") else {
        return Err(malformed("$", "the line does not end in LF: a torn write").into());
    };
    let ceiling = if first {
        MAX_HEADER_LINE_BYTES
    } else {
        MAX_STEP_LINE_BYTES
    };
    if body.len() > ceiling {
        return Err(Framing::Over(ceiling));
    } else if body.contains(&0) {
        return Err(malformed("$", "the line holds a NUL").into());
    }
    let text = std::str::from_utf8(body).map_err(|_| malformed("$", "the line is not UTF-8"))?;
    let parsed = strict_json::parse(body, &LINE_LIMITS).map_err(|e| malformed(&e.path, e.rule))?;
    Ok((text, parsed))
}

/// Why [`framed`] refused a line: over its ceiling, which the lineage reader names as a bound, or
/// against any other rule.
enum Framing {
    Over(usize),
    Bad(RefParseError),
}

impl From<RefParseError> for Framing {
    fn from(e: RefParseError) -> Self {
        Framing::Bad(e)
    }
}

impl From<Framing> for RefParseError {
    fn from(f: Framing) -> Self {
        match f {
            Framing::Over(ceiling) => malformed("$", format!("the line passes {ceiling} bytes")),
            Framing::Bad(e) => e,
        }
    }
}

/// What a line must also be (ADR-036 §2), checked after its member rules: its members in the
/// order its shape declares, and its text in the writer's own spelling. The reader checks a line
/// with this, and so does the writer before it writes one.
fn in_writers_form(parsed: &Json, text: &str, header: bool) -> Res<()> {
    let is_key = |k: &str| matches!(parsed, Json::Obj(ms) if ms.first().is_some_and(|m| m.0 == k));
    let line = if header {
        &HEADER
    } else if is_key("step") {
        &STEP_LINE
    } else {
        &MARK_LINE
    };
    in_order(parsed, "$", line)?;
    let registered = step_member(parsed, "intent").and_then(|intent| {
        let Json::Str(action) = obj_get(intent, "action")? else {
            return None;
        };
        let (_, _, shape) = REGISTRY.iter().find(|r| r.0 == action.as_str())?;
        Some((obj_get(intent, "params")?, shape))
    });
    if let Some((params, shape)) = registered {
        in_order(params, "$.step.intent.params", shape)?;
    }
    spelled(parsed, text)
}

fn obj_get<'a>(j: &'a Json, key: &str) -> Option<&'a Json> {
    match j {
        Json::Obj(ms) => ms.iter().find(|(k, _)| k == key).map(|(_, v)| v),
        _ => None,
    }
}

fn step_member<'a>(line: &'a Json, key: &str) -> Option<&'a Json> {
    obj_get(obj_get(line, "step")?, key)
}

/// `Err` when an object lists exactly the members its shape declares, in another order. Whether
/// the members are the right ones is `check`'s: this is lenient about every other difference.
fn in_order(j: &Json, path: &str, shape: &S) -> Res<()> {
    let sorted = |keys: &[&str], ms: &[(String, Json)]| {
        let listed: Vec<&str> = ms.iter().map(|(k, _)| k.as_str()).collect();
        let same_set = listed.len() == keys.len() && keys.iter().all(|k| listed.contains(k));
        if same_set && listed != keys {
            let rule = format!(
                "the members are out of the declared order, which is {}",
                keys.join(", ")
            );
            return Err(malformed(path, rule));
        }
        Ok(())
    };
    let each = |ms: &[(String, Json)], members: &[(&str, S)]| {
        let child = |(k, sub): &(&str, S)| {
            let found = ms.iter().find(|(m, _)| m == k);
            found.map_or(Ok(()), |(_, v)| in_order(v, &join(path, k), sub))
        };
        members.iter().try_for_each(child)
    };
    match (shape, j) {
        (S::Obj(members), Json::Obj(ms)) => {
            let keys: Vec<&str> = members.iter().map(|m| m.0).collect();
            sorted(&keys, ms)?;
            each(ms, members)
        }
        (S::Tagged(tag, variants), Json::Obj(ms)) => {
            let word = obj_get(j, tag).and_then(|w| match w {
                Json::Str(w) => Some(w.as_str()),
                _ => None,
            });
            let Some((_, members)) = variants.iter().find(|(name, _)| Some(*name) == word) else {
                return Ok(());
            };
            let keys: Vec<&str> = std::iter::once(*tag)
                .chain(members.iter().map(|m| m.0))
                .collect();
            sorted(&keys, ms)?;
            each(ms, members)
        }
        (S::State(_), Json::Obj(ms)) => sorted(&["state", "basis"], ms),
        (S::List(item, _), Json::Arr(items)) => items
            .iter()
            .enumerate()
            .try_for_each(|(i, x)| in_order(x, &format!("{path}[{i}]"), item)),
        (S::Or(a, b), _) => in_order(j, path, a).and_then(|()| in_order(j, path, b)),
        (S::StateOr(inner), _) => {
            in_order(j, path, &S::State(&[])).and_then(|()| in_order(j, path, inner))
        }
        // Their writers are `observed_json` and `DatasetRef::to_json`: the same members, in the
        // same order, and a named state's basis is free text.
        (S::Observed, _) => {
            let written =
                parse_observed(&strict_json::to_value(j), path).map(|o| observed_json(&o));
            same_members(j, path, written.ok())
        }
        (S::Entry, _) => {
            let written = DatasetRef::parse(&strict_json::to_value(j)).map(|r| r.to_json());
            same_members(j, path, written.ok())
        }
        _ => Ok(()),
    }
}

fn same_members(read: &Json, path: &str, written: Option<Json>) -> Res<()> {
    let Some(at) = written.and_then(|w| strict_json::member_order_difference(read, &w)) else {
        return Ok(());
    };
    let at = format!("{path}{}", at.trim_start_matches('$'));
    Err(malformed(&at, "the members are out of the declared order"))
}

/// The line is the writer's spelling of what it holds. The one opaque slot (ADR-036 §3), the
/// `params` of an action this reader has not registered, is kept as written: the bytes around it
/// are the writer's spelling, and the slot is whatever valid JSON the line holds there.
fn spelled(parsed: &Json, text: &str) -> Res<()> {
    let refuse = |e: StrictError| malformed("$", e.rule);
    let mut plain = parsed.clone();
    let slot = opaque_params(&mut plain);
    let Some(slot) = slot else {
        return strict_json::check_spelling(parsed, text.as_bytes(), Layout::Compact)
            .map_err(refuse);
    };
    let marker = "\u{1}opaque\u{1}";
    *slot = Json::str(marker);
    let spelled = strict_json::spelling(&plain, Layout::Compact).map_err(refuse)?;
    let token = to_canonical_string(&Json::str(marker)).unwrap_or_default();
    let (head, tail) = match spelled.split_once(&token) {
        Some(parts) if spelled.matches(&token).count() == 1 => parts,
        _ => {
            return Err(malformed(
                "$",
                "the line cannot be checked around its opaque slot",
            ))
        }
    };
    let around =
        text.len() >= head.len() + tail.len() && text.starts_with(head) && text.ends_with(tail);
    if around {
        Ok(())
    } else {
        Err(malformed(
            "$",
            "the bytes around the opaque slot are not the writer's spelling",
        ))
    }
}

/// The `params` of a step whose action this reader has not registered.
fn opaque_params(line: &mut Json) -> Option<&mut Json> {
    let Json::Obj(top) = line else { return None };
    let Json::Obj(step) = &mut top.iter_mut().find(|(k, _)| k == "step")?.1 else {
        return None;
    };
    let Json::Obj(intent) = &mut step.iter_mut().find(|(k, _)| k == "intent")?.1 else {
        return None;
    };
    let known = intent.iter().any(|(k, v)| {
        k == "action" && matches!(v, Json::Str(a) if REGISTRY.iter().any(|r| r.0 == a))
    });
    if known {
        return None;
    }
    intent
        .iter_mut()
        .find(|(k, _)| k == "params")
        .map(|(_, v)| v)
}

/// The header's member rules (ADR-036 §6): the closed shape, then each dataset entry as
/// `DatasetRef::parse` reads it. The reader checks a header with this, and so does the writer
/// before it writes one.
fn check_header(v: &Value) -> Res<Vec<DatasetRef>> {
    check(v, "$", &HEADER)?;
    dataset_entries(v)
}

/// A header's dataset entries, each as `DatasetRef::parse` reads it: the session history's header
/// and a lineage header both read theirs with this.
fn dataset_entries(v: &Value) -> Res<Vec<DatasetRef>> {
    let items = v["datasets"].as_array().filter(|a| !a.is_empty());
    let items = items.ok_or_else(|| malformed("$.datasets", "expected one to eight entries"))?;
    items.iter().map(DatasetRef::parse).collect()
}

/// A step's member rules (ADR-036 §6): the closed shape, then its intent against the registry. The
/// reader checks a step with this, and so does the writer before it writes one.
fn check_step(step: &Value, actions: u64) -> Res<()> {
    check(step, "$.step", &STEP)?;
    check_intent(
        &step["intent"],
        step["kind"].as_str().unwrap_or(""),
        actions,
    )
}

/// A registered action's `params` are checked in full, and its `kind` against the registry. An
/// action this reader has not registered is accepted only in a file whose `actions` is greater than
/// the reader's own, validated outside its `params`, which are kept as written: ADR-036 §3's one
/// opaque slot.
fn check_intent(intent: &Value, kind: &str, actions: u64) -> Res<()> {
    let action = intent["action"].as_str().unwrap_or("");
    match REGISTRY.iter().find(|(name, ..)| *name == action) {
        Some((_, k, params)) if *k == kind => check(&intent["params"], "$.step.intent.params", params),
        Some((_, k, _)) => Err(malformed("$.step.kind", format!("`{action}` is a `{k}` step"))),
        None if actions > ACTIONS => Ok(()),
        None => Err(malformed(
            "$.step.intent.action",
            format!("`{action}` is not registered, and `actions` {actions} is not greater than {ACTIONS}"),
        )),
    }
}

// ---------------------------------------------------------------------------------------------
// The lineage reader
// ---------------------------------------------------------------------------------------------

/// A lineage file's bound (ADR-036 Amendment 1 item 6; the 1c form's Amendment 1 item 5, C1).
const MAX_LINEAGE_FILE_BYTES: u64 = 33_554_432;

/// What [`read_lineage`] found: a fact for each file, and the project's lineage (its lines as
/// written, without their LF) when a file is the one the project file records. `previous_file`
/// is `None` when the previous lineage file was not looked at.
///
/// A producer ahead of its consumer, pre-committed (ADV-2026-11-16-10 R2; the 1c form's
/// Amendment 31 item 6): its consumer is P3a's `Projects::open_project`, step 6.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct LineageRead {
    pub folder_file: FolderLineage,
    pub previous_file: Option<PreviousLineage>,
    pub lineage: Option<Vec<String>>,
}

/// The lineage file in the project folder. Consumer: P3a's `Projects::open_project`, step 6
/// (the 1c form's Amendment 31 item 6).
#[derive(Clone, Debug, PartialEq, Eq)]
pub enum FolderLineage {
    Absent,
    /// The project file records no lineage; the file was not read.
    NotRead,
    Recorded,
    /// Its first lines are the recorded lineage, and valid lines follow them.
    RecordedWithLinesAfter,
    NotTheRecordedOne,
    Refused(LineageRefused),
}

/// The previous lineage file kept on this machine. Consumer: P3a's `Projects::open_project`,
/// step 6 (the 1c form's Amendment 31 item 6).
#[derive(Clone, Debug, PartialEq, Eq)]
pub enum PreviousLineage {
    Absent,
    Used,
    NotTheRecordedOne,
    Refused(LineageRefused),
}

/// Why a lineage file was refused whole: no line of it is used, and it is left as it was.
/// Consumer: P3a's `Projects::open_project`, step 6 (the 1c form's Amendment 31 item 6).
#[derive(Clone, Debug, PartialEq, Eq)]
pub enum LineageRefused {
    /// Over the file's bound when `line` is `None`, else over that line's ceiling.
    OverBound { line: Option<usize>, limit: u64 },
    /// Against another rule, at the 1-based `line`.
    Damaged { line: usize, rule: String },
    /// The file could not be opened or read; `reason` is the operating system's error, as text.
    Unreadable { reason: String },
    /// A link is at the file's name; it is not followed.
    ThroughLink,
}

impl std::fmt::Display for LineageRefused {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            Self::OverBound { line: None, limit } => write!(f, "it passes {limit} bytes"),
            Self::OverBound {
                line: Some(n),
                limit,
            } => write!(f, "its line {n} passes {limit} bytes"),
            Self::Damaged { line, rule } => write!(f, "its line {line} fails a rule: {rule}"),
            Self::Unreadable { reason } => write!(f, "it could not be read: {reason}"),
            Self::ThroughLink => write!(f, "it is a link, which is not followed"),
        }
    }
}

impl std::fmt::Display for FolderLineage {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        let fact = match self {
            Self::Absent => "the project folder holds no lineage file",
            Self::NotRead => "the folder's lineage file is from a different save, since the project file records no lineage; it was not read",
            Self::Recorded => "the folder's lineage file is the one the project file records",
            Self::RecordedWithLinesAfter => "the folder's lineage file holds lines after the save the project file records; they were not read as the project's",
            Self::NotTheRecordedOne => "the folder's lineage file is not the one the project file records",
            Self::Refused(why) => return write!(f, "the folder's lineage file is refused: {why}"),
        };
        f.write_str(fact)
    }
}

impl std::fmt::Display for PreviousLineage {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        let fact = match self {
            Self::Absent => "no previous lineage file is kept for the project on this machine",
            Self::Used => "the previous lineage file kept on this machine is the one the project file records",
            Self::NotTheRecordedOne => "the previous lineage file kept on this machine is not the one the project file records",
            Self::Refused(why) => return write!(f, "the previous lineage file kept on this machine is refused: {why}"),
        };
        f.write_str(fact)
    }
}

/// The lineage that the project file's `member` records (ADR-036 Amendment 1 item 2): the
/// folder's lineage file `folder_file` first, then `previous_file`, the previous lineage file
/// kept on this machine. Each is checked whole before any of it is used ([`lineage_file`]). Each
/// is opened read only and closed before this returns; no file is written, truncated, renamed or
/// locked. For a `not-kept` member only the folder file's presence is asked, by its metadata;
/// it is not read.
///
/// A producer ahead of its consumer, pre-committed (ADV-2026-11-16-10 R2; the 1c form's
/// Amendment 31 item 6): its consumer is P3a's `Projects::open_project`, step 6.
pub fn read_lineage(folder_file: &Path, previous_file: &Path, member: &Lineage) -> LineageRead {
    let read = |folder_file, previous_file, lineage| LineageRead {
        folder_file,
        previous_file,
        lineage,
    };
    let Lineage::Kept { sha256, steps } = member else {
        let absent = matches!(std::fs::symlink_metadata(folder_file), Err(e) if e.kind() == ErrorKind::NotFound);
        let fact = if absent {
            FolderLineage::Absent
        } else {
            FolderLineage::NotRead
        };
        return read(fact, None, None);
    };
    // The header and the member's `steps` step and withheld lines, each hashed with its LF.
    let count = usize::try_from(*steps).ok().and_then(|n| n.checked_add(1));
    let is_member = |lines: &[String]| {
        let bytes: Vec<u8> = lines.iter().flat_map(|l| l.bytes().chain(*b"\n")).collect();
        sha256_hex(&bytes) == *sha256
    };
    let folder = match lineage_file(folder_file) {
        Ok(None) => FolderLineage::Absent,
        Err(refused) => FolderLineage::Refused(refused),
        Ok(Some(mut lines)) => match count.filter(|n| *n <= lines.len()) {
            Some(n) if is_member(&lines[..n]) => {
                let fact = if lines.len() > n {
                    FolderLineage::RecordedWithLinesAfter
                } else {
                    FolderLineage::Recorded
                };
                lines.truncate(n);
                return read(fact, None, Some(lines));
            }
            _ => FolderLineage::NotTheRecordedOne,
        },
    };
    let previous = match lineage_file(previous_file) {
        Ok(None) => PreviousLineage::Absent,
        Err(refused) => PreviousLineage::Refused(refused),
        Ok(Some(lines)) if Some(lines.len()) == count && is_member(&lines) => {
            return read(folder, Some(PreviousLineage::Used), Some(lines));
        }
        Ok(Some(_)) => PreviousLineage::NotTheRecordedOne,
    };
    read(folder, Some(previous), None)
}

/// One lineage file checked whole (ADR-036 §8; Amendment 1 items 2 and 6): `None` when it is
/// absent, else its lines. A link at `path` is refused before any open, by the link test of
/// [`crate::project::resolver::check_inside`]. Its size is checked by metadata before the bounded
/// read, and every line is framed and read in its shape and chain; the first failure refuses the
/// whole file.
fn lineage_file(path: &Path) -> Result<Option<Vec<String>>, LineageRefused> {
    let unreadable = |e: std::io::Error| LineageRefused::Unreadable {
        reason: e.to_string(),
    };
    if std::fs::symlink_metadata(path).is_ok_and(|m| m.is_symlink()) {
        return Err(LineageRefused::ThroughLink);
    }
    let file = match File::open(path) {
        Err(e) if e.kind() == ErrorKind::NotFound => return Ok(None),
        file => file.map_err(unreadable)?,
    };
    let over = |n: u64| n > MAX_LINEAGE_FILE_BYTES;
    let whole = LineageRefused::OverBound {
        line: None,
        limit: MAX_LINEAGE_FILE_BYTES,
    };
    if over(file.metadata().map_err(unreadable)?.len()) {
        return Err(whole);
    }
    let mut bytes = Vec::new();
    let read = file
        .take(MAX_LINEAGE_FILE_BYTES + 1)
        .read_to_end(&mut bytes);
    read.map_err(unreadable)?;
    if over(bytes.len() as u64) {
        return Err(whole);
    }
    let mut chain = Chain::default();
    let mut lines = Vec::new();
    for (i, raw) in bytes.split_inclusive(|b| *b == b'\n').enumerate() {
        let damaged = |e: RefParseError| LineageRefused::Damaged {
            line: i + 1,
            rule: e.to_string(),
        };
        let line = match framed(raw, i == 0) {
            Err(Framing::Over(limit)) => Err(LineageRefused::OverBound {
                line: Some(i + 1),
                limit: limit as u64,
            }),
            Err(Framing::Bad(e)) => Err(damaged(e)),
            Ok((text, parsed)) => lineage_line(&parsed, text, i == 0, &mut chain)
                .map(|()| text)
                .map_err(damaged),
        };
        lines.push(line?.to_string());
    }
    if lines.is_empty() {
        let rule = "the file holds no header line".to_string();
        return Err(LineageRefused::Damaged { line: 1, rule });
    }
    Ok(Some(lines))
}

/// One line of a lineage file in its shape (ADR-036 §6) and in the writer's form: the first a
/// lineage header; every later one a step or a withheld line whose `parent` is the id of the line
/// before it, or `null` for the first. A mark line is refused: marks are in the session history
/// only.
fn lineage_line(parsed: &Json, text: &str, first: bool, chain: &mut Chain) -> Res<()> {
    let v = strict_json::to_value(parsed);
    let key = v.as_object().filter(|o| o.len() == 1);
    let (line, path) = match (first, key.and_then(|o| o.keys().next()).map(String::as_str)) {
        (true, _) => {
            check(&v, "$", &LINEAGE_HEADER)?;
            dataset_entries(&v)?;
            chain.actions = v["actions"].as_u64().unwrap_or(0);
            return in_order(parsed, "$", &LINEAGE_HEADER).and_then(|()| spelled(parsed, text));
        }
        (false, Some("step")) => {
            check_step(&v["step"], chain.actions)?;
            in_writers_form(parsed, text, false)?;
            (&v["step"], "$.step.parent")
        }
        (false, Some("withheld")) => {
            check(&v, "$", &WITHHELD_LINE)?;
            in_order(parsed, "$", &WITHHELD_LINE).and_then(|()| spelled(parsed, text))?;
            (&v["withheld"], "$.withheld.parent")
        }
        (false, Some("mark")) => {
            return Err(malformed(
                "$.mark",
                "a mark line is in a session history only",
            ))
        }
        _ => {
            let rule = "a line holds exactly one of `step` or `withheld`";
            return Err(malformed("$", rule));
        }
    };
    let id = |v: &Value| v.as_str().map(str::to_string);
    if id(&line["parent"]) != chain.parent {
        return Err(malformed(
            path,
            "a line's parent is the id of the line before it",
        ));
    }
    chain.parent = id(&line["id"]);
    Ok(())
}

#[cfg(test)]
mod tests {
    use spatial_engine::crs::MAX_CRS_DEFINITION_BYTES;

    use super::*;

    const URI: &str = "spatial://dataset/ref/0123456789abcdef0123456789abcdef";
    const HASH: &str = "abababababababababababababababababababababababababababababababab";
    const OBSERVED: &str = r#"{"byte_size":27132,"modified_ns":"1700000000000000000","footer_length":11806,"footer_sha256":"abababababababababababababababababababababababababababababababab"}"#;
    const FILTER: &str = r#"{"action":"filter.apply","params":{"filter":{"predicate":"zone = 'civic'","dialect":"duckdb-expr/0"}}}"#;
    const OPACITY: &str =
        r#"{"action":"style.set","params":{"property":"fillOpacity","value":0.5}}"#;
    const COLOUR: &str =
        r##"{"action":"style.set","params":{"property":"fillColor","value":"#4285f4"}}"##;

    fn header(actions: u64) -> String {
        let project = r#"{"state":"not-yet-saved","basis":"b"}"#;
        let entry = format!(
            r#"{{"resource":{{"logical_uri":"{URI}","content_hash":{{"state":"not-taken","basis":"b"}},"source_revision":{{"state":"none-pinned","basis":"b"}},"locators":[{{"kind":"machine-recorded","at":"{URI}"}}],"cache_status":"linked","portability_policy":"linked-live-file"}},"observed":{OBSERVED},"admission":{{"crs_assertion":null,"identity":null}}}}"#
        );
        format!(
            r#"{{"format":"spatial-steps","version":1,"purpose":"session-history","project":{project},"actions":{actions},"datasets":[{entry}],"lineage":null}}"#
        )
    }

    fn sid(n: u8) -> String {
        format!("step_{n:032x}")
    }

    /// A step line; `crs` is the JSON text of its `dependencies.crs`.
    fn step(n: u8, parent: Option<u8>, kind: &str, intent: &str, crs: &str) -> String {
        let parent = parent.map_or("null".to_string(), |p| format!("\"{}\"", sid(p)));
        let deps = format!(
            r#"{{"fields":[{{"name":"zone","type":"Utf8"}}],"crs":{crs},"geometry_types":["Polygon"]}}"#
        );
        format!(
            r#"{{"step":{{"id":"{}","parent":{parent},"at":"2026-10-14T10:00:00Z","kind":"{kind}","effect":{{"class":"workspace-mutation"}},"actor":{{"kind":"user"}},"intent":{intent},"dependencies":{deps},"data":{{"dataset":"{URI}","identity":{{"observed":{OBSERVED}}}}},"scope":{{"kind":"layer"}},"links":[]}}}}"#,
            sid(n)
        )
    }

    fn crs(provenance: &str, definition: &str) -> String {
        format!(
            r#"{{"identifier":"EPSG:2056","provenance":"{provenance}","definition":{definition}}}"#
        )
    }

    fn sound() -> String {
        crs("crs:declared", &format!("\"sha256:{HASH}\""))
    }

    fn mark(kind: &str, key: &str, step: u8) -> String {
        format!(
            r#"{{"mark":{{"kind":"{kind}","{key}":"{}","at":"2026-10-14T10:00:05Z"}}}}"#,
            sid(step)
        )
    }

    /// H1: a filter step, two style steps, a `restored` mark, and a step after it.
    fn h1() -> Vec<String> {
        vec![
            header(2),
            step(1, None, "data", FILTER, &sound()),
            step(2, Some(1), "style", OPACITY, &sound()),
            step(3, Some(2), "style", COLOUR, &sound()),
            mark("restored", "to", 1),
            step(4, Some(1), "data", FILTER, &sound()),
        ]
    }

    type Fault = fn(&str) -> String;

    fn bytes(lines: &[String]) -> Vec<u8> {
        lines.iter().flat_map(|l| l.bytes().chain(*b"\n")).collect()
    }

    fn failure(lines: &[String]) -> Option<(usize, String)> {
        recover_bytes(&bytes(lines))
            .failure
            .map(|f| (f.line, f.rule))
    }

    /// U1. Mutation: recovery keeps every complete line (the rule block A replaces). Expected
    /// failure: this test fails at the first broken line, which is kept.
    #[test]
    fn recovery_keeps_the_longest_valid_prefix_and_names_the_first_failing_line() {
        let lines = h1();
        let whole = recover_bytes(&bytes(&lines));
        assert!(whole.failure.is_none(), "{:?}", whole.failure);
        assert_eq!(whole.lines, lines);
        assert_eq!(
            whole.header.map(|h| (h.actions, h.datasets.len())),
            Some((2, 1))
        );
        let faults: [(&str, Fault); 4] = [
            ("not JSON", |_| "{".to_string()),
            ("a NUL", |l| format!("{l}\0")),
            ("a duplicate key", |l| {
                l.replacen(":{", ":{\"x\":1,\"x\":2,", 1)
            }),
            ("an unknown key", |l| l.replacen(":{", ":{\"x\":1,", 1)),
        ];
        for k in 1..=lines.len() {
            for (what, fault) in faults {
                let mut broken = lines.clone();
                broken[k - 1] = fault(&lines[k - 1]);
                let got = recover_bytes(&bytes(&broken));
                assert_eq!(
                    got.lines,
                    lines[..k - 1],
                    "{what} at line {k}: nothing after it is kept"
                );
                assert_eq!(got.failure.map(|f| f.line), Some(k), "{what} at line {k}");
                assert_eq!(got.header.is_some(), k > 1);
            }
        }
        let mut broken = lines.clone();
        broken[2] = step(2, Some(9), "style", OPACITY, &sound());
        let (at, rule) = failure(&broken).unwrap();
        assert_eq!((at, rule.contains("parent")), (3, true), "{rule}");
    }

    /// U2. Mutation: a step's `parent` must equal the previous step's id. Expected failure: this
    /// test fails at the first assertion, the step after the mark.
    #[test]
    fn the_chain_follows_restored_marks() {
        assert_eq!(failure(&h1()), None);
        let mut lines = h1();
        lines[5] = step(4, Some(3), "data", FILTER, &sound());
        assert_eq!(
            failure(&lines).map(|f| f.0),
            Some(6),
            "the mark moved the parent to its `to`"
        );
        let mut lines = h1();
        lines[4] = mark("restored", "to", 9);
        assert!(failure(&lines).unwrap().1.contains("$.mark.to"));
        let mut lines = h1();
        lines.insert(4, mark("saved-here", "after", 2));
        assert!(
            failure(&lines).unwrap().1.contains("$.mark.after"),
            "not the last step"
        );
        let mut lines = h1();
        lines.insert(4, mark("saved-here", "after", 3));
        assert_eq!(failure(&lines), None);
    }

    /// U3. Mutation: a final line without LF is kept if it parses. Expected failure: this test
    /// fails at the cut that drops only the last LF.
    #[test]
    fn every_truncation_of_a_valid_history_recovers_a_prefix_and_never_a_line_past_the_cut() {
        let lines = h1();
        let all = bytes(&lines);
        let ends: Vec<usize> = (0..all.len())
            .filter(|i| all[*i] == b'\n')
            .map(|i| i + 1)
            .collect();
        for cut in 0..=all.len() {
            let got = recover_bytes(&all[..cut]);
            let whole = ends.iter().filter(|e| **e <= cut).count();
            assert_eq!(got.lines, lines[..whole], "cut at {cut}");
            let clean = cut > 0 && (cut == all.len() || ends.contains(&cut));
            assert_eq!(
                got.failure.map(|f| f.line),
                (!clean).then_some(whole + 1),
                "cut at {cut}"
            );
        }
    }

    /// U4. Mutation: the line is written back from the parsed value. Expected failure: this test
    /// fails at the byte comparison, since the params below are not in canonical spelling.
    #[test]
    fn an_unregistered_action_under_a_newer_actions_value_is_kept_byte_for_byte_and_refused_otherwise(
    ) {
        let opaque = r#"{ "order" : [2, 1.50, 2e3], "z" : {"n":null} }"#;
        let intent = format!(r#"{{"action":"layer.reorder","params":{opaque}}}"#);
        let line = step(2, Some(1), "data", &intent, &sound());
        let history = |actions| {
            vec![
                header(actions),
                step(1, None, "data", FILTER, &sound()),
                line.clone(),
            ]
        };
        let newer = recover_bytes(&bytes(&history(3)));
        assert!(newer.failure.is_none(), "{:?}", newer.failure);
        assert_eq!(newer.lines[2], line);
        let (at, rule) = failure(&history(2)).unwrap();
        assert_eq!((at, rule.contains("not registered")), (3, true), "{rule}");
    }

    fn history<W: Write>(out: W) -> History<W> {
        History::new(out, |_| Ok(()))
    }

    /// U5. Mutation: the history-ceiling check removed. Expected failure: this test fails at the
    /// third step, which is written.
    #[test]
    fn a_step_over_a_line_or_history_ceiling_is_refused_and_nothing_is_written() {
        let mut h = history(Vec::<u8>::new());
        h.ceilings = [50, 80, 100];
        let step = "x".repeat(40);
        h.append(&step, false).unwrap();
        let e = h.append(&"y".repeat(51), false).unwrap_err();
        let saw_limit = (e.fields["saw"].as_str(), e.fields["limit"].as_str());
        assert_eq!(
            (e.code.as_str(), saw_limit),
            ("skp.step_line_over_ceiling", ("51", "50"))
        );
        assert_eq!(
            h.append(&"h".repeat(81), true).unwrap_err().code,
            "skp.session_history_unwritable"
        );
        h.append(&step, false).unwrap();
        let before = h.out.clone();
        assert_eq!(
            h.append(&step, false).unwrap_err().code,
            "skp.session_history_full"
        );
        assert_eq!(h.out, before, "a refused step writes nothing");
        h.append("z", false).unwrap();
    }

    /// A sink whose write, or whose flush, can be made to fail.
    struct Flaky(bool, bool, Vec<u8>);

    impl Write for Flaky {
        fn write(&mut self, b: &[u8]) -> std::io::Result<usize> {
            if self.0 {
                return Err(std::io::Error::other("the disk is full"));
            }
            self.2.extend_from_slice(b);
            Ok(b.len())
        }
        fn flush(&mut self) -> std::io::Result<()> {
            Ok(())
        }
    }

    /// U6. Mutation: the stop flag is not set. Expected failure: this test fails at the step after
    /// the failed one, which is written.
    #[test]
    fn after_a_failed_write_the_history_takes_no_later_step() {
        let sync: fn(&mut Flaky) -> std::io::Result<()> = |f| {
            if f.1 {
                Err(std::io::Error::other("the flush failed"))
            } else {
                Ok(())
            }
        };
        for (fail_write, fail_sync) in [(true, false), (false, true)] {
            let mut h = History::new(Flaky(false, false, Vec::new()), sync);
            h.append("one", false).unwrap();
            (h.out.0, h.out.1) = (fail_write, fail_sync);
            assert_eq!(
                h.append("two", false).unwrap_err().code,
                "skp.session_history_unwritable"
            );
            (h.out.0, h.out.1) = (false, false);
            let seen = h.out.2.clone();
            assert_eq!(
                h.append("three", false).unwrap_err().code,
                "skp.session_history_stopped"
            );
            assert_eq!(h.out.2, seen, "nothing is written after the stop");
        }
    }

    /// U7. Control characters escape to six bytes, the worst under ADR-036 §2's canonical text.
    /// Bounded here by the engine's own ceilings (a predicate, a CRS definition) and, where none is
    /// declared (a CRS identifier, a column name, a geometry type), by the reader's 4,096 bytes
    /// each: a longer member is refused by name before it is written, because the writer checks
    /// each line against the reader's rules (`reader_accepts`; the integration tests
    /// `a_step_member_past_a_reader_bound_is_refused_by_name_and_the_line_is_not_written` and
    /// `a_header_member_past_a_reader_bound_is_refused_by_name_and_no_record_is_made`). A line
    /// whose members are each within the reader's bounds and which still passes the line ceiling is
    /// refused `skp.step_line_over_ceiling`. Mutation: `MAX_STEP_LINE_BYTES` set below the computed
    /// worst case. Expected failure: this test fails at the step line's assertion.
    #[test]
    fn the_worst_case_header_and_step_lines_fit_their_ceilings() {
        let ctrl = |n: usize| "\u{1}".repeat(n);
        let column = Json::obj([
            ("name", Json::str(ctrl(1))),
            ("type", Json::str("x".repeat(64))),
        ]);
        let crs = Json::obj([
            ("identifier", Json::str(ctrl(MAX_TEXT))),
            ("provenance", Json::str("crs:format-default")),
            ("definition", Json::str(format!("sha256:{HASH}"))),
        ]);
        let types = Json::Arr(vec![Json::str(ctrl(MAX_TEXT))]);
        let fields = Json::Arr(vec![column; MAX_PREDICATE_BYTES / 4]);
        let deps = Json::obj([("fields", fields), ("crs", crs), ("geometry_types", types)]);
        let predicate = Json::str(ctrl(MAX_PREDICATE_BYTES));
        let filter = Json::obj([
            ("predicate", predicate),
            ("dialect", Json::str("duckdb-expr/0")),
        ]);
        let params = Json::obj([("filter", filter)]);
        let intent = Json::obj([("action", Json::str("filter.apply")), ("params", params)]);
        let data = Json::obj([("dataset", Json::str(URI)), ("identity", Json::Null)]);
        let step = step_object(
            &sid(1),
            Some(&sid(1)),
            "2026-10-14T10:00:00Z",
            "data",
            intent,
            deps,
            data,
        );
        let step = canonical(&Json::obj([("step", step)])).unwrap();
        assert!(
            step.len() <= MAX_STEP_LINE_BYTES,
            "a step line of {} bytes",
            step.len()
        );

        let long = |n: usize| Value::String(ctrl(n));
        let claims = serde_json::json!({
            "crs_assertion": {"identifier": long(MAX_TEXT), "definition_json": long(MAX_CRS_DEFINITION_BYTES)},
            "identity": {"column": long(MAX_TEXT)}
        });
        let mut entry: Value = serde_json::from_str(&header(2)).unwrap();
        entry = entry["datasets"][0].clone();
        entry["admission"] = claims;
        let header = canonical(&header_object(
            DatasetRef::parse(&entry).unwrap().to_json(),
            None,
        ))
        .unwrap();
        assert!(
            header.len() <= MAX_HEADER_LINE_BYTES,
            "a header line of {} bytes",
            header.len()
        );
    }

    /// U8. Mutation: the reader's word check on `provenance` removed. Expected failure: this test
    /// fails at the first word outside the three.
    #[test]
    fn recover_refuses_a_crs_provenance_outside_the_three_classes() {
        let with = |p: &str| {
            failure(&[
                header(2),
                step(
                    1,
                    None,
                    "data",
                    FILTER,
                    &crs(p, &format!("\"sha256:{HASH}\"")),
                ),
            ])
        };
        for ok in ["crs:declared", "crs:asserted", "crs:format-default"] {
            assert_eq!(with(ok), None, "{ok}");
        }
        for bad in [
            "file",
            "caller_asserted",
            "format-rule",
            "crs:other",
            "not-established",
            "",
        ] {
            let (at, rule) = with(bad).unwrap_or_default();
            assert_eq!(
                (at, rule.contains("crs.provenance")),
                (2, true),
                "{bad:?}: {rule}"
            );
        }
    }

    /// U9. Mutation: the reader accepts any string for `definition`. Expected failure: this test
    /// fails at the first string that is not a hash.
    #[test]
    fn recover_refuses_a_definition_that_is_neither_a_sha256_nor_none_admitted() {
        let with = |d: &str| {
            failure(&[
                header(2),
                step(1, None, "data", FILTER, &crs("crs:declared", d)),
            ])
        };
        let none = r#"{"state":"none-admitted","basis":"b"}"#;
        for ok in [format!("\"sha256:{HASH}\""), none.to_string()] {
            assert_eq!(with(&ok), None, "{ok}");
        }
        let upper = format!("\"sha256:{}\"", HASH.to_uppercase());
        for bad in [
            "\"abc\"",
            &upper,
            "\"sha256:\"",
            "null",
            r#"{"state":"empty","basis":"b"}"#,
        ] {
            let (at, rule) = with(bad).unwrap_or_default();
            assert_eq!(
                (at, rule.contains("crs.definition")),
                (2, true),
                "{bad}: {rule}"
            );
        }
    }

    /// OPEN-19 (A): a line is read by the strict reader. Its members must be in the order its shape
    /// declares and its text in the writer's own spelling, but for the one opaque slot, which is
    /// kept as written (ADR-036 §2, §3). Mutation: the call of `in_writers_form` in `read_line`
    /// removed. Expected failure: this test fails at the first fault, which is kept.
    #[test]
    fn recover_refuses_a_line_out_of_declared_order_or_off_canonical_spelling() {
        let lines = h1();
        let faults = [
            (
                "a header member out of order",
                0,
                r#""version":1,"purpose":"session-history""#,
                r#""purpose":"session-history","version":1"#,
            ),
            (
                "a dataset entry out of order",
                0,
                r#""cache_status":"linked","portability_policy":"linked-live-file""#,
                r#""portability_policy":"linked-live-file","cache_status":"linked""#,
            ),
            (
                "a step member out of order",
                1,
                r#""at":"2026-10-14T10:00:00Z","kind":"data""#,
                r#""kind":"data","at":"2026-10-14T10:00:00Z""#,
            ),
            (
                "a registered action's params out of order",
                1,
                r#""predicate":"zone = 'civic'","dialect":"duckdb-expr/0""#,
                r#""dialect":"duckdb-expr/0","predicate":"zone = 'civic'""#,
            ),
            (
                "a space after a colon",
                1,
                r#""parent":null"#,
                r#""parent": null"#,
            ),
            (
                "a number not in canonical spelling",
                2,
                r#""value":0.5"#,
                r#""value":0.50"#,
            ),
        ];
        for (what, at, from, to) in faults {
            assert!(lines[at].contains(from), "{what}: the fault applies");
            let mut broken = lines.clone();
            broken[at] = lines[at].replacen(from, to, 1);
            let (line, rule) = failure(&broken).unwrap_or_else(|| panic!("{what} is kept"));
            assert_eq!(line, at + 1, "{what}: {rule}");
        }

        // The opaque slot is kept as written, and what surrounds it is checked.
        let intent = r#"{"action":"layer.reorder","params":{ "order" : [2, 1.50] }}"#;
        let opaque = step(2, Some(1), "data", intent, &sound());
        let history = |line: String| vec![header(3), lines[1].clone(), line];
        assert_eq!(failure(&history(opaque.clone())), None);
        let spaced = opaque.replacen(r#""parent":"#, r#""parent": "#, 1);
        assert_eq!(failure(&history(spaced)).map(|f| f.0), Some(3));
    }

    const FILL_MATCH: &str = r##"{"action":"style.set","params":{"property":"fillColor","value":{"match":{"column":"zone","cases":[{"when":"civic","then":"#4285f4"},{"when":"park","then":"#0f9d58"}],"on_null":"#cccccc","on_unmatched":"#999999"}}}}"##;

    /// U-W1. Mutation: the registry admits the match on every `style.set` property. Expected
    /// failure: this test fails at the first property other than `fillColor`, which is kept.
    #[test]
    fn the_history_reader_admits_a_fill_color_match_and_refuses_one_on_another_property() {
        let one = |intent: &str| vec![header(2), step(1, None, "style", intent, &sound())];
        assert_eq!(failure(&one(FILL_MATCH)), None);
        for property in ["outlineColor", "fillOpacity", "outlineWidth"] {
            let swapped = FILL_MATCH.replacen("fillColor", property, 1);
            let got = failure(&one(&swapped));
            let (at, rule) = got.unwrap_or_else(|| panic!("{property} is given a match"));
            assert_eq!(at, 2, "{property}: {rule}");
        }
        // What is inside a match is held as strictly as the rest of the line.
        let cases = r##"[{"when":"civic","then":"#4285f4"},{"when":"park","then":"#0f9d58"}]"##;
        let many: Vec<String> = (0..=MAX_MATCH_CASES)
            .map(|i| format!(r##"{{"when":"w{i}","then":"#4285f4"}}"##))
            .collect();
        let too_many = format!("[{}]", many.join(","));
        let faults = [
            ("an uppercase colour", "#0f9d58", "#0F9D58"),
            (
                "a member the shape lacks",
                r#""on_null""#,
                r#""x":1,"on_null""#,
            ),
            ("a missing member", r##""on_null":"#cccccc","##, ""),
            ("a case with no `then`", r##","then":"#0f9d58""##, ""),
            (
                "a name that is not text",
                r#""column":"zone""#,
                r#""column":7"#,
            ),
            ("a colour that is not a colour", "#999999", "grey"),
            ("one case too many", cases, too_many.as_str()),
        ];
        for (what, from, to) in faults {
            assert!(FILL_MATCH.contains(from), "{what}: the fault applies");
            let broken = FILL_MATCH.replacen(from, to, 1);
            let (at, rule) = failure(&one(&broken)).unwrap_or_else(|| panic!("{what} is kept"));
            assert_eq!(at, 2, "{what}: {rule}");
        }
        // The largest match the shape admits is kept.
        let full: Vec<String> = many[..MAX_MATCH_CASES].to_vec();
        let at_ceiling = FILL_MATCH.replacen(cases, &format!("[{}]", full.join(",")), 1);
        assert_eq!(failure(&one(&at_ceiling)), None);
    }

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

    /// Removes a folder when dropped, so that a failed assertion leaves none behind.
    struct Scratch(PathBuf);

    impl Drop for Scratch {
        fn drop(&mut self) {
            drop(std::fs::remove_dir_all(&self.0));
        }
    }

    /// **K-C8** (the recovery offer's form §2.5 and §4): the record's `locations.json` is written
    /// by the store's writer, so a path the store's reader would refuse is never written as it was
    /// given. The dataset is opened by a path relative to the test's working folder, which is what
    /// the inline writer wrote as it was; the record's file must read back through
    /// `store::read_locations` and name the absolute path.
    ///
    /// Mutation: the inline lossy writer restored, inside the writer's body. Expected failure:
    /// this test, at the read of `locations.json`.
    #[test]
    fn the_records_locations_writer_refuses_a_path_the_store_cannot_hold() {
        use spatial_skp::v0::{OpenDatasetRequest, SKP_VERSION};
        let relative = PathBuf::from("spatial-ide-session-history-unit-k-c8");
        let _ = std::fs::remove_dir_all(&relative);
        std::fs::create_dir_all(&relative).expect("the data folder");
        let _data = Scratch(relative.clone());
        let store = std::env::temp_dir()
            .join("spatial-ide-session-history-unit")
            .join("k-c8");
        let _ = std::fs::remove_dir_all(&store);
        let _store = Scratch(store.clone());
        let spec = spatial_engine::fixture::FixtureSpec {
            features: 50,
            avg_vertices: 8,
            ..Default::default()
        };
        let at = relative.join("parcels.parquet");
        spatial_engine::fixture::write_geoparquet(&at, &spec).expect("the fixture");

        let host = Arc::new(SkpHost::new(
            Arc::new(crate::Catalog::new()),
            crate::skp::StreamRegistry::new(),
            Arc::new(ChecksOnly),
            crate::skp::session_end_channel().0,
        ));
        let recorder = StepRecorder::new(store.clone(), host.clone());
        let open = OpenDatasetRequest {
            skp: SKP_VERSION.to_string(),
            path: at.display().to_string(),
            cancel_key: "k".to_string(),
            crs_assertion: None,
            identity: None,
            set_aside_file_id: false,
        };
        let dataset = host.open_dataset(open).expect("open").dataset;
        let intent = StepIntent::StyleSet(StyleSetParams::FillOpacity { value: 0.5 });
        let req = RecordStepRequest {
            skp: SKP_VERSION.to_string(),
            dataset,
            intent,
        };
        let recorded = recorder.record_step(req);
        assert!(recorded.is_ok(), "the step is recorded: {recorded:?}");

        let folders: Vec<PathBuf> = std::fs::read_dir(&store)
            .expect("the store")
            .map(|e| e.expect("entry").path())
            .collect();
        assert_eq!(folders.len(), 1, "one record");
        let bytes = std::fs::read(folders[0].join(LOCATIONS)).expect("locations.json");
        let read = crate::project::store::read_locations(&bytes);
        let entries = read.unwrap_or_else(|e| panic!("the store's reader refuses it: {e:?}"));
        assert_eq!(entries.len(), 1);
        let absolute = std::path::absolute(&at).expect("an absolute path");
        assert_eq!(entries[0].path, absolute);
    }

    /// The record's `locations.json` writer refuses a path over the store's string bound as
    /// `skp.session_history_unwritable`, its `detail` naming `locations.json` and the rule, and
    /// returns no bytes. Mutation: `locations_file` writing the path lossily on the store writer's
    /// refusal. Expected failure: this test, at `expect_err`.
    #[test]
    fn the_records_locations_writer_refuses_a_path_over_the_stores_bound() {
        let at =
            std::env::temp_dir().join("a".repeat(store::LOCATIONS_LIMITS.max_string_bytes + 1));
        let refused = locations_file(&DatasetUri::mint(), &at).expect_err("refused");
        assert_eq!(refused.code, "skp.session_history_unwritable");
        let detail = &refused.fields["detail"];
        assert!(
            detail.starts_with("locations.json: the dataset's path is "),
            "{detail}"
        );
        assert!(detail.ends_with("over the ceiling of 4096"), "{detail}");
    }
}
