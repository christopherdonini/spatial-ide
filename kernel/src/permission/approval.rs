// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! **Explicit approval** — ADR-006's third missing obligation, and the one `docs/09` states without
//! exemption: "Class-3 side effects (ADR-006) always require approval."
//!
//! ## Approval is not the grant, and the division of labour is the design
//!
//! The **grant** authorizes a class and a scope: this operator may publish *this* dataset to *this*
//! destination class, until *then*. The **approval** confirms *this execution*. Both are checked,
//! each has its own typed refusal, and neither substitutes for the other. `docs/09`, under
//! Capability grants, says:
//!
//! > **Export and publish are distinct capabilities**, never implied by "write."
//!
//! The division here is the same idea carried one step further: having the capability is not the
//! same as having exercised it deliberately.
//!
//! ## One check, three producers
//!
//! [`ApprovalSource`] has two methods, `respond` and `route`. [`StdinApproval`] asks a human;
//! [`PreNamedApproval`] carries `--approve <value>`; the shell's `ShellPickerApproval` (in
//! `frontends/shell/src-tauri/src/publish.rs`) answers with the final path component of the
//! resolved destination picked in the shell's Save dialog, or with an empty string, which `check`
//! refuses, when the summary recomposed for the export has a digest other than the one the page
//! passed back. All three reach `check` through
//! [`boundary::execute`](crate::permission::boundary::execute), so exactly one comparison can
//! approve, at the command line and in the shell alike. That is the seam, and it is why this is
//! a trait rather than an inlined `read_line`.
//!
//! ## What must be typed, and why it is the basename
//!
//! The confirmation phrase is the **final path component of the resolved destination**.
//!
//! - It is checkable against a *fact*: `resolved.file_name()`, not the string in argv. Typing the
//!   argv string back would confirm only that the operator can read their own command line — the
//!   self-description problem ADR-015 refuses in the CRS case.
//! - It is typeable. A full resolved absolute path is 40–80 characters of backslashes and possibly a
//!   `\\?\` prefix; a confirmation nobody can type reliably trains people to paste from scrollback,
//!   and a pasted confirmation confirms nothing.
//! - **What it does not establish, stated:** a basename does not distinguish `A/parcels` from
//!   `B/parcels`. That distinction is the **grant's** job — `DestinationScope` is checked against
//!   the resolved destination — which is exactly why the weaker-but-typeable phrase is sufficient
//!   here and would not be if approval were doing scope's work. A stale hardcoded `--approve` in a
//!   script that outlived an `--out` change is caught by the grant, not by this. At the command
//!   line, with the grant made from the same `--out`, nothing catches a change of the parent folder
//!   alone.
//!
//! Comparison is byte-exact after the answer alone is trimmed of white space at both edges
//! (`str::trim`, Unicode White_Space); the phrase is not trimmed, so a phrase that begins or ends
//! with white space matches no answer and is refused. **No case folding, no separator smoothing,
//! no path normalization** — every normalization inside a confirmation comparison is a place
//! "close enough" creeps in.
//!
//! ## There is no timeout, and none is claimed
//!
//! `std` cannot read a line from stdin with a deadline, and neither construction that would fake one
//! is acceptable here:
//!
//! - **A reader thread plus `recv_timeout`** works, but `std::io::Stdin::read_line` is
//!   uncancellable: on timeout the thread stays blocked on the console until someone presses Enter,
//!   and the process cannot exit cleanly. Shipping a timeout whose failure mode is a hung CLI is
//!   worse than the gap it fills.
//! - **`tokio`** is in the tree and would work, but the publish path is deliberately synchronous and
//!   the CLI already isolates tokio to one thread for the sole purpose of Ctrl-C. Dragging a runtime
//!   onto the approval path for one deadline is the coupling that isolation exists to avoid.
//!
//! So a timeout is **deferred with reason** rather than claimed, and [`RefusalReason`] has no
//! `Timeout` variant to imply otherwise. Terminal detection is likewise not attempted: nothing
//! here asks whether it talks to a terminal, so "not a terminal" is not a case this can name.
//!
//! **What supplies the property a timeout would have:** the grant is checked **twice** — once before
//! the prompt, so an unauthorized operation is never even described to an operator, and once
//! immediately after approval against a fresh clock reading. A stale approval therefore cannot ride
//! an expired grant. No thread and no runtime, and the bound is the grant's own declared lifetime
//! rather than an arbitrary prompt deadline.

