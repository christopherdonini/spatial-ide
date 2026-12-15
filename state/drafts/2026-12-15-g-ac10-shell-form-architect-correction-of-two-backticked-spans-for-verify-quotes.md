# G-AC10, the shell part: the architect's correction of two places in the form, for verify:quotes

*Filed by the custodian. Main's commit gate for the form's first commit (ledger 1215zh) failed before any commit on one place in the form: `node scripts/plan/verify-quotes.mjs` read a backticked span of eight words or more, within 200 characters of the word "verbatim", as a quotation, and did not find it in the tree. The custodian sent the architect (Opus) that wrote the form one question: one correction, its Old and its New, and any other place of the same kind. By the facts script, over its three runs its first call was at 2026-12-15T09:20:50.882Z and its last at 2026-12-15T10:08:05.754Z, on claude-opus-5-5 alone, its calls Read 143, Grep 124, SubagentHandback 5, none into the main checkout. Its report gives two places; it was received before 2026-12-15T10:11:15Z (date -u) and saved by the Write tool with the harness indent removed (4545 bytes, sha256 cd58e38a5c1a037e115d70e7e995afe8bc06d8f503c8e0e73ba9846a4f8def85). The custodian's script applied both to the form before its commit, each Old found once in it and each New once after; nothing else of the form changed; the form as committed is 42104 bytes (`governance/forms/frontends/G-AC10-SHELL-WORDINGS-1-TO-4-AND-7-TO-12-PREREGISTRATION.md`). The form's first report stays as filed (`state/drafts/2026-12-15-g-ac10-shell-wordings-1-to-5-and-7-to-12-form-architect-draft.md`). A draft, not a ruling.*

---

G-AC10 SHELL FORM CORRECTION: 2 place(s)

The commit gate flagged one place. I found a second one by reading the form against `scripts/plan/verify-quotes.mjs`: `extractQuotePassages`, `hasTrigger`, `hasTriggerAfter`, the `BACKTICK_RE` pattern, and `MIN_WORDS` = 8 within `INTRO_WINDOW` = 200. Each correction below replaces exactly one place. Each Old is copied byte for byte from the form as I handed it back, and appears there once. Nothing else in the form changes.

**Correction 1: the place the gate flagged.** It is in §2.2, under **`attributes/values.ts`**, the New of the first comment. The comment is moved out of the inline backticks into a fenced block, with the same words. The inner fence uses three backticks so that it does not close the outer four-backtick fence. The verifier does not read a fence line as a span, because its backticks are not isolated. The comment line holds no backtick and no straight quotation mark.

Old:
````text
  New, the architect's words with item 20's text: `/** The marker a NULL shows: the human's own wording at their sitting (AC10; approved with ADV-2026-12-06-14 item 4). */`
````

New:
````text
  New, the architect's words with item 20's text:
  ```text
  /** The marker a NULL shows: the human's own wording at their sitting (AC10; approved with ADV-2026-12-06-14 item 4). */
  ```
````

**Correction 2: a second place the run did not flag.** It is in §0.2, string 3, the bullet that begins "- After the build". Its span for part (b) is 19 words and not in the tree at c06f2f50, because the code does not hold it yet. By my count, "verbatim" in "**4. `ATTRIBUTE_NULL_MARKER`, `attributes/values.ts`.** Old, verbatim:" starts 163 characters after that span's closing backtick. That is inside `hasTriggerAfter`'s 200-character window, so by the code this span is a quotation that should not be found.

I cannot say why the run did not report it. The form has no `path:line` cite, so each span is searched against every tracked or staged text file. One possibility is that a staged copy of my report held the text, but I have not checked this. The New gives each part as New 3's span with the code's expressions in its slots. It keeps the meaning, and every backticked span in it is 2 words or fewer.

Old:
````text
- After the build, in the form's layout: part (a) is the template `Fields not shown in this view: ${summary.notProjected.join(", ")}.`, part (b) is `Additional fields left out: ${summary.leftOut}. The map can show up to ${ATTRIBUTE_PROJECTION_MAX} attribute fields at a time.`, and the return is `parts.join(" ")` when any part applies. The `"column"`/`"columns"` choice goes.
````

New:
````text
- After the build, in the form's layout: part (a) is New 3's first span with `${summary.notProjected.join(", ")}` in its slot; part (b) is the second span with `${summary.leftOut}` for `{n}` and `${ATTRIBUTE_PROJECTION_MAX}` in place of "32"; the return is `parts.join(" ")` when any part applies. The `"column"`/`"columns"` choice goes.
````

**The rest of the form.** Every other backticked span of 8 words or more is in the tree at c06f2f50. That covers:
- the Olds, from the code;
- the News and the AC10 preamble, from block iii;
- the test names and the test literals in §4.1, §4.2 and §4.3, from the test files.

These spans have none of the trigger words within 200 characters, before or after:
- the two added comment lines in §2.2, above `readCell`'s throw and above 9's throw (the nearest "verbatim" is about 220 and about 263 characters after them);
- the part (a) span of the bullet in correction 2 (about 304 characters).

The script also reads straight double quotes of 8 words or more, with the trigger before them only. None of those in the form has a trigger in its window: the two proposed test names in §4.2 and §4.3, the AC10 phrases in §2.5, and the "could no longer monitor" phrases in §2.1. The form has no blockquote.

**One point where the code differs from your message.** The script's span pattern also runs inside fences. The fenced News pass because their lines hold no single-backtick span of 8 words or more, not because fences are skipped. So the comment line in correction 1's inner fence must stay free of backticks, as written.

Files read for this correction: `D:/wt/read-gac10s-1215/scripts/plan/verify-quotes.mjs` (lines 116 to 178, 230 to 440, 880 to 1019, and grep hits), and `D:/wt/read-gac10s-1215/scripts/plan/verify-cites.mjs` (`extractCitations` only, to confirm that only `path:line` tokens are cites).

No call was refused.
