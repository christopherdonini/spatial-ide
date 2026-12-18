Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-18. The human's platform direction, which they pasted into my session as their own message, and the one consult it asks for after the tag. Nothing here is built, and nothing changes the order of the slots.

Read by me: the message, whole; the handoff file it names, whole (8851 bytes, sha256 a2c2233ca3820428cb5c6b6f455b0862a8e4f1f5e4a5bd0e2faec1dc97afef4b); my ADV-2026-11-24-23 on the text-id consult. Not read: runs 7 and 9 to 11, on which the handoff rests; `docs/13`; the ADRs the handoff names.

1. **The human's message to me of 2026-12-18, pasted as their own, for filing, verbatim:**

   "Platform direction, for later designs. Nothing here asks for a build, a new dependency, a new agent or a change to the queue. v0.2 and the present commitments go first.

   The aim: someone who is not a GIS specialist can detect a change, understand it, act on it and check the outcome.

   Directions:
   1. A workspace is made by doing. The common record of steps supplies the material for a reusable method; the method is compiled into the workflow representation of docs/13, with no separate execution model. A reusable method must not depend on transient session history. Replay is the same method on the same pinned inputs and reproduces a result. Reuse is the same method on new inputs and produces a new result. Comparison establishes what changed between two runs. All three use the common representation and make different promises.
   2. A workspace has a use side and an edit side. A recipient completes the job without opening a composer or writing code. The method stays inspectable and testable apart from the interface.
   3. A workspace exists without its data. It declares what it requires of its input: geometry, identity, field types, units, coordinates, limits. Binding is checked. Nothing is converted silently; a supported conversion is explicit, recorded and previewed. The source's declared type and the engine's interpreted type are separate facts, and both are checked before a conversion is called safe.
   4. Sharing a method never shares its author's data, credentials or grants. A package may request capabilities and cannot grant them. Nothing reports back to its author. Literals, field names and paths held in a method are considered before sharing. Recording an external effect, export included, never grants permission to repeat it: restoring a workspace restores the intended operation and its settings, and running it is a fresh decision under the grants of the moment.
   5. Results inherit the restrictions of their inputs. Only an explicit, authorised, recorded act lowers one; aggregation alone never does.
   6. One policy covers every way data leaves the application, with controls in proportion: keeping something on the machine, showing it locally and sending it outside are different events, and not every internal operation leaves a permanent audit entry. The core stays useful offline and without AI.
   7. Shared packages are signed, versioned and declarative, and carry synthetic examples with expected results. On receipt the example runs under restriction, with no project data, credentials or network; a package that fails its own example is not offered. A signature shows provenance; a passing example shows neither suitability nor safety. An upgrade shows what would change before it is accepted.
   8. Results are explainable: why a feature matched, why it did not, or why the application cannot say. Missing evidence is never shown as a negative. The engine alone evaluates.
   9. Runs are comparable: the data's revision, the method's version and the parameters, each with the strength of its evidence. A change in the data is told apart from a change in the method. No feature is called the same across revisions without an adequate basis of identity.
   10. Later, one workspace may reuse another's method through declared, versioned interfaces, with no inherited permission and no hidden effect.

   The test case is the job I do at the sittings: open a file, filter, colour, inspect a feature, export. Then another person opens the saved method on the next version of the file, with renamed columns, a missing field, a changed unit and some changed features, and must see what matches, what does not, what needs a decision, what changed and what the export will hold. It is a design test, not a request to build.

   The preparation is done: HANDOFF-PLATFORM-DIRECTION-2026-12-18.md in PLATFORM-RUNS-2026-12-18/ sums up the independent readings, all leads. I ask for one bounded consult by the architect, after the v0.2 tag, no code: read the handoff and answer its seven decisions. For each: one recommendation, its reason, what deferring it costs, and the earliest existing product piece it would touch. No implementation plan. No node, build or change to commitments follows from the consult alone."

2. **What the message is.** It is the human's direction for later designs, as their design direction of 2026-12-17 is for the shell: a form written later follows it where it bears on the piece. It orders no build. Its directions 4 to 7 speak of grants, of what leaves the application and of shared packages; they are the human's own words on security posture, and no piece changes posture on them without the human, as always.

3. **The handoff is a lead and is filed as a consult,** read for a personal matter first, at the figures above. By my search it holds no profile path and no address. Its note of correction names one reader by a first name that the record does not know; that one word is masked in the filed copy and the filing note says so. I ask the human whether it may stand.

4. **The consult, as the human asks it.** One, by the architect, after the v0.2 tag, by reading alone, with no code:
   - It reads the handoff, and of the reports the handoff names as much as an answer needs.
   - It answers the handoff's seven decisions. For each: one recommendation, its reason, what deferring it costs, and the earliest existing product piece it would touch.
   - No implementation plan.
   - Where a decision is the human's to take and not mine, because it bears on security posture or on what a release contains, it says so beside its recommendation.
   - One fact for it: the handoff says a pre-read did not look up whether R7 of the text-id consult of 2026-11-24 was ruled. It was not: ADV-2026-11-24-23 ruled none of R1 to R5, R7 and R8.
   - The consult is filed and comes to me. I give the human its gist. No node, build or change to commitments follows from the consult alone.

5. **One node, proposed, holds the consult in sight** until it is filed, placed after the tag. It enters no slot before the tag and moves no other node.

Work this ruling orders: the filing of items 1 and 3; one proposed node for the architect's consult of item 4, after the tag.
