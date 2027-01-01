// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! **The recovery offer, Parts 1 and 2** (`governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md`
//! §4's K-C rows as Amendments 2 to 10 leave them), from the real shape: a real `SkpHost`,
//! `StepRecorder` and `Projects` on one scratch store, a record left by a run that ended without
//! `end_session` (its recorder is dropped, which frees the lock as a crash does), and each command
//! called through the recorder with the wire types it takes. `recovery_crash.rs` holds the rows
//! that need a process that aborts. Nothing here times anything.

mod watch_support;

use std::fs::OpenOptions;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::{Arc, Barrier};

use serde_json::{json, Value};
use spatial_engine::fixture::{write_geoparquet, AttributeMode, FixtureSpec};
use spatial_kernel::dataset_ref::DatasetUri;
use spatial_kernel::project::file::{read_project, Clause};
use spatial_kernel::project::store::locations_to_bytes;
use spatial_kernel::project::{HistoryMark, Projects, Withheld, PROJECT_FILE_NAME};
use spatial_kernel::session_history::StepRecorder;
use spatial_kernel::skp::{session_end_channel, SkpHost, StreamRegistry};
use spatial_kernel::Catalog;
use spatial_skp::v0::{
    CannotBeOfferedReason, CloseDatasetRequest, DatasetHandle, DiscardRecoverableRequest,
    DiscardRecoverableResponse, Filter, FilterApplyParams, HexF64, HistoryMarkState,
    ListRecoverableRequest, ListRecoverableResponse, OpenDatasetRequest, OpenProjectRequest,
    RecordStepRequest, RecoverSessionRequest, RecoverSessionResponse, RecoverableData,
    SaveProjectRequest, SaveProjectResponse, SkpError, StepIntent, StyleSetParams,
    FILTER_DIALECT_DUCKDB_EXPR_0, SKP_VERSION,
};

const STYLE: &str = r##"{"style_version":1,"layer":{"geometry":"polygon","fill_color":{"literal":"#4285f4"},"fill_opacity":{"literal":0.35},"outline_color":{"literal":"#000000"},"outline_width":{"literal":1.5}}}"##;
const HISTORY: &str = "history.jsonl";
const LOCATIONS: &str = "locations.json";
/// The filter a project is saved with, the form's F1.
const FILTER: &str = "zone = 'civic'";
/// Another filter, the form's F2.
const OTHER_FILTER: &str = "zone = 'industrial'";
const WITHHELD_FOR_FILTER: HistoryMark =
    HistoryMark::Withheld(Withheld::WorkspaceDiffers("filter"));

struct Site {
    dir: PathBuf,
    /// The session store's root, where records are kept.
    root: PathBuf,
    /// The project folder, which exists.
    folder: PathBuf,
    data: PathBuf,
}

/// A scratch site named for the test, with F1 (500 polygons, declared LV95, a `zone` column)
/// written at `data`.
fn site(test: &str) -> Site {
    let dir = std::env::temp_dir()
        .join("spatial-ide-recovery-tests")
        .join(test);
    let _ = std::fs::remove_dir_all(&dir);
    let (folder, data) = (
        dir.join("project"),
        dir.join("data").join("parcels.parquet"),
    );
    std::fs::create_dir_all(&folder).expect("the project folder");
    write_f1(&data, 1);
    Site {
        root: dir.join("sessions"),
        dir,
        folder,
        data,
    }
}

fn write_f1(path: &Path, seed: u64) {
    std::fs::create_dir_all(path.parent().expect("a parent")).expect("the data folder");
    let spec = FixtureSpec {
        features: 500,
        avg_vertices: 12,
        seed,
        attributes: AttributeMode::CategoricalZone,
        ..Default::default()
    };
    write_geoparquet(path, &spec).expect("fixture");
}

/// One run of the application: a host, the recorder on the site's store, and the project store.
struct Run {
    host: Arc<SkpHost>,
    recorder: Arc<StepRecorder>,
    projects: Projects,
}

fn run(site: &Site) -> Run {
    let host = Arc::new(SkpHost::new(
        Arc::new(Catalog::new()),
        StreamRegistry::new(),
        watch_support::no_watch_arm(),
        session_end_channel().0,
    ));
    let recorder = Arc::new(StepRecorder::new(site.root.clone(), host.clone()));
    let projects = Projects::new(site.dir.join("machine"), recorder.clone());
    Run {
        host,
        recorder,
        projects,
    }
}

impl Run {
    fn open(&self, data: &Path) -> DatasetHandle {
        let req = OpenDatasetRequest {
            skp: SKP_VERSION.to_string(),
            path: data.display().to_string(),
            cancel_key: "k".to_string(),
            crs_assertion: None,
            identity: None,
            set_aside_file_id: false,
        };
        self.host.open_dataset(req).expect("open").dataset
    }

    fn step(&self, handle: &DatasetHandle, value: f64) {
        let params = StyleSetParams::FillOpacity { value };
        self.record(handle, StepIntent::StyleSet(params));
    }

    fn filter_step(&self, handle: &DatasetHandle, filter: Option<&str>) {
        let filter = filter.map(|f| Filter::new(f, FILTER_DIALECT_DUCKDB_EXPR_0).expect("dialect"));
        let params = FilterApplyParams { filter };
        self.record(handle, StepIntent::FilterApply(params));
    }

    fn record(&self, handle: &DatasetHandle, intent: StepIntent) {
        let req = RecordStepRequest {
            skp: SKP_VERSION.to_string(),
            dataset: handle.clone(),
            intent,
        };
        self.recorder.record_step(req).expect("recorded");
    }

    /// A first save of `handle` into `folder`: the project's identity.
    fn save(&self, handle: &DatasetHandle, folder: &Path) -> String {
        self.save_with(handle, folder, None).project
    }

    /// `save_project` of `handle`, with `filter` as its one enabled clause, or none.
    fn save_with(
        &self,
        handle: &DatasetHandle,
        folder: &Path,
        filter: Option<&str>,
    ) -> SaveProjectResponse {
        let hex = |x: f64| HexF64(x).to_hex();
        let clauses = filter.map(|f| json!({"text": f, "enabled": true}));
        let filter =
            filter.map(|f| json!({"predicate": f, "dialect": FILTER_DIALECT_DUCKDB_EXPR_0}));
        let wire = json!({
            "skp": SKP_VERSION, "dataset": handle.as_str(), "folder": folder.display().to_string(),
            "workspace": {
                "filter": filter, "clauses": Vec::from_iter(clauses),
                "style": serde_json::from_str::<Value>(STYLE).expect("STYLE is JSON"),
                "view": {"centre": [hex(2_600_000.5), hex(1_200_000.25)], "zoom": hex(-4.5)}
            }
        });
        let req: SaveProjectRequest = serde_json::from_value(wire).expect("the save's request");
        self.projects.save_project(req).expect("saved")
    }

    /// A later save through `Projects::save`, which says why a mark is withheld: the project
    /// file's workspace with `filter` in its place.
    fn mark(&self, handle: &DatasetHandle, folder: &Path, filter: Option<&str>) -> HistoryMark {
        let bytes = std::fs::read(folder.join(PROJECT_FILE_NAME)).expect("project.spatial");
        let mut workspace = read_project(&bytes).expect("a project file").workspace;
        workspace.filter = filter.map(str::to_string);
        let clause = |f: &str| Clause {
            text: f.to_string(),
            enabled: true,
        };
        workspace.clauses = filter.map(clause).into_iter().collect();
        let ds = self.host.catalog().get(handle.as_str()).expect("an open");
        let saved = self.projects.save(handle.as_str(), &ds, None, workspace);
        saved.expect("saved").history_mark
    }

    fn close(&self, handle: &DatasetHandle) {
        let (skp, dataset) = (SKP_VERSION.to_string(), handle.clone());
        let req = CloseDatasetRequest { skp, dataset };
        self.host.close_dataset(req).expect("closed");
    }

    /// One `open_project` call at `folder`: the reply as JSON.
    fn reopen(&self, folder: &Path, answer: Value) -> Value {
        let wire = json!({
            "skp": SKP_VERSION, "folder": folder.display().to_string(), "cancel_key": "k",
            "answer": answer, "relink": null, "set_aside_file_id": false
        });
        let req: OpenProjectRequest = serde_json::from_value(wire).expect("the request");
        let reply = self.projects.open_project_command(req).expect("reopened");
        serde_json::to_value(&reply).expect("the reply serializes")
    }

    /// The project at `folder` reopened: the open's handle.
    fn reopened(&self, folder: &Path) -> DatasetHandle {
        let reply = self.reopen(folder, Value::Null);
        serde_json::from_value(reply["opened"]["dataset"].clone()).expect("a handle")
    }

