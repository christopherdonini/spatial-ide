**A lead, not gate evidence:** by the human's two messages of 2026-12-18 on the second and third batches (`state/directives/2026-12-18-the-humans-message-the-second-batch-of-platform-runs-are-leads-the-wide-decimal-reproduced-g-vi-has-no-node.md`, `state/directives/2026-12-18-the-humans-second-message-on-the-platform-runs-the-wide-decimal-decided-before-the-tag-a-run-an-assessment-one-question.md`) and the advisor's rulings ADV-2026-12-18-35 item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-35-the-second-batch-of-platform-runs-leads-g-vi-gets-a-node-the-wide-decimal-s1-v0-2s-items-104-and-105.md`) and ADV-2026-12-18-37 item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-37-the-wide-decimal-decided-before-the-tag-a-run-at-release-v0-2-and-main-and-the-architects-assessment.md`), these reports are filed as consults in the way of the day's first batch, and no merge, gate or build waits for them; each is a lead.
*Custodian's filing note (2026-12-18): a Claude Platform session's report, filed under that message and that ruling; a reading and not Authority. A run of the third batch, filed the same way with no further ruling by ADV-2026-12-18-35 item 2; it reports no fault of the app. It was read for a personal matter before filing (ADV-2026-11-26-07) by a script's screen for the kinds that ruling names and for names, accounts, addresses, paths and figures of the laptop, with every line the screen flagged read, and by a search for the words ADV-2026-12-18-35 item 2 names; none was a personal matter. Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-18/PRE-READ-B-THE-SAME-FEATURE-ACROSS-VERSIONS-2026-12-18.md` (15901 bytes, sha256 c03966f4d17d20a47521e75d3734ab3b6639448efa8d00ef0ee58f4e24665d22; modified 2026-12-18T17:10:15Z), named in that folder's INDEX.md as run 9: session sesn_012NWrnZu5T1jwkeDiH6Aukx, agent spatial-ide-drift-sweeper (claude-fable-5-2, effort high), US$ 2.12 of a US$ 8.00 limit, 269 s active, ended on end_turn; the INDEX.md as it stood at filing: 5663 bytes, sha256 3153571a33e38622d722732437aea8413514a129f7f27190e27546aed4734035, modified 2026-12-18T17:17:15Z, which also names a handoff file written by the Cowork chat, not filed here.*

---

# Pre-read B: the same feature across versions of a file, 2026-12-18 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-fable-5-2, effort high; agent `spatial-ide-drift-sweeper` version 2, system prompt replaced for the session (SYSTEM-OVERRIDE-READ in REQUESTS.md)) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was efa079a6 when the first batch of the day started; the report names the commit it checked out). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_012NWrnZu5T1jwkeDiH6Aukx) through the platform API at 2026-12-18T16:50Z at the human's request and fetched the agent's final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$2.12 of a US$8.00 limit, 269 active seconds, 1 agent message(s) of which the last is filed. The request is in `REQUESTS.md` (run 9). The report below the rule: 14759 bytes, sha256 53734c2990e6030747ed28a88900c96e84eea83e37cbea6edd4cf0b79aa8ebaf. It is a reading and a lead, not a gate and not a ruling.

---

**Commit read: 23048f316071c426bea52956589e836451c2a300 (head of main, 2026-12-18).** Every cite below is `path:line @ 23048f31`. The ten files named in the task and leads show no diff between fa36dc45 and this head. Nothing was built or run; everything is from reading, plus one word search of `engine/src`.

Short names: **ADR-016** = `docs/adr/ADR-016-stable-feature-identity-admission.md`; **ADR-036** = `docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md`; **consult** = `state/consults/2026-11-24-a-text-id-as-a-lasting-identity-architect-consult.md`.

## 0. What the two documents settle and leave open (confirmed by reading)

