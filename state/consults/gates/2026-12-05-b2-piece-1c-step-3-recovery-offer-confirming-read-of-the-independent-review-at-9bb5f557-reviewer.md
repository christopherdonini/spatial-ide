*The reviewer's confirming read of the independent review of PR 370, the recovery offer of B2 piece 1c step 3, at 9bb5f557. Its dispatch is noted at 2026-12-05T20:00:12Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-05T20:12:08Z (date -u, the hold note), with the harness's two-space indent removed (25109 bytes, sha256 32a043822f8096a828c54a99e2f67a9ae7fa592f9dc6660087957a000eb04168); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-05T20:00:03.260Z to 2026-12-05T20:10:36.037Z, the model claude-opus-5-5 only (149 records); tool_use items Bash 112, Read 58 as the script counts them over the records (the completion notice figure was not recorded in the hold note, so the counts stand as the script gives them); 56 Bash calls had the main checkout as their starting folder, the shell default; the facts script does not show their commands. No call refused. It is a read for the advisor, not a gate verdict.*

---

CONFIRMING READ 9bb5f557: TRUE C2, C3, E1, E2, E3, D1, D2; NOT TRUE none; CANNOT SAY none

cut/b2-piece-1c-step-3-recovery-offer @ 9bb5f55729408e67536bf1c8e320b0ab515e67a5. This is a read only. I built and ran nothing in the product: no cargo, npm, app or e2e. HEAD was 9bb5f557 and the porcelain was empty. All four ref/ files match the sizes and sha256 in SIZES.txt.

## 1. C1

ADV-2026-12-05-41 item 1 settles C1 on the record. I did not read it again.

## 2. The leads

### C2: at a project's open, a record whose data has moved is shown as not found, though the reopen opened the data and Recover would accept it.

**TRUE**

- **The code** (paraphrase, read).
  - `session_history.rs` `write_record` writes the record's `locations.json` once, with the data's absolute path: `let locations = locations_file(reference.uri(), ds.path())?;`. Nothing rewrites it later.
  - `project/mod.rs` `open_project` finds the data by a `relink` or by the project-relative locator (`data_at`, `check_inside`). On a relink it writes only the machine store's file: `write_machine_file(&identity_dir, store::LOCATIONS, &bytes)`.
  - `recovery.rs` `list_recoverable`, the at-open arm, calls `judge(read_seen(..), true)`. `judge` takes `place` from the record's own `locations.json`. `entry` then does this (verbatim):
```
        Say::Offer => match judged.place.as_deref().map(std::fs::metadata) {
            Some(Ok(_)) => RecoverableData::Found {},
            _ => RecoverableData::NotFound {},
        },
```
  - `RecoveryOffer.tsx` `entryOf` (verbatim): `if (data.state === "not-found") return { record: item.record, text: fill(NOT_FOUND_TEXT, { file }), file, recoverable: false };`
  - `recover_session` refuses only `Say::Only`, and `place` is `Some` because `locations.json` holds an entry. `adopt_bound` never reads `a.place`: it checks `bindable`, then `cut` and `push`. So Recover with the handle is accepted.
- **What the user sees:** R-S5 (`NOT_FOUND_TEXT`, "…cannot be found or read, so these changes cannot be recovered…") while the data is open on the map, with Discard only. A record that is not discarded keeps the open unbound, so a later save shows item 70's sign.
- **The ruled rule it says is wrong for a project's open:**
  - OPEN-1 (C), ruled by ADV-2026-11-23-16 item 1, as recorded in Amendment 4 item 1.
  - Its text is §2.3's data-state bullet, as Amendment 2 item 2 C-5 words it (verbatim):
```
the data's state, from metadata alone (OPEN-1 (C)): `std::fs::metadata` of the path `locations.json` records gives `found`, and any failure gives `not-found`.
```
  - The shell half is §2.7's bullet "a `not-found` entry offers Discard only;", which S-3 tests.
