// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! A text from a file, a path or a message, as a command-line program of the kernel prints it.
//!
//! **Who must call [`shown_text`]:** each command-line program of the kernel, for every print that
//! holds such a text. A program calls it where the text is printed, never inside an error, a
//! `Display` or the log's reader, and no text sent over SKP goes through it. The message is cleaned
//! first; the program adds its own prefix and line end after. No check finds a new print that
//! forgets it. [`compose_published_columns`](crate::permission::compose_published_columns) calls it
//! too, for each name in the columns line, which the prompt prints and the shell's export shows.
//! [`ApprovalPrompt::render`](crate::permission::ApprovalPrompt::render) calls it for the prompt's
//! destination, grantor and name to type. The other rows need no call: the columns line is
//! cleaned as said above, and the rest hold a constant, a computed hash or number, or a `--name`
//! of ASCII letters, digits, `-`, `_` and `.` alone.
//!
//! **Left raw:** the `bundle` row of
//! `publish-bundle`, and its row when there is no Ctrl-C handler; the library's own prints
//! (`permission::boundary`, `publish`'s staging folder, the session end in `lib.rs`,
//! `project::store`); the rows `dataset` and `connection` of `slice-host`; the stdout of
//! `verify-bundle` and of `make-fixture`; `verify-bundle`'s stderr for an unknown argument and for a
//! summary that cannot be written; `time-open`'s JSON, `scan-dist`, `transport-bakeoff` and the
//! shell's console in a development build; and what Rust itself prints when a library panics, such
//! as the storage engine's message for a failed fetch.
//!
//! **Neither cleaned here nor raw:** the refusals of `slice-host` and `time-open`. They return the
//! error from `main`, and Rust prints its `Debug`, which escapes these characters.
//!
//! Other cleaners stand beside this one. The two private functions named `bounded`
//! (`project/mod.rs`, `recovery.rs`) replace control characters alone in texts that go over SKP.
//! The shell has its `one_line` and `shownText.ts`.

/// `text` with each hidden character written as one U+FFFD; nothing is cut, quoted or sorted. The
/// hidden characters are 79: Unicode Cc, Bidi_Control, U+2028 and U+2029.
pub fn shown_text(text: &str) -> String {
    text.replace(is_hidden, "\u{fffd}")
}

/// Whether [`shown_text`] replaces `c`.
fn is_hidden(c: char) -> bool {
    c.is_control()
        || matches!(
            c,
            '\u{61c}' | '\u{200e}' | '\u{200f}' | '\u{2028}'..='\u{202e}' | '\u{2066}'..='\u{2069}'
        )
}
