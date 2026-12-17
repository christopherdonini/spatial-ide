# The human's message of 2026-12-17: design direction for Map Studio

*Filed by the custodian through a script from the message as it reached this session, typed in this session. It is not byte-copied from a user record or a queue record: that would mean opening the session's transcript, which ADV-2026-11-26-02 item 2 and the human's message at this session's start forbid, so it carries no receive time from one. It was received before 2026-12-17T09:59:04Z (date -u, taken after it was read). It was read for a personal matter before filing (ADV-2026-11-26-07), and none was found. Its text is the copy the custodian saved by the Write tool when it was read (2382 bytes, sha256 f3d240be734dc70b95bf5ebe7a98f84a4841c3260f2e0905949280fc583a41dd).*

---

Design direction for Map Studio, 17 December 2026. These are my decisions, for later forms to follow. Nothing here asks for a build now, and v0.2 goes first.

1. Design reference. Work's prototype "Map Studio - Finder" is the working design reference for the shell's look and behaviour. It is a reference, not a specification. A copy is at C:\dev\spatial-ide-review-exchange\design-handoffs\map-studio-finder-2026-12-17\Map-Studio-Finder.html. File it under state/drafts/design/ beside the v7 study.

2. Side panels. Each side panel has a pin. Pinned, it sits beside the map and the map resizes. Not pinned, it may lie over the map, and counts as temporary under the plan's rule 11. Moving a panel to another side stays later, as in the plan's section 12.

3. History.
- Hiding or showing a layer or a style is a step, because it changes what prints and exports. Press and hold on the eye only compares and records nothing.
- An immediate reversal of the same toggle cancels both entries. If another edit or a save comes between them, both stay. This replaces the line in the migration plan, section 7: "Turning a clause off and on is an ordinary step." The collapse at Save project stays.

4. Command bar. The marks stay as built: / for commands, ? for help, @ for fields inside /filter, and # kept for feature search. Later, plain search may also find layers and features.

5. Three rules for what is built from now on.
- An operation says which records it will use, and how many when that is known, beside its button.
- Scrolling never changes a control that is not open.
- Opening a tool never moves the map.

6. Not asked. The prototype's catalogue of 464 operations is vocabulary, not a backlog. Compare, several maps, raster styling, Ask and the notebook show where the product is going. None of it is work to plan today.

7. What I ask for. The shell still looks like a development preview to me. I want a finishing pass in the plan: the shell as it is, brought to the reference's look, with no new feature. The advisor proposes where it goes among the milestones. With it I want one list of every on-screen string still marked as a placeholder, with where each appears, so that I can keep or reword them in one go. The advisor says whether my reading that list can count as my sight.

Work's research note is in the same folder. It is a lead for the advisor, not a ruling.