- **Declared?** No.
  - K-C5 and S-3 build the start arm only. `kernel/tests/recovery.rs` `the_offer_states_found_or_not_found_data` calls `r.list(None)`.
  - §9's OP-R4, "data moved, then not found, Discard only", does not separate the at-open arm.
  - Item 76's draft bullet on data that "cannot be found" covers data the reopen did not find. Here the reopen found it.
- **Part:**
  - The deciding lines are Part 1's and are not on Amendment 10 item 5's list: `entry` and `judge` (both arms), and `entryOf`.
  - The at-open arm of `list_recoverable` is "the open's step", which is on the list.
- **Correction:** code (kernel, and perhaps shell), plus a test. R-S5's words also become untrue in this case; they are under P6. No fix is proposed (check 3). It goes to the advisor with the architect's recommendation.

### C3: a list with no entries and `more: true` shows nothing.

**TRUE**

- **The code** (verbatim).
  - `RecoveryOffer.tsx`, the component's render: `  if (listed === null || listed.entries.length === 0) return null;`. The R-S7 footer is below that return.
  - The kernel gives exactly this reply. `list_recoverable`, the start arm: `Verdict::Locked | Verdict::Withheld => more = true,` pushes no entry, and `walk` sets `more` at the bound.
  - K-C23 (`past_the_dedupe_bound_no_unsaved_record_is_listed_and_more_is_set`): `assert_eq!((l.records.len(), l.more), (0, true));`
  - S-1 asserts `MORE_TEXT` only beside an entry: `listing([recordOf()], true)`.
- **Declared?** No. It contradicts the form's own drafts.
  - Item 76 draft, Amendment 4 item 10 (verbatim fragment): "A session that never saved is not listed at a start, and the start says that more are kept,"
  - ADR-036 note draft, Amendment 10 item 9, its item 3 (verbatim): "When it withholds a session, it says that more are kept."
- **Reach:** ordinary use can reach it, rarely. For example, another window holds the candidate `<hex>` history of the only taken record.
- **Part:** Part 1's. Part 2 has no shell surface (Amendment 10 item 3).
- **Correction:** code plus a test.
  - Code, in `frontends/shell/src/project/RecoveryOffer.tsx`. Old (once):
```
  if (listed === null || listed.entries.length === 0) return null;
```
    New:
```
  if (listed === null || (listed.entries.length === 0 && !listed.more)) return null;
```
  - Test, in `frontends/shell/src/project/RecoveryOffer.test.tsx`. The text is unrun; the row id is the form's to give. Old (once, LF):
```
    expect(texts(".recovery-more")).toEqual([MORE_TEXT]);
  });
```
    New:
```
    expect(texts(".recovery-more")).toEqual([MORE_TEXT]);
  });

  // RECORDED MUTATION (the row's id is the form's): the offer returns null on an empty list whatever `more` says. Expected failure: no footer shows.
  it("an_empty_list_with_more_shows_the_footer", async () => {
    mocks.list = listing([], true);
    await mount();
    expect(container.querySelectorAll(".recovery-entry")).toHaveLength(0);
    expect(texts(".recovery-more")).toEqual([MORE_TEXT]);
  });
```

### E1: no test above the kernel exercises Recover of a project's record (`opened: null`).

**TRUE**

- **The code.**
  - `App.recover.test.tsx`: S-4 and S-6 recover `UNSAVED`, using `recovered(...)`, whose `opened` is an object. S-5 asserts the list calls and the entry text only.
  - `RecoveryOffer.test.tsx`: every recover uses `opened`. A non-null `projectDataset` appears only in the refused-listing tests.
  - E-RECOVER covers the null-dataset arm only. K-C19 is kernel-side.
  - So `RecoveryOffer.tsx` `recover()`'s `projectDataset !== null` branch and `App.tsx` `handleRecovered`'s `next === null` arms run in no test.
