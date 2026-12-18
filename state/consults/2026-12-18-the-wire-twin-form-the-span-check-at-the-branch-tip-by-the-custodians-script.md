# The wire twin's form: the span check at the branch tip, by the custodian's script

Run by the custodian, read only, in the main checkout; its output file was last written at 2026-12-18T04:40:18Z (the file's mtime): `node span-wiretwin-1218.mjs a2df5097c81ce48570750596b5cc96e38666edbb 270ab47fa7e4cfcdcb601b8c129267860263a945`. The script is the custodian's, in the session's scratch folder, not in the repository: 4711 B, sha256 bab50cae2a1c1739bcb68b472bcd25f50e81f72c7356925db9ed1cbd989fa8f5. Its exit code was 0. Main at a2df5097c81ce48570750596b5cc96e38666edbb holds the twin form; release/v0.2's tip at the run was 270ab47fa7e4cfcdcb601b8c129267860263a945. Its output, whole:

The twin form `governance/forms/protocol/G-AC10-WIRE-REFUSALS-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md` is in main at a2df5097; its section 0.2 takes the Old blocks of main's form `governance/forms/protocol/G-AC10-WIRE-REFUSALS-13-TO-20-PREREGISTRATION.md`, read at the same commit.
Old blocks found in main's form: 9 (expected 9: wordings 13 to 20 and the X17 comment). Searched on release/v0.2 at 270ab47fa7e4cfcdcb601b8c129267860263a945.

- Main's form line 67: the Old in `engine/src/attributes.rs`, 6 line(s): found 1 time(s) whole on the branch at 270ab47f.
  - Its line `"refused: '{column}' is named twice in the declared projection"` is in 1 file(s) outside state/, governance/, site/ and spikes/: engine/src/attributes.rs. As the form names it.

- Main's form line 87: the Old in `engine/src/attributes.rs`, 4 line(s): found 1 time(s) whole on the branch at 270ab47f.
  - Its line `"refused: '{column}' is the geometry column; it already travels as GeoArrow"` is in 1 file(s) outside state/, governance/, site/ and spikes/: engine/src/attributes.rs. As the form names it.

- Main's form line 105: the Old in `engine/src/attributes.rs`, 5 line(s): found 1 time(s) whole on the branch at 270ab47f.
  - Its line `"refused: '{column}' is this dataset's identity column; it already travels as \` is in 1 file(s) outside state/, governance/, site/ and spikes/: engine/src/attributes.rs. As the form names it.

- Main's form line 125: the Old in `engine/src/attributes.rs`, 5 line(s): found 1 time(s) whole on the branch at 270ab47f.
  - Its line `"refused: '{}' is not addressable — {detail}",` is in 1 file(s) outside state/, governance/, site/ and spikes/: engine/src/attributes.rs. As the form names it.

- Main's form line 164: the Old in `engine/src/attributes.rs`, 10 line(s): found 1 time(s) whole on the branch at 270ab47f.
  - Its line `"refused: '{}' is not a column this dataset carries (it has: {}",` is in 1 file(s) outside state/, governance/, site/ and spikes/: engine/src/attributes.rs. As the form names it.

- Main's form line 198: the Old in `kernel/src/skp.rs`, 2 line(s): found 1 time(s) whole on the branch at 270ab47f.
  - Its line `"refused: an empty projection ('columns: []') is not admitted; the wire's own \` is in 1 file(s) outside state/, governance/, site/ and spikes/: kernel/src/skp.rs. As the form names it.

- Main's form line 212: the Old in `engine/src/attributes.rs`, 5 line(s): found 1 time(s) whole on the branch at 270ab47f.
  - Its line `"refused: the declared projection names {saw} column(s), over the declared ceiling \` is in 1 file(s) outside state/, governance/, site/ and spikes/: engine/src/attributes.rs. As the form names it.

- Main's form line 231: the Old in `engine/src/attributes.rs`, 8 line(s): found 1 time(s) whole on the branch at 270ab47f.
  - Its line `write!(f, "refused: '{column}' is {arrow_type} — {detail}")` is in 1 file(s) outside state/, governance/, site/ and spikes/: engine/src/attributes.rs. As the form names it.

- Main's form line 362: the Old in `kernel/src/skp.rs`, 3 line(s): found 1 time(s) whole on the branch at 270ab47f.
  - Its line `// operator-visible-text rule (RULED 2026-09-16, round 7, item 1). The former text told` is in 1 file(s) outside state/, governance/, site/ and spikes/: kernel/src/skp.rs. As the form names it.

- For information (main's section 0.3): `ColumnNameNotAddressable` outside the excluded folders on the branch: 6 file(s): engine/src/attributes.rs, engine/tests/b1_projection_hostile_names.rs, kernel/src/skp.rs, kernel/tests/publish.rs, kernel/tests/skp_projection.rs, protocol/skp/SKP-V0.md. The six files main's section 0.3 names.
- Error fixtures `protocol/skp/tests/data/v0-error-projection_*.json` on the branch at 270ab47f: 8.

RESULT: clean. Every Old is found whole once on the branch where the form names it, and its line nowhere else outside the excluded folders.

Note of 2026-12-18T05:31:03Z, the custodian's, on the form gate's finding D-4: in the output above each key line shows ' where the code at 270ab47f holds a backtick; the script printed them so (it replaces each backtick of the key line with an apostrophe before printing it in a code span; the script's sha256 bab50cae2a1c1739bcb68b472bcd25f50e81f72c7356925db9ed1cbd989fa8f5 as above). The form gate recomputed the result with the code's own bytes: 9 of 9 found whole once (`state/consults/gates/2026-12-18-strings-g-ac10-wire-refusals-twin-on-release-v0-2-form-gate-reviewer.md`, its check 4).
