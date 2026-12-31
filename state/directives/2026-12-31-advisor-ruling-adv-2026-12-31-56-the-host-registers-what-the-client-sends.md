Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-31-56. A small piece of tests: the host registers what the client sends, and one name for the progress event.

The patch came to me from the human, in my folder as `two-checks/two-checks-corrected.patch` (2,843 bytes, sha256 0a034b92b468295fe60fd68216f356c0d70d1c88bc1b8d9bb7bceddff95c098b, computed by me), with the note that it was drafted by Codex and corrected and tested by Fable at main 443a6bc9c, and with a suggested route. The route below is my ruling. It is not urgent.

Read by me: the patch, whole; the test file on main, whole; the host's list of commands in the shell's `lib.rs`; the two places that define the progress event's name. Not run by me: anything.

What I found by reading: the patch's base is the file as it stands on main at 443a6bc9c. It changes one file, `frontends/shell/src/console/surfaceCompleteness.test.ts`, 22 lines added and 1 removed, and no product code. Today the host's list holds eleven commands that are not `binding_` ones, and they are the client's eleven. Each side defines the event's name once, with the same value.

1. **The route: the five-line form, the reviewer alone.** Not the light lane: the patch also changes the helper `deriveHandlerListFromLibRs`, which three older tests use, so that a commented-out entry no longer counts.

2. **A node** `the-host-registers-what-the-client-sends`, lane shell. It takes a worker when one is free and no waiting piece needs it. If an open piece changes the same test file, it comes after that piece.

3. **The worker applies the patch as it is given,** by its hash, on main as it then stands. It makes both recorded mutations, each alone, and writes down what it saw: the test's name, the failing line and the message. It also says that the three older tests of the helper stay green.

4. **The reviewer says,** besides its usual reading: whether the stripped comments can hide a live entry or keep a dead one (a `//` inside the block that is not a comment; a block comment across entries); whether the helper's own doc comment still says what the helper does; and whether any document counts this file's tests.

5. A finding of the gate is corrected by the worker in the usual way. The pull request's text says where the patch came from, as above, and names every line that differs from it.

6. If another file must change, the form lists it before the build. Security posture: the gate gives its three sentences as for any piece.

Work this ruling orders: the node; the five-line form; the build from the patch with both mutations; the reviewer's gate.
