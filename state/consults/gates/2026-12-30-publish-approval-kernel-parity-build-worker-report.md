THE COLUMNS LINE at e05a38c66 on cb4e8621a: C1 red before, green after; S1 the same; K1 to K3, B1, B2 5 of 5 green; mutations red as named 8 of 8; the two sentences equal by bytes yes; 79 characters replaced and no other yes; suites 1617 passed of 1617; fmt 0; clippy 0; lines 337 of 452.

**Commits** on `cut/publish-approval-names-the-columns` in D:/wt/twin3-1224, not published, tree clean: 2c1d45361 (C1, S1), b4eb61890 (feat), 69bf58379 (K1 to K3, B1, B2, C2), 6248d3504 (mutation records), c935896a3 (README, two comments), e05a38c66 (KNOWN-LIMITATIONS). Nothing of mine runs; my holds are released.

**Red at BASE** (cb4e8621a plus the two tests; every set-up line met)
- C1, at its new assertion: `bare-yes: the prompt does not name the columns:`
- S1, at its new assertion: `assertion `left == right` failed`, `left: "Columns published: id, the geometry, and zo\u{1b}ne."`, `right: "Columns published: id, the geometry, and zo�ne."`

Neither of the form's wrong predictions came true: preflight admitted the hostile name and the style parser took S1's. C2 was not run on its own before the change; MC2 is its proof.

**Checks**
- `cargo test --workspace --locked --no-fail-fast`: exit 0; 1485 passed, 0 failed, 84 ignored.
- Shell crate tests, whole: exit 0; 132 passed, 0 failed.
- fmt, root and shell: 0 and 0.
- clippy, `-p spatial-kernel --all-targets` and shell `--all-targets`: 0 and 0. It warns; the three warnings it places in files I changed are on lines older than BASE. CI runs no clippy.
- verify-cites: its log ends `verify:cites PASS` (329 loose references advised). Its exit code went to the background output, which I did not open.
- verify-quotes on the 10 files: exit 0, PASS.
- DuckDB build output shows `CXX_x86_64-pc-windows-msvc = Some(clang-cl)`.

**Mutations,** each alone on 69bf58379, taken back by `git checkout`, `git diff --stat` empty after each
- MK1: `let mut names` and `names.sort();` added. Red: K1 (`left: "… a, b, c."`, `right: "… b, a, c."`), shell declared-order test.
- MK2: `name.replace(is_hidden, "\u{fffd}")` to `name.replace(char::is_control, "\u{fffd}")`. Red: K2, at `assert_eq!(replaced, hidden)`.
- MK3: `{}\n\` and `self.published_columns,` moved after the phrase line and `self.confirmation_phrase,`. Red: K3, at `at(&line) < at("This cannot be undone.")`.
- MB1: `compose_published_columns(&req.attributes)` to `(&[])`. Red: B1 (`left: "Columns published: id and the geometry only."`, `right: "… and b, zone."`), B2, C1.
- MB2: the `.map` to `.map(|name| name.to_string())`. Red: B2 (left holds `zone\r\n\u{1b}[2J`), K2, K3, S1.
- MC1: `{}\n\`, its blank line and `self.published_columns,` removed. Red: C1 (`bare-yes: the prompt does not name the columns:`), K3, B2.
- MC2: `eprint!("{}", _prompt.render());` added to `PreNamedApproval::respond`. Red: C2 (`--approve printed a prompt:`).
- MS1: in `compose_summary` the call replaced by its own `if` and `format!` with `request.attributes.join(", ")`. Red: S1 (`left: "… zo\u{1b}ne."`, `right: "… zo�ne."`). Shell tests only.

**The sentences** (script D:/wt-data/pk-build-1227/in/sentences.mjs, `node … D:/wt/twin3-1224`, exit 0). Its output:
```
directive 44 bytes 2f61670eaf360301 | composer 44 bytes 2f61670eaf360301 | Columns published: id, the geometry, and {}.
directive 44 bytes a8888ad17876d636 | composer 44 bytes a8888ad17876d636 | Columns published: id and the geometry only.
literals in the composer: 2; equal by bytes: yes
```

**What a person sees**
```
grantor        os-user <name>   grant expires in <n>s

Columns published: id, the geometry, and zone.

This cannot be undone. Nothing here can remove a published bundle.
Type the destination's name to approve, or anything else to refuse: <name>
> 
```
For the hostile name the line is: `Columns published: id, the geometry, and zone���[2J  destination    D:/elsewhere.`

**KNOWN-LIMITATIONS against the code: one clause for the reviewer, not changed by me.** Item 66's body, first added sentence: "Two names that differ only in those 79 characters look the same in the line." True where both names hold one of the 79 at the same places. Not true of `ab` and `a`, U+0001, `b`: only the second shows U+FFFD. I found the rest of items 1 to 3 true of the code; the sentence on other ways to mislead was read, not run.

**Callers** of `compose_published_columns` outside tests: `boundary::execute` (boundary.rs) and `compose_summary` (shell publish.rs). The shell passes `request.attributes`, the field `execute` reads. The other hits are the definition, the two imports and test code.

**Departures**
- Two `test:` commits after the feat, not one: mutations need a committed tree, and the records cite it.
- The whole workspace was tested (form and CI), not the kernel alone. The shell tests ran with `--no-default-features`.
- The feat commit's exact tree was not built alone: I kept K1 to K3 out of it by file copy.
- The composer's comment drops two sentences on what is reachable (false once the terminal calls it) and gains one on the replaced characters.
- The mutations ran in one hold, each over more than the named file.
- My hold script also ran `machine.ps1 status`, which the brief does not name.
- While waiting I made one call that only read the time, and one log read when you asked for status.
- README's "Last verified at" names the branch commit 69bf58379.

**Lines** (added plus removed, against each ceiling): approval.rs 128/175, boundary.rs 1/6, mod.rs 5/6, permission_boundary.rs 111/135, publish_cli.rs 13/18, publish.rs 61/90, the two e2e files 4/6, KNOWN-LIMITATIONS 8/8, kernel/README 6/8.

**Holds** (UTC, 2026-12-30; the floor held)
- red: 19:34:08 to about 20:12:18, from the log's birth and last write; whether another stood beside is not recorded.
- green 20:42:12 to 20:48:59; mutations 20:49:38 to 21:19:51; final 22:29:56 to 23:58:24. At each begin and end the status hold list showed no hold of this project but mine. Its `others` field read `SpatialIDE:shared`, which I take to count my own.

**Not done:** publish, gates, `publish.mjs` and `colour.mjs` (the tester's), the page's unit tests (CI's), plan checks beyond the two above. No app was started.

**Self-check:** the cross-module call uses the real signature; each claim above has a run or a named place; the line is implemented at this head; each new test reached its assertion (the mutations). Model: Sonnet 5.6, no override; no context handoff. Time was within 4 hours without the holds' waits; logs under 1 MB, in D:/wt-data/pk-build-1227/logs.

REPORT PATH: state/consults/gates/2026-12-30-publish-approval-kernel-parity-build-worker-report.md

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
