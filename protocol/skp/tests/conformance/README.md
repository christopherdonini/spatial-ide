# SKP conformance fixtures (proposal)

Golden request/response and refusal fixtures written **from `protocol/skp/SKP-V0.md` alone**
(phase 1), then run against `protocol/skp`'s wire types (phase 2, `main.rs` here). Each fixture
carries a `spec` citation naming the section it encodes. Ambiguities found while writing are in
`AMBIGUITIES.md`; no fixture was written for an ambiguous point.

This is not the conformance suite §4 names absent: it covers only what the `protocol/skp` crate
itself can observe (serde deserialization/serialization of the wire types). Host-side behaviour
(`==` version check, handle lookup, admission) is out of this crate's reach without a new
dependency, which was not added.

## Fixture schema

`fixtures/*.json` — arrays of `{ id, spec, wire_type, expect, roundtrip, document,
expected_refusal_code? }`.

- `expect: "accept"` — the document must deserialize; if `roundtrip`, re-serializing must yield the
  identical JSON value (explicit `null`s included, §7.2 Correction: "nothing this codebase writes
  ever omits the key").
- `expect: "reject_at_deserialize"` — the spec places the refusal at the type layer
  (`deny_unknown_fields`, §7.2's dialect rule, a stated field type).
- `expect: "refused_any_layer"` — the spec says the value is refused but not where (AMBIGUITIES A3).
  A type-level rejection satisfies it; a type-level acceptance is reported as "deferred to host",
  not as a divergence.

Run: `cargo test -p spatial-skp --test conformance -- --nocapture`.

Observed divergences are in `DIVERGENCES.md`. The harness asserts the observed divergence set
equals `REPORTED_DIVERGENCES` in `main.rs` in both directions, so a new divergence fails the run and
so does a reported one that stops diverging; neither is absorbed silently. Phases 1 and 2 (baseline
`bb98f71`) changed no existing fixture or implementation file. This directory's fixtures were since
updated in place, to the `skp/0.5` literal current on `main` (RULED 2026-09-26, question round 24,
item 4); no implementation file changed for that update either.

This directory's fixtures were updated again in place, to the `skp/0.6` literal at the merge of
`main` into `cut/b1-engine-projection`, engine/B1-PROJECTION-PREREGISTRATION.md's Amendment 9;
no implementation file changed for that update either.

This directory's fixtures were updated again in place, to the `skp/0.7` literal minted in commit
`19f37da` (§10 Amendment 12, PLAN node `b1-close-nul-column-names`); no implementation file changed
for that update either.

This directory's fixtures were updated again in place, to the `skp/0.8` literal at the merge of
`cut/filter-bind-coercions` into `main`, PLAN node `filter-bind-admission-implicit-coercions`
(`engine/FILTER-BIND-COERCIONS-PREREGISTRATION.md` §2.8); no implementation file changed for that
update either.

This directory's fixtures were updated again in place, to the `skp/0.9` literal of PLAN node
`geometry-types-beyond-polygons` (`engine/MULTIPOLYGON-MP1-PREREGISTRATION.md` §2 W2); the
version-refusal fixture that named `skp/0.9` as an unsupported future version was renumbered to
name `skp/0.10` instead. No implementation file changed for that update either.

This directory's fixtures were updated again in place, to the `skp/0.10` literal of PLAN node
`geometry-points-cut` (`engine/GEOMETRY-POINTS-PREREGISTRATION.md` §2 W-P2); the version-refusal
fixture that named `skp/0.10` as an unsupported future version was renumbered to name `skp/0.11`
instead. No implementation file changed for that update either.

This directory's fixtures were updated again in place, to the `skp/0.11` literal of PLAN node
`geometry-lines-cut` (`engine/GEOMETRY-LINES-PREREGISTRATION.md` §2 W-L2); the version-refusal
fixture that named `skp/0.11` as an unsupported future version was renumbered to name `skp/0.12`
instead. No implementation file changed for that update either.

This directory's fixtures were updated again in place, to the `skp/0.12` literal of PLAN node
`b2-piece-1b-recording` (`kernel/B2-1B-RECORDING-PREREGISTRATION.md` §2.2); the version-refusal
fixture that named `skp/0.12` as an unsupported future version was renumbered to name `skp/0.13`
instead. The same update adds `record_step`'s accept and refuse rows, and `main.rs` maps its two
wire types. The existing rows' `spec` citations name the literal they were written under and are not
rewritten.

This directory's fixtures were updated again in place, to the `skp/0.13` literal of PLAN node
`b2-piece-1c-save-and-reopen` (`kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md` Amendment 1 item 6);
the version-refusal fixture that named `skp/0.13` as an unsupported future version was renumbered to
name `skp/0.14` instead. The same update adds `save_project`'s accept and refuse rows and `record_step`'s
categorical-match rows, and `main.rs` maps `save_project`'s two wire types. The existing rows' `spec`
citations name the literal they were written under and are not rewritten.

This directory's fixtures were updated again in place, to the `skp/0.14` literal of PLAN node
`b2-piece-1c-save-and-reopen` (`kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md` Amendment 43);
the version-refusal fixture that named `skp/0.14` as an unsupported future version was renumbered to
name `skp/0.15` instead. The same update adds `open_project`'s accept and refuse rows, and `main.rs`
maps its two wire types. The existing rows' `spec` citations name the literal they were written
under and are not rewritten.

This directory's fixtures were updated again in place, to the `skp/0.15` literal of PLAN node
`identity-declaration-route-for-session-tier` (its form's Amendment 2 item 1); the version-refusal
fixture that named `skp/0.15` as an unsupported future version was renumbered to name `skp/0.16`
instead. No row is added: the version adds one member to `describe`'s `identity`, and this directory
holds no `describe` response. The existing rows' `spec` citations are not rewritten.

This directory's fixtures were updated again in place, to the `skp/0.16` literal of PLAN node
`text-id-opens-for-the-session-by-row-position` (its form's Amendment 2 item 2); the version-refusal
fixture that named `skp/0.16` as an unsupported future version was renumbered to name `skp/0.17`
instead. The version adds the required request member `set_aside_file_id` to `open_dataset` and
`open_project`, so every document of those two wire types carries it, and three rows are added: an
accepted `open_dataset` request that makes the choice, and the two requests that lack the member,
each refused at deserialize. The existing rows' `spec` citations are not rewritten.

This directory's fixtures were updated again in place, to the `skp/0.17` literal of PLAN node
`text-id-reopen-with-a-recorded-declaration` (its form's Amendment 1 item 6); the version-refusal
fixture that named `skp/0.17` as an unsupported future version was renumbered to name `skp/0.18`
instead. The version adds one field to one error code, so no row is added: the one document of
that code here, `resp-error-identity-candidates` in `responses-accept.json`, is unchanged. The
existing rows' `spec` citations are not rewritten.

This directory's fixtures were updated again in place, to the `skp/0.18` literal of PLAN node
`b2-piece-1c-step-3-recovery-offer` (its form's Part 1); the version-refusal fixture that named
`skp/0.18` as an unsupported future version was renumbered to name `skp/0.19` instead. The version
adds three commands and four codes. Their documents are held by `protocol/skp/tests/fixtures.rs`
(`recovery_commands_round_trip_and_refuse_unknown_or_missing_members`), which round-trips every
request and reply and refuses an unknown or a missing member of each. The existing rows' `spec`
citations are not rewritten.

This directory's fixtures were updated again in place, to the `skp/0.19` literal of PLAN node
`file-column-named-as-the-engines-row-number-column`; the version-refusal fixture that named
`skp/0.19` as an unsupported future version was renumbered to name `skp/0.20` instead. The version
adds a value and changes three messages, with no command, member, code or field, so no row is added.
The existing rows' `spec` citations are not rewritten.

This directory's fixtures were updated again in place, to the `skp/0.20` literal of PLAN node
`wrong-values-file-two-columns-both-named-name`; the version-refusal fixture that named
`skp/0.20` as an unsupported future version was renumbered to name `skp/0.21` instead. The version
adds one member to the `describe` reply's `schema` rows and nothing else, and the `describe` reply has no row here (only `describe` requests have), so no row is added.
The existing rows' `spec` citations are not rewritten.

This directory's fixtures were updated again in place, to the `skp/0.21` literal of PLAN node
`two-geo-keys-that-differ-open-on-the-first-and-the-app-says-so`; the version-refusal fixture that named
`skp/0.21` as an unsupported future version was renumbered to name `skp/0.22` instead. The version
adds one member to the `describe` reply's `source` and nothing else, and the `describe` reply has no row here (only `describe` requests have), so no row is added.
The existing rows' `spec` citations are not rewritten.

This directory's fixtures were updated again in place, to the `skp/0.22` literal of PLAN node
`dates-times-and-timestamps-are-neither-shown-nor-filtered`; the version-refusal fixture that named
`skp/0.22` as an unsupported future version was renumbered to name `skp/0.23` instead. The version
changes no member of any request or reply and adds no row here. The existing rows' `spec` citations are not rewritten.

This directory's fixtures were updated again in place, to the `skp/0.23` literal of PLAN node
`covering-rider-a-row-counted-as-unread-and-shown`; the version-refusal fixture that named `skp/0.23`
as an unsupported future version was renumbered to name `skp/0.24` instead. The version adds one
member to the `viewport_query` request, always present, so every accepted viewport row carries it and
two rows are added: `req-viewport-unplaced-rows` in `requests-accept.json` and
`rej-viewport-unplaced-rows-missing` in `refusals-at-deserialize.json`. The existing rows' `spec`
citations are not rewritten.
