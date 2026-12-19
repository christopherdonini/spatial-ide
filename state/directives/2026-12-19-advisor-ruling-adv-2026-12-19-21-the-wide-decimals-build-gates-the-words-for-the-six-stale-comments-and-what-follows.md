Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-19-21. The wide decimal's build gates: both PASS WITH NOTES; the words for the comments they found stale, and what follows.

Read by me, on main at edcefe82 and on the piece's branch at 3166d3ae4320e81b090e385df3940bbb69ccc2c0: the reviewer's build-gate report, its verdict, its sections 7, 8 and 9; the architect's, its verdict and its sections 5, 6 and 7. In the engine's dataset source at the branch's head: each of the six comments below, with the lines around it. Not read: the gates' other sections; the rest of the built code.

1. **Both findings are right, and all the places are corrected in one commit.** The reviewer's four doc comments, the comment in the sanity check, and the comment in the open that the architect calls true but incomplete: six places, comment lines only. The words are mine and are the blocks at the end of this ruling. Each "Old" block occurs once in the file at the head; the worker's script replaces it with its "New" block and changes no other byte. No code line changes.

2. **The figures.** The file at the head: 2862 lines, 139468 bytes, sha256 8b0418d9d55a3fa349e3515e62fa89323fb1f7dae6fc4e5383bca3cdd1316620. After the six replacements: 2869 lines, 140153 bytes, sha256 e751e1318a6c5e035769f8d036b78f609be8a8be42c9e1b1c94445f09a610b55. 31 lines in, 24 out. No new line is longer than 100 characters. The worker checks the figures, runs the format check, and says whether the file's ceiling of 300 still holds by numstat; if it does not, it stops and it comes to me.

3. **The reviewer's nit, the engine test's fixed temporary folder, is left.** It changes test code after the gates and no run of ours shares the machine with another. One plan line, S3: the folder made per test, as the kernel's tests have it.

4. **After the commit.** The pull request is opened. The reviewer reads narrowly: that the commit changes comment lines of that one file only, that the bytes are this ruling's, and that its D1 and D2 and the architect's Doc-1, Doc-2 and nit are closed; with its verdict and the posture sentences. The architect is not dispatched again. The engine's and the kernel's suites at the head are the pull request's own checks, which I read at the merge check, as the architect's note N-1 asks.

5. **The reviewer's three evidence notes and the architect's notes N-2 and N-3** ask for no change, and none is made.

Work this ruling orders: the worker's commit of the six comment blocks; the pull request; the reviewer's narrow read; the plan line of item 3.

The six places, in the order they stand in the file. In each, the lines between the fence marks are the text, byte for byte.

1. The field `covering_unusable_reason`, its doc comment.

Old, 3 lines:

````
    /// Why the file's own declared covering, if any, is not usable — it is not addressable
    /// (§10 Amendment 12, 12.1(d)) or it names a column the file's schema does not resolve. `None`
    /// when the file declares no covering, or its declared covering is usable.
````

New, 4 lines:

````
    /// Why the file's own declared covering, if any, is not usable — it is not addressable
    /// (§10 Amendment 12, 12.1(d)), it names a column the file's schema does not resolve, or it
    /// names a column the file declares as a decimal of precision above 38 (the wide-decimal
    /// form, §2.4). `None` when the file declares no covering, or its declared covering is usable.
````

2. In `open_inner`, the comment above `covering_unusable_reason`.

Old, 7 lines:

````
        // **12.1(d)'s covering row, and the covering-names-a-missing-column rule.** A declared
        // covering whose path is not addressable (a struct name or a child segment carrying U+0000)
        // or that names a column the file's schema does not resolve is recorded but never handed
        // out by [`Self::covering`], which "returns a usable covering only". The open itself still
        // succeeds; only a bbox query is refused, by [`Self::no_covering_bbox_detail`],
        // synchronously and before any lease. The finding was made once, above, by
        // [`judge_covering`].
````

New, 8 lines:

````
        // **12.1(d)'s covering row, the covering-names-a-missing-column rule, and the wide-decimal
        // form's §2.4.** A declared covering whose path is not addressable (a struct name or a
        // child segment carrying U+0000), that names a column the file's schema does not resolve,
        // or that names a column the file declares as a decimal of precision above 38, is recorded
        // but never handed out by [`Self::covering`], which "returns a usable covering only". The
        // open itself still succeeds; only a bbox query is refused, by
        // [`Self::no_covering_bbox_detail`], synchronously and before any lease. The finding was
        // made once, above, by [`judge_covering`].
````

3. `Dataset::covering`, its doc comment.

Old, 5 lines:

````
    /// The file's declared covering — **a usable one only** (§10 Amendment 12, 12.1(d)): `None`
    /// both where the file declares no covering and where it declares one this engine cannot use:
    /// one it cannot address (a struct or child segment carrying U+0000), or one naming a column
    /// the file's schema does not resolve. [`Self::no_covering_bbox_detail`] is what a
    /// `NoCoveringBbox` refusal names in each case.
````

New, 6 lines:

````
    /// The file's declared covering — **a usable one only** (§10 Amendment 12, 12.1(d)): `None`
    /// both where the file declares no covering and where it declares one this engine cannot use:
    /// one it cannot address (a struct or child segment carrying U+0000), one naming a column
    /// the file's schema does not resolve, or one naming a column the file declares as a decimal
    /// of precision above 38. [`Self::no_covering_bbox_detail`] is what a `NoCoveringBbox`
    /// refusal names in each case.
````

4. `Dataset::no_covering_bbox_detail`, two lines of its doc comment.

Old, 2 lines:

````
    /// fact whether the file declares no covering at all or declares one this engine cannot use
    /// (12.1(d); a path the schema does not resolve). `why` is call-site prose appended to the
````

New, 3 lines:

````
    /// fact whether the file declares no covering at all or declares one this engine cannot use
    /// (12.1(d); a path the schema does not resolve; a column the file declares as a decimal of
    /// precision above 38). `why` is call-site prose appended to the
````

5. In `sanity_check`, the comment above the match on `covering_finding`.

Old, 5 lines:

````
    // **The covering's usability was decided once, at open, by [`judge_covering`]**, and arrives
    // here as `covering_finding`; this function decides nothing about it. The two reasons below are
    // the ones it recorded before that decision moved, at the position in this order they held.
    // 12.1(d)'s covering row first: a path segment that contains U+0000 is a distinct fact from
    // "the schema does not contain it" (test N-14).
````

New, 6 lines:

````
    // **The covering's usability was decided once, at open, by [`judge_covering`]**, and arrives
    // here as `covering_finding`; this function decides nothing about it. The first two reasons
    // below are the ones it recorded before that decision moved, at the position in this order
    // they held. 12.1(d)'s covering row first: a path segment that contains U+0000 is a distinct
    // fact from "the schema does not contain it" (test N-14). The third, a column the file
    // declares as a decimal of precision above 38, is the wide-decimal form's (§2.4).
````

6. `judge_covering`, the last two lines of its doc comment.

Old, 2 lines:

````
/// A U+0000 path is checked first, unchanged. Then the first ambiguous, misbound or inconsistent
/// walk, in path order, refuses the open even if another path is absent; else the first absent path.
````

New, 4 lines:

````
/// A U+0000 path is checked first, unchanged. Then the first ambiguous, misbound or inconsistent
/// walk, in path order, refuses the open even if another path is absent; else the first absent
/// path; else, only where no path is absent, the first of xmin, ymin, xmax and ymax whose leaf the
/// file declares as a decimal of precision above 38 (the wide-decimal form, §2.4).
````

