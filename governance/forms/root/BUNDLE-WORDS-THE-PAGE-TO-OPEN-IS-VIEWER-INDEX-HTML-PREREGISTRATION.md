# README, KNOWN-LIMITATIONS and the kernel's bundle module: the bundle words, where the page to open is `viewer/index.html` under the served address, and the layout block names `viewer/NOTICE.txt` (published-bundle-opened-at-its-root-shows-nothing) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main 5c01a53a854f8ef67ce5b4e2501a333d5f6961e1. Everything below is paraphrase unless it is marked verbatim. Each fenced text marked verbatim is byte-copied by script from the file it names at that commit, and the same script computes its size and sha256. The rulings are cited by id and item; each is the advisor's under the delegation of 2026-11-13, not the human's words. The clause C is the custodian's words; the reviewer signs it clause by clause.*

## The five lines

Authority: ADV-2026-12-16-29 items 2, 3 and 4 (`state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-29-bundle-root-the-publish-not-at-fault-words-s3-one-piece-a-file-lead-after-the-tag.md`). It rests on lead-data's reading, its sections 1 to 5 and its note 4 (`state/consults/2026-12-16-published-bundle-opened-at-its-root-shows-nothing-lead-data-reading.md`). The node is `published-bundle-opened-at-its-root-shows-nothing`, retitled for the words under item 4.
Scope: three files.
- `README.md`: in the feature list, the bullet on publishing; its sentence on the bundle.
- `KNOWN-LIMITATIONS.md`: item 12's text and its comment line.
- `kernel/src/bundle/mod.rs`: in the module doc's layout block, the one line that lists the viewer's files.
Declared ceiling: 20 changed lines by numstat, insertions plus deletions. Over it, or a fourth file, the piece stops.
Change: one commit by a worker, on a branch cut from main at or after this form's commit. Each change is made by the worker's script, never by typed text.
1. **README.** The sentence Old R becomes New R, both below. The bullet's lines, from the one where Old R starts to the bullet's last line, are joined on one line with single spaces, Old R is replaced by New R, and the result is wrapped greedily. The wrap keeps the bullet's two-space continuation indent, and no line is over 100 characters. Every line above stays byte for byte.
2. **Item 12's text.** New K, below, is inserted after the sentence that ends with `` `renderer/bundle-viewer`. `` and before "The installed application ships", with one space on each side. The item's lines, from the one holding that sentence's end to the item's last line before the comment, are joined, the sentence inserted, and the result wrapped the same way with the item's four-space continuation indent. No other word of the item changes.
3. **Item 12's comment line.** The clause C, below, is inserted before the line's closing ` -->`, and nothing else on the line changes.
4. **The layout block.** Old L becomes New L, both below. That is the only change to `kernel/src/bundle/mod.rs`, and it is a comment line.
Tests+mutation: none. The piece changes words in two documents and one comment line, so no test can pin a behaviour of it, and no mutation applies; the worker's script checks below stand in their place. The checks are the script's output, `git diff --check`, `node scripts/plan/verify-cites.mjs` and `node scripts/plan/verify-quotes.mjs` (ADV-2026-12-12-27 item 6), each with its exit code. Nothing is built or run.
Out-of-scope:
- `release/v0.2`, which holds item 12 too (item 8): nothing of this goes there.
- A page at the bundle's root (item 5): not proposed, and no node before the human's word.
- `file://` (item 6): the node `published-bundle-page-opened-from-the-file-system`, a lead, after the tag.
- Every other word of the README and of KNOWN-LIMITATIONS; no item moves in number.
- Every other line of the kernel's bundle module, and the publish code.
- ADR-017's layout.
- The walkthrough, `renderer/bundle-viewer`'s README and its server script, which this piece reads and does not change.

## The texts

New R, verbatim, byte-copied by script from ADV-2026-12-16-29 item 2's first fence (235 bytes, sha256 bf3c95753b7bb455ed2668392e8bc8076bf5797331ccd6ed6f53b650d1b06214):

````text
The bundle is a folder holding the data, a viewer page and a manifest; it opens in a browser, with your style, once the folder is served over HTTP, at `viewer/index.html` under the served address, and the application does not serve it.
````

Old R, the README's sentence at main 5c01a53a854f8ef67ce5b4e2501a333d5f6961e1 as the same script joins its lines on one line, so not a span of the file's bytes (186 bytes, sha256 ce2e98e51ff1808d6731e5dc272c7743a49b68145a8e6199f2ec9ccee5049608):

````text
The bundle is a folder holding the data, a viewer page and a manifest; it opens in a browser, with your style, once the folder is served over HTTP, and the application does not serve it.
````

New K, verbatim, byte-copied by script from ADV-2026-12-16-29 item 2's second fence (148 bytes, sha256 806a8a5a084de7261aaafc29558e317675e1eb3ba36048cdf0e19c38971fcd4f):

````text
The page to open is `viewer/index.html` under the served address; the folder's own address holds no page, and that script answers `not found` there.
````

The clause C, the custodian's words (319 bytes, sha256 9c79d5c35a6ca60177a94b1471a7fb7990a5b02be6542a6a10f05613cbbc8c27):

````text
; ADV-2026-12-16-29 item 2 (the page to open: in `renderer/bundle-viewer/scripts/serve-bundle.mjs`, the handler passed to `createServer` adds the page name only to a path ending in a slash, "if (rel.endsWith('/')) rel += 'index.html';", and answers a path that holds no file with "res.writeHead(404).end('not found');")
````