1. Settled: identity is a function of (file, declared mapping); two declared columns over the same bytes are two identity spaces (ADR-016:126-130).
2. Settled: uniqueness is recorded as what was checked, inside one file at one open, with three values (ADR-016:153-160, :206-208).
3. Settled: row position has no meaning outside one open, and "no comparison across two G values is defined" (ADR-016:186-188).
4. Settled: the size/mtime/footer descriptor is a change detector only (ADR-016:210-211).
5. Settled: the choice to set aside a file's `id` is not saved, and that column is "never read into identity, mapped, hashed or compared" (ADR-016:304, :307).
6. Stated as not established: that an `id` means anything; it may be an exporter's row number (ADR-016:44-45).
7. Defined, not built: a "verified tier" pinned to a content hash, "so two opens can be compared and two files presenting the same identities can be told apart" (ADR-016:225-228).
8. Open: stability across reopen, what pins it and what a mismatch does; it "must be settled before any identity is persisted or used to address a feature across sessions" (ADR-016:171-176).
9. Open: composite and non-integer keys (ADR-016:178); ids for features created by editing (ADR-016:120-125).
10. Consult: "lasting" is weak for integer ids too (consult:52-54).
11. Consult: a saved project records only the mapped column, so the tier is not recorded; it recommends accepting that as a limit, R7 (consult:150-151, :194). I did not look up whether R7 was ruled.
12. Consult: asserts that a file-value id "survives the rows being reordered in a rewritten file" (consult:60). Nothing in either document checks this.
13. My reading, not a quote: neither document treats a next version as such. The verified tier tells two files apart; it does not relate a feature in one to a feature in the other.

## Leads checked

- **Identity decided at open, not in the dataset entry: confirmed, with one correction.** A mapped column is recorded (`kernel/src/dataset_ref.rs:219-221`, `:293-296`). The file's own `id` and row position are both recorded as `null` (`kernel/src/dataset_ref.rs:383-388`).
- **The observation "differs on every new version": not safe to rely on.** It is a change detector (`kernel/src/dataset_ref.rs:62-73`), and a same-size, same-mtime data-page edit is not detected (ADR-036:110).
- **A renamed `id` opens by row position: confirmed by reading.** No `id` field and no declaration returns the session tier without a refusal (`engine/src/dataset.rs:2083`, `:2108-2110`). The reopen check reports no identity difference, because both sides read as `null` (`kernel/src/dataset_ref.rs:333-340`).
- **ADR-016's OPEN and ADR-036's wait: confirmed** (ADR-016:171-176; ADR-036:223).

## 1. What makes a declared id comparable between two files

| Condition | Held at open | Recorded in the project | Nothing holds |
|---|---|---|---|
| Same column | Source and column (`engine/src/identity.rs:33-56`, `:92-98`); on describe as `source` and `class` (`protocol/skp/src/v0/commands.rs:202-203`, `:215-218`) | Mapped column only (ADR-036:113) | Whether a `null` meant the file's own `id` or row position; the set-aside choice, by decision (ADR-016:307) |
| Same type | Seen at the type check (`engine/src/dataset.rs:2129`), then dropped: no type member (`engine/src/identity.rs:188-213`) | Only for columns a step references, as name and type (`kernel/src/session_history.rs:831-840`; ADR-036:138) | The identity column's type in the dataset entry |
| Uniqueness in both | What was checked, rows counted, largest value (`engine/src/identity.rs:115-131`, `:192`, `:200`); one scan gives rows, distinct, min, max, non-null (`engine/src/dataset.rs:2148-2150`) | Nothing (`kernel/src/dataset_ref.rs:282-298`) | Any fact about the earlier version once its file is overwritten |
| User says "this is the next version" | Nothing | Nothing | The statement itself |

All confirmed by reading. Three notes:

- **Type.** Every admitted type widens to the same 64-bit number (ADR-016:246; `engine/src/identity.rs:354-368`). A width change between versions therefore keeps the numbers; a change to text does not open as identity at all.
- **Uniqueness.** If both versions are open at comparison time, each is verified at its own open and nothing needs recording. No product route opens an unverified declared column (`kernel/src/publish/mod.rs:1512-1515`).
- **Succession.** The nearest thing is a re-link at reopen. The chosen file opens under the recorded claims and takes the project's dataset reference (`kernel/src/project/mod.rs:689-699`; ADR-036:307). The check then names what differs (`kernel/src/project/mod.rs:853`), and the user is told the file differs (`frontends/shell/src/project/reopenNotices.ts:39`, `:47`). That is continuity of one reference, not a statement that B follows A.
- **Suspected:** the next save replaces the earlier observation in the project file. Save builds a fresh reference from the open (`kernel/src/project/mod.rs:352`); I did not read whether the old entry is kept elsewhere. Steps do keep a per-step observation (ADR-036:139).

