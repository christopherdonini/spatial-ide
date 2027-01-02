# 09 — Security and Privacy

## Posture

Local-first. No network access without an explicit grant. Every action by a user, plugin, or AI agent is attributable and logged.

## Capability grants

The original four coarse permissions (read/write/network/filesystem) are replaced by **scoped, expiring grants**:

```text
read dataset A
write temporary datasets
query PostGIS schema X
network only to domain Y
cannot export
cannot publish
expires in 20 minutes
```

Grants attach to any client — plugin, AI agent, notebook — through the one extension surface (01). **Export and publish are distinct capabilities**, never implied by "write." Class-3 side effects (ADR-006) always require approval.

## Threats we design for

- **Prompt injection from data.** Dataset contents, filenames, attribute values, and metadata are untrusted input to the AI. Instructions found inside data are never executed; tool calls derived from data-borne text require approval.
- **Plugin escape.** Plugins run out-of-process, sandboxed, under capability grants (12).
- **Credential leakage.** Credentials live in the OS keychain; secrets are redacted from logs, lineage, notebooks, fix reports, and AI context.
- **Irreversible actions.** Publishing, exports, and remote writes declare their reversibility class (ADR-006) before approval.

*Dated note, 2027-01-01.* After a save over a changed data file, while the filter or the Colour by is not confirmed, a shared project file leaves out the data file's time stamp. That gap can tell its reader that something was left unconfirmed. The size and the footer facts that such a save writes are those of the data file that is open.

## Local listening sockets

The data plane binds a loopback-only, OS-assigned ephemeral port and admits connections on a
per-session OS-CSPRNG token plus exact-match `Origin` validation (ADR-012's threat model;
ADR-020). The expected origin is declared by the host process: the same-origin page for a browser
consumer, or the embedded webview's own origin for `frontends/shell` (`http://tauri.localhost`
packaged — a constant shared by every Tauri app on the machine — `http://localhost:5180` in dev).
Origin validation is defence-in-depth against browser-origin confusion; it is not a boundary
against local processes, which set the header freely — for those, the token is the barrier. Peer
authentication on loopback, token scoping and expiry are open (ADR-012 open risk 8; ADR-020).
**The packaged app ships with `"csp": null`** (`frontends/shell/src-tauri/tauri.conf.json`), and
ADR-020's own consequence follows for every end user, not only a developer running `tauri dev`:
*"with no CSP, any script that reaches the shell's page inherits the admitted origin"*
(ADR-020:111-113) — packaging changes who this reaches, not the mechanism.

## The session log

The app writes a log of each session into the user's own folder on this computer. The app sends it nowhere and deletes none of the earlier ones.

**What it may hold.** The app's own words, codes, numbers and handles. It does not hold text that the user typed, a value from a file, the name of a column, or a path. One exception: the text of an error that the app did not expect is written as it came, so that a fault can be found.

**Secrets.** The line on credential leakage above is read so for this log. The one secret that the app holds as a secret today is its session token. The app removes the token, in its exact text, from the lines that the page writes and from the lines that record the main window's address. Its other lines are not made from the token. The token written another way, in another case or encoding, is not recognised. A password or key that a user types into a filter or another open field is not recognised as a secret either; it is typed text, and the paragraph before this one covers it.

**Not yet kept.** On 2026-12-31 not every line of the log keeps the paragraph on what it may hold, and the lines that record the main window's address are written without the removal of the token. Until both paragraphs are kept, KNOWN-LIMITATIONS says what the log can hold. This paragraph is taken out when a gate has found that they are.

## Predicate admission (control-plane filter parsing)

`viewport_query`'s row-filter predicate (ADR-021, Proposed *[dated correction, 2026-09-07: Accepted 2026-08-13; the word is retained and corrected here, not rewritten]*) is caller-authored SQL text reaching a
control-plane command; its admission parser (`json_serialize_sql`) is **statically linked and
build-time-resident** — admission performs no runtime extension fetch of any kind. DuckDB's own
extension-autoload mechanism would otherwise make the first admitted predicate a filesystem write to
the extension directory and, for a non-bundled extension, a network install; static linking
(`engine/Cargo.toml`'s `json` feature) closes that off entirely, for a component whose whole job is
bounding what untrusted caller SQL can do.

*Dated note, 2026-12-26.* One construct joins the predicate allowlist, by the human's approvals of ADV-2026-12-24-25, item 3, and ADV-2026-12-24-49: a cast of a text constant to a date, as in `DATE '2024-03-15'`. The text is four digits, two and two, joined by hyphens, with a year from 0001 to 9999 and a day that exists. The engine decides by the node that DuckDB's parser returns and by the constant in it, before the predicate is bound, and not by how the text is spelled. The parser gives the same node for a schema name before `date`, for the date written like a call, as in `date('2024-03-15')`, for `TREAT('2024-03-15' AS DATE)` and for `CAST('2024-03-15' AS SETOF date)`, and all are taken but one: a schema name before `date` in a cast, with or without a catalogue name before it, as in `CAST('2024-03-15' AS nosuch.date)` or `nosuch.date '2024-03-15'`, is refused when the predicate is bound if the library finds no type `date` under it. These names are not in the tree that the engine checks; the library looks them up when it binds. No function is looked up for any of these spellings. In some of these spellings the parser drops a part of the text: a schema name before `date` in a call, words and clauses inside or after the call, what stands round `DATE` in `TREAT`, and `SETOF`. A dropped part is not in the tree, so the walk does not see it; it is not bound, run or opened. Every other cast stays refused, `TRY_CAST` among them, and so do every other function call outside ADR-021's two sets, every subquery, and plain text beside a date. These rules hold of the tree, not of the spelling. That nothing more becomes reachable rests on three conditions: the first admission stage stays in front, the bundled DuckDB stays v1.5.5, and its parser's options stay as they are. It rests on the library's source and on the texts that were run, and is no proof over all texts. A change to any of the three goes to the human.

## Telemetry and training

> Local action traces improve in-session assistance. Any external collection — for evaluation or training — is explicit, redacted, and opt-in.

User workflows and project data never become training material by default. This supersedes the original "flywheel" framing in 04.

## To be specified

Audit-log and session-log retention, per-workspace allowed-domain lists, data licensing and attribution tracking on import and publish.
