# The human's two messages: the commands that make and publish the tag v0.2.0

*Filed by the custodian through a script from the messages as they reached this session. They are not byte-copied from a user record or a queue record: that would mean opening the session's transcript, which ADV-2026-11-26-02 item 2 and the human's message at this session's start forbid. The first was received before 2026-12-27T01:50:45Z (date -u, taken after it was read), the second while the custodian checked the first. They were read for a personal matter before filing (ADV-2026-11-26-07), and none was found. The text below is the copy the custodian saved, the two messages one under the other (124 bytes with its closing newline, sha256 2593352e0eb80d5a8bb574b804ab44aa9f262eaa36c5014b1c8990ca21d0c6c5).*

*Who typed and who ran: the human typed both lines, each whole. They reached the session as plain text, with the exclamation mark in front, and had not run. The custodian took them as the human's order for exactly these two commands and ran each once, as typed. Before the first it had checked that no tag v0.2.0 existed, that the commit is the tip of release/v0.2, that the message file is the approved one by size and sha256, and that both runs at that commit are green. The tag was on the remote before 2026-12-27T01:51:30Z. By ADV-2026-12-21-19 no session makes or publishes a tag; the custodian told the advisor at once. The advisor does not rule on it: tags are the human's. For a later line that arrives as text, the custodian runs nothing and asks for the human's word.*

````text
! git tag -a v0.2.0 -F state/drafts/tag-message-v0.2.0.md 6e98e0326e2c995f2cd5625776c9ea294eb216de
! git push origin v0.2.0
````