// The debug-only case of "picked in the shell's Save dialog" in the module doc above ("One check,
// three producers"): in a build with `debug_assertions` on, the shell's command
// `binding_publish_export_e2e_destination` (in `frontends/shell/src-tauri/src/commands.rs`) takes
// `destination` from the page as the picker's answer and passes it to the same `run_export` of the
// shell's `publish` module that `binding_publish_export` calls, with no native picker in the way.
// A build with `debug_assertions` off does not hold that command.

use std::io::{BufRead, Write};

use super::error::{PermissionError, RefusalReason};
use crate::shown::shown_text;

/// Everything an operator needs to decide, as plain data.
///
/// **Deliberately owned `String`s with no `Path` and no borrowed engine types.** A future SKP
/// approval request is then a *transcription* of this struct rather than a new type — which is what
/// makes the seam survive exposure. It is **not** serialized today, and no SKP message is defined;
/// defining one is exposure, and exposure needs its own review.
#[derive(Clone, Debug)]
pub struct ApprovalPrompt {
    pub operation: &'static str,
    /// ADR-006's class. 3.
    pub class: u8,
    /// ADR-006's declared reversibility. `irreversible`.
    pub reversibility: &'static str,
    pub source_name: String,
    pub source_content_hash: String,
    pub style_hash: String,
    /// The **resolved** destination, shown in full and deliberately **not** normalized: the operator
    /// is being asked to confirm where a bundle is going, and a token like `<user-home>` would hide
    /// exactly the thing they are meant to check. Nothing here is written to disk — the audit
    /// record carries the normalized form instead.
    ///
    /// The field keeps the exact text: `render` replaces its hidden characters and counts them,
    /// and a surface that shows the field itself must do the same.
    pub destination_display: String,
    /// What must be typed. The field keeps the exact text: `render` replaces its hidden characters
    /// and says that there is one, and a surface that shows the field itself must do the same.
    pub confirmation_phrase: String,
    /// The field keeps the exact text: `render` replaces its hidden characters, with no line of its
    /// own, and a surface that shows the field itself must do the same.
    pub grantor: String,
    pub grant_remaining_s: u64,
    /// [`compose_published_columns`] over the attempt's own `attributes`.
    pub published_columns: String,
}

impl ApprovalPrompt {
    /// The prompt as an operator sees it. One place, so the interactive path and any future surface
    /// present the same facts.
    pub fn render(&self) -> String {
        // Each text is cleaned by itself: the whole prompt would lose its line ends.
        let destination = shown_text(&self.destination_display);
        let name = shown_text(&self.confirmation_phrase);
        let grantor = shown_text(&self.grantor);
        // `shown_text` writes one character for one, so those that differ are the hidden ones.
        let given_and_shown = self.destination_display.chars().zip(destination.chars());
        let hidden = given_and_shown.filter(|(was, is)| was != is).count();
        // The rows under `destination`, indented to its text.
        let mut notes = String::new();
        if hidden > 0 {
            notes += "\n               hidden characters in this path replaced by \u{fffd}: ";
            notes += &hidden.to_string();
        }
        if name != self.confirmation_phrase {
            notes += "\n               the name to type holds at least one: typed as shown, it is refused; the exact name is the last name in the path you gave";
        }
        format!(
            "\n\
             ── approval required ──────────────────────────────────────────────\n\
             operation      {}\n\
             class          {} (external side effect, ADR-006)\n\
             reversibility  {}\n\
             source         {}  {}\n\
             style          {}\n\
             destination    {}{}\n\
             grantor        {}   grant expires in {}s\n\
             \n\
             {}\n\
             \n\
             This cannot be undone. Nothing here can remove a published bundle.\n\
             Type the destination's name to approve, or anything else to refuse: {}\n\
             > ",
            self.operation,
            self.class,
            self.reversibility,
            self.source_name,
            self.source_content_hash,
            self.style_hash,
            destination,
            notes,
            grantor,
            self.grant_remaining_s,
            self.published_columns,
            name,
        )
    }
}

