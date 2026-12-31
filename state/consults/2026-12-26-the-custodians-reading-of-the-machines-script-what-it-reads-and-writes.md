# The custodian's reading of the machine's script: what it reads and what it writes

*By the custodian, 2026-12-26, as item 7 of ADV-2026-12-26-40 asks, which the human approved. It holds no line of the log and nothing of what the records hold.*

**What was read.** `<profile>/<the machine script folder>/machine.ps1`, 38400 bytes, sha256 5d2a695dc9eeded270fb932c7d6c4427a82e974b659544b0ba8924b2f8c70a72: by a search for every place that opens, makes, writes or removes a file or a folder or starts a program, and then by reading those functions and the actions `status`, `hold shared` and `release` whole. Nothing was run for this paper. The actions `run`, `book` and `cancel` and the exclusive hold were read only in part; Astra uses none of them.

**The paths.** All stand in the script's own folder but one: the older marker file `MACHINE-BUSY.json`, in the folder above it. The script writes nothing there.

## Every action, first
- It makes the folders `holds`, `queue` and `bookings` if one is missing.

## What the three actions do

| File or folder | `hold shared` | `release` | `status` |
|---|---|---|---|
| `.lock` | opened for reading and writing with no sharing, made if missing; nothing is written into it | the same | the same |
| `holds` | lists and reads all records; makes its own, `<project>-shared-<shell's number>.json`; removes a stale one, of any project | lists and reads all records; removes its own | lists and reads all records; removes a stale one, of any project |
| `queue` | lists and reads all records; for a project that takes turns makes its own place and removes it when the hold is taken or the wait ends; removes stale ones, of any project | not touched | lists and reads all records; removes stale ones |
| `bookings` | lists and reads all records; removes one whose end has passed | not touched | the same as `hold shared` |
| `machine.log` | a line added where a stale hold or a past booking was removed, or where the shell could not be set to its processors | one line added | a line added only where something stale was removed |
| `last-end.json` | written where a stale hold was removed or the shell could not be set; not read | written | read; written only where a stale hold was removed |
| `projects.json` | read | read | not touched |
| the older marker file | read if it is there | not touched | read if it is there |

- **No action writes** the script itself, `projects.json` or the older marker file.
- **No action reads `machine.log`.** It is only added to.
- `last-end.json` is written straight, with no temporary file beside it.

**Stale** means here: the process that the record names has gone, or the record cannot be read and is over a minute old; a booking is stale when its end has passed.

## Programs and processes
- **One program is started:** `ps.exe`, the one that lies beside the calling program, and only by `hold` and `release`, under Git Bash, where the parent that Windows names has ended. It lists processes, so that the script finds the calling shell.
- **Processes are looked up** through the system, by number and start time, to see which records are stale.
- **Processes are changed in one way:** `hold` and `release` set which processors the calling shell and the programs between it and the script may use. No process is stopped, and none outside that chain is changed.

## Against item 2 of the approved text
Each file, folder and program above is in item 2, and item 2 names nothing that these three actions do not need. It lets `last-end.json` be read and written: the reading is for `status`, the writing for all three.

**One thing for whoever sets the permissions.** The records that a hold or a status reads, and may remove as stale, are those of every project on the machine and not of this one alone. Item 2 allows it, since the script cannot see who holds the machine otherwise.