    fn list(&self, at: Option<&DatasetHandle>) -> ListRecoverableResponse {
        let req = ListRecoverableRequest {
            skp: SKP_VERSION.to_string(),
            dataset: at.cloned(),
        };
        self.recorder.list_recoverable(req).expect("listed")
    }

    fn recover(
        &self,
        record: &str,
        at: Option<&DatasetHandle>,
    ) -> Result<RecoverSessionResponse, SkpError> {
        self.recorder.recover_session(RecoverSessionRequest {
            skp: SKP_VERSION.to_string(),
            record: record.to_string(),
            cancel_key: "recover".to_string(),
            dataset: at.cloned(),
        })
    }

    fn discard(&self, record: &str) -> Result<DiscardRecoverableResponse, SkpError> {
        self.recorder
            .discard_recoverable(DiscardRecoverableRequest {
                skp: SKP_VERSION.to_string(),
                record: record.to_string(),
            })
    }
}

fn names(root: &Path) -> Vec<String> {
    let Ok(entries) = std::fs::read_dir(root) else {
        return Vec::new();
    };
    let mut names: Vec<String> = entries
        .map(|e| e.expect("entry").file_name().to_string_lossy().into_owned())
        .collect();
    names.sort();
    names
}

fn listed(l: &ListRecoverableResponse) -> Vec<&str> {
    l.records.iter().map(|r| r.record.as_str()).collect()
}

/// A run that records `steps` steps against the site's data and ends without `end_session`: the
/// name of the record it left.
fn crashed(site: &Site, steps: u32) -> String {
    let before = names(&site.root);
    let r = run(site);
    let handle = r.open(&site.data);
    for n in 0..steps {
        r.step(&handle, 0.1 + f64::from(n) / 100.0);
    }
    drop((handle, r));
    let after = names(&site.root);
    after
        .into_iter()
        .find(|n| !before.contains(n))
        .expect("a new record")
}

/// A run that records `before` steps, saves the project into the site's folder, records `after`
/// more and ends without `end_session`: the project's record name, its 32 hex.
fn saved(site: &Site, before: u32, after: u32) -> String {
    let r = run(site);
    let handle = r.open(&site.data);
    for _ in 0..before {
        r.step(&handle, 0.35);
    }
    let project = r.save(&handle, &site.folder);
    for n in 0..after {
        r.step(&handle, 0.5 + f64::from(n) / 100.0);
    }
    drop((handle, r));
    hex_of(&project)
}

/// A project's 32 hex, its record's name.
fn hex_of(project: &str) -> String {
    let hex = project
        .strip_prefix("spatial://project/")
        .expect("an identity");
    hex.to_string()
}

/// A first run that applies [`FILTER`], saves it into the site's folder and ends normally, which
/// leaves no record: the project's 32 hex.
fn saved_filtered(s: &Site) -> String {
    let r = run(s);
    let handle = r.open(&s.data);
    r.filter_step(&handle, Some(FILTER));
    let project = r.save_with(&handle, &s.folder, Some(FILTER)).project;
    r.recorder.end_session();
    hex_of(&project)
}

/// Another folder that holds a copy of the site folder's project file.
fn second_folder(s: &Site) -> PathBuf {
    let folder = s.dir.join("second");
    std::fs::create_dir_all(&folder).expect("a second folder");
    let from = s.folder.join(PROJECT_FILE_NAME);
    std::fs::copy(from, folder.join(PROJECT_FILE_NAME)).expect("a copy");
    folder
}

fn lines(site: &Site, name: &str) -> Vec<String> {
    let text = std::fs::read_to_string(site.root.join(name).join(HISTORY)).expect("a history");
    text.lines().map(str::to_string).collect()
}

fn file(site: &Site, name: &str, which: &str) -> Vec<u8> {
    std::fs::read(site.root.join(name).join(which)).unwrap_or_default()
}

/// A folder named `name` holding `lines` as its history (when given) and `locations`.
fn plant_as(site: &Site, name: &str, lines: Option<&[String]>, locations: &[u8]) -> String {
    let dir = site.root.join(name);
    std::fs::create_dir_all(&dir).expect("a record folder");
    std::fs::write(dir.join(LOCATIONS), locations).expect("locations");
    if let Some(lines) = lines {
        std::fs::write(
            dir.join(HISTORY),
            lines.iter().map(|l| format!("{l}\n")).collect::<String>(),
        )
        .expect("a history");
    }
    name.to_string()
}

/// An `unsaved-` record of its own.
fn plant(site: &Site, lines: &[String], locations: &[u8]) -> String {
    static NEXT: AtomicU64 = AtomicU64::new(0xabc);
    let name = format!("unsaved-{:032x}", NEXT.fetch_add(1, Ordering::Relaxed));
    plant_as(site, &name, Some(lines), locations)
}

/// A `<hex>` folder that holds the same two files as the record `name`: what a first save leaves
/// when it fails to remove the `unsaved-` record.
fn twin(site: &Site, name: &str) -> String {
    let hex = format!("{:032x}", 0xfedc_ba98_u64);
    plant_as(site, &hex, None, &file(site, name, LOCATIONS));
    std::fs::write(
        site.root.join(&hex).join(HISTORY),
        file(site, name, HISTORY),
    )
    .expect("twin");
    hex
}

/// A handle the test holds on a history, locked, as another run holds its own.
fn held(site: &Site, name: &str) -> std::fs::File {
    let file = OpenOptions::new()
        .read(true)
        .write(true)
        .open(site.root.join(name).join(HISTORY))
        .expect("the history");
    file.try_lock().expect("the lock");
    file
}

fn code<T: std::fmt::Debug>(result: Result<T, SkpError>) -> String {
    result.expect_err("a refusal").code
}

/// **K-C2.** Mutation: removal skipped. Expected failure: this test, at the folder's removal.
#[test]
fn declining_removes_the_record() {
    let s = site("kc2");
    let name = crashed(&s, 2);
    let r = run(&s);
    assert_eq!(listed(&r.list(None)), [name.as_str()]);
    r.discard(&name).expect("discarded");
    assert!(!s.root.join(&name).exists(), "the folder is gone");
    assert!(r.list(None).records.is_empty());
}

/// **K-C4.** Mutation: a project's record listed at a start. Expected failure: this test, at the
/// start's list.
#[test]
fn a_projects_record_is_offered_at_its_open_not_at_start() {
    let s = site("kc4");
    let hex = saved(&s, 1, 2);
    let r = run(&s);
    assert!(
        r.list(None).records.is_empty(),
        "a start offers no project's record"
    );
    let handle = r.reopened(&s.folder);
    let l = r.list(Some(&handle));
    assert_eq!(listed(&l), [hex.as_str()]);
    let entry = &l.records[0];
    assert_eq!(
        (entry.steps, entry.file_name.as_deref()),
        (3, Some("parcels.parquet"))
    );
    assert!(entry.last_step_at.is_some());
}

/// **K-C5.** Mutation: the state always `found`. Expected failure: this test, at the second list.
#[test]
fn the_offer_states_found_or_not_found_data() {
    let s = site("kc5");
    crashed(&s, 1);
    let r = run(&s);
    assert_eq!(r.list(None).records[0].data, RecoverableData::Found {});
    std::fs::remove_file(&s.data).expect("the data removed");
    assert_eq!(r.list(None).records[0].data, RecoverableData::NotFound {});
}

/// **K-C6.** The lock is held by a handle the test opens and locks, on a history with a header and
/// two steps. Mutation: the lock probe removed, so the listing reads through its own handle (where
/// Windows refuses the read, the record is listed `cannot-be-offered`). Expected failure: this test,
/// at the first list.
#[test]
fn a_locked_record_is_never_offered() {
    let s = site("kc6");
    let name = crashed(&s, 2);
    let holder = held(&s, &name);
    let r = run(&s);
    assert!(
        r.list(None).records.is_empty(),
        "the record is in no state of the list"
    );
    assert_eq!(
        code(r.recover(&name, None)),
        "skp.recoverable_record_locked"
    );
    assert_eq!(code(r.discard(&name)), "skp.recoverable_record_locked");
    drop(holder);
    assert_eq!(listed(&r.list(None)), [name.as_str()]);
}

/// **K-C7.** Mutation: no dedupe. Expected failure: this test, at the start's list.
#[test]
fn an_unsaved_record_moved_to_a_project_record_is_not_offered_twice() {
    let s = site("kc7");
    let name = crashed(&s, 2);
    twin(&s, &name);
    let r = run(&s);
    assert!(
        r.list(None).records.is_empty(),
        "the moved record is offered at its project's open"
    );
    assert!(
        s.root.join(&name).join(HISTORY).exists(),
        "the list removes nothing"
    );
}

