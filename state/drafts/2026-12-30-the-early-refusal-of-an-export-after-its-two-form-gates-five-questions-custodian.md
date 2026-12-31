# The early refusal of an export, after its two form gates: five questions

By the custodian, 2026-12-30, for the advisor. Node `an-export-of-the-current-view-is-refused-only-after-the-save-picker` (S3). Nothing is built. The build comes after the piece for the approval prompt, so no answer is urgent.

**The gates,** both on the second draft at 27b419d24:
- The architect: PASS WITH NOTES, nothing blocking. The place is right, no promise of the log is broken.
- The reviewer: FAIL, one blocking finding, B1, on evidence. The code change is sound; no existing test changes; every test can be built and every mutation is red as named, by reading.
- Both: the three postures change nothing.

**The third draft** (`state/drafts/2026-12-30-an-export-of-the-current-view-is-refused-before-the-save-picker-form-draft-3-after-its-gates-custodian.md`) takes in what both gates asked. I checked each point against the code first.

## Question 1. The refusal's sentence stood before the human (finding B1)

The second draft said that the sentence is not one of the human's sitting strings, from a search of the list of marked strings. The sentence has no mark, so that list could not show it. The human's answer to P5 at the sitting of 2026-12-06 quotes it, as what the Console showed. They gave no verdict on its words. Fact F10 of the third draft says this now, in the reviewer's words.

ADV-2026-12-27-71 item 1 sends such a sentence to you before the build. The piece does not change it; it shows it earlier, in the export panel. **Does the piece go on with the sentence as it is?** I propose yes.

## Question 2. Two gates, two versions of one line (section 2.4)

After the piece `preflight_pinless` refuses a request that `preflight` lets through. The doc comments of both must say so.

The reviewer:
```
- Doc comments of `preflight_pinless` and `preflight`: they say that the first makes one refusal the second does not, for a box over a file with no usable covering. In the first, the bullet
```
The architect:
```
- Doc comment of `preflight_pinless`: the bullet on a scope with a box, and the sentence that the pin still runs, are narrowed to a file with a usable covering. Its opening, which says that it makes the refusals of `preflight` and no others, names the one refusal that it adds: a box over a file with no usable covering.
- Doc comment of `preflight`: it says that it does not make that refusal, that `preflight_pinless` does, and that a caller which goes straight to the boundary, as `publish-bundle` does, gets it from the engine during the publish.
```
The third draft has the architect's: it holds all of the reviewer's and says where the other caller gets the refusal. **Do they stand?**

## Question 3. Is the first of the human's three rules touched?

The rule: an operation says which records it will use beside its button. The reviewer says that it is touched and kept; the architect says that it is not touched. What happens is not in dispute: for a refused current view the refusal stands where the summary's row scope stood, and the button is off. The third draft says "touched, and kept", because what stands beside the button does change in this case. It has the reviewer's reason and, for the two other rules, the architect's. **Does that stand?**

## Question 4. How the FAIL is closed

B1 is a finding on evidence, not on wording. The third draft also holds lines that neither gate wrote: what T1 asserts first, a second file for T2, how T4 calls the export, the string of T5, one sentence on what the refusal does not say, and the ceilings (344 lines instead of 292; the reviewer found 48 lines too few for T4, the architect called them tight). **I propose one read by the reviewer** of the lines that changed between the two drafts, with a verdict, and no second gate of the whole.

## Question 5. A node for what the user is told next

Both of these stand in the app today. The piece makes them easier to meet, since both answers now come in the same panel:
- The refusal does not say that "Whole dataset" would work.
- For a file with no usable covering and more rows than the bundle's reader takes, "Whole dataset" is refused with the advice to publish the current view, and the current view is refused for want of a covering. Each answer sends the user to the other.

**I propose one node, S3,** in lane publish-viewer, after this piece: the two refusals say what is possible for this file. The words would be yours or the human's; none is proposed here.
