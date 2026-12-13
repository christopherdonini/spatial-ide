# G3 round 11: the architect's addendum at the pin-and-words head, PASS WITH NOTES

*Filed by the custodian. The report of the architect (Opus), G3 round 11's addendum at 3b53a1b518a77c335199c3743eee6821e6529a46 (ADV-2026-12-11-19 item 7); by the facts script its first call was at 2026-12-11T12:51:06.298Z and its last at 2026-12-11T12:53:52.505Z, on claude-opus-5-5 alone, its calls Read 30, Grep 16, SubagentHandback 1. Received before 2026-12-11T12:54:26Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (9946 bytes, sha256 71233c2065137bee9ca25f91a8698ff3d7e3e4d89c183a2266673ddb3eec8f26). Nothing is changed.*

---

G3 ROUND 11 ADDENDUM AT 3b53a1b518a77c335199c3743eee6821e6529a46, ARCHITECT: PASS WITH NOTES; items 1 to 4 as fenced and no more: yes; posture in those points alone: yes; items 1 and 4 built as ordered and no more: yes; docs/09, ADR-019, ADR-020, page calls: changes nothing, changes nothing, changes nothing, changes nothing; findings: 1, of which before the merge: 1; read cut/g3-export-of-a-new-local-folder @ 3b53a1b518a77c335199c3743eee6821e6529a46

The verdicts mapped onto AUTONOMY §22:
- **Correctness: pass.**
- **Evidence: pass.**
- **Documentation:** one finding, carried from W (my F4). The closing amendment owes it, not H.

Nothing blocks, and nothing needs a re-gate.

## 1. The commit

**Items 1 to 4 as fenced, and nothing more: yes.** W..H changes 3 files, +8/−3 (numstat-x.txt and change-x.patch). Every changed line maps to an item:

- **Item 1** (`commands.rs`, `tests`, `the_publish_export_save_picker_is_given_the_calling_window_as_its_parent`):
  - The doc block is now the fence's three lines, with the module's 4-space indent. The M-PARENT line is kept as the middle line.
  - The `any` closure is the fence's predicate, as rustfmt splits it (`product[start..end]` / `.iter()` / `.any(...)`). That accounts for the 3 added lines and 1 removed line of the assert.
- **Item 2** (`commands.rs`, the first doc line of `binding_publish_export`): Old→New, equal to the fence character for character.
- **Item 3** (`PublishPanel.test.ts`): one comment line. It sits below the RECORDED MUTATION line and above the U12 `it(` line. The test is not renamed.
- **Item 4** (`KNOWN-LIMITATIONS.md`, item 8's source comment): the fence's New. The rest of the line is unchanged.

Lines that no item orders: none. No manifest, lock, conf, capability, page or product-code line changed. The one product line is a doc comment.

**Item 6:** done, as the worker's report has it:
- one commit, `cargo build --locked` rc 0 and `cargo test --locked` rc 0 (lib 97 passed, `sole_caller_scan` 2 passed);
- M-PARENT-C observed once: rc 101, the pin FAILED by name with its assert message;
- restored, and the blob equals H's (f98e98c7);
- M-PARENT was not re-run, and no app suite was run.

The worker's first restore matched nothing and wrote nothing. That departure is harmless: the blob equality proves the tree.

**The pin's three doc lines (item 1):** true of the code.
- **"line-oriented text scan of this file's lines above its test module":** `include_str!("commands.rs")`, sliced at the `#[cfg(test)]`/`mod tests {` pair. "as K-4" holds as a likeness. K-4 reads the file when the test runs, and this pin embeds it at compile time. Both scan the same lines.
- **The range:** from the line starting `pub async fn binding_publish_export(` up to, but not including, the next line starting with `pub `.
- **"does not start with `//`":** the predicate trims leading whitespace first. That is K-4's own convention in the same module (its `code` closure, and its doc's "only a line that starts with `//` is skipped"). The M-PARENT-C line beside it settles the reading. I make no finding of it.
- **"does not show the argument is the calling window, nor that the dialog gets an owner":** true. The predicate matches the text `.set_parent(` with any argument.
- **The three silent passes:** a `/* */` line, a string literal, or a trailing comment after code. Each is true: none of those lines starts with `//` once trimmed.
- **The pin's own doc line holds `.set_parent(`.** It lies below `tests_at`, outside the range.