- **The suspected point is true by reading** (not run).
  - `handleRecovered` (verbatim): `if (next === null) void applyFilterWith(step.params.filter, commit);`
  - `applyFilter` returns `{ kind: "refused", refusal }` without calling `commitActiveFilter`, and `handleRecovered` drops that outcome.
  - So a recovered filter that the viewport query refuses is shown nowhere, while the kernel's `reached` holds it.
- **Declared?** No. S-5's row (§4) is the list only. §9's seam line names E-RECOVER as the seam's e2e.
- **Part:** Part 1's.
- **Correction:** a test, in `frontends/shell/src/App.recover.test.tsx`. The text is unrun. Suggested mutation: the `void applyFilterWith(...)` line removed, which should fail the request assertion. Old (once, LF):
```
    expect(texts(".reopen-notice")).toEqual([CHANGED_TEXT.replace("{file}", "parcels.parquet").replace("{components}", "size, crs")]);
  });
});
```
  New:
```
    expect(texts(".reopen-notice")).toEqual([CHANGED_TEXT.replace("{file}", "parcels.parquet").replace("{components}", "size, crs")]);
  });

  // RECORDED MUTATION (the row's id is the form's): in `handleRecovered`, the `next === null` arm's `void applyFilterWith(...)` line removed. Expected failure: the last request carries no recovered filter.
  it("recover_of_a_projects_record_applies_the_steps_to_the_open_and_records_none", async () => {
    mocks.reopenReply = async () => ({
      opened: {
        project: "spatial://project/0000000000000000000000000000000a",
        dataset: "ds_00000000000000000000000000000002",
        session: "sr_00000000000000000000000000000002",
        workspace: { filter: null, clauses: [], style: { ...toStyleDocument(DEFAULT_STYLE_STATE) }, view: { centre: [encodeHexF64(2_600_000.5), encodeHexF64(1_200_000.25)], zoom: encodeHexF64(6.5) } },
        view: { state: "applies" },
        check: { observed: [], admission: [] },
        lineage: { folder_file: "absent", previous_file: null },
      },
    });
    mocks.recoverReply = async () => ({
      dataset: "ds_00000000000000000000000000000002",
      opened: null,
      steps: [
        { action: "filter.apply", params: { filter: { dialect: "duckdb-expr/0", predicate: "zone = 'a'" } } },
        { action: "style.set", params: { property: "fillOpacity", value: 0.5 } },
      ],
    });
    await mount();
    mocks.lists.push(async () => ({ records: [recordOf(PROJECT_RECORD)], more: false }));
    await click(".admission-open-project");
    await click(".recovery-recover");
    expect(mocks.recovers).toEqual([{ record: PROJECT_RECORD, dataset: "ds_00000000000000000000000000000002" }]);
    expect(mocks.requests.at(-1), "the recovered filter is queried on the open").toEqual({ dialect: "duckdb-expr/0", predicate: "zone = 'a'" });
    expect(mocks.styles.at(-1)?.fillOpacity, "the recovered style applies").toBe(0.5);
    expect(mocks.recorded, "no step is recorded for a recovery").toEqual([]);
  });
});
```
  - Whether a refused recovered filter should be shown is a code question for the advisor. It is not in this test.

### E2: "no reply carries a path" does not hold for `recover_session`.

**TRUE**

- **The code.**
  - `adopt_new` passes `open_under`'s error through unchanged; only a cancel is remapped.
  - `engine/src/dataset.rs`, the open's file check (verbatim): `"{} is not a readable file",` formatted with `path.display()`. That path is the one from the record's `locations.json`.
  - K-C22 (`a_refused_open_at_accept_leaves_the_record_byte_for_byte_and_listed`) asserts only `refused.starts_with("engine.")`.
  - The shell shows the message and logs it as `recover-refused` (`admitRecovered`, through `shownRefusal`).
- **The words that do not hold** (verbatim).
  - SKP-V0 §14.3:
