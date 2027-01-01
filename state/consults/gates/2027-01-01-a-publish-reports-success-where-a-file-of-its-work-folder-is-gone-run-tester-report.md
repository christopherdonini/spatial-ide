A: success, 0 of 4 listed files missing. B: success, 1 missing. C: success, 1 missing. D: success, 1 missing.
REPORT PATH: state/consults/gates/2027-01-01-a-publish-reports-success-where-a-file-of-its-work-folder-is-gone-run-tester-report.md

Model: Sonnet 5.6 (claude-sonnet-5-6); no override known to me; no context handoff. Checkout D:/wt/gone-file-0101 at 61cda97bf44a7b0810143b9b6a5af4e765327f64. Four probe tests appended at the end of kernel/tests/permission_boundary.rs, because its helpers are private to it. It is the only changed file; nothing committed. Each case goes through `boundary::execute` by `run_attempt`. The probe ran once and needed no correction: 4 passed, 20 filtered out. The tests assert that the hook deleted, not the outcome.

PRINTED LINES (run.log in D:/wt-data/gone-file-0101/logs)

A execute: SUCCESS partitions=1 rows=200
A destination stands: true
A data stands in it: true
A listed style.json: present
A listed data/part-00000.arrows: present
A listed viewer/NOTICE.txt: present
A listed viewer/index.html: present
A audit outcome row: outcome="success" manifest_hash present=true
A listed=4 missing=0

HOOK at writing-viewer: deleted data/part-00000.arrows in the work folder
B execute: SUCCESS partitions=1 rows=200
B destination stands: true
B data stands in it: true
B listed style.json: present
B listed data/part-00000.arrows: missing
B listed viewer/NOTICE.txt: present
B listed viewer/index.html: present
B audit outcome row: outcome="success" manifest_hash present=true
B listed=4 missing=1

HOOK at finalizing: deleted data/part-00000.arrows in the work folder
C execute: SUCCESS partitions=1 rows=200
C destination stands: true
C data stands in it: true
C listed style.json: present
C listed data/part-00000.arrows: missing
C listed viewer/NOTICE.txt: present
C listed viewer/index.html: present
C audit outcome row: outcome="success" manifest_hash present=true
C listed=4 missing=1

HOOK at writing-manifest: deleted style.json in the work folder
D execute: SUCCESS partitions=1 rows=200
D destination stands: true
D data stands in it: true
D listed style.json: missing
D listed data/part-00000.arrows: present
D listed viewer/NOTICE.txt: present
D listed viewer/index.html: present
D audit outcome row: outcome="success" manifest_hash present=true
D listed=4 missing=1

VERIFIER (verify-bundle, once per bundle)
- A: exit 0. `verified true`, partitions 1, rows 200.
- B: exit 1. `[verify] FAILED asset-missing: data/part-00000.arrows: The system cannot find the file specified. (os error 2)`
- C: exit 1. The same line as B.
- D: exit 1. `[verify] FAILED asset-missing: D:\wt-data\gone-file-0101\tmp\spatial-kernel-permission-tests\gone-file-D\out\style.json: The system cannot find the file specified. (os error 2)`

HOOK SOURCE
```rust
// enum GoneTarget { Nothing, Partition, Style }
// DeleteAtPhase { parent, destination_name: "out", when, target, deletions: AtomicUsize }
impl PublishProgress for DeleteAtPhase {
    fn phase(&self, phase: PublishPhase) {
        if phase != self.when { return; }
        let rel = match self.target {
            GoneTarget::Nothing => return,
            GoneTarget::Partition => spatial_kernel::bundle::partition_path(0),
            GoneTarget::Style => spatial_kernel::bundle::STYLE_PATH.to_string(),
        };
        let prefix = format!(".{}.staging-", self.destination_name);
        let work: Vec<PathBuf> = std::fs::read_dir(&self.parent).unwrap()
            .filter_map(|e| e.ok())
            .filter(|e| e.file_name().to_string_lossy().starts_with(&prefix))
            .map(|e| e.path()).collect();
        assert_eq!(work.len(), 1, "expected one work folder, found {work:?}");
        let file = work[0].join(&rel);
        assert!(file.starts_with(&self.parent), "outside the workspace");
        assert!(file.is_file(), "not there before: {}", file.display());
        std::fs::remove_file(&file).unwrap();
        assert!(!file.exists(), "still there after: {}", file.display());
        self.deletions.fetch_add(1, Ordering::SeqCst);
        println!("HOOK at {}: deleted {rel} in the work folder", phase.as_str());
    }
    fn partition_written(&self, _: usize, _: usize, _: u64) {}
}
```
After `run_attempt`, each case asserts that the deletion count is 0 for A and 1 for B, C and D. Phases: A and B `WritingViewer`, C `Finalizing`, D `WritingManifest`. The whole probe is in D:/wt-data/gone-file-0101/tmp/probe.rs.

HOLD
One shared hold, begun 2027-01-01T18:08:08Z, ended 18:09:36Z, released with exit 0. The machine hash check passed. The floor held at all four readings: first, after the test build, after the example build, last. Test build, example build and probe run each exit 0. Only the project's own crates were compiled, so no `CXX_x86_64-pc-windows-msvc` line was printed, neither clang-cl nor None.

FOUR FAILURE CLASSES for this harness
- Interface: `boundary::execute` with a progress observer. The app's export is not driven.
- Reports: every result above is in run.log or verify.log.
- Operator-facing lines: no results file was written.
- Assertion reached: all four cases passed the deletion-count assertion and printed their last line.

WHAT THIS DOES NOT SHOW
- The app's own export, or what its screen says.
- Another program's real deletion or its timing; the hook deletes in-process at a phase callback.
- macOS or Linux.
- A copied folder.
- A bundle with more than one partition, a deleted viewer asset, manifest or build-info.json, or a changed (not deleted) file.
- A deletion after the last callback and before the rename at any other point than the start of `Finalizing`.

PLACES WHERE I LEFT THE PAGE
- Beyond the READ list, inside the checkout, I read kernel/src/bundle/mod.rs (path constants), the manifest-building lines of publish/mod.rs, the PublishPhase trait block and .cargo/config.toml. I also listed D:/wt-data/tools and read floor.sh.
- In the copied hold.sh, the only change is the -What text. The work is in tmp/work.sh.
- The listed files are style.json (by the `STYLE_PATH` constant) plus the manifest's `data.partitions` and `viewer` entries. build-info.json is not listed and was not checked.
- The verifier was given the bundle paths without the `\\?\` prefix.
- `run_attempt` points SPATIAL_IDE_AUDIT_LOG at a file in each case's workspace under tmp/, over the script's outer value.
- The verifier's manifest digest line is left out of this report. It is in verify.log.
- One read's output was too large and was saved by the harness. I did not open the saved file and read again in parts.

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
