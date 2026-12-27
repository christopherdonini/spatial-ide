# The advisor's draft ADV-2026-12-27-01, for the human's approval, not the human's words and not in force: the four lines of the release of v0.2.0

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders. It is not in force: it holds only when the human types its approval in the custodian's session, and none of its lines is run before that. One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (the file as received: 2513 bytes, sha256 ee19fbca3f221c172657a884fea5eaba5991954a17b921be599ccd746f7a97f9).*

Draft for `<user>`'s approval.

To the custodian, 2026-12-27. On the release of v0.2.0, and on how its commands are run. The advisor drafted this; it is mine once I approve it.

1. **The tag.** On 2026-12-27 I typed the two lines for the tag of v0.2.0 in your session. They did not run by themselves, and you ran each once, as I typed it. That was my order. The tag is mine.

2. **From where I am, a line I type does not run by itself, with the mark in front or without.** So for the release of v0.2.0, and for nothing else, you run the lines of item 3 for me, each once, exactly as written here. This is my order for these lines alone. It gives no session leave to make a tag, a release or a release page at any other time.

3. **The lines, in this order,** after the build for the tag, run 52040534110, has ended green and you have filled the installer's size and hash into both copies of the notes:

```
gh run download 52040534110 -n spatial-ide-v0.2.0-x64-setup -D D:/wt-data/release-v0.2.0/installer
```

```
certutil -hashfile "D:/wt-data/release-v0.2.0/installer/Spatial IDE_0.2.0_x64-setup.exe" SHA256
```

```
gh release create v0.2.0 --verify-tag --prerelease --title "Spatial IDE v0.2.0" --notes-file D:/wt-data/release-v0.2.0/github-release-body-v0.2.0.md "D:/wt-data/release-v0.2.0/installer/Spatial IDE_0.2.0_x64-setup.exe"
```

```
gh repo edit --description "A desktop application for spatial data that stays on your machine: open a GeoParquet file, filter it in SQL, style it, and publish it as a static interactive bundle for the browser. A prototype for Windows x64."
```

4. **Three conditions for the release line.**
   - The hash that the second line prints equals the hash that the tag's own build printed. If it does not, you stop and tell the advisor.
   - The notes file that the line names is the text I approved in ADV-2026-12-26-57, with the size, the hash and the owner filled in and nothing else changed. A script shows that.
   - The tag still stands on the head of `release/v0.2`.

5. **Afterwards** you open the public page without a login and check that it is no draft, that it is marked pre-release, that it lists the installer, and that the installer's hash is the same. You tell the advisor what you saw, and the advisor tells me.

6. **If the build ends red, if a line fails, or if the Guardian or a permission check refuses one,** you stop, change nothing and run nothing in its place, and tell the advisor.

7. The rest of ADV-2026-12-21-01 and of ADV-2026-12-26-57 stands.
