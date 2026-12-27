# The machine's script: what its run action does that a shared hold does not

*By the custodian, 2026-12-26, asked by the advisor for the draft that it brings to the human. It goes beside `state/consults/2026-12-26-the-custodians-reading-of-the-machines-script-what-it-reads-and-writes.md`, which says of itself that it read the run action only in part. Read whole for this paper in the same file, 38400 bytes, sha256 5d2a695dc9eeded270fb932c7d6c4427a82e974b659544b0ba8924b2f8c70a72: the actions `run`, `hold` and `release` and what they call. Nothing was run. It holds no line of the log.*

**The one fact: `run` starts the work itself.** It takes one command line, starts it through `cmd.exe` in the folder it is given, waits until it ends, and then ends the hold by itself. `hold shared` starts no work: it registers the shell that called it and returns, the work is started by that shell, and the hold stands until `release` is called or that shell ends.

What follows from it in `run shared`:
- The hold is registered under the script's own process and not under the calling shell, and it cannot outlast the command unless the script itself is stopped from outside.
- It does not look for the calling shell, so it does not start `ps.exe`; the program it starts is `cmd.exe`, which starts whatever the command line names.
- The command gets two variables, `MACHINE_CORES` and `MACHINE_MODE`.
- While the command runs, the script reads the records in `holds` and the older marker file every half minute, and it writes into its one line of the log which other holds stood beside it, and the command's exit code. A hold's line says that neither was watched.

**What is the same.** The wait and the turn: both go through one function, so `run shared` waits behind the same holds and requests as `hold shared`. The files that it makes, writes and removes are those that `hold shared` and `release` together do. The status shows both as shared.

**Beside item 2 of ADV-2026-12-26-40:** that item lets Astra start `ps.exe` through the script, and not `cmd.exe`. Under `run` every program of a build would be started by the script and not by Astra's own shell.
