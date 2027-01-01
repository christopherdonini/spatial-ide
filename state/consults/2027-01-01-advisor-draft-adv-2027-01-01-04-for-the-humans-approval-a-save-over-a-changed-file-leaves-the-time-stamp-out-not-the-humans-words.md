*Filed by the custodian from the advisor's file ADV-2027-01-01-04 (3229 bytes, sha256 d021240cac594b85c90094b8c28b053eecd98dbdf28917ea8e8533ff2e1b4169). One word of its first line, a first name, is masked as <user>. It waits for the human's word: nothing of it is in force and nothing is built.*

Draft for <user>'s approval.

To the custodian, 2027-01-01.

A project can be opened over a newer version of its data file in which the numbers or codes were given out anew. Its saved filter and colours then stand for other features, and after one save nothing says so any more. The piece that cures this needs four things from me.

1. **ADR-036 gets this amendment,** appended, with the number that is free on that day and that day's date:

```
## Amendment __ — a save over a changed file leaves out the time stamp until the filter and the colours have been set (____-__-__)

Appended after acceptance. It is read with §5, on `observed`.

1. When a project is opened from its folder and the check names a difference in `observed`, a save of that open writes `modified_ns` as the state `not-reported` if the workspace it saves holds a filter and no `filter.apply` step has been recorded since that open, or holds a fill colour by a match and no `style.set` step on `fillColor` has been recorded since that open. The other members of `observed`, and every other save, are written as §5 says.
2. A step that sets the value already in force counts. A save does not count, and neither does a step that was recorded before that open and recovered in it.
3. `not-reported` then says that no time is recorded here, not that the file system gave none. A later check against a file that has a time stamp names `mtime`, whichever edition that file is. A later check against a file that reports no time stamp does not name it; if that file has the recorded size and footer, nothing in `observed` is named, and there the words of Consequences that no difference passes silently do not hold for the time stamp.
4. No member and no state word is added, and `version` stays 1. A version that does not know this amendment reads the file and names the difference as item 3 says, and its own save writes the observation of the open file.
```

2. **My sentence for a changed data file stays where it is,** with the new line below it. After this version saved the project unconfirmed, it then also comes at a later open of a file that has a time stamp, even if the file has not changed since that save, and it names the time stamp as a difference because the save left it out. Whether the new line should stand in its place I say when I have seen both in the app.

3. **One case in which my sentence no longer comes.** Neither my sentence nor the new line comes when the project was saved unconfirmed over a file that has a time stamp and is then opened over a file with the same size and footer that reports none, for example on a drive that gives none or with a date before 1970; today my sentence comes there. I accept that as a named limitation.

4. **docs/09 gets this dated note,** at the end of "Threats we design for":

```
After a save over a changed data file, while the filter or the Colour by is not confirmed, a shared project file leaves out the data file's time stamp. That gap can tell its reader that something was left unconfirmed. The size and the footer facts that such a save writes are those of the data file that is open.
```

5. The new line, its button and the line at an export are placeholders until I have seen them.