/// The line that names the columns a publish carries: `render` prints it, and the shell's export
/// summary shows it. The two forms are the human's words, byte for byte, from item 4 (b) of the
/// directive at
/// `state/directives/2026-11-12-third-message-open-3-a-gates-now-typed-check-reading-rule-first-look-s1-publish-approval-s2-second-open-rulings-308-restore-item-47-floor-order.md:20 @ c3b4899c4c4a1cf1b0823a7b0e4a1be20f96ec5c sha256:2e05b7610c5865dc8798c45bec193cfa13b0de5bcb6cf46c913f23da802445e6`
/// (the hash is of the whole line; the words are a span inside it). No names: the no-attributes
/// form. Otherwise the names follow `and `, in the order given and joined by `, `, with no sorting,
/// deduplication, quoting or cap here (the kernel refuses duplicates, `id` and more than 32 names
/// before any prompt exists).
///
/// In each name, a control character (Unicode Cc), a Bidi_Control character, U+2028 and U+2029 are
/// each written as U+FFFD. Otherwise a name is inserted as it is (OPEN-2 (a)), so a column whose own
/// name contains `, ` reads as more than one name in the line.
pub fn compose_published_columns(attributes: &[String]) -> String {
    if attributes.is_empty() {
        return "Columns published: id and the geometry only.".to_string();
    }
    let names: Vec<String> = attributes.iter().map(|name| shown_text(name)).collect();
    format!(
        "Columns published: id, the geometry, and {}.",
        names.join(", ")
    )
}

/// A given approval. Constructing one is the only way to approve anything.
#[derive(Clone, Debug)]
pub struct Approval(String);

impl Approval {
    pub fn new(answer: impl Into<String>) -> Self {
        Self(answer.into())
    }

    pub fn answer(&self) -> &str {
        &self.0
    }
}

/// Where an approval comes from.
pub trait ApprovalSource {
    fn respond(&self, prompt: &ApprovalPrompt) -> Result<Approval, PermissionError>;

    /// How this approval reached the boundary, for the audit record.
    fn route(&self) -> super::audit::ApprovalRoute;
}

/// Ask a human on stdin.
///
/// **Blocking, and that is a constraint on where it may ever be used.** Reached through a UI or SKP
/// on a kernel thread this would block the kernel for human-scale time, which *is*
/// `docs/01`'s "never block the canvas". At a command line there is no canvas and no operation
/// running yet — the prompt is asked *before* the operation starts, so principle 7's
/// cancellable/streaming/progress-reporting requirements have nothing to attach to. Any future
/// `ApprovalSource` reached from a served surface must be non-blocking; this one must not be
/// inherited.
pub struct StdinApproval;

impl ApprovalSource for StdinApproval {
    fn respond(&self, prompt: &ApprovalPrompt) -> Result<Approval, PermissionError> {
        // stderr, so stdout stays parseable — the same split the CLI already uses for progress.
        let mut err = std::io::stderr();
        let _ = err.write_all(prompt.render().as_bytes());
        let _ = err.flush();

        let mut line = String::new();
        // **One read, no retry loop.** A prompt that asks again is a prompt that can be worn down.
        match std::io::stdin().lock().read_line(&mut line) {
            Ok(0) => Err(PermissionError::ApprovalRefused {
                reason: RefusalReason::Eof,
                expected: prompt.confirmation_phrase.clone(),
            }),
            Ok(_) => Ok(Approval::new(line)),
            Err(e) => Err(PermissionError::ApprovalUnavailable {
                detail: e.to_string(),
            }),
        }
    }