/// **K-C9**, as Amendment 4 item 8 has it (Part 2). The record another recorder left, dropped
/// without `end_session`: a header, a step, a `saved-here` mark after it, and a torn last line. At
/// its open the record is cleared with no offer, and the open's first step and save write the mark.
/// Mutation: the record left in place (OPEN-2 (A) as filed). Expected failure: this test, at the
/// folder's removal.
#[test]
fn a_project_record_with_nothing_after_its_saved_mark_is_cleared_at_its_open_with_no_offer() {
    const MARK: &str = r#"{"mark":{"kind":"saved-here""#;
    let s = site("kc9");
    let hex = saved(&s, 1, 0);
    let last = lines(&s, &hex).pop().expect("a last line");
    assert!(last.starts_with(MARK), "{last}");
    let mut bytes = file(&s, &hex, HISTORY);
    bytes.extend_from_slice(br#"{"step":{"id":"ste"#);
    std::fs::write(s.root.join(&hex).join(HISTORY), bytes).expect("a torn last line");
    let r = run(&s);
    let handle = r.reopened(&s.folder);
    assert!(r.list(Some(&handle)).records.is_empty());
    assert!(!s.root.join(&hex).exists(), "the record's folder is gone");
    // The open's first step makes a record of its own, and its first save moves that record to the
    // project's folder, which is free, and writes the mark. The step sets the value the save writes.
    r.step(&handle, 0.35);
    let project = r.save(&handle, &s.folder);
    assert_eq!(project, format!("spatial://project/{hex}"));
    drop((handle, r));
    let last = lines(&s, &hex).pop().expect("a last line");
    assert!(last.starts_with(MARK), "{last}");
}

/// **K-C28.** A project's record with nothing after its last mark, held by a handle the test opens
/// and locks on a history that holds a header and a step: at its open the reply lists no entry, in
/// any state, and after the call, once the test drops its handle, both files are as they were.
/// Mutation: `WouldBlock` taken as a lock held, so the record is read and judged through the
/// listing's own handle (Windows: the read fails, H1, and an entry is listed `cannot-be-offered`;
/// macOS and Linux: the record is cleared, H3). Expected failure: this test, at the list.
#[test]
fn a_project_record_a_live_run_holds_is_neither_cleared_nor_offered_at_its_open() {
    let s = site("kc28");
    let hex = saved(&s, 1, 0);
    assert!(lines(&s, &hex).len() >= 3, "a header, a step and a mark");
    let before = (file(&s, &hex, HISTORY), file(&s, &hex, LOCATIONS));
    let r = run(&s);
    let handle = r.reopened(&s.folder);
    let holder = held(&s, &hex);
    assert!(r.list(Some(&handle)).records.is_empty());
    drop(holder);
    assert_eq!((file(&s, &hex, HISTORY), file(&s, &hex, LOCATIONS)), before);
}

/// **K-C29.** A project's record with a step after its last mark: a header, s1, a mark after s1, s2.
/// At its open it is offered, and nothing is cleared. Mutation: any `saved-here` mark makes the
/// record clearable. Expected failure: this test, at the entry.
#[test]
fn a_project_record_with_a_step_after_its_last_mark_is_offered_not_cleared() {
    let s = site("kc29");
    let hex = saved(&s, 1, 1);
    let before = (file(&s, &hex, HISTORY), file(&s, &hex, LOCATIONS));
    let r = run(&s);
    let handle = r.reopened(&s.folder);
    let l = r.list(Some(&handle));
    assert_eq!(listed(&l), [hex.as_str()]);
    assert_eq!(l.records[0].data, RecoverableData::Found {});
    assert_eq!((file(&s, &hex, HISTORY), file(&s, &hex, LOCATIONS)), before);
}

/// Three copies of the record `name`, each broken one way: no step, a later version, and a
/// `locations.json` the reader refuses.
fn broken(s: &Site, name: &str) -> [String; 3] {
    let (all, locations) = (lines(s, name), file(s, name, LOCATIONS));
    let later = all[0].replace("\"actions\":2", "\"actions\":3");
    let mut later_lines = vec![later];
    later_lines.extend_from_slice(&all[1..]);
    [
        plant(s, &all[..1], &locations),
        plant(s, &later_lines, &locations),
        plant(s, &all, b"{}\n"),
    ]
}

/// **K-C10.** Mutation: such a record removed. Expected failure: this test, at the files kept.
#[test]
fn a_record_that_cannot_be_offered_is_left_in_place() {
    let s = site("kc10");
    let name = crashed(&s, 2);
    let three = broken(&s, &name);
    let snapshot = |s: &Site| -> Vec<Vec<u8>> {
        three
            .iter()
            .flat_map(|n| [file(s, n, HISTORY), file(s, n, LOCATIONS)])
            .collect()
    };
    let before = snapshot(&s);
    assert!(before.iter().all(|b| !b.is_empty()));
    let r = run(&s);
    assert_eq!(r.list(None).records.len(), 4);
    assert_eq!(snapshot(&s), before);
}

/// **K-C15.** Mutation: such a record not listed. Expected failure: this test, at the entries.
#[test]
fn a_record_that_cannot_be_offered_is_listed_with_discard_only_and_refused_at_recover() {
    let s = site("kc15");
    let name = crashed(&s, 2);
    let [no_step, later, refused] = broken(&s, &name);
    let r = run(&s);
    let l = r.list(None);
    for (record, reason, file_name) in [
        (
            &no_step,
            CannotBeOfferedReason::NoStep,
            Some("parcels.parquet"),
        ),
        (
            &later,
            CannotBeOfferedReason::LaterVersion,
            Some("parcels.parquet"),
        ),
        (&refused, CannotBeOfferedReason::LocationsRefused, None),
    ] {
        let entry = l
            .records
            .iter()
            .find(|e| &e.record == record)
            .expect("listed");
        let data = RecoverableData::CannotBeOffered { reason };
        assert_eq!(
            (&entry.data, entry.file_name.as_deref()),
            (&data, file_name),
            "{record}"
        );
        assert_eq!(
            (entry.steps, entry.last_step_at.as_ref()),
            (0, None),
            "{record}"
        );
        let e = r.recover(record, None).expect_err("refused");
        assert_eq!(e.code, "skp.recoverable_record_refused", "{record}");
        assert_eq!(e.fields["record"], *record);
        assert!(e.fields.contains_key("file") && e.fields.contains_key("rule"));
    }
}

/// **K-C11.** A record planted outside the store is named by the two ways to reach it. Mutation:
/// validation skipped (`..\x`). Expected failure: this test, at the discard of `..\x`.
#[test]
fn a_record_name_outside_the_two_shapes_is_refused() {
    let s = site("kc11");
    let name = crashed(&s, 1);
    let outside = s.dir.join("x");
    std::fs::create_dir_all(&outside).expect("a folder");
    std::fs::write(outside.join(HISTORY), file(&s, &name, HISTORY)).expect("a history");
    std::fs::write(outside.join(LOCATIONS), file(&s, &name, LOCATIONS)).expect("locations");
    let r = run(&s);
    let (short, long) = (&name[..name.len() - 1], format!("{name}0"));
    let bad = [
        "..\\x",
        "../x",
        "x",
        "",
        short,
        &long,
        &name.to_uppercase(),
        "unsaved-xyz",
    ];
    for record in bad {
        assert_eq!(
            code(r.discard(record)),
            "skp.recoverable_record_unknown",
            "{record:?}"
        );
        assert_eq!(
            code(r.recover(record, None)),
            "skp.recoverable_record_unknown",
            "{record:?}"
        );
    }
    assert!(outside.join(HISTORY).exists() && outside.join(LOCATIONS).exists());
}

/// **K-C12.** Mutation: the check that the open holds no record removed. Expected failure: this
/// test, at the refusal.
#[test]
fn recovering_into_an_open_that_has_a_step_is_refused() {
    let s = site("kc12");
    let hex = saved(&s, 1, 2);
    let before = file(&s, &hex, HISTORY);
    let r = run(&s);
    let handle = r.reopened(&s.folder);
    r.step(&handle, 0.9);
    assert_eq!(
        code(r.recover(&hex, Some(&handle))),
        "skp.recoverable_record_not_for_this_open"
    );
    assert_eq!(file(&s, &hex, HISTORY), before);
    assert_eq!(
        listed(&r.list(Some(&handle))),
        [hex.as_str()],
        "its lock is released"
    );
}

/// **K-C13.** Mutation: the adopted record not pushed to the recorder's state (this fails K-C3 as
/// well). Expected failure: this test, at the folder's removal.
#[test]
fn a_normal_end_after_recovery_clears_the_record() {
    let s = site("kc13");
    let name = crashed(&s, 2);
    let r = run(&s);
    r.recover(&name, None).expect("recovered");
    r.recorder.end_session();
    assert!(names(&s.root).is_empty(), "{:?}", names(&s.root));
}

/// **K-C14.** The data's file is replaced between the crash and the accept. Mutation: `check`
/// skipped at accept. Expected failure: this test, at `observed`.
#[test]
fn accepting_runs_the_full_check_and_returns_its_differences() {
    let s = site("kc14");
    let name = crashed(&s, 2);
    write_f1(&s.data, 2);
    let reply = run(&s).recover(&name, None).expect("recovered");
    let opened = serde_json::to_value(reply.opened.expect("the kernel opened the data")).unwrap();
    assert!(
        !opened["check"]["observed"].as_array().unwrap().is_empty(),
        "{opened}"
    );
}

/// **K-C16.** Sixty-five `<hex>` histories sort before the `unsaved-` record. Mutation: every
/// examined folder, `<hex>` included, counted toward `MAX_RECOVERABLE_RECORDS`. Expected failure:
/// this test, at the list.
#[test]
fn unsaved_records_are_listed_beside_more_than_64_project_records() {
    let s = site("kc16");
    let name = crashed(&s, 1);
    for n in 0..65u64 {
        plant_as(&s, &format!("{:032x}", n + 1), Some(&lines(&s, &name)), b"");
    }
    let l = run(&s).list(None);
    assert_eq!((listed(&l), l.more), (vec![name.as_str()], false));
}

/// **K-C17.** Mutation: the state taken from `SourceDescriptor::of`. Expected failure: this test,
/// at `found`.
#[test]
fn the_listing_states_found_from_metadata_alone() {
    let s = site("kc17");
    crashed(&s, 1);
    std::fs::write(&s.data, b"").expect("the data replaced by an empty file");
    assert_eq!(
        run(&s).list(None).records[0].data,
        RecoverableData::Found {}
    );
}

/// A step line's `data.dataset`, and the header's dataset.
fn dataset_of(line: &str) -> String {
    let v: Value = serde_json::from_str(line).expect("a line");
    match v.get("step") {
        Some(step) => step["data"]["dataset"].as_str().expect("text").to_string(),
        None => v["datasets"][0]["resource"]["logical_uri"]
            .as_str()
            .expect("text")
            .to_string(),
    }
}

/// **K-C18.** Mutation: the open's identity not set at adopt. Expected failure: this test, at the
/// new step's dataset.
#[test]
fn a_step_after_recovery_carries_the_headers_dataset_identity() {
    let s = site("kc18");
    let name = crashed(&s, 2);
    let header = dataset_of(&lines(&s, &name)[0]);
    let r = run(&s);
    let reply = r.recover(&name, None).expect("recovered");
    r.step(&reply.dataset, 0.77);
    // The run ends without `end_session`, which frees the lock: on Windows a held lock stops a
    // read through any other handle.
    drop((reply, r));
    let last = lines(&s, &name).pop().expect("a last line");
    assert_eq!(dataset_of(&last), header);
}

/// **K-C20.** The other project is a copy, so only the open's project differs. Mutation: `reopened_as`
/// not compared. Expected failure: this test, at the refusal.
#[test]
fn recovering_a_projects_record_into_an_open_of_another_project_is_refused() {
    let s = site("kc20");
    let hex = saved(&s, 1, 2);
    let copy = s.dir.join("copy");
    std::fs::create_dir_all(&copy).expect("a folder");
    std::fs::copy(
        s.folder.join(PROJECT_FILE_NAME),
        copy.join(PROJECT_FILE_NAME),
    )
    .expect("copied");
    let before = file(&s, &hex, HISTORY);
    let r = run(&s);
    let reply = r.reopen(&copy, Value::Null);
    assert!(reply.get("question").is_some(), "{reply}");
    let reply = r.reopen(&copy, json!("copy"));
    let handle: DatasetHandle = serde_json::from_value(reply["opened"]["dataset"].clone()).unwrap();
    assert!(r.list(Some(&handle)).records.is_empty());
    assert_eq!(
        code(r.recover(&hex, Some(&handle))),
        "skp.recoverable_record_not_for_this_open"
    );
    assert_eq!(file(&s, &hex, HISTORY), before);
}

/// **K-C21.** Mutation: the held check moved after the lock probe. Expected failure: this test, at
/// the second recover.
#[test]
fn a_second_recover_of_a_record_this_run_holds_is_refused_as_unknown() {
    let s = site("kc21");
    let name = crashed(&s, 2);
    let r = run(&s);
    r.recover(&name, None).expect("recovered");
    assert_eq!(
        code(r.recover(&name, None)),
        "skp.recoverable_record_unknown"
    );
    assert_eq!(code(r.discard(&name)), "skp.recoverable_record_unknown");
}

/// **K-C22.** Mutation: the history handle kept after the refused open. Expected failure: this
/// test, at the second list.
#[test]
fn a_refused_open_at_accept_leaves_the_record_byte_for_byte_and_listed() {
    let s = site("kc22");
    let name = crashed(&s, 2);
    let before = (file(&s, &name, HISTORY), file(&s, &name, LOCATIONS));
    std::fs::remove_file(&s.data).expect("the data removed");
    let r = run(&s);
    let refused = code(r.recover(&name, None));
    assert!(refused.starts_with("engine."), "{refused}");
    assert_eq!(
        (file(&s, &name, HISTORY), file(&s, &name, LOCATIONS)),
        before
    );
    assert!(r.host.catalog().names().is_empty());
    let l = r.list(None);
    assert_eq!(listed(&l), [name.as_str()]);
    assert_eq!(l.records[0].data, RecoverableData::NotFound {});
}

/// **K-C23.** 256 `<hex>` folders that hold a `locations.json` are within the dedupe's bound, and a
/// 257th is past it. Mutation: the dedupe's bound not applied. Expected failure: this test, at the
/// second list.
#[test]
fn past_the_dedupe_bound_no_unsaved_record_is_listed_and_more_is_set() {
    let s = site("kc23");
    let name = crashed(&s, 1);
    let other = |n: u64| {
        let bytes = locations_to_bytes(&DatasetUri::mint(), &s.data).expect("locations");
        plant_as(&s, &format!("{:032x}", n + 1), None, &bytes);
    };
    (0..256).for_each(other);
    let r = run(&s);
    let l = r.list(None);
    assert_eq!((listed(&l), l.more), (vec![name.as_str()], false));
    other(256);
    let l = r.list(None);
    assert_eq!((l.records.len(), l.more), (0, true));
    assert!(s.root.join(&name).join(HISTORY).exists());
}

/// **K-C24.** Mutation: the empty-history check removed. Expected failure: this test, at the list.
#[test]
fn a_folder_with_no_or_an_empty_history_is_not_listed() {
    let s = site("kc24");
    let name = crashed(&s, 1);
    let locations = file(&s, &name, LOCATIONS);
    let none = plant_as(&s, &format!("unsaved-{:032x}", 1), None, &locations);
    let empty = plant_as(&s, &format!("unsaved-{:032x}", 2), None, &locations);
    std::fs::write(s.root.join(&empty).join(HISTORY), b"").expect("an empty history");
    let r = run(&s);
    assert_eq!(listed(&r.list(None)), [name.as_str()]);
    assert!(s.root.join(&none).exists() && s.root.join(&empty).join(HISTORY).exists());
    assert_eq!(file(&s, &empty, HISTORY), b"");
}

/// The record `name`'s locations for another dataset, as a `<hex>` folder another run holds.
fn other_data(s: &Site, name: &str) -> (String, std::fs::File) {
    let hex = format!("{:032x}", 0x1234_u64);
    let bytes = locations_to_bytes(&DatasetUri::mint(), &s.data).expect("locations");
    plant_as(s, &hex, Some(&lines(s, name)), &bytes);
    let holder = held(s, &hex);
    (hex, holder)
}

/// **K-C25.** Mutation: every held `<hex>` history withholds every taken record. Expected failure:
/// this test, at the list.
#[test]
fn a_project_record_another_run_holds_for_other_data_withholds_no_unsaved_offer() {
    let s = site("kc25");
    let name = crashed(&s, 1);
    let (_hex, _holder) = other_data(&s, &name);
    let l = run(&s).list(None);
    assert_eq!((listed(&l), l.more), (vec![name.as_str()], false));
}

/// **K-C26.** A live run holds the twin of the first of two records. Mutation: a candidate a lock
/// refuses read as not a twin. Expected failure: this test, at the list.
#[test]
fn an_unsaved_record_whose_twin_a_live_run_holds_is_withheld_alone_and_more_is_set() {
    let s = site("kc26");
    let (first, second) = (crashed(&s, 1), crashed(&s, 1));
    let hex = twin(&s, &first);
    let _holder = held(&s, &hex);
    let l = run(&s).list(None);
    assert_eq!((listed(&l), l.more), (vec![second.as_str()], true));
}

/// **K-C30.** A project's record: a header, s1, a `saved-here` mark after s1, a line the reader
/// refuses (it ends in an LF), and s2. What the reader keeps ends at the mark, but the damage is no
/// torn last write: at its open the record is listed with Discard only, and nothing is cleared.
/// Mutation: a failing line not considered by the clear. Expected failure: this test, at the entry.
#[test]
fn a_project_record_damaged_before_its_end_is_not_cleared_and_is_listed_with_discard_only() {
    let s = site("kc30");
    let hex = saved(&s, 1, 1);
    let mut kept = lines(&s, &hex);
    assert_eq!(kept.len(), 4, "a header, s1, the mark and s2: {kept:?}");
    kept.insert(3, "this line is refused".to_string());
    let text: String = kept.iter().map(|l| format!("{l}\n")).collect();
    std::fs::write(s.root.join(&hex).join(HISTORY), text).expect("a damaged history");
    let before = (file(&s, &hex, HISTORY), file(&s, &hex, LOCATIONS));
    let r = run(&s);
    let handle = r.reopened(&s.folder);
    let l = r.list(Some(&handle));
    assert_eq!(listed(&l), [hex.as_str()]);
    let only = RecoverableData::CannotBeOffered {
        reason: CannotBeOfferedReason::NoStep,
    };
    assert_eq!(l.records[0].data, only);
    assert_eq!(
        (file(&s, &hex, HISTORY), file(&s, &hex, LOCATIONS)),
        before,
        "nothing is cleared"
    );
}

/// The `unsaved-` record that is the twin of the project's record `hex`: its header and first step,
/// and its `locations.json` byte for byte.
fn its_unsaved_twin(s: &Site, hex: &str) -> String {
    let all = lines(s, hex);
    plant(s, &all[..2], &file(s, hex, LOCATIONS))
}

/// **K-C31.** A project's record, discarded, and its twin. Mutation: the twin search not called from
/// `discard_recoverable`. Expected failure: this test, at the two folders.
#[test]
fn discarding_a_projects_record_removes_its_unsaved_twin() {
    let s = site("kc31");
    let hex = saved(&s, 1, 2);
    let u = its_unsaved_twin(&s, &hex);
    let r = run(&s);
    r.discard(&hex).expect("discarded");
    let there = |name: &str| s.root.join(name).exists();
    assert_eq!((there(&hex), there(&u)), (false, false));
    assert!(r.list(None).records.is_empty());
}

/// **K-C32.** A project's record, recovered at its open, and its twin. Mutation: the twin search not
/// called from `recover_session`. Expected failure: this test, at the two folders.
#[test]
fn recovering_a_projects_record_removes_its_unsaved_twin() {
    let s = site("kc32");
    let hex = saved(&s, 1, 2);
    let u = its_unsaved_twin(&s, &hex);
    let r = run(&s);
    let handle = r.reopened(&s.folder);
    r.recover(&hex, Some(&handle)).expect("recovered");
    let there = |name: &str| s.root.join(name).exists();
    assert_eq!((there(&hex), there(&u)), (true, false));
}

/// **K-C33.** A project's record with nothing after its last mark, cleared at its open, and its twin.
/// Mutation: the twin search not called from the clear. Expected failure: this test, at the two
/// folders.
#[test]
fn clearing_a_projects_record_at_its_open_removes_its_unsaved_twin() {
    let s = site("kc33");
    let hex = saved(&s, 1, 0);
    let u = its_unsaved_twin(&s, &hex);
    let r = run(&s);
    let handle = r.reopened(&s.folder);
    assert!(r.list(Some(&handle)).records.is_empty());
    let there = |name: &str| s.root.join(name).exists();
    assert_eq!((there(&hex), there(&u)), (false, false));
}

/// **K-C34.** The twin of a project's record, held by a handle the test opens and locks on a history
/// that holds a header and a step. The record is discarded, and the twin is left: after the call,
/// once the test drops its handle, its two files are as they were. Mutation (1): `WouldBlock` taken
/// as a lock held, so the twin is read, judged and removed through the search's own handle (Windows:
/// the read fails, H1, so the twin is left and this test passes, a named pass case; macOS and Linux:
/// removed, H3). Mutation (2): on `WouldBlock` the twin's two files are removed unread. Expected
/// failure of (2) on Windows: this test, at the twin's files, once the handle is dropped (H2).
#[test]
fn a_twin_a_live_run_holds_is_left_when_its_projects_record_is_discarded() {
    let s = site("kc34");
    let hex = saved(&s, 1, 2);
    let u = its_unsaved_twin(&s, &hex);
    assert!(lines(&s, &u).len() >= 2, "a header and a step");
    let before = (file(&s, &u, HISTORY), file(&s, &u, LOCATIONS));
    let holder = held(&s, &u);
    let r = run(&s);
    r.discard(&hex).expect("discarded");
    drop(holder);
    assert!(!s.root.join(&hex).exists(), "the record is discarded");
    assert_eq!((file(&s, &u, HISTORY), file(&s, &u, LOCATIONS)), before);
}

/// **K-C35.** An `unsaved-` record U of a header, s1 and s2, and a project's record R of a header, s1
/// and a line the reader refuses: U holds a step that R does not, so it is no twin. R is discarded,
/// and U stays and is listed at the next start. Mutation: the twin judged by its first step alone.
/// Expected failure: this test, at the start's list.
#[test]
fn an_unsaved_record_with_a_step_the_projects_record_does_not_hold_is_not_removed_with_it() {
    let s = site("kc35");
    let hex = saved(&s, 1, 1);
    let all = lines(&s, &hex);
    assert_eq!(all.len(), 4, "a header, s1, a mark and s2: {all:?}");
    let locations = file(&s, &hex, LOCATIONS);
    let u = plant(
        &s,
        &[all[0].clone(), all[1].clone(), all[3].clone()],
        &locations,
    );
    let refused = [
        all[0].clone(),
        all[1].clone(),
        "this line is refused".to_string(),
    ];
    plant_as(&s, &hex, Some(&refused), &locations);
    let r = run(&s);
    r.discard(&hex).expect("discarded");
    assert!(!s.root.join(&hex).exists(), "the record is discarded");
    assert_eq!(listed(&r.list(None)), [u.as_str()]);
}

/// A project's record rewritten as the lines of a history that holds a `restored` mark: the
/// header, s1, s2, the mark to s1, s3 after it, and (when `saved`) a `saved-here` mark after s3.
fn restored(s: &Site, hex: &str, saved: bool) -> Vec<String> {
    let all = lines(s, hex);
    let step_ids: Vec<String> = all
        .iter()
        .filter_map(|l| serde_json::from_str::<Value>(l).ok())
        .filter_map(|v| v["step"]["id"].as_str().map(str::to_string))
        .collect();
    let [s1, s2, s3] = [&step_ids[0], &step_ids[1], &step_ids[2]];
    let steps: Vec<&String> = all.iter().filter(|l| l.starts_with("{\"step\":")).collect();
    let at = "2026-11-28T10:00:00Z";
    let mark = |kind: &str, key: &str, id: &str| {
        format!(r#"{{"mark":{{"kind":"{kind}","{key}":"{id}","at":"{at}"}}}}"#)
    };
    let third = steps[2].replacen(
        &format!("\"parent\":\"{s2}\""),
        &format!("\"parent\":\"{s1}\""),
        1,
    );
    let mut out = vec![all[0].clone(), steps[0].clone(), steps[1].clone()];
    out.extend([mark("restored", "to", s1), third]);
    if saved {
        out.push(mark("saved-here", "after", s3));
    }
    out
}

/// **K-C36.** At an open, a project's record that holds a `restored` mark is listed
/// `later-version` and stays, though nothing follows its last `saved-here` mark; the same lines
/// without that mark, as an `unsaved-` record at a start, are listed `later-version`. Mutation:
/// `restored` marks not considered (the project's record is then not listed, and the `unsaved-`
/// record is listed with its steps). Expected failure: this test, at the first entry.
#[test]
fn a_record_holding_a_restored_mark_is_listed_with_discard_only() {
    let s = site("kc36");
    let hex = saved(&s, 3, 0);
    let (with_mark, without_mark) = (restored(&s, &hex, true), restored(&s, &hex, false));
    let locations = file(&s, &hex, LOCATIONS);
    let kept = plant_as(&s, &hex, Some(&with_mark), &locations);
    let unsaved = plant(&s, &without_mark, &locations);
    let r = run(&s);
    let handle = r.reopened(&s.folder);
    let later = RecoverableData::CannotBeOffered {
        reason: CannotBeOfferedReason::LaterVersion,
    };
    let l = r.list(Some(&handle));
    assert_eq!(
        (listed(&l), &l.records[0].data),
        (vec![kept.as_str()], &later)
    );
    assert!(s.root.join(&kept).join(HISTORY).exists());
    // The two records hold the same first step, so the project's is removed before the start.
    std::fs::remove_dir_all(s.root.join(&kept)).expect("the project's record removed");
    let l = r.list(None);
    assert_eq!(
        (listed(&l), &l.records[0].data),
        (vec![unsaved.as_str()], &later)
    );
}

/// **K-C37.** A live run holds the twin of the record. Mutation: step 3a skipped. Expected failure:
/// this test, at the refusal.
#[test]
fn recovering_an_unsaved_record_whose_twin_a_live_run_holds_is_refused_as_locked() {
    let s = site("kc37");
    let name = crashed(&s, 2);
    let hex = twin(&s, &name);
    let _holder = held(&s, &hex);
    let before = file(&s, &name, HISTORY);
    let r = run(&s);
    assert_eq!(
        code(r.recover(&name, None)),
        "skp.recoverable_record_locked"
    );
    assert_eq!(file(&s, &name, HISTORY), before);
    assert!(r.host.catalog().names().is_empty());
}

/// **K-C38.** The `<hex>` folder holds a byte copy of the record's `locations.json` and a
/// temporary history, and no `history.jsonl`. Mutation: a candidate with no history withholds.
/// Expected failure: this test, at the list.
#[test]
fn an_unsaved_record_whose_projects_folder_holds_no_history_is_listed() {
    let s = site("kc38");
    let name = crashed(&s, 2);
    let hex = plant_as(
        &s,
        &format!("{:032x}", 7),
        None,
        &file(&s, &name, LOCATIONS),
    );
    std::fs::write(s.root.join(&hex).join("history.jsonl.tmp-0123"), b"x").expect("a temporary");
    let l = run(&s).list(None);
    assert_eq!((listed(&l), l.more), (vec![name.as_str()], false));
}

/// **K-C39.** The project's folder holds its `locations.json` and a temporary history, and no
/// `history.jsonl`. At its open nothing is listed and the folder is cleared. Mutation: the folder
/// left in place. Expected failure: this test, at the folder's removal.
#[test]
fn a_projects_folder_with_no_history_is_cleared_at_its_open() {
    let s = site("kc39");
    let hex = saved(&s, 1, 0);
    let dir = s.root.join(&hex);
    std::fs::remove_file(dir.join(HISTORY)).expect("the history removed");
    std::fs::write(dir.join("history.jsonl.tmp-0123"), b"x").expect("a temporary");
    assert!(
        dir.join(LOCATIONS).exists(),
        "the folder keeps its locations"
    );
    let r = run(&s);
    let handle = r.reopened(&s.folder);
    assert!(r.list(Some(&handle)).records.is_empty());
    assert!(!dir.exists(), "the folder is gone");
}

/// **K-C40.** A project saved and its recorder ended normally, which leaves no folder for it; then
/// the project is reopened in a new recorder. At its open nothing is listed and nothing is removed.
/// Mutation: the clear run on an absent folder, its removal errors returned. Expected failure: this
/// test, at the list.
#[test]
fn a_reopen_with_no_record_folder_lists_nothing_and_removes_nothing() {
    let s = site("kc40");
    let first = run(&s);
    let handle = first.open(&s.data);
    first.step(&handle, 0.35);
    first.save(&handle, &s.folder);
    first.recorder.end_session();
    drop((handle, first));
    let r = run(&s);
    let handle = r.reopened(&s.folder);
    let before = names(&s.root);
    assert!(r.list(Some(&handle)).records.is_empty());
    assert_eq!(names(&s.root), before);
}

/// **K-C41.** A project's folder with an empty history is left unlocked at its open. Mutation: the
/// 0-byte check removed at an open. Expected failure: this test, at the list.
#[test]
fn a_projects_folder_with_an_empty_history_is_left_unlocked_at_its_open() {
    let s = site("kc41");
    let hex = saved(&s, 1, 2);
    std::fs::write(s.root.join(&hex).join(HISTORY), b"").expect("an empty history");
    let locations = file(&s, &hex, LOCATIONS);
    let r = run(&s);
    let handle = r.reopened(&s.folder);
    assert!(r.list(Some(&handle)).records.is_empty());
    assert_eq!(
        (file(&s, &hex, HISTORY), file(&s, &hex, LOCATIONS)),
        (Vec::new(), locations)
    );
}

/// `dir` made unreadable to this process, or readable again, by its mode, and whether the system
/// said it was done. Linux and macOS only: on Windows the folder is held open instead (see
/// [`Unreadable`]).
#[cfg(unix)]
fn set_readable(dir: &Path, yes: bool) -> bool {
    use std::os::unix::fs::PermissionsExt;
    let mode = std::fs::Permissions::from_mode(if yes { 0o755 } else { 0o000 });
    std::fs::set_permissions(dir, mode).is_ok()
}

/// A folder made unreadable by [`set_readable`]; it is readable again when this is dropped, so a
/// test that panics leaves nothing a later run or a person cannot delete.
#[cfg(unix)]
struct Unreadable {
    dir: PathBuf,
    restored: bool,
}

#[cfg(unix)]
impl Unreadable {
    fn new(dir: &Path) -> Self {
        assert!(set_readable(dir, false), "the folder was made unreadable");
        Unreadable {
            dir: dir.to_path_buf(),
            restored: false,
        }
    }

    fn restore(&mut self) {
        assert!(
            set_readable(&self.dir, true),
            "the folder was made readable"
        );
        self.restored = true;
    }
}

#[cfg(unix)]
impl Drop for Unreadable {
    fn drop(&mut self) {
        if !self.restored && !set_readable(&self.dir, true) {
            eprintln!("{} could not be made readable again", self.dir.display());
        }
    }
}

/// A folder made unreadable to this process by holding it open: the guard opens it with list
/// access and share mode `0`, so another open of it that asks to read, write or delete it,
/// `std::fs::read_dir`'s among them, fails while the handle is held. The handle is closed by
/// `restore` or when the guard is dropped, a panic included, so nothing stays locked. This is
/// the means of
/// `an_unlistable_directory_arms_checks_only_with_its_reason` in
/// `engine/tests/source_watch_adapter.rs`, and it is used here because an `icacls` deny did not
/// stop this process's own listing of a folder in the worker's shell. The two flags are the
/// Win32 constants written as plain integers, so no crate is needed.
#[cfg(windows)]
struct Unreadable {
    held: Option<std::fs::File>,
}

#[cfg(windows)]
impl Unreadable {
    fn new(dir: &Path) -> Self {
        use std::os::windows::fs::OpenOptionsExt;
        const FILE_LIST_DIRECTORY: u32 = 1;
        const FILE_FLAG_BACKUP_SEMANTICS: u32 = 0x0200_0000;
        let held = OpenOptions::new()
            .access_mode(FILE_LIST_DIRECTORY)
            .share_mode(0)
            .custom_flags(FILE_FLAG_BACKUP_SEMANTICS)
            .open(dir)
            .expect("the folder was held open with share mode 0");
        Unreadable { held: Some(held) }
    }

    fn restore(&mut self) {
        drop(self.held.take());
    }
}

/// **K-C43** (Amendment 31 item 4). A start whose session store's folder is there and cannot be
/// read is refused, and a start whose store folder is not there lists nothing. In order: (1) no
/// store folder, an empty list with `more` false; (2) a crashed run's record is listed; (3) the
/// folder unreadable, a refusal with the code, a `detail` that begins `read_dir: ` and no path;
/// (4) access restored, the record's two files as they were and the record listed again.
/// Mutation M-K43: in `walk`, Old `walked.unreadable = Some(e);`, New `drop(e);`. Expected
/// failure: this test, at step (3)'s refusal assertion. Mutation M-K43-A: in `folder_names`, Old
/// `Err(e) if e.kind() == ErrorKind::NotFound => return Ok(Vec::new()),`, New: the line removed.
/// Expected failure: this test, at step (1)'s assertion.
#[test]
fn a_start_whose_session_store_cannot_be_read_is_refused_and_one_with_no_store_lists_nothing() {
    let s = site("kc43");
    let r = run(&s);
    let start = || ListRecoverableRequest {
        skp: SKP_VERSION.to_string(),
        dataset: None,
    };
    assert!(!s.root.exists(), "the site has no store folder yet");
    let none = r.recorder.list_recoverable(start());
    let none = none.map(|l| (l.records.len(), l.more));
    assert_eq!(none, Ok((0, false)), "(1) no store folder lists nothing");

    let name = crashed(&s, 2);
    let (history, locations) = (file(&s, &name, HISTORY), file(&s, &name, LOCATIONS));
    assert!(!history.is_empty() && !locations.is_empty());
    let l = r.list(None);
    assert_eq!((listed(&l), l.more), (vec![name.as_str()], false), "(2)");

    let mut denied = Unreadable::new(&s.root);
    let reply = r.recorder.list_recoverable(start());
    let refusal = match &reply {
        Err(e) => e,
        Ok(_) => panic!("(3) a store that cannot be read is refused; the start answered {reply:?}"),
    };
    assert_eq!(refusal.code, "skp.session_history_unwritable");
    let keys: Vec<&str> = refusal.fields.keys().map(String::as_str).collect();
    assert_eq!(keys, ["detail"]);
    let detail = &refusal.fields["detail"];
    assert!(detail.starts_with("read_dir: ") && detail.len() > "read_dir: ".len());
    let root = s.root.display().to_string();
    assert!(
        !detail.contains(&root) && !detail.contains(&name),
        "{detail}"
    );
    let said = "[P6 placeholder] the session store could not be read, so no record is listed:";
    assert_eq!(refusal.message, format!("{said} {detail}"));

    denied.restore();
    assert_eq!(
        (file(&s, &name, HISTORY), file(&s, &name, LOCATIONS)),
        (history, locations),
        "(4) the record's files are as they were"
    );
    let l = r.list(None);
    assert_eq!((listed(&l), l.more), (vec![name.as_str()], false), "(4)");
}

/// **K-C44b** (Amendment 56 item 4), the behaviour beside K-C44a. Two start listings of one run,
/// through the one recorder the product shares between threads, are released together by a barrier,
/// over many rounds in one run of this test; each round's two replies offer the record the run does
/// not hold. The test stops at its first bad round and names it. It is not the row's proof (that is
/// K-C44a, whose red does not depend on how the threads fall): under the mutation its result is
/// recorded as it falls. Expected failure under M-K44: this test, at a round when the two listings'
/// probes meet, if one does.
#[test]
fn two_listings_of_one_run_released_together_each_offer_the_record() {
    const ROUNDS: usize = 200;
    let s = site("kc44b");
    let name = crashed(&s, 2);
    let r = run(&s);
    let start = || ListRecoverableRequest {
        skp: SKP_VERSION.to_string(),
        dataset: None,
    };
    for round in 1..=ROUNDS {
        let released = Arc::new(Barrier::new(2));
        let listings: Vec<_> = (0..2)
            .map(|_| {
                let (recorder, released) = (r.recorder.clone(), released.clone());
                std::thread::spawn(move || {
                    released.wait();
                    recorder.list_recoverable(start())
                })
            })
            .collect();
        for (n, listing) in listings.into_iter().enumerate() {
            let reply = listing.join().expect("a listing's thread ends");
            let said = reply.map(|l| (listed(&l).iter().map(|s| s.to_string()).collect(), l.more));
            assert_eq!(
                said,
                Ok((vec![name.clone()], false)),
                "round {round} of {ROUNDS}, listing {n}: the record is offered"
            );
        }
    }
}

/// The first two of the three runs of K-C47 and K-C48 (the architect's read of 2b18cdad, section 1;
/// Amendment 58 item 5): R0 saves a project from an open that took no step, so it leaves no record;
/// R1 reopens the project and takes one step, which makes an `unsaved-` record carrying the
/// project's dataset identity, and ends without `end_session`. The project's record name, its 32
/// hex, and the record R1 left.
fn a_project_and_a_record_left_by_its_reopen(s: &Site) -> (String, String) {
    let hex = saved(s, 0, 0);
    assert!(names(&s.root).is_empty(), "R0 leaves no record");
    let r1 = run(s);
    let handle = r1.reopened(&s.folder);
    r1.step(&handle, 0.4);
    drop((handle, r1));
    let left = names(&s.root);
    assert!(
        left.len() == 1 && left[0].starts_with("unsaved-"),
        "R1 leaves one `unsaved-` record: {left:?}"
    );
    (hex, left[0].clone())
}

/// The third run's own moves after its start's list: it reopens the project, takes a step and
/// saves, which moves its own `unsaved-` record to the project's record, held by this run.
fn this_run_reopens_steps_and_saves(r2: &Run, s: &Site, hex: &str) {
    let handle = r2.reopened(&s.folder);
    r2.step(&handle, 0.6);
    let project = r2.save(&handle, &s.folder);
    assert_eq!(
        project,
        format!("spatial://project/{hex}"),
        "the project's identity"
    );
    let held = names(&s.root);
    assert!(
        held.iter().any(|n| n == hex),
        "this run holds the project's record: {held:?}"
    );
}

/// **K-C47** (Amendment 58 item 5). Three runs, with the real save and the real project open: R0
/// saves the project, R1 reopens it and leaves a record, R2 lists its start, reopens the project,
/// steps and saves, and then accepts the start's entry. R2 holds the project's record, whose
/// `locations.json` is the entry's own; it is no twin, and Recover is accepted. Mutation (M-K47): in
/// `twin_check`, this run's names not removed from the candidates. Expected failure: this test, at
/// the answer to Recover, which is then `skp.recoverable_record_locked`, from the lock that this
/// run's own history holds: no timing is in it.
#[test]
fn recover_of_a_start_entry_is_accepted_when_this_run_holds_the_projects_record() {
    let s = site("kc47");
    let (hex, y) = a_project_and_a_record_left_by_its_reopen(&s);
    let r2 = run(&s);
    let at_start = r2.list(None);
    assert_eq!(
        (listed(&at_start), at_start.more),
        (vec![y.as_str()], false),
        "R2's start offers the record R1 left"
    );
    this_run_reopens_steps_and_saves(&r2, &s, &hex);
    let answer = r2.recover(&y, None).map(|_| ()).map_err(|e| e.code);
    assert_eq!(
        answer,
        Ok(()),
        "Recover of the start's entry is accepted: the project's record this run holds is no twin"
    );
}

/// **K-C48** (Amendment 58 item 5). The same three runs; after R2's moves a second start's list,
/// which stands for a reload of the page, lists the record R1 left, with `more` false. Mutation
/// (M-K48): in the dedupe, this run's names not removed from the candidates. Expected failure: this
/// test, at the second list, which then withholds the record and sets `more`: no timing is in it.
#[test]
fn a_second_start_list_offers_the_record_when_this_run_holds_the_projects_record() {
    let s = site("kc48");
    let (hex, y) = a_project_and_a_record_left_by_its_reopen(&s);
    let r2 = run(&s);
    let at_start = r2.list(None);
    assert_eq!(
        (listed(&at_start), at_start.more),
        (vec![y.as_str()], false),
        "R2's start offers the record R1 left"
    );
    this_run_reopens_steps_and_saves(&r2, &s, &hex);
    let again = r2.list(None);
    assert_eq!(
        (listed(&again), again.more),
        (vec![y.as_str()], false),
        "a second start's list offers it: the project's record this run holds is no twin"
    );
}

/// **N-1, line 4's kernel part.** This test records what the kernel does today with a project's
/// record that a Recover applied to an open and whose open is then closed: the record is not
/// offered at the project's next reopen in this run, and a normal end removes it, which is the
/// loss. It asserts present behaviour and carries no expected-failure mark; the fix's form
/// decides what becomes of the record (ADV-2026-12-16-28 item 4) and reads this test again.
/// Mutation: the `Record` not pushed to the recorder's state in `StepRecorder::push`. Expected
/// failure: this test, at "not offered at the project's next reopen in this run". OBSERVED AT
/// 5c01a53a854f8ef67ce5b4e2501a333d5f6961e1: the test FAILED at "not offered at the project's next reopen in this run"; K-C13's
/// and K-C21's tests failed with it. Reverted after observing.
#[test]
fn a_projects_record_recovered_then_its_open_closed_is_not_offered_at_a_reopen_in_the_run_and_is_removed_at_a_normal_end(
) {
    let s = site("n1-late-recover");
    let hex = saved(&s, 1, 2);
    let r = run(&s);
    let p = r.reopened(&s.folder);
    assert_eq!(
        listed(&r.list(Some(&p))),
        [hex.as_str()],
        "the project's record is offered at its open"
    );
    let reply = r.recover(&hex, Some(&p)).expect("recovered");
    assert_eq!(
        (
            reply.dataset.as_str() == p.as_str(),
            reply.opened.is_none(),
            !reply.steps.is_empty()
        ),
        (true, true, true),
        "the reply the page applies: the open's handle, nothing opened, the kept steps"
    );
    r.host
        .close_dataset(spatial_skp::v0::CloseDatasetRequest {
            skp: SKP_VERSION.to_string(),
            dataset: p.clone(),
        })
        .expect("closed");
    let again = r.reopened(&s.folder);
    assert!(
        r.list(Some(&again)).records.is_empty(),
        "not offered at the project's next reopen in this run"
    );
    r.recorder.end_session();
    assert!(!s.root.join(&hex).exists(), "removed at a normal end");
}

/// **T1** (the reopened filter's form, section 9). A later run takes a style step and saves the
/// filter the reopen replied. Mutation: `open_project` passes `None` to `reopened`.
#[test]
fn a_reopened_project_with_a_filter_and_a_style_step_takes_the_mark_and_is_not_offered() {
    // Its own folder, then a second folder answered each way.
    for (case, answer) in [
        ("own", None),
        ("copy", Some("copy")),
        ("same", Some("same")),
    ] {
        let s = site(&format!("filter-t1-{case}"));
        saved_filtered(&s);
        let folder = answer.map_or_else(|| s.folder.clone(), |_| second_folder(&s));
        let r = run(&s);
        let reply = r.reopen(&folder, json!(answer));
        let handle = serde_json::from_value(reply["opened"]["dataset"].clone()).expect("a handle");
        let filter = reply["opened"]["workspace"]["filter"]["predicate"].as_str();
        assert_eq!(filter, Some(FILTER), "{case}");
        r.step(&handle, 0.35);
        let saved = r.save_with(&handle, &folder, filter);
        assert_eq!(saved.history_mark, HistoryMarkState::Written, "{case}");
        drop((handle, r));
        let hex = hex_of(&saved.project);
        let kept = lines(&s, &hex);
        assert!(
            kept.len() == 3
                && kept[1].starts_with(r#"{"step""#)
                && kept[2].starts_with(r#"{"mark":{"kind":"saved-here""#),
            "{case}: a header, the step and one mark: {kept:?}"
        );
        let next = run(&s);
        let handle = next.reopened(&folder);
        assert!(next.list(Some(&handle)).records.is_empty(), "{case}");
        assert!(!s.root.join(&hex).exists(), "{case}: the record is gone");
    }
}

/// **T2.** Mutation: `mark_saved_here` takes the base (`take`) in place of cloning it.
#[test]
fn a_save_does_not_use_up_the_filter_a_project_started_from() {
    let s = site("filter-t2");
    saved_filtered(&s);
    let r = run(&s);
    let handle = r.reopened(&s.folder);
    let save = || r.save_with(&handle, &s.folder, Some(FILTER)).history_mark;
    let before_any_step = save();
    r.step(&handle, 0.35);
    let first = save();
    r.step(&handle, 0.35);
    use HistoryMarkState::{Withheld as No, Written as Yes};
    assert_eq!([before_any_step, first, save()], [No, Yes, Yes]);
}

/// **T3.** Mutation: `reopened` stores the filter only when the record is not held.
#[test]
fn a_second_reopen_in_the_run_that_holds_the_record_starts_from_the_filter_too() {
    let s = site("filter-t3");
    saved_filtered(&s);
    let r = run(&s);
    let step_and_save = || {
        let handle = r.reopened(&s.folder);
        r.step(&handle, 0.35);
        let mark = r.save_with(&handle, &s.folder, Some(FILTER)).history_mark;
        r.close(&handle);
        mark
    };
    let marks = [step_and_save(), step_and_save()];
    assert_eq!(marks, [HistoryMarkState::Written; 2]);
}

/// **T4.** A recovered record with no filter step, and the same offer answered with Discard.
/// Mutation: `push` in `kernel/src/recovery.rs` sets `started_filter` to `None`.
#[test]
fn a_save_after_a_recover_with_no_filter_step_takes_the_mark() {
    for (case, recover) in [("recover", true), ("discard", false)] {
        let s = site(&format!("filter-t4-{case}"));
        let hex = saved_filtered(&s);
        // A later run steps, saves, steps once more and ends without `end_session`.
        let r = run(&s);
        let handle = r.reopened(&s.folder);
        r.step(&handle, 0.35);
        r.save_with(&handle, &s.folder, Some(FILTER));
        r.step(&handle, 0.35);
        drop((handle, r));
        let r = run(&s);
        let handle = r.reopened(&s.folder);
        assert_eq!(listed(&r.list(Some(&handle))), [hex.as_str()], "{case}");
        if recover {
            r.recover(&hex, Some(&handle)).expect("recovered");
        } else {
            r.discard(&hex).expect("discarded");
            r.step(&handle, 0.35);
        }
        let saved = r.save_with(&handle, &s.folder, Some(FILTER));
        assert_eq!(saved.history_mark, HistoryMarkState::Written, "{case}");
        drop((handle, r));
        let next = run(&s);
        let handle = next.reopened(&s.folder);
        assert!(next.list(Some(&handle)).records.is_empty(), "{case}");
    }
}

/// **T5.** Mutation: the base is the filter of the file the save reads before it replaces it.
#[test]
fn a_project_file_changed_on_the_disk_does_not_change_the_filter_a_reopen_started_from() {
    let s = site("filter-t5");
    let path = s.folder.join(PROJECT_FILE_NAME);
    let r = run(&s);
    let handle = r.open(&s.data);
    r.save(&handle, &s.folder);
    let unfiltered = std::fs::read(&path).expect("the earlier file");
    r.filter_step(&handle, Some(FILTER));
    r.save_with(&handle, &s.folder, Some(FILTER));
    r.recorder.end_session();
    drop((handle, r));
    let r = run(&s);
    let handle = r.reopened(&s.folder);
    r.step(&handle, 0.35);
    std::fs::write(&path, unfiltered).expect("the earlier file put back");
    let saved = r.save_with(&handle, &s.folder, Some(FILTER));
    assert_eq!(saved.history_mark, HistoryMarkState::Written);
}

/// **T6.** Mutation: `differs` skips the filter when no step set one.
#[test]
fn a_filter_that_changed_with_no_step_recorded_takes_no_mark() {
    let s = site("filter-t6");
    saved_filtered(&s);
    let r = run(&s);
    let handle = r.reopened(&s.folder);
    r.step(&handle, 0.35);
    let none = r.mark(&handle, &s.folder, None);
    assert_eq!(none, WITHHELD_FOR_FILTER, "saved with none");
    let other = r.mark(&handle, &s.folder, Some(OTHER_FILTER));
    assert_eq!(other, WITHHELD_FOR_FILTER, "then with another");
    // Another open of the run is given no base: this one's is its own.
    let plain = r.open(&s.data);
    r.step(&plain, 0.35);
    let own = s.dir.join("own");
    std::fs::create_dir(&own).expect("a folder");
    let saved = r.save_with(&plain, &own, Some(FILTER));
    let mark = saved.history_mark;
    assert_eq!(mark, HistoryMarkState::Withheld, "a plain open");
}

/// **T7.** Mutation: the base is taken before the step's value.
#[test]
fn a_filter_step_counts_over_the_filter_the_project_started_from() {
    let s = site("filter-t7");
    let hex = saved_filtered(&s);
    let r = run(&s);
    let handle = r.reopened(&s.folder);
    r.filter_step(&handle, Some(OTHER_FILTER));
    let held = r.mark(&handle, &s.folder, Some(FILTER));
    assert_eq!(held, WITHHELD_FOR_FILTER);
    drop((handle, r));
    let next = run(&s);
    let handle = next.reopened(&s.folder);
    assert_eq!(listed(&next.list(Some(&handle))), [hex.as_str()], "offered");
}

/// **T8.** Mutation: a step that cleared the filter falls back to the base.
#[test]
fn a_filter_cleared_by_a_step_is_not_taken_for_no_step() {
    let s = site("filter-t8");
    saved_filtered(&s);
    let r = run(&s);
    let handle = r.reopened(&s.folder);
    r.filter_step(&handle, None);
    let held = r.mark(&handle, &s.folder, Some(FILTER));
    assert_eq!(held, WITHHELD_FOR_FILTER, "saved with the filter");
    let none = r.mark(&handle, &s.folder, None);
    assert_eq!(none, HistoryMark::Written, "saved with none");
}

/// **T9.** Mutation: `reopened` empties what the held record's steps reach.
#[test]
fn a_filter_step_left_behind_by_a_reopen_in_the_same_run_still_withholds_the_mark() {
    let s = site("filter-t9");
    let hex = saved_filtered(&s);
    let r = run(&s);
    let handle = r.reopened(&s.folder);
    // A save before the step, so that the step is in the project's own record.
    r.save_with(&handle, &s.folder, Some(FILTER));
    r.filter_step(&handle, Some(OTHER_FILTER));
    r.close(&handle);
    let handle = r.reopened(&s.folder);
    let held = r.mark(&handle, &s.folder, Some(FILTER));
    assert_eq!(held, WITHHELD_FOR_FILTER);
    drop((handle, r));
    let next = run(&s);
    let handle = next.reopened(&s.folder);
    assert_eq!(listed(&next.list(Some(&handle))), [hex.as_str()], "offered");
}