## 2. The cases

"By id alone" means matching the two versions on id: matched, only in the old, only in the new.

**What the engine computes today (confirmed for what exists; absence is suspected, from a word search of `engine/src`):**
- Per-row bounding boxes are read only where the file carries them, for the viewport filter (`engine/src/stream.rs:1706-1709`; `kernel/src/skp.rs:2199`).
- A whole-file content hash exists for the index (`engine/src/index.rs:599-609`; `engine/src/dataset.rs:805-806`).
- A footer hash exists for change detection (`engine/src/descriptor.rs:353-358`).
- I found no per-row attribute fingerprint and no geometry comparison between two files.

The cases:

1. **Same id, changed attributes.** Reports "same". Right if the id is a real key; nothing by id alone shows otherwise. Cheapest evidence: an attribute fingerprint per row, with an unchanged geometry supporting "same".
2. **Same id, slightly changed geometry.** Reports "same". Usually right. Evidence: bounding-box overlap.
3. **Same id, another place.** Reports "same". Either a moved feature or a reused id, with nothing to show which. Evidence: disjoint boxes flag it but do not decide it.
4. **Id reused for a different feature.** Reports "same". Wrong, with nothing to show it. Disjoint boxes and a changed fingerprint flag it; a reuse in the same place stays invisible.
5. **Every id renumbered.** If the number ranges overlap, reports nearly all "same": wrong, and silent per feature. If they do not overlap, reports all deleted and all added: wrong but conspicuous. Evidence: the share of matched pairs whose boxes are disjoint, as one figure for the file. ADR-016:44-45 names this risk.
6. **Split.** If one part keeps the id: one "same" plus one added. If neither does: one deleted plus two added. True of the ids, silent on the relation. Evidence: new boxes lying inside the old box.
7. **Merger.** The mirror of the split: one "same" plus one deleted, or two deleted plus one added. Same evidence.
8. **Deleted and made again.** With a new id: deleted plus added; an identical geometry and fingerprint suggest a re-creation, no more. With the same id: "same", and no evidence in two files can show a deletion happened.
9. **Unique in one version, duplicated in the other.** The duplicated version is refused by name with that id (`engine/src/dataset.rs:2214-2225`). It opens only by row position, on the user's choice, and only for the file's own `id` (ADR-016:302-303). So the comparison cannot run on admitted identity. This is detectable, and the scan that detects it already exists.

## 3. When the answer must stay "not established"

- **Row position.** No comparison across opens is defined (ADR-016:186-188; `engine/src/identity.rs:126-130`). The user is already told it does not survive a reopen or a change (`engine/src/identity.rs:150-154`). Confirmed.
- **Text id, route unbuilt.** Text is refused at the type check (`engine/src/identity.rs:383-398`). The set-aside open says the column is never compared as identity (ADR-016:304). Confirmed.
- **Column changed.** Two identity spaces (ADR-016:126-130; ADR-036:115). The reopen check sees it only between two mapped columns. Confirmed.
- **Type changed.** Not detectable from the project, because no type is recorded. Confirmed.
- **Uniqueness not established.** The value `declared-not-verified` exists in the engine (`engine/src/identity.rs:118-119`). Confirmed.

Vocabulary the application already uses (confirmed):

- **A value with a basis.** `row_count` is `null` with basis `not-established` (`kernel/src/skp.rs:2089-2092`), shown as "not established (basis)" (`frontends/shell/src/admission/DescribeSummary.tsx:22-25`). Extent uses `not-established-at-open` (`kernel/src/skp.rs:2203-2206`).
- **Three counts, never folded.** The table scope counts listed, failed and `notEstablished` (`frontends/shell/src/table/tableScope.ts:26-33`, rule at `:36-38`), worded "could not be checked against it" (`:62`). This is the closest fit for same / different / not established.
- **The sentence on this very subject.** "Stability across reopen is NOT established: nothing here pins a source revision, so two files could present identical identities" (`kernel/src/publish/mod.rs:1527-1530`).
- **No-difference is not sameness.** `NoChangeDetected` is "not a statement that the file is the same one" (`kernel/src/dataset_ref.rs:148-149`); "unequal hashes decide nothing" (ADR-036:145).
- **Named states.** A closed word with a free-text basis (ADR-036:117; `kernel/src/dataset_ref.rs:62-81`).