Old L, verbatim, `kernel/src/bundle/mod.rs` at main 5c01a53a854f8ef67ce5b4e2501a333d5f6961e1 (38 bytes, sha256 2cbe9a7b04a8e94fe72da664dc915e099ded90806fc1ab606a2822a44382fb11), and New L (57 bytes, sha256 e9e22ea422a9cf97fa0d5df9ae50230dd9cf71107fe1413eda2b0807cbd87f10):

````text
//!   viewer/index.html, viewer/app.js
````

````text
//!   viewer/index.html, viewer/app.js, viewer/NOTICE.txt
````

## Facts the reviewer confirms, by symbol

- **F1, the page's address.** In `renderer/bundle-viewer/scripts/serve-bundle.mjs`, the request handler passed to `createServer` adds `index.html` to a path that ends in `/` and answers a path with no file `not found` with status 404. The `server.listen` callback prints an address that ends `/viewer/index.html`.
- **F2, the bundle's root.** A published bundle's root holds `manifest.json`, `style.json`, `build-info.json`, a `data/` folder and a `viewer/` folder, and no `index.html` (lead-data's reading, section 1).
- **F3, the viewer's files.** The publish writes `viewer/NOTICE.txt` beside `viewer/index.html` and `viewer/app.js`: `kernel/src/publish/viewer_assets.rs`'s list of viewer assets names `NOTICE.txt`, and `kernel/src/bundle/mod.rs`'s manifest type says the notice path is bundle-relative, `viewer/NOTICE.txt`.

## The checks, the class and the claims

- **The worker's checks, by script,** at the head, before the push:
  - `git diff --numstat origin/main...HEAD` gives the three files alone, within the ceiling.
  - New R occurs once in the README's joined bullet and Old R not at all; the head's joined bullet with New R put back to Old R equals main's joined bullet.
  - New K occurs once in item 12's joined text; with New K and its one space taken out, the joined text equals main's.
  - The clause C occurs once in `KNOWN-LIMITATIONS.md`, on item 12's comment line, just before ` -->`; with C taken out, the line equals main's line.
  - New L occurs once in `kernel/src/bundle/mod.rs` and Old L not at all; the head's file with New L put back to Old L equals main's file byte for byte.
  - Every changed line in the README and in item 12 is at most 100 characters.
  - No other line of the three files changed.

  The script's output is in the report.
- **The class:** the five-line form and the reviewer alone (ADV-2026-12-16-29 item 4).
- **The reviewer:**
  - each clause of New R, of New K and of C against the code at the head, by symbol (F1 to F3);
  - that only comment lines change in `kernel/src/bundle/mod.rs`, and that New L is true of the publish (F3);
  - the worker's script output against the diff;
  - the three posture sentences.

  A clause found untrue goes to the advisor with its words before any correction.
- **Posture** (ADV-2026-11-29-06). The custodian's reading of the paths: one `kernel/` path, a comment line only; no `protocol/`, `engine/`, `src-tauri/` or `capabilities/` path; no command; nothing on the data plane. The reviewer gives "changes nothing", "changes" or "cannot say", in so many words, for each of:
  - (a) what docs/09 covers;
  - (b) how the data plane admits a consumer (ADR-019, ADR-020);
  - (c) what the page may call.

  Anything but "changes nothing" three times stops the piece, and it goes to the advisor for the human (item 4). The reviewer also says the change reaches no integration binary.
- **Budget:** 45 minutes.
- **Gate range:** `origin/main...HEAD`.
- **Place:** behind the product pieces; it displaces none (item 4).
- **May claim:**
  - that the README and item 12 of KNOWN-LIMITATIONS on main name the page to open, `viewer/index.html` under the served address;
  - that item 12 says the folder's own address holds no page;
  - that the layout block of the kernel's bundle module names `viewer/NOTICE.txt`.
- **May not claim:**
  - that a bundle was published or served for this piece;
  - anything of `release/v0.2`;
  - anything of `file://`.
- **The merge** is the advisor's, after the gate, the pull request's CI and the advisor's merge check (ADV-2026-11-26-21).

Rule (00): checked at main 5c01a53a854f8ef67ce5b4e2501a333d5f6961e1 by `git diff --name-only origin/main...<branch>` for every branch on origin that neither main nor `release/v0.2` contains (32 branches; 281 others are contained and were not read). One touches a file of this piece: `cut/strings-ac10-wording-5-the-attributes-line-on-main` changes `KNOWN-LIMITATIONS.md`, item 51's second line and comment line only. Under Rule (00a), KNOWN-LIMITATIONS items count as paths, and item 12 is not item 51, so the two pieces are disjoint. None touches `README.md` or `kernel/src/bundle/mod.rs`. `release/v0.2` is not counted: nothing goes from main into it (the human, 2026-11-26).

### Amendments

#### Record line 1 (2026-12-16, the custodian's, under ADV-2026-12-16-47 item 2)

How two of the checks above are read. This is a record, not an amendment: it changes no text of the piece, no file list and no ceiling. (1) In the check "New L occurs once in `kernel/src/bundle/mod.rs` and Old L not at all", the words "Old L not at all" read: no whole line of the file equals Old L. Old L is the beginning of New L, so after a correct change Old L is still found once, inside New L. (2) The check "Every changed line in the README and in item 12 is at most 100 characters." covers the text lines of item 12 that the piece changes, and not item 12's comment line, which was past that width on main before the piece and is not wrapped. The ruling: `state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-47-bundle-words-stop-right-the-flaw-the-forms-one-record-line-a-second-dispatch-on-the-same-worktree.md`. The first dispatch's report, which stopped at the first of these checks: `state/consults/gates/2026-12-16-bundle-words-the-page-to-open-is-viewer-index-html-build-worker-report.md`.