**`binding_publish_export`'s doc line (item 2):** true as far as the evidence reaches.
- "given the calling window as its parent" is `.set_parent(&window)`, where `window: tauri::Window` is injected by Tauri and is not one of the page's arguments.
- "no destination or path crosses from JS" holds: the page's five arguments are unchanged.
- The conditional clause rests on the second reviewer's read of the locked crates at W, by symbol: plugin `set_parent` `if let (Ok, Ok)` with no else; wry's getter erring when the window is closed; rfd `Show(null)`. I cannot read the crates under this brief.
- "as when" gives an example and claims no exhaustive list, so tao's unread getters (ADV-2026-12-11-19 item 8) do not make it untrue.
- A non-Win32 handle (rfd's `unreachable!`) would be a handle that *was* had. That is not this clause's case, and it stays with item 8's question.

**KL item 8's revised source comment (item 4):** true.
- `WHOLE_FILE_FILTER_SENTENCE` is a `pub const` in `publish.rs`.
- `PublishScope::filter_scope_sentence` returns it in the `Self::WholeFile if filter_active` arm and carries it in `PublishSummary::filter_scope`.
- The item's body does say so: "With **Whole dataset** chosen and a filter applied, it shows another sentence".
- The attribution to ADV-2026-12-11-10 items 2 and 3 matches what that ruling's items give, as I read them at W.

**The U12 comment (item 3):** true of the test.
- `renderControls` defaults to `answer: null`, and U12 overrides only `scope` and `filterActive`.
- The panel's echo is `summary === null && filterActive && scope === "current"` (`PublishPanel.tsx`, `PublishControls`), so it is Current view alone.
- With a summary shown, `summary.filter_scope !== null` renders it, and the host's WholeFile-with-filter arm gives S-26.

## 2. The constitution, W..H

- **docs/09:** changes nothing. No behaviour, dependency, capability or conf changes.
- **ADR-019:** changes nothing. No command or ticket changes, and `lib.rs` is untouched.
- **ADR-020:** changes nothing. No origin or CSP change, and no `tauri.conf.json` change.
- **The page's calls to the host:** change nothing. `client.ts` and `types.ts` are untouched, and the command signatures are unchanged.
- **docs/01, docs/02, docs/10, ADR-006, docs/08:** no change.

## 3. ADV-2026-12-11-10 item 8, at H

**(a)** At H the security posture changes in the points of the human's message of 2026-12-06 and in the effects of items 2 and 3 of their message of 2026-12-11, and in no other.
- W..H changes no code path. It changes words and a test predicate only.
- The case with no handle is now named in the doc line. It is a shortfall of item 4's effect, a fall back to the unowned picker that existed before the piece, and not a new posture point.
- That case is the human's (ADV-2026-12-11-19 item 9).

**(b)** What was built for items 1 and 4 of the message of 2026-12-11 is what those items order, and nothing more.
- H adds to item 4 only a stricter guard of the ordered call (the pin) and words.
- Whether item 4's effect holds when no handle is had remains the human's question, not more than was built.

## 4. What carries forward

My verdict at W carries to H.
- W..H touches no line that W's Correctness or Evidence verdicts rest on, except the pin, which only gets stricter. The worker's runs at H show it green as committed and red under M-PARENT-C.
- My W findings F1 (U12), F2 (KL8) and F3 (the pin) are closed at H by items 3, 4 and 1. The reviewer's finding 2 is closed by item 2.
- vitest was not run at H. The one added line in `PublishPanel.test.ts` is a `//` comment, so it cannot change a result. CI at H shows it.
- No script reads the text of KL item 8. The `KNOWN-LIMITATIONS.md` readers in `scripts/plan` resolve pins at named commits. CI at H shows it.
- F4 stays open (below).

## 5. Findings

**Finding 1 (carried from W's F4, with ADV-2026-12-11-19 items 5 and 9).** The closing amendment does not yet carry:
- the case with no handle;
- item 5's sentence;
- the M-PARENT-C observation.

Details:
- **Place:** the form's closing amendment, which is not on H.
- **Class:** Documentation (record). Not blocking. Before the merge. Words only, as references.
- **The case with no handle:** its words follow the human's answer (item 9), so I draft none.
- **Item 5's sentence:** it is fenced in ADV-2026-12-11-19 item 5, as it stands.
- **The M-PARENT-C observation:** carried by reference. Old: none (an addition).

New:
```text
M-PARENT-C (ADV-2026-12-11-19 item 6): observed at 3b53a1b518a77c335199c3743eee6821e6529a46, the pin failed by name, reverted; state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-round-11-pin-and-words-worker-report.md, Step 7.
```
- Whose wording: not the human's.

## Files read

**D:/wt-data/g3-r11x-1211/ref2:**
- read whole: `SIZES.txt`, `adv-11-19.md`, `change-x.patch`, `numstat-x.txt`, `gate-1d096648-architect.md`, `gate-1d096648-second-reviewer.md`, `last/r11x-worker-report.md`.

**D:/wt-data/g3-r11g-1211/ref:**
- `adv-11-10.md`: items 7 to 9, by search with context.
- read whole: `human-2026-12-11.md`, `adv-10-42-draft.md`, `human-2026-12-06.md`.
- `adv-06-11-draft.md`: items 1, 9 and 11, by search.
- `form.md`: not read.

**D:/wt/g3 at H:**
- `commands.rs`: lines 400 to 479 (`binding_publish_export`, the head of `binding_publish_cancel`) and 676 to 745 (the pin and the head of K-4), plus a search for `pub ` and `set_parent`.
- `publish.rs`: lines 56 to 135 (both constants, `PublishScope`, `filter_scope_sentence`) and 205 to 222 (`PublishSummary`).
- `PublishPanel.test.ts`: lines 393 to 444.
- `PublishPanel.tsx`: the two filter-sentence lines with context, by search.
- `docs/09`, ADR-019, ADR-020: title lines, by search.
- a search of D:/wt/g3's code files for readers of `KNOWN-LIMITATIONS.md`.

## Paths needed and not given

- **The crate sources at the locked versions** (tauri-plugin-dialog 2.7.2 `src/lib.rs` `FileDialogBuilder::set_parent` and `src/desktop.rs`; rfd 0.16.0; tauri-runtime-wry 2.11.4; tao). Without them, the conditional clause of item 2's doc line rests on the second reviewer's read, not on mine.
- **H's commit message.** Its trailers are not seen by me.
- **CI's run at H.** vitest and `scripts/plan` at H are not seen by me.

## Departures

None.

REPORT PATH: state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-round-11-addendum-at-3b53a1b5-architect.md

No call was refused.
