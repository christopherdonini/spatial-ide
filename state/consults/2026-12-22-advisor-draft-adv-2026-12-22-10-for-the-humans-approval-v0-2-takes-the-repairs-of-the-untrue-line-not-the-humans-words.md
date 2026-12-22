# The advisor's draft ADV-2026-12-22-10, for the human's approval, not the human's words and not in force: v0.2 takes the repairs of the line that says all features in view are shown while some are missing

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders. It is not in force: it holds only when the human types its approval in the custodian's session, and no code it names is written before that. One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (ADV-2026-11-26-07). The advisor holds this draft back, by their message of 2026-12-22: it is not put to the human until the run of the wrong-values probe on the release branch is known, and a draft with a new id may take its place. The text below the rule is the advisor's file with that word masked: as received 1826 bytes, sha256 b234236508e5c0aed31d9e621d6d5b9fb65dd9429ac00e850383a685fec055c5; as filed below the rule 1827 bytes, sha256 92759ac1845888957cc88f72c69a16363227560b922e69aec77799bc1d396b7e.*

---

Draft for <user>'s approval.

To the custodian, 2026-12-22. On the fault found today, that the status line can say "Showing all features in view." while features in the view are missing, and on what v0.2 does about it. The advisor drafted this; it is mine once I approve it.

What was shown, as the advisor read it in the testers' filed reports: in a probe of the map's own code in one process, with the renderer replaced and a lowered render budget, on main and on the tip of `release/v0.2`, the line says that all features in view are shown while rows whose boxes meet the view are not held. It happens three ways: after the map is moved while tiles are still loading, with a feature across the edge of two tiles; at a full render budget; and after a tile's load that failed part-way. In the first and the third way a small move of the map was tried after it and did not ask for the missing rows again. The advisor graded the first two S1 and the third S2. No installed build was run on it.

1. v0.2 takes the repair of the first two ways, as one more piece: its own pull request against `release/v0.2`, made after the piece on main has passed its gates, gated on that branch's range, checked and merged by the advisor as my approval ADV-2026-11-26-21 item 1 has it.

2. v0.2 takes the repair of the third way in the same manner.

3. I tag when I am back at the laptop. If either repair is not on the branch by then, I decide then whether to wait for it or to tag without it; if I tag without it, the release notes say so, and the advisor brings me that text first.

4. The tag message and the release notes I approved in ADV-2026-12-21-01 stand as they are until the advisor brings me new texts. If both repairs are on the branch, they need no new sentence for this fault.

5. Nothing else of main goes into `release/v0.2`.

---

*The custodian's note, 2026-12-22, ledger 1222h: WITHDRAWN. By the advisor's message of today this draft was never put to the human; the draft ADV-2026-12-22-19 (`state/consults/2026-12-22-advisor-draft-adv-2026-12-22-19-for-the-humans-approval-v0-2-takes-three-repairs-not-the-humans-words.md`) takes its place.*