```
- **No reply carries a path.** A refusal names the record's name as sent (control characters replaced and cut as §13.2's `file_name` is), a file by its fixed name, and an engine refusal keeps the engine's own message (§5).
```
  - `recovery.rs` module doc:
```
//! - **No reply carries a path.** The data's place is read from `locations.json`, and only its last
//!   name crosses, cut and marked as `open_project`'s `not_found` is.
```
  - §12.3 keeps the clause "and that message may name the path the engine was given"; §14.3 drops it.
- **Reach:** ordinary use reaches it. The data can be moved after the offer lists it as found, or the place can be a folder or an unreadable file, which `metadata` passes.
- **Declared?** The behaviour is. Amendment 2 item 2 C-3 carries SKP §12.3's engine-message exception into §2.4, §2.9 and §8 item 1 (paraphrase). The two passages above drop it.
- **Part:** §14.3 is on Amendment 10 item 5's list (SKP-V0 §13 to §15). The module doc is Part 1's only.
- **Correction:** words only. The reply does not change, so by ADV-2026-12-05-40 item 7 it is not something that "changes what a reply tells the page". No Old and New are given (check 3). Neither passage is, by my reading, the human's wording.
- **Posture sentences:**
  - (a) docs/09, read whole. **Changes nothing.** docs/09 covers local-first posture, grants, threats, the loopback socket and predicate admission. Paths in replies and logs are not covered. Credential redaction does not reach a data path. `admission-refused` and `reopen-refused` already log engine messages unedited.
  - (b) ADR-019 (Status, Context, Decision) and ADR-020 (Decision, Consequences). **Changes nothing.** A stream starts only by redeeming a control-plane ticket, and SKP-V0 §14.5 says `recover_session` opens no stream and mints no ticket.
  - (c) What the page may call. **Changes nothing.**
    - `capabilities/default.json` (`core:default`, `opener:default`, `dialog:default`) is unchanged by the piece.
    - The three commands are added to `generate_handler!` in `lib.rs`.
    - The page already receives the same absolute path through `describe`'s `source.path_display` (`kernel/src/skp.rs`, `path_display: ds.path().display().to_string()`) once a Recover opens the data.

### E3: K-C8 never provokes the refusal that its name and the writer's doc comment describe.

**TRUE**

- **The code.**
  - `session_history.rs` test `the_records_locations_writer_refuses_a_path_the_store_cannot_hold` opens by a relative path and asserts the absolute path reads back: `assert_eq!(entries[0].path, absolute);`.
  - The writer's doc, on `locations_file`, says a refused path "is refused as `skp.session_history_unwritable` naming `locations.json`". No test drives that refusal. `locations_file` has one caller, `write_record`, and no test calls it.
