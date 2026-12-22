# The advisor's draft ADV-2026-12-22-16, for the human's approval, not the human's words and not in force: the macOS test job while GitHub gives it no machine

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders. It is not in force: it holds only when the human types its approval in the custodian's session, and no code it names is written before that. One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (ADV-2026-11-26-07). The text below the rule is the advisor's file with that word masked: as received 1670 bytes, sha256 2e53581713fbf1091ad9acdd9fbfe38215d2bc3936d0bf3b5305bcd35c4713f5; as filed below the rule 1671 bytes, sha256 a543fe6302dd280ae2dfc474a70a35443cba670baf6498973f75915438c146e2.*

---

Draft for <user>'s approval.

To the custodian, 2026-12-22. On the macOS test job while GitHub gives it no machine. The advisor drafted this; it is mine once I approve it.

What happened, as the advisor read it from GitHub: at the head of pull request 466 the macOS job of the Rust workflow was started four times, once on 2026-12-21 and three times on 2026-12-22, and each time it was cancelled after about fifteen minutes with no machine and no step run. By your account GitHub names capacity constraints on its macOS machines. The job has said nothing about the code. The advisor's merge check asks for CI green at the head, and the advisor does not loosen that for itself.

1. Pull request 466 may merge at head 512de8fcf1701aabfe88754dc9f0faeac56463c7 without a result of the macOS job. It changes no Rust, Cargo or workflow file, every other check at that head is green, and main's own Rust run passed on macOS at d459cf3eacb4bb56d5b79dad6210f9783427708e, whose Rust files are the same.

2. Until I say otherwise, the advisor may merge a pull request without a result of the macOS job when all of this holds: the job ended with no machine and no step run, at least twice at that head; every other check at the head is green; the piece changes no Rust, Cargo or workflow file; and main's last Rust run on macOS, on the same Rust files, is green. The verdict says so in plain words and does not call the run green.

3. A piece that changes a Rust, Cargo or workflow file still waits for its macOS job. If that job gets no machine for a whole day, the advisor tells me.

4. Nothing else of the merge check changes, and nothing here touches the CI file or the runners.