## 4. The smallest statement to record

The statement: *identified by the file's own `id`, by declared column X, or by row position; the column's type; what was checked about uniqueness and over how many rows.* It sits beside the observation already there. All of it is in hand at open except the type, which is seen and dropped (section 1).

Where it could live:

- **A. Inside `admission.identity`.** This is a change of shape. It also mixes a caller's claim with an engine finding; `admission` is defined as claims (ADR-036:113).
- **B. A fourth member of the dataset entry.** This is a change of shape: the entry is exactly three members (ADR-036:81), and the reader refuses an unknown one (`kernel/src/dataset_ref.rs:309`, `:426-429`).
- **C. A new recorded action in the step record.** By the ADR's words a new action raises `actions`, not `version` (ADR-036:65). Suspected: I did not read whether an open or a re-link can be a step.
- **D. The machine store.** Outside the format (ADR-036:28), so no version step, but it does not travel with the project.

By the ADR's own rule, "a change of shape increments the version" (ADR-036:64). The coordinate epoch is the stated precedent: adding it is a version step and a version-1 reader refuses the later file (ADR-036:226). So A and B are version steps by my reading. One function writes the entry for both the project file and the steps header (`kernel/src/dataset_ref.rs:216-233`; `kernel/src/project/mod.rs:352`; `kernel/src/session_history.rs:321`).

**One gap the statement does not close (confirmed from the texts).** Comparing two results needs the earlier result, or the earlier file, to still exist. A linked file overwritten in place is gone. No step writes a feature id (ADR-036:223), and snapshots are reserved for a later stage with a version step (ADR-036:92).

## 5. Table and questions

| Case | By id alone | With further evidence |
|---|---|---|
| Same id, attributes changed | same | same, changed (fingerprint differs) |
| Same id, geometry slightly changed | same | same, changed (boxes overlap) |
| Same id, another place | same | not established (boxes disjoint) |
| Id reused, different feature | same (wrong, silent) | not established if place or fingerprint differs; still "same" if reused in place |
| All renumbered, ranges overlap | nearly all same (wrong) | not established for the whole file |
| All renumbered, ranges disjoint | all deleted, all added | not established for the whole file |
| Split, one part keeps the id | 1 same, 1 added | same with changed geometry; added lies inside the old box: possible split |
| Split, neither keeps it | 1 deleted, 2 added | possible split |
| Merger | 1 same and 1 deleted, or 2 deleted and 1 added | possible merger |
| Deleted and remade, new id | deleted, added | possibly the same; not established |
| Deleted and remade, same id | same | same (nothing can show it) |
| Unique in one, duplicated in other | cannot run on admitted identity | not established (the open's scan shows it) |
| Row position, text id, changed column | not applicable | not established |

Questions for the maintainer:

1. Should the application ever say "same feature", or only "same id under the same recorded basis"?
2. Does comparing across versions count as "used to address a feature across sessions", so that ADR-016's OPEN (ADR-016:171-176) must be settled first?
3. Should a project record whether the identity was the file's own `id` or row position, against the consult's R7 (consult:194)?
4. Is a version step of the project file acceptable for this record, or should it go in a step (option C)?
5. Is a re-link or an in-place overwrite under one reference enough to mean "next version", or must the user say so?
6. May a comparison match on a text column as an attribute, given ADR-016:304?
7. Is an integer `id` whose width changed between versions the same identity?
8. Where a file carries no per-row bounding box, is the answer "not established", or is reading geometry acceptable?
9. Who sets the share of disjoint matches at which a whole file is called "renumbered"?
10. Must the earlier result be kept with its ids (which persists ids), or may comparison require both files present?

**Gaps.**
- I did not read ADR-036 §6 or §12 in full.
- I did not read the save path beyond the lines cited.
- The engine search was by words and can miss.
- Lines 226 onward of `protocol/skp/src/v0/commands.rs` were not read.