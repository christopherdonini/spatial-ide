# RELEASE-0.2: the record of v0.2.0

*Tracked and append-only. It says what the build of the tag and the page of the release show, and nothing more. What the version does and does not do is said in the release notes, `state/drafts/github-release-body-v0.2.0.md`, and in KNOWN-LIMITATIONS.md at the tag.*

## 1. The tag and its build (2026-12-27)

- **The tag.** `v0.2.0` is an annotated tag (object `52b81c8df0b6030134aa72090d594b2d518c30fe`) on `6e98e0326e2c995f2cd5625776c9ea294eb216de`, the head of `release/v0.2`. Its message is `state/drafts/tag-message-v0.2.0.md`. Who typed its commands and who ran them is in `state/directives/2026-12-27-the-humans-messages-the-two-commands-of-the-tag-v0-2-0.md`.
- **The build.** Run 52040534110 of `.github/workflows/release-artifacts.yml`, started by the tag, ended green on its first attempt at that commit.
- **The installer, as that run printed it.** `Spatial IDE_0.2.0_x64-setup.exe`, 14,442,550 bytes, SHA-256 `fb71ca07ef27a7dff221c376b1cb557f1e972e7f5cc6fa5b3ee02a8f59700f76`. The build does not sign it. The run keeps it as the artifact `spatial-ide-v0.2.0-x64-setup`.
- **The notes.** Size and hash were written into `state/drafts/github-release-body-v0.2.0.md` by script from that run's log. The owner's name stays open there.

## 2. The release and its page (2026-12-27)

- **The release.** Published 2026-12-27T02:00:25Z as a pre-release, with the title "Spatial IDE v0.2.0". The human approved its four lines in `state/directives/2026-12-27-the-humans-message-adv-2026-12-27-01-approved.md`. The custodian ran each once, as written there: the download of the installer from the build's run, its hash, the release, and the repository's description.
- **Before the release line,** a script found the three conditions of that approval met: the downloaded installer's hash is the one the build printed; the notes file is the approved text with only its blanks filled; the tag stands on the head of `release/v0.2`.
- **The public page, read without a login by the custodian.** It is no draft and is marked pre-release. It lists one file, `Spatial.IDE_0.2.0_x64-setup.exe` (GitHub shows the space in the name as a dot), 14,442,550 bytes. The file downloaded from its public address has the same SHA-256. The page's text equals the notes file.
