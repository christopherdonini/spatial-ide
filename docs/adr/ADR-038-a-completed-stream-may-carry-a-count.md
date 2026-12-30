# ADR-038 — A completed stream may carry a count

**Status:** Accepted 2026-12-23, by the advisor's ruling ADV-2026-12-23-32 under the human's delegation of 2026-11-13. The words are the architect's; none of them are the human's. Two things stand beside this acceptance. No reader of code 6 exists in the shell yet: it comes with the piece that makes the shell ask for the statement, and until that piece is merged nothing in the app asks for it. And a tile asked for beside one running statement gave its first batch later, by more than the declared comparison allows, on two files of three (`kernel/RESULTS.md`); whether a client lets the statement run beside tiles is the client's to settle and is not decided here.

**Drafted by:** the architect agent, 2026-12-22, by reading at main 3e6e5ffc; corrected at the form gate, by reading at main fe42488c.

**Related:** ADR-004 (binary data plane; Amendment 4), ADR-010 rules 6 and 7, ADR-018, ADR-019, ADR-020, ADR-021 decision 10, ADR-034 Decision 4; docs/02, docs/10.

## Context

A stream on the data plane ends with exactly one terminal: completed, cancelled, or one of the failures. A failure carries text. A completed end carries nothing: the source ends (`BatchSource::next_into` gives none) and the frame is code 0 with an empty detail.

ADR-034 Decision 4 allows a row of a type the engine does not read to be counted and shown. The Note on that ADR extends this, for one engine statement, to a row whose bytes the decoder refuses. The statement is the one that reads the rows a stored box cannot place. Its count is known only when the last row has been read. The mint's response was sent long before, and a batch's metadata is about that batch. No existing member can carry it.

ADR-021 decision 10 kept the data plane unchanged for its own cut. That is a precedent for care, not a rule against this change.

## The ways weighed

1. **A completed terminal of its own that carries typed facts.** Chosen.
2. **More bytes on code 0.** Refused: a reader that does not know them reads "complete" and never learns that rows were not read.
3. **A typed failure.** Refused: the stream did not fail, and a reader told of a failure may retry and meets the same rows.
4. **Metadata inside a last batch.** Refused: it needs an empty batch where no row was readable, and hides an end-of-stream fact in a payload the data plane does not read.
5. **A new control-plane command** to ask for the count afterwards. Refused: a second round trip, a registry of ended streams, and a new command for one number.
6. **Text in the completed terminal's detail.** Refused: a number would be parsed out of prose.

## Decision

1. A source may state, once and only at a clean end, a completion: the rows it could not read, and whether a declared row limit stopped it.
2. It is sent as its own terminal code, **6**, in a fixed binary layout of 10 bytes: the code; the count, 8 bytes, big-endian; one byte, 0 or 1. No JSON and no text.
3. Code **5** is reserved and never sent, because the shell's reader already uses that place for a condition of its own.
4. A stream whose source states nothing ends with code 0, byte for byte as before.
5. Code 6 is a completed end. No cancelled, failed or source-changed end carries a completion, and a completion left unsent after a cancel is not reported as completed.
6. A statement that states a completion states one at every clean end, both facts zero included. If the facts are missing at its end, the source reports a failure. It never lets such a stream end with code 0.
7. The data plane does not interpret the facts. Which statement states them, and what they mean, belongs to the module that owns the statement.
8. The facts are results of the read, as a row count is. They are not instrument surface, and ADR-004 Amendment 4 is not widened by them.
9. The subprotocol name stays `spatial-dp.v0`. A reader that does not know code 6 must take it as an unknown terminal and never as a complete stream. A source sends it only for a request that asked for that statement, and that request exists only from the control-plane version that adds it.

## Consequences

- A client that asks for such a statement needs a reader for code 6 and a terminal kind for it. Every reader that treats "completed" as "nothing was left out" must look at the count.
- Two codes mean a completed end. A reader that tests for code 0 alone takes a good read of this statement as a failure.
- The pump gains one item, and its reader one arm in each place that ends a stream.
- The raw-parameter server never asks for the statement and sends no code 6.
- A further fact at a stream's end needs a new code or an amendment here; the layout is not open-ended.

## What this ADR does not decide

- which rows are counted, or for which statements (ADR-034);
- what a user is shown;
- the value of any row limit;
- tickets, origins or sessions (ADR-019, ADR-020).

## Appended note, 2026-12-28 (the advisor's ruling ADV-2026-12-28-11 under the human's delegation of 2026-11-13): what stands beside the acceptance, once the shell asks for the statement

*ADR-038 is accepted; this is an appended note, and nothing above it is edited. From "The shell reads" on, the words are the architect's.* The two sentences of the status line that begin "No reader of code 6 exists in the shell yet" hold no longer. What holds in their place: The shell reads code 6 (`frontends/shell/src/streaming/wire.ts`) and asks for the statement since the piece `covering-shell-half-the-file-statements-rows-held-across-views-and-the-count-shown`. A tile asked for beside one running statement gave its first batch later, by more than the declared comparison allows, on two files of three (`kernel/RESULTS.md`). Whether a client lets the statement run beside tiles is the client's to settle and is not decided here; the shell asks only when no tile is tracked, and a plan that asks for a tile cancels the statement first.

**Corrected, 2026-12-28** (the advisor's wording, ADV-2026-12-28-17). The note above speaks of two sentences of the status line. Only one begins "No reader of code 6 exists in the shell yet", and only that one holds no longer. The sentence after it, on a tile asked for beside a running statement, holds as it stands; the words above say it again and add what the shell does.