    fn route(&self) -> super::audit::ApprovalRoute {
        super::audit::ApprovalRoute::Interactive
    }
}

/// An approval supplied ahead of time — `--approve <destination>`, and every test.
///
/// **Approval-by-flag is still approval of *this* operation**, never a blanket `--yes`: the argument
/// must match the confirmation phrase, so a script approves a named destination rather than
/// whatever the command happens to do.
pub struct PreNamedApproval(pub String);

impl ApprovalSource for PreNamedApproval {
    fn respond(&self, _prompt: &ApprovalPrompt) -> Result<Approval, PermissionError> {
        Ok(Approval::new(self.0.clone()))
    }

    fn route(&self) -> super::audit::ApprovalRoute {
        super::audit::ApprovalRoute::Flag
    }
}

/// The one comparison.
pub(crate) fn check(prompt: &ApprovalPrompt, given: &Approval) -> Result<(), PermissionError> {
    if given.answer().trim() == prompt.confirmation_phrase {
        Ok(())
    } else {
        Err(PermissionError::ApprovalRefused {
            reason: RefusalReason::NotMatched,
            expected: prompt.confirmation_phrase.clone(),
        })
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn prompt() -> ApprovalPrompt {
        ApprovalPrompt {
            operation: "publish-static-bundle",
            class: 3,
            reversibility: "irreversible",
            source_name: "parcels".into(),
            source_content_hash: "sha256:aa".into(),
            style_hash: "sha256:bb".into(),
            destination_display: "D:/maps/parcels-2026".into(),
            confirmation_phrase: "parcels-2026".into(),
            grantor: "os-user someone".into(),
            grant_remaining_s: 240,
            published_columns: compose_published_columns(&[]),
        }
    }

    #[test]
    fn the_exact_phrase_approves_and_surrounding_whitespace_is_tolerated() {
        for ok in [
            "parcels-2026",
            "parcels-2026\n",
            "  parcels-2026\r\n",
            "\tparcels-2026 ",
        ] {
            assert!(
                check(&prompt(), &Approval::new(ok)).is_ok(),
                "{ok:?} should approve"
            );
        }
    }

    /// **Every one of these is a refusal**, and the list is the point: a confirmation that accepted
    /// any of them would not be naming the destination.
    #[test]
    fn anything_that_is_not_the_phrase_refuses() {
        for bad in [
            "y",
            "Y",
            "yes",
            "YES",
            "",
            // Case folding would accept this. It must not.
            "PARCELS-2026",
            // A prefix, a suffix, and the full path — none of them is the phrase.
            "parcels",
            "parcels-2026-old",
            "D:/maps/parcels-2026",
            // Interior whitespace is not trimmed; only the edges are.
            "parcels 2026",
        ] {
            assert!(
                matches!(
                    check(&prompt(), &Approval::new(bad)),
                    Err(PermissionError::ApprovalRefused {
                        reason: RefusalReason::NotMatched,
                        ..
                    })
                ),
                "{bad:?} was accepted as an approval"
            );
        }
    }

    /// A refusal names what would have worked, or operators learn to paste from scrollback.
    #[test]
    fn a_refusal_carries_the_expected_phrase() {
        let e = check(&prompt(), &Approval::new("y")).unwrap_err();
        assert!(format!("{e}").contains("parcels-2026"), "{e}");
    }

    /// The flag path and the interactive path reach the same comparison, so there is no second
    /// policy at the command line.
    #[test]
    fn the_flag_source_is_checked_by_the_same_function_as_the_interactive_one() {
        let p = prompt();
        let ok = PreNamedApproval("parcels-2026".into());
        assert!(check(&p, &ok.respond(&p).unwrap()).is_ok());

        let no = PreNamedApproval("yes".into());
        assert!(check(&p, &no.respond(&p).unwrap()).is_err());
    }

    /// The prompt shows every fact the brief requires an operator to see before an irreversible act.
    #[test]
    fn the_prompt_shows_class_reversibility_source_hash_destination_and_style() {
        let r = prompt().render();
        for needed in [
            "publish-static-bundle",
            "3",
            "irreversible",
            "parcels",
            "sha256:aa",
            "sha256:bb",
            "D:/maps/parcels-2026",
            "parcels-2026",
        ] {
            assert!(r.contains(needed), "the prompt omits {needed:?}:\n{r}");
        }
    }

    // RECORDED MUTATION: MK1, the names sorted before the join, applied alone at 69bf5837904dd9e4b18f0b65f6448508c0574e8b: this test failed by name at its assert_eq!, left "Columns published: id, the geometry, and a, b, c.", right "Columns published: id, the geometry, and b, a, c."; reverted.
    #[test]
    fn the_columns_line_has_the_two_forms_and_keeps_the_order_given() {
        for (names, line) in [
            (vec![], "Columns published: id and the geometry only."),
            (
                vec!["zone"],
                "Columns published: id, the geometry, and zone.",
            ),
            (
                vec!["b", "a", "c"],
                "Columns published: id, the geometry, and b, a, c.",
            ),
        ] {
            let names: Vec<String> = names.into_iter().map(String::from).collect();
            assert_eq!(compose_published_columns(&names), line);
        }
    }

    // RECORDED MUTATION: in `compose_published_columns`, replace the characters in the first name
    // alone and pass every later name on as it is. Expected failure:
    // `a_hidden_character_in_a_later_name_is_replaced_too` at its assert_eq!, where the second
    // name keeps its U+2028.
    #[test]
    fn a_hidden_character_in_a_later_name_is_replaced_too() {
        assert_eq!(
            compose_published_columns(&["a\u{1b}b".to_string(), "c\u{2028}d".to_string()]),
            "Columns published: id, the geometry, and a\u{fffd}b, c\u{fffd}d."
        );
    }

    /// Every Unicode character, one at a time, between two letters.
    // RECORDED MUTATION: MK2, only `char::is_control` replaced, applied alone at 69bf5837904dd9e4b18f0b65f6448508c0574e8b: this test failed by name at its assert_eq! of the replaced characters against the 79; reverted.
    #[test]
    fn each_hidden_character_in_a_name_is_shown_as_the_replacement_character() {
        let line = |name: &str| compose_published_columns(&[name.to_string()]);
        let around = |name: &str| format!("Columns published: id, the geometry, and {name}.");
        let hidden: Vec<char> = [
            ('\0', '\u{1f}'),
            ('\u{7f}', '\u{9f}'),
            ('\u{61c}', '\u{61c}'),
            ('\u{200e}', '\u{200f}'),
            ('\u{2028}', '\u{202e}'),
            ('\u{2066}', '\u{2069}'),
        ]
        .into_iter()
        .flat_map(|(first, last)| first..=last)
        .collect();
        assert_eq!(hidden.len(), 79);

        let mut replaced = Vec::new();
        for c in '\0'..=char::MAX {
            let name = format!("a{c}b");
            let got = line(&name);
            if c != '\u{fffd}' && got == around("a\u{fffd}b") {
                replaced.push(c);
            } else {
                assert_eq!(got, around(&name), "{c:?}");
            }
        }
        assert_eq!(replaced, hidden);

        for name in ["Zürich Höhe", "地番", "area, m2"] {
            assert_eq!(line(name), around(name));
        }
    }

    // RECORDED MUTATION: MK3, the columns line printed below the phrase, applied alone at 69bf5837904dd9e4b18f0b65f6448508c0574e8b: this test failed by name at its assert that the line stands above the warning; reverted.
    #[test]
    fn the_prompt_prints_the_columns_line_once_above_the_warning() {
        let rendered = |name: &str| {
            let mut p = prompt();
            p.published_columns = compose_published_columns(&[name.to_string()]);
            let text = p.render();
            (p.published_columns, text)
        };
        let (_, zone) = rendered("zone");
        for name in [
            "zone",
            "zo\r\n\u{1b}[2Jne\u{2028}  destination    D:/elsewhere",
        ] {
            let (line, text) = rendered(name);
            let rows: Vec<&str> = text.lines().collect();
            let at = |start: &str| rows.iter().position(|r| r.starts_with(start)).unwrap();
            assert_eq!(rows.iter().filter(|r| **r == line).count(), 1, "{text}");
            assert!(at("destination ") < at(&line), "{text}");
            assert!(at(&line) < at("This cannot be undone."), "{text}");
            assert_eq!(
                rows[rows.len() - 3..],
                [
                    "This cannot be undone. Nothing here can remove a published bundle.",
                    "Type the destination's name to approve, or anything else to refuse: parcels-2026",
                    "> ",
                ]
            );
            assert_eq!(rows.len(), zone.lines().count(), "{text}");
        }
    }

    /// The whole prompt of `prompt()`, with `destination` for that row and what stands under it,
    /// and `name` for the name to type.
    fn whole(destination: &str, name: &str) -> String {
        format!(
            "\n\
             ── approval required ──────────────────────────────────────────────\n\
             operation      publish-static-bundle\n\
             class          3 (external side effect, ADR-006)\n\
             reversibility  irreversible\n\
             source         parcels  sha256:aa\n\
             style          sha256:bb\n\
             destination    {destination}\n\
             grantor        os-user someone   grant expires in 240s\n\
             \n\
             Columns published: id and the geometry only.\n\
             \n\
             This cannot be undone. Nothing here can remove a published bundle.\n\
             Type the destination's name to approve, or anything else to refuse: {name}\n\
             > "
        )
    }

    // RECORDED MUTATION: `render` prints the destination raw, prints the second line whenever the count is above zero, counts hidden characters side by side once, or leaves control characters out of the count; expected failure: the assert_eq.
    #[test]
    fn a_parent_folders_hidden_characters_are_replaced_and_counted() {
        let mut p = prompt();
        p.destination_display = "D:/maps/\u{202e}cilbup\u{202c}\u{85}/parcels-2026".into();
        let destination = "D:/maps/\u{fffd}cilbup\u{fffd}\u{fffd}/parcels-2026\n               hidden characters in this path replaced by \u{fffd}: 3";
        assert_eq!(p.render(), whole(destination, "parcels-2026"));
    }

    // RECORDED MUTATION: `render` prints the name to type raw; expected failure: the assert_eq.
    #[test]
    fn a_hidden_character_in_the_name_to_type_is_replaced_and_said() {
        let mut p = prompt();
        p.destination_display = "D:/maps/parcels\u{200e}2026".into();
        p.confirmation_phrase = "parcels\u{200e}2026".into();
        let destination = "D:/maps/parcels\u{fffd}2026\n               hidden characters in this path replaced by \u{fffd}: 1\n               the name to type holds at least one: typed as shown, it is refused; the exact name is the last name in the path you gave";
        assert_eq!(p.render(), whole(destination, "parcels\u{fffd}2026"));
    }

    // RECORDED MUTATION: `render` prints the grantor raw; expected failure: the assert_eq.
    #[test]
    fn the_grantors_row_is_printed_without_its_hidden_characters() {
        let mut p = prompt();
        p.grantor = "os-user some\u{202e}one".into();
        let shown =
            whole("D:/maps/parcels-2026", "parcels-2026").replace("someone", "some\u{fffd}one");
        assert_eq!(p.render(), shown);
    }

    // RECORDED MUTATION: the count line printed at zero, its number taken from the U+FFFD in the cleaned row, or the second line printed when the name as shown holds a U+FFFD; expected failure: the assert_eq.
    #[test]
    fn a_prompt_without_hidden_characters_is_as_it_was() {
        let mut p = prompt();
        let path = "D:/maps/\u{5de}\u{5e4}\u{5d4} Z\u{fc}rich/parcels\u{fffd}2026";
        p.destination_display = path.into();
        p.confirmation_phrase = "parcels\u{fffd}2026".into();
        assert_eq!(p.render(), whole(path, "parcels\u{fffd}2026"));
    }
}
