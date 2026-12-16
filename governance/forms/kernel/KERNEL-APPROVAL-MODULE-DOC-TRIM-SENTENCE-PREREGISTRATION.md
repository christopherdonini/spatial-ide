# kernel: the approval module's doc sentence on trimming made true of the code (kernel-check-trims-the-answer-and-not-the-phrase) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main 65b83a1b3709393f0fec1bf6bd86e4f0afbc3094. Everything below is paraphrase unless it is marked verbatim; the fenced text and the Old sentence are byte-copied by script from the ruling's file, and their size and sha256 are computed by the same script. Rulings are cited by id and item; each is the advisor's under the delegation of 2026-11-13, not the human's words.*

## The five lines

Authority: ADV-2026-12-16-18 items 3 and 4 (`state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-18-the-kernel-check-to-the-human-at-the-sitting-the-module-doc-corrected-as-words-only.md`), on the architect's reading (`state/consults/2026-12-16-kernel-check-trims-the-answer-and-not-the-phrase-architect-reading.md`, its section 4); ADV-2026-12-16-10 item 4 point 5. The New sentence is the advisor's words, not the human's.
Scope: one file, `kernel/src/permission/approval.rs`, the paragraph of its module doc (`//!` lines) that begins with the Old sentence below, and nothing else. Declared ceiling: 10 changed lines by numstat. Over it, a second file, or a changed line that is not a `//!` line of that paragraph, and the piece stops.
Change: one commit on a branch cut from main at or after this form's commit, by a worker. The Old sentence becomes the New sentence below, byte for byte, and the paragraph's `//!` lines are wrapped again as the file wraps them, at the width of the lines around them. No other sentence changes and no other line. The worker's script shows that the Old sentence is gone, that the New sentence occurs once in the paragraph when its lines are joined with their `//! ` prefixes and line breaks taken out, that the paragraph's other words are unchanged in the same join, and that every changed line of the diff begins with `//!`.
Tests+mutation: no test and no mutation (ADV-2026-12-16-18 item 4: a test would pin as wanted what the human has not yet said they want). The checks: `cargo fmt --all -- --check`, `cargo test -p spatial-kernel --lib`, `cargo doc -p spatial-kernel --no-deps`, and `node scripts/plan/verify-cites.mjs`, each with its exit code, in one shared hold under the machine's rules.
Out-of-scope: `check`, the phrase (`confirmation_phrase`), the refusal's words and what the audit record holds (item 2: nothing before the human's word); any test (item 4); the reading's notes 1, 2 and 3, which are in the node's record; the two placeholder strings of the reading's note 5, which the advisor brings to the human; `release/v0.2`.

## The sentences, verbatim

Old, byte-copied by script from ADV-2026-12-16-18 item 3 and found once in `kernel/src/permission/approval.rs` at main 65b83a1b (57 bytes, sha256 `98b8d8b00930ff6ea1aad3d731d561f36202dd20614da9cf0989cce93dcbeb2d`):

````text
Comparison is byte-exact after trimming ASCII whitespace.
````

New, byte-copied by script from ADV-2026-12-16-18 item 3 (233 bytes without a final newline, sha256 `42c78c94c04cca87ed8e788bbf616a6c05c52086ee5d2ddc21cc4dde5c1d65d5`):

````text
Comparison is byte-exact after the answer alone is trimmed of white space at both edges (`str::trim`, Unicode White_Space); the phrase is not trimmed, so a phrase that begins or ends with white space matches no answer and is refused.
````

## The gates and the posture

- **Both build gates,** the architect's and the reviewer's (item 3), since the comment stands in the approval module. Each signs every clause of the New sentence against the code at the head by symbol (`check`, `str::trim`, `confirmation_phrase`), and says in so many words that the diff changes comment lines only.
- **Each gate gives the posture** (ADV-2026-11-29-06; ADV-2026-12-15-16): docs/09; how the data plane admits a consumer (ADR-019, ADR-020); what the page may call (the app's commands and `capabilities/`), each as changes nothing, changes or cannot say; and whether the change reaches an integration binary. If either gate does not say changes nothing three times, the piece stops and comes to the advisor for the human (item 3).
- The piece takes any free place and displaces nothing at its gates (item 3).

### Amendments

*(Opens empty; append-only.)*
