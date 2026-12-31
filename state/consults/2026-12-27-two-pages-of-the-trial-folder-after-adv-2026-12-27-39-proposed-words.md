# Two pages of the trial folder after ADV-2026-12-27-39: the words that no longer hold, and what I propose

*Filed by the custodian with one path masked at its two places, as <the machine folder>; nothing else differs from the paper that ADV-2026-12-27-41 names by its hash.*

*By the custodian, for the advisor's ruling (ADV-2026-12-27-22 item 5). Nothing is changed in the trial folder yet. The human's first name is masked here where the pages have it.*

## 1. RULES.md: where Astra writes

OLD
````text
Your permissions open two more places, and you use each in one way only: the machine folder, through the script, as said below; and the one folder of the app's own log, `dev.spatialide.shell.trial`, which the shell writes when you start it (ADV-2026-12-27-22, items 2 and 3).
````
NEW
````text
Your permissions open one more place: the folder of the app's own log, `dev.spatialide.shell.trial`, which the shell writes when you start it (ADV-2026-12-27-22, item 3). The machine folder you do not write (ADV-2026-12-27-39).
````

## 2. RULES.md: how the hold is taken; the four bullets take the place of the old six with the script's lines

OLD
````text
- Your builds and runs take the machine's hold, as every run does. One build at a time between you and the custodian (43.3).
- How you take the hold, by <user>'s choice of 2026-12-26: you call the machine script under the project name `SpatialIDE` and start each description with "Astra:". Your runs then wait their turn with the custodian's.
- Your permissions can name only whole folders, so they allow writing in the machine folder as a whole. You still reach it only by running the script, with the shared hold, its release and the status action. You never use the script's run, book or cancel actions, `-TargetPid` or an exclusive hold. You may read the `README.md` beside it and open no other file there. You read and quote no line of the log, and you stop and slow no process that you did not start. The custodian compares the script and `projects.json` before each heavy run of its own; a change stops your work at once (ADV-2026-12-26-40, item 3; ADV-2026-12-27-22, items 1 and 2).
- The rule and its commands are in `README.md` beside `machine.ps1` (the README is in Italian). You never use the script's `run` action (ADV-2026-12-27-22, item 1). The form for you, from Windows PowerShell, all of it in one call:

  ```
  powershell.exe -NoProfile -ExecutionPolicy Bypass -File "<the machine folder>\machine.ps1" hold shared -Project SpatialIDE -What "Astra: <what runs>" -Minutes <n> -MaxWaitMinutes 240
  if ($LASTEXITCODE -eq 0) { <command>; powershell.exe -NoProfile -ExecutionPolicy Bypass -File "<the machine folder>\machine.ps1" release -Project SpatialIDE }
  ```

- The hold, the command and the release run in the same shell, and the hold and the release are each launched as their own PowerShell process, as the README says. A hold that ends with another exit code than 0 was not given: nothing runs.
- You take the hold around every start of the app, not only around builds (ADV-2026-12-27-22, item 4).
````
NEW
````text
- You never call the machine script, with no action of it, the status included (ADV-2026-12-27-39). Your account cannot see the processes of other accounts, and the script removes a hold whose process it cannot see.
- The custodian takes the machine's hold for you before a session of yours that builds or starts the app. The advisor starts such a session only when the hold stands, and says when it has ended; then the custodian releases it (ADV-2026-12-27-39).
- In every other session you build nothing and start nothing.
- You open, list and write nothing in the machine folder. You stop and slow no process that you did not start.
````

## 3. RULES.md: the human's list, line 1

OLD
````text
1. Astra's permissions on the laptop: write access to four places and no other. They are `C:\dev\astra`; this folder; the machine folder as a whole; and the folder `dev.spatialide.shell.trial` in your local application data (ADV-2026-12-26-40; ADV-2026-12-27-22, items 2 and 3). The fourth is new on 2026-12-27; the second check shows whether it is in place.
````
NEW
````text
1. Astra's permissions on the laptop: write access to three places and no other. They are `C:\dev\astra`; this folder; and the folder `dev.spatialide.shell.trial` in your local application data (ADV-2026-12-27-22, item 3; ADV-2026-12-27-39). The rights that Astra's account still has inside the machine folder are yours to take away.
````

## 4. START-HERE.md: where it stands

OLD
````text
- **Next:** the two checks in `assignments/00-two-checks.md`. No piece is given before both have passed. The two weeks start on the day the first piece is given.
````
NEW
````text
- By ADV-2026-12-27-39, approved on 2026-12-27, Astra never calls the machine script: the custodian takes the hold for it. Where an older part of this page says otherwise, that approval is right.
- **Next:** the one check in `assignments/00-two-checks.md`, which takes the place of the two. No piece is given before it has passed. The two weeks start on the day the first piece is given.
````

## 5. RULES.md, one line at its end

````text
- 2026-12-27, later the same day: corrected by the custodian in the words of the advisor's ruling, after <user>'s approval of ADV-2026-12-27-39: where Astra writes, who takes the hold, and line 1 of "For <user>".
````
