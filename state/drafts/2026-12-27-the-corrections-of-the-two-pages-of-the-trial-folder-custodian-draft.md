*Filed by the custodian as the advisor read it (7339 bytes, sha256 c58dd07138a24b3bac30e9281e7bf77bb0ba7068090d6d7df6f5c8727c67f88e), with one thing masked: in the command lines, the part of the path that names the folder of the machine's script. ADV-2026-12-27-31 rules it with five changes.*

# Draft: the corrections of the two pages of the trial folder

*By the custodian, 2026-12-27, for ADV-2026-12-27-27 item 7. A draft: nothing is written in the folder before the advisor has ruled it by its hash. The pages as read: `RULES.md`, 12298 bytes, sha256 8658fa1d7df41ac2505278324f772ba70aaa0fd3abd6c30d0fea189d081cfd30; `START-HERE.md`, 12274 bytes, sha256 5c84c9343902c6335312cfb8d95ba1c9292037c66234ff9abbcb264464b899e3. Each OLD stands once in its page. `<user>` stands here for the human's first name, which the pages write out.*

## `RULES.md`, seven places

**R1. Where Astra writes.** Item 7 of the ruling does not name this bullet; it is untrue since the approval of ADV-2026-12-27-22 item 3.

````text
OLD
- You write nowhere else, except your notes and patches in the exchange folder (43.3).
NEW
- You write nowhere else, except your notes and patches in the exchange folder (43.3), the machine folder as said below, and the one folder of the app's own log, `dev.spatialide.shell.trial` (ADV-2026-12-27-22, items 2 and 3).
````

**R2. The machine folder.**

````text
OLD
- In the machine folder you write only what the script itself writes, and only through the script: `holds`, `queue`, `bookings`, `machine.log`, `last-end.json` and `.lock`. `machine.ps1`, `README.md` and `projects.json` are read-only for you (<user>, 2026-12-26).
NEW
- Your permissions can name only whole folders, so they allow writing in the machine folder as a whole. You still reach it only by running the script, with the shared hold, its release and the status action. You may read the `README.md` beside it and open no other file there. The custodian compares the script and `projects.json` before each heavy run of its own; a change stops your work at once (ADV-2026-12-26-40; ADV-2026-12-27-22, item 2).
````

**R3. The example.** The custodian's form stands in its place, the same as in `assignments/00-two-checks.md`.

````text
OLD
- The rule and its commands are in `README.md` beside `machine.ps1` (the README is in Italian). Its own example, with the project name and the label changed:

  ```
  powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%USERPROFILE%\<the machine folder>\machine.ps1" run shared -Project SpatialIDE -What "Astra: <what runs>" -Minutes <n> -WorkingDirectory C:\dev\astra\spatial-ide -Command "<command>"
  ```

- With `hold` and `release` in place of `run`: both and the command between them run in the same shell, and each of the two is launched as its own PowerShell process, as the README says.
NEW
- The rule and its commands are in `README.md` beside `machine.ps1` (the README is in Italian). You never use the script's `run` action (ADV-2026-12-27-22, item 1). The form for you, from Windows PowerShell, all of it in one call:

  ```
  powershell.exe -NoProfile -ExecutionPolicy Bypass -File "$env:USERPROFILE\<the machine folder>\machine.ps1" hold shared -Project SpatialIDE -What "Astra: <what runs>" -Minutes <n> -MaxWaitMinutes 240
  if ($LASTEXITCODE -eq 0) { <command>; powershell.exe -NoProfile -ExecutionPolicy Bypass -File "$env:USERPROFILE\<the machine folder>\machine.ps1" release -Project SpatialIDE }
  ```

- The hold, the command and the release run in the same shell, and the hold and the release are each launched as their own PowerShell process, as the README says. A hold that ends with another exit code than 0 was not given: nothing runs.
- You take the hold around every start of the app, not only around builds (ADV-2026-12-27-22, item 4).
````

**R4. The runs of the shell.**

````text
OLD
- Your runs of the shell keep their data and their log apart from <user>'s installed app's. The architect says how, by reading, before the trial (43.3).
NEW
- Your runs of the shell keep their data and their log apart from <user>'s installed app's (43.3). You start the shell only under the identifier `dev.spatialide.shell.trial`, given by a config file that is never committed, and by the seventeen lines of the architect's reading of 2026-12-27, which stand in `assignments/00-two-checks.md`. You open, list and delete nothing in the installed app's own two folders (ADV-2026-12-27-22, item 3).
````

**R5. "For <user>", the first line.**

````text
OLD
1. Astra's permissions on the laptop: write access to three places and no other. They are `C:\dev\astra`, this folder, and in the machine folder the script's working files. Done, by Astra's report of 2026-12-26: the profile is installed and is in force in a session started with Astra's launcher. For trial work, Astra is started with that launcher and no other way.
NEW
1. Astra's permissions on the laptop: write access to four places and no other. They are `C:\dev\astra`; this folder; the machine folder as a whole; and the folder `dev.spatialide.shell.trial` in your local application data (ADV-2026-12-26-40; ADV-2026-12-27-22, items 2 and 3). For trial work, Astra is started with its launcher and no other way.
````

**R6. "For <user>", the third line,** once the custodian has written the first file here:

````text
OLD
3. The custodian's permission to write in this folder, if it lacks it. Open.
NEW
3. The custodian's permission to write in this folder. In place since 2026-12-27.
````

**R7. "Changes to this page", one line at the end.**

````text
- 2026-12-27: corrected by the custodian in the words of the advisor's ruling, after <user>'s approval of ADV-2026-12-27-22: where Astra writes, the machine folder, the form of the hold, the runs of the shell, and lines 1 and 3 of "For <user>".
````

## `START-HERE.md`, two places

**S1. A new part, set before the heading "Where it stands on 2026-12-26",** which stays as it is, as the record of that day.

````text
## Where it stands on 2026-12-27

- v0.2.0 is tagged and released.
- The light lane's standing form, the architect's study against the reference and the reading on a second checkout's runs are filed in the repository, and the advisor has ruled the first batch from the study (ADV-2026-12-27-23).
- <user> approved ADV-2026-12-26-40 on 2026-12-26 and ADV-2026-12-27-22 on 2026-12-27: what Astra's permissions are, two light checks before the first piece, and a dark window for everyone.
- The advisor has settled the two points that were open below (ADV-2026-12-27-27). The layout is Astra's own: `assignments/`; `deliveries/<piece>/v1/` with `patches/`, `captures/` and `DELIVERY.md`, then `v2/`; `feedback/`; `QUESTIONS.md`. The custodian answers the questions file at its next round and names the ruling where the answer is one.
- **Next:** the two checks in `assignments/00-two-checks.md`. No piece is given before both have passed. The two weeks start on the day the first piece is given.

````

**S2. The part "Still open: the advisor's mechanics",** one line set under its heading:

````text
*Settled on 2026-12-27 by ADV-2026-12-27-27, items 5 and 6; see "Where it stands on 2026-12-27". What follows is kept as it was.*

````

## The custodian's points

1. R1 and R6 go beyond the list of item 7. Both lines are untrue without them.
2. The table "What has to exist before the first piece" of `START-HERE.md` is left as it is: it says what is needed, not what is done.
3. The three checksums on `START-HERE.md` stay. By `machinehash.sh`, the custodian's own compare, the script and `projects.json` still have those values.
