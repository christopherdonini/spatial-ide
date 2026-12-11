# The human's message of 2026-11-29: room on drive D: (the sizes now; rebuildable output removed until 60 GB are free; a floor of 30 GB; a consult on one shared build folder)

*Filed by the custodian through a script from the message as it reached this session, typed in this session. It is not byte-copied from a user record or a queue record: that would mean opening the session's transcript, which ADV-2026-11-26-02 item 2 and the human's message at this session's start forbid, so it carries no receive time from one. It was received before 2026-11-29T13:55:11Z (date -u, taken after it was read). It was read for a personal matter before filing (ADV-2026-11-26-07), and none was found. The text follows below the rule, as typed. It speaks of the other project without naming it.*

---

To the custodian, 2026-11-29. The advisor reads this as filed. Room on drive D:.

1. Now. Report the size of every folder under D:\wt-targets, D:\wt, D:\wt-data, D:\drill, D:\caches, D:\spatial-ide and D:\spatial-ide-local-evidence: the fifteen largest, each with the piece it belongs to and that piece's state.
2. Remove build output that can be rebuilt, in this order, until D: has 60 GB free: every merged or closed piece; every piece whose gates have all passed and that only waits for its turn to merge; the drill's build if no drill is running; caches that refill by themselves. A gate that later asks for a run gets a rebuild.
3. Keep: the sitting's checkout and its build, every fixture and anything under a build folder that is not rebuilt by a build, the evidence folders, and anything of the other project.
4. From now on D: has a floor of 30 GB, kept by removing rebuildable output. Under it, no new build starts.
5. For an architect's consult, no change yet: whether all worktrees can share one build folder for their dependencies, so that DuckDB is compiled once and not once per worktree. Say what it would save, what it would break (fixtures kept under build folders, two builds at once, the machine queue), and whether it needs anything that is mine to approve.