- **Reach:** not ordinary use. It needs a path that is not Unicode, which `open_dataset` cannot take, or one over 4,096 bytes.
- **Declared?** No. §2.5 says "The writer is a pure function under test." K-C8's row and Amendment 10 item 2's red-at-B bullet describe K-C8 as it is.
- **Part:** Part 1's.
- **Correction:** a test, in `kernel/src/session_history.rs`. The text is unrun.
  - Suggested mutation: `locations_file` writing the path lossily on the store writer's refusal, which should fail this test at `expect_err`.
  - If `std::path::absolute` refuses the long path on Windows, the `starts_with` assertion names that.
  - Old (once, LF, the file's end):
```
        let absolute = std::path::absolute(&at).expect("an absolute path");
        assert_eq!(entries[0].path, absolute);
    }
}
```
  - New:
```
        let absolute = std::path::absolute(&at).expect("an absolute path");
        assert_eq!(entries[0].path, absolute);
    }

    /// The record's `locations.json` writer refuses a path over the store's string bound as
    /// `skp.session_history_unwritable`, its `detail` naming `locations.json` and the rule, and
    /// returns no bytes. Mutation: `locations_file` writing the path lossily on the store writer's
    /// refusal. Expected failure: this test, at `expect_err`.
    #[test]
    fn the_records_locations_writer_refuses_a_path_over_the_stores_bound() {
        let at = std::env::temp_dir().join("a".repeat(store::LOCATIONS_LIMITS.max_string_bytes + 1));
        let refused = locations_file(&DatasetUri::mint(), &at).expect_err("refused");
        assert_eq!(refused.code, "skp.session_history_unwritable");
        let detail = &refused.fields["detail"];
        assert!(detail.starts_with("locations.json: the dataset's path is "), "{detail}");
        assert!(detail.ends_with("over the ceiling of 4096"), "{detail}");
    }
}
```

### D1: SKP §14.3 step (3) says "the same judgement as the list's", but Recover judges with `at_open` false.

**TRUE**

- **The code** (verbatim).
  - `recover_session`: `let judged = judge(Some(&seen), false);`
  - `list_recoverable`, the at-open arm: `Probe::Held(file) => Some(judge(read_seen(&dir, &file).as_ref(), true)),`
  - So a project's record with no step after its last mark is not listed at an open, but Recover with the handle accepts it.
- **Reach:** the shell recovers only listed entries, so ordinary use does not reach it.
- **Declared?** No. The form says the opposite: §2.3 has `recover_session` re-check "the listing conditions".
- **Part:** SKP-V0 §14 is on Amendment 10 item 5's list. The `judge` call sits in `recover_session`, beside the step 4a that Part 2 adds.
- **Correction:** words only, or code (judge a project's record with the at-open flag). That choice is the advisor's, given §2.3. Words, in `protocol/skp/SKP-V0.md` (not the human's wording). Old (once):
```
the read of the history and the same judgement as the list's, refused as
```
  New:
```
the read of the history and the same judgement as a start's list (a project's record with no step after its last `saved-here` mark, which a list at an open leaves out, is not refused here), refused as
```
  - Checked against the code: a start calls `judge(.., false)`, as `recover_session` does; `Say::Quiet` arises only with `at_open` true; only `Say::Only` is refused.

### D2: the doc comment of `folder_names` states a Windows fact that no test shows.

**TRUE**

- **The code.**
  - The doc comment of `recovery.rs` `folder_names` names OS error 267 for a file at the store's path.
  - K-C43's `Unreadable`, on Windows, holds the folder open with `share_mode(0)`; on Unix it changes permissions. No test plants a file at the store's path.
- **Declared?** No.
- **Part:** Part 1's; not on Amendment 10's list.
- **Correction:** words only (a doc comment, not the human's wording). Old (once, LF):
```
/// root that is there and cannot be read gives the error `read_dir` gave. On Windows a file at the
/// store's path makes `read_dir` fail with OS error 267, a kind other than `NotFound`, so a start's
/// list is refused there too.
```
  New:
```
/// root that is there and cannot be read gives the error `read_dir` gave. Any error but `NotFound`,
/// as a file at the store's path can give, refuses a start's list; no test plants such a file, and
/// K-C43 makes the folder unreadable by other means.
```
  - Checked against the code: a non-`NotFound` error returns `Err`; `walk` sets `unreadable`; `list_recoverable` returns `unreadable_store`. K-C43 uses share mode 0 on Windows and permissions on Unix.

## 3. C2 and E2 further

Both are given above: C2's ruled rule (OPEN-1 (C), ADV-2026-11-23-16 item 1, as Amendment 4 item 1 records it; text from Amendment 2 item 2 C-5; and §2.7) and E2's posture sentences (a), (b) and (c). No fix is proposed for either.

## 4. The notes

- **(a) Locks.**
  - Gate, then state lock: **nothing**. The code takes the gate first in all three entry points.
  - A record held by another process is skipped at the list and refused `locked`; one this run holds is skipped by name and refused `unknown`: **nothing**. This matches SKP §13.3 and §14.4.
  - The way-1 twin after a reload: **gap, declared**. It is in SKP-V0 §13.3's source comment and in Amendment 58.
  - Two instances listing at once: **gap, declared in kind**. SKP §13.3 "A start" says a record another run holds locked is never listed or counted, and Amendment 4 item 7 (N-18) names that window as one start's listing inside one round trip.
  - A 0-byte or absent history at an open: **gap, declared**. It is in Amendment 8's C-13 text, K-C41's row and Amendment 10 item 2's H1 list.
- **(b) Crash points.**
  - A crash inside a save's move: **gap, declared**. It is in the item 76 drafts and the ADR-036 note draft's item 2.
  - A crash inside Recover: **nothing**.
  - A kill between Discard's two removals, and the "never listed, never cleared" list: **gap, declared**.
    - §2.3's bullet (Amendment 2): a folder with no `history.jsonl` is not listed and is left in place.
    - SKP §15.3: a folder whose removal fails stays.
    - Amendment 10 item 2's H1 list.
    - The kill case needs timing inside one round trip.
  - These states are planted, not killed: **nothing**.
- **(c) Windows.**
  - The tests' handles: **nothing**.
  - K-C43's two mechanisms: **nothing**. Amendment 35 declares them.
  - E-RECOVER: **gap, declared**. The e2e README's recovery entry says "operator-run, not in CI". The hard-coded fixture path is shared by 27 e2e suites (rc-04).
  - T-1 is a text scan: **nothing at this head**. Every handler (`list_recoverable`, `recover_on_page`, `recover_admitted`, `discard_recoverable`) calls the recorder inside `spawn_blocking`. The scan's reach is a limit of the instrument.
- **(d) What the user is shown.**
  - A refused or failed list at a start: **gap, declared**. It is in S-11's row (Amendment 31) and Amendment 24 item 4; the failure that is not a typed refusal is the plan node of ADV-2026-11-28-17 item 4; the words are owed at Part 2 (Amendment 30 item 8).
  - An unreadable store at an open lists a Discard-only entry, and Discard is then refused: **gap, declared** by the mapping in Amendment 4 item 2 step 1 and SKP §13.3's cannot-be-offered bullet. Ordinary use does not reach it.
  - A recovered record left by a reload or a failed `describe`: **gap, declared**. It is owed at Part 2's words (Amendment 21 item 6; Amendment 30 item 8).
- **(e) The page's reach.**
  - Discard by name alone: **nothing**. SKP §15.3 says so. See finding F1.
  - The null-dataset open's path: **E2**.
  - docs/09 searched, not read whole: **nothing**. I read it whole.

## 5. Checked without finding / Not checked

- **"The P6 marks on every new string":** no doubt about the marks. C2 makes R-S5's words untrue at a project's open.
- **"Block-on-sight items 3, 4, 5, 6 and 9":** no doubt. E2 falls under item 1, which the review did not list as checked.
- **"Amendments 2 to 9 read by search, not whole":** D1 rests on §2.3 and Amendment 4 item 5, which I read whole. They make D1 a departure from the form's own words, and they gave finding F1.
- **"Line-count ceilings":** any code or test correction (C2, C3, E1, E3) adds lines to Part 1's groups. Count them before it is committed: a pass is class 8 (Amendment 10 item 6).

## Findings beyond the leads

- **F1 (Documentation).** `recovery.rs` `discard_recoverable` probes and removes. It neither reads nor judges.
  - Amendment 4 item 5's order for discard says "3. lock and read, and re-check the listing conditions", and §2.3 says "validates and re-checks the record". SKP-V0 §15.3 describes the code.
  - The shell discards only listed entries, so ordinary use does not reach this. A direct call removes a record that is not listed, such as a project's record with nothing after its mark.
  - Not needed before Part 2: Part 2 rewrites discard's step 3a. Words only (a form record), unless the advisor wants the code to follow the form.

## Files read

All in D:/wt/recov at 9bb5f557 unless named.
- **ref/:**
  - ADV-2026-12-05-40.md, whole; ADV-2026-12-05-41.md, whole; independent-review-pr-370-owner-masked.md, whole; SIZES.txt.
  - recovery-form-at-main-4c949646.md, these parts:
    - §2.1 to §2.10, §4 to §9 and the OPEN items;
    - Amendment 2: its head, item 1, item 2 C-1 to C-7, and its §2.3 "Also specified" bullets;
    - Amendment 4: its head and items 1 to 5, item 7 (N-18), item 10;
    - Amendment 10, whole; Amendment 11;
    - grep hits for R-S7, K-C rows, T-1, OPEN-1, re-check, 0-byte, relink, another window, and items owed at Part 2's words.
- **kernel/src/recovery.rs:** the whole of it above `mod tests`.
- **kernel/src/session_history.rs:** `adopt_project`, `reopened`, `mark_saved_here`, `end_session`, `create`, `write_record`, `locations_file`, the start of `copy_under`, `unwritable`, the imports, K-C8's test.
- **kernel/src/project/mod.rs:** `open_project`, `data_at`.
- **kernel/src/project/store.rs:** `LOCATIONS_LIMITS`, `stored_path`, `locations_to_bytes`, the head of `read_locations`.
- **kernel/tests/recovery.rs:** K-C5, K-C22, K-C23, K-C43's doc and `Unreadable`.
- **engine/src/dataset.rs:** the "not a readable file" refusal.
- **protocol/skp/SKP-V0.md:** §5; §12.2's tail to §15.
- **frontends/shell/src/project/RecoveryOffer.tsx:** whole.
- **frontends/shell/src/project/RecoveryOffer.test.tsx:** the harness and S-1 to S-3.
- **frontends/shell/src/App.recover.test.tsx:** whole.
- **frontends/shell/src/App.tsx:** `applyFilter`, `applyFilterWith`, the tail of `handleAdmitted`, `handleReopened`, `handleRecovered`.
- **frontends/shell/src/project/shownText.ts:** head. **admission/formatRefusal.ts:** grep. **skp/types.ts:** grep.
- **frontends/shell/src-tauri/src/commands.rs:** the four handlers and T-1. **lib.rs:** the piece's diff. **capabilities/default.json:** whole.
- **e2e/recover.mjs, e2e/README.md:** grep.
- **docs/09_Security_and_Privacy.md:** whole.
- **ADR-019:** Status to Decision. **ADR-020:** Decision and Consequences.

## Commands

Every command began with a cd to D:/wt/recov or to my folder, and every git call was read-only with -C D:/wt/recov. Each exited 0 unless noted.
- git rev-parse HEAD; git status --porcelain; ls of my folder; cat SIZES.txt.
- sha256sum and wc -c of ref/.
- grep of the form's headings.
- git log, git merge-base, and git diff --stat f533fadc...HEAD (the whole diff and its code paths).
- About 35 read-only grep, sed and awk calls over the files above.
- `grep -lF` and `grep -c`/`grep -l` for the fixture path: grep exited 1. The pattern was mangled by shell escaping, so I repeated the search with rc-03.
- rc-01-unique.mjs: written by heredoc; `node --check` 0; run 0, output in rc-02-unique.log. Every Old above occurs once, and every file is LF.
- rc-03-fixture-paths.mjs: written by heredoc; `node --check` 0; run 0, output in rc-04-fixture-paths.log.
- Both node commands ran with TMP, TEMP and NO_COLOR set as the brief gives. My logs are D:/wt-data/recov-confirm-1205/rc-01 to rc-04.

REPORT PATH: state/consults/gates/2026-12-05-b2-piece-1c-step-3-recovery-offer-confirming-read-of-the-independent-review-at-9bb5f557-reviewer.md

No call was refused.
