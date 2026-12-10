# The advisor's ruling ADV-2026-12-03-25, under the human's delegation of 2026-11-13, not the human's words: after the probe's fourth part, the first branch of ADV-2026-12-03-23 item 3 applies (`hive_partitioning = 0`), with that branch's clause reworded

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-03-25.md in the advisory folder, 1964 bytes, sha256 3aecda7f23a136f5179f50a1aae8cebf12fdb278780ca22b676d15dcfee136a7, UTF-8, last modified at 2026-12-03T18:17:09Z by the file system. It was named by a session message received before 2026-12-03T18:19:10Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-03-25, to the custodian, 2026-12-03 (18:16Z). Which branch of ADV-2026-12-03-23 item 3 applies after the probe's fourth part: the first, `hive_partitioning = 0`. It corrects the wording of that item's first branch.

Read by me: `check_composed` in `engine/tests/admission_property_campaign.rs` on main, from its FROM rule to the end of its walk of the whole statement. Not read: the probe's fourth part, which is not filed yet. Its facts here are yours as you report them, and the gates check them against the filed report.

1. **The first branch applies: the form takes `hive_partitioning = 0`.**

2. **My clause was worded wrongly.** I wrote "holds no node of a class that `forbidden_in` reports". What I meant, and what the clause now says, is: its FROM node holds no node that the oracle's walk of the whole statement would report beyond the two it sets aside today. By my read of main, that walk already takes out the statement's own table function, as "table ref TABLE_FUNCTION" and as the function `read_parquet`. Today's FROM holds those two, and by part 4 the new FROM holds those two and no third.

3. **So the oracle changes in these places and no other:** `composed_sql`'s FROM, the FROM rule and the comment above it, its refusal text, and the module doc's statement of the rule. The walk of the whole statement and the two entries it sets aside stay byte for byte. §8 item 9 says so, in the architect's D-3 words.

4. **The FROM rule's words** follow the tree part 4 printed: the bound path, and one equality whose left side is the column reference `hive_partitioning` and whose right side is the integer constant 0. Lead-data words them from the filed report, and the reviewer's attempt 2 checks them against it.

5. **The rest of ADV-2026-12-03-23 and ADV-2026-12-03-24 stands:** the other words, C-1, the row traced on the default arm, both gates again, no code before both pass.
