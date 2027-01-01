---
name: light-batch
description: Make, check and close one batch of the light lane under its standing form - collecting items, one commit each, the pull request's list, and the check after the gate. Use when small items such as comments, document words, limitation lines, new tests or looks are ready to travel together.
allowed-tools: Bash(node scripts/plan/light-batch.mjs *)
---

# A batch of the light lane

The rule is `governance/forms/root/LIGHT-LANE-STANDING-FORM.md`. Read it first, whole. This page is only the order of work, and what the script answers for you.

## Before the gate

1. **Collect.** Take the items whose words are ruled or that stand on a plan line. In doubt, an item is not of the lane.
2. **Branch from main.** If the batch holds a test, the first commit is empty and its message declares each test: its name, what it proves, and the one change that turns it red.
3. **One item, one commit.** The script names a commit that holds two kinds. Two items of one kind in one commit it cannot see: count them yourself.
4. **Check:** `node scripts/plan/light-batch.mjs check`
   - `FINDING`: the form is broken. Take the item out or split the batch. Do not argue with it in the body.
   - `LOOK`: something that you settle by reading, such as another branch that changes the same file. A branch whose piece is in work or waits for its merge keeps the item out. The script reads the branches of this clone, and those of origin as they stood at the last fetch, whose time it prints. If that is old, fetch first. Work that is not committed anywhere it cannot see.
5. **Body:** `node scripts/plan/light-batch.mjs body` prints the list. Fill in the ruling or the plan line of each item, and correct a kind that the script guessed wrong. For a look item add how each of the human's three rules is kept.
6. CI green, `verify-cites` and `verify-quotes` at exit 0, then the one gate. Run `check` again at the head that you send.

## After the gate

1. One `git revert -s` for each item that is OUT, with any item that leans on it.
2. `node scripts/plan/light-batch.mjs after --reviewed <the gated head>`. It must say "the reviewed head less whole items". It also gives the number for `taken_out`: the items reverted after the gate.
3. Publish, and wait for CI to be green at the new head.
4. Put the reviewer's answer beside each item in the body.
5. File the report and its one row with the `file-records` skill.

## What the script cannot say

Whether a clause is true, whether words equal their ruling, whether a look hides something, whether a document sets a rule. A clean check means that the bounds hold and nothing more. The reviewer answers the five questions of the form for every item, as before.
