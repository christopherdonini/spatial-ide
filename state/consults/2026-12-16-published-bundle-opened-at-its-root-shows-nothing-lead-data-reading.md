BUNDLE ROOT READING AT ab4d8300: done; ENTRY viewer/index.html; AT THE ROOT manifest.json, style.json, build-info.json, data/, viewer/; no HTML page; USER SEES under serve-bundle.mjs a 404 page whose only text is "not found"; DOCS MATCH yes; NOTES 5

**1. The bundle's layout**

I read this from the code at ab4d8300. All paths are relative to the bundle's root.

- `manifest.json`: `spatial_kernel::bundle::MANIFEST_PATH`. `spatial_kernel::publish::run_inner` writes it in the WritingManifest phase.
- `style.json`: `spatial_kernel::bundle::STYLE_PATH`. Written in the WritingStyle phase.
- `build-info.json`: `spatial_kernel::bundle::BUILD_INFO_PATH`. This is the sidecar, written after the fail-closed re-check.
- `data/`: `spatial_kernel::bundle::DATA_DIR`. It is created before the partition loop, so it exists even when no partition is written.
- `data/part-NNNNN.arrows`: `spatial_kernel::bundle::partition_path`, which zero-pads to five digits and counts from 00000. Each one is written by `Staging::write_partition`.
- `viewer/` and `viewer/<asset>`: `spatial_kernel::bundle::VIEWER_DIR` and `viewer_bundle_path` in `kernel/src/publish/mod.rs`. This is one file for each `ViewerAsset` handed in. Subfolders are created only if an asset path contains one.
  - The real viewer is `renderer/bundle-viewer/dist`. The shell reads it with `bundled_viewer` in `frontends/shell/src-tauri/src/publish.rs`, and the CLI reads it with `ViewerAssets::from_dir`. `renderer/bundle-viewer/build.mjs` puts three files in it: `index.html`, `app.js` and `NOTICE.txt`.
  - So a real bundle carries `viewer/index.html`, `viewer/app.js` and `viewer/NOTICE.txt`.
  - The build record `viewer-asset-hashes.json` and `dist-metafile.json` are written beside `dist/`, not inside it (`scan-dist.mjs`, `build.mjs`). They never reach a bundle.

Nothing else is written into the bundle:
- The staging folder `.<name>.staging-<hex>` sits beside the destination and is renamed onto it (`Staging::create`, `Staging::finalize`).
- `bundle::redaction` only scans; it creates no file.
- The manifest has no "entry" field. The publish never requires an `index.html` among the viewer assets; it only requires that `viewer_license.notice_path` names one of them (`admit_viewer_license`).

**The viewer's entry** is `viewer/index.html`. It loads `./app.js` as a module script. `app.js` finds the bundle root with `BUNDLE_BASE = new URL('../', window.location.href)` in `renderer/bundle-viewer/src/main.ts`, then fetches `manifest.json`, `style.json` and the partitions relative to that root.

**At the root itself** there are only `manifest.json`, `style.json`, `build-info.json`, and the folders `data/` and `viewer/`. There is no `index.html` and no other HTML file. Nothing at the root would be served as a page for a request for the root.

**2. What a user sees when the bundle is opened at its root**

**By a static server pointed at the bundle's folder, asking for the root:**
- **Under the repo's own server, `renderer/bundle-viewer/scripts/serve-bundle.mjs`:** an error. A request path ending in `/` has `index.html` appended. There is none at the root, so `statSync` fails and the server answers `res.writeHead(404).end('not found')` (verbatim). The browser shows a page whose whole text is `not found`.
  - Asking for `/viewer` without the trailing slash gives the same 404: a folder is refused as "not a file".
  - `/viewer/` and `/viewer/index.html` are served. The startup line prints the address ending in `/viewer/index.html`.
  - At this commit, this matches ADV-2026-12-06-03 item 1's account of the script (that ruling read it at 7402b645).
- **Under any other static server:** cannot say. Whether the root gives a folder listing, a 403 or a 404 depends on that server. Nothing in the repo records it.
- **At the documented address, `/viewer/index.html`:** a working map. QUICKSTART says Part M loaded a bundle that way and saw the style (M11), and walkthrough row G7 names the same address.

**By opening the folder or its files in a browser without a server:** the docs do not allow this (KNOWN-LIMITATIONS 12, quoted in item 3).
- **The root folder:** cannot say from the repo. No root file is a page; the three root files are JSON.
- **`viewer/index.html` opened directly:** cannot say whether a map appears. Nothing I read records a run from `file://`.
  - From the HTML alone, the static header and section headings render, with the status line `loading…` and the log `starting…` (verbatim from `renderer/bundle-viewer/index.html`). These stay until `app.js` runs.
  - Whether a browser runs a module script and `fetch` from a `file://` page is not established here (see note 3).

**3. What the docs tell a user**

`QUICKSTART.md`, §6, verbatim (lines as in the file; the fence is mine):
```
To look at a published bundle, serve its folder over HTTP from a checkout of
`renderer/bundle-viewer`: `node scripts/serve-bundle.mjs "<the destination you chose>" 8732`, then
open the printed `http://127.0.0.1:8732/viewer/index.html`. The packaged application does not ship
that server script. Part M loaded a bundle that way and saw the style it had set in the app (M11).
```
This matches item 1: it names the entry.

`README.md`, the feature list, verbatim:
```
The bundle is a folder holding the data, a viewer page and a manifest; it opens
  in a browser, with your style, once the folder is served over HTTP, and the application does not
  serve it.
```
This is consistent with item 1 but does not name the address to open. Read alone, it can lead a user to serve the folder and ask for its root (note 2).

`KNOWN-LIMITATIONS.md`, item 12, verbatim:
```
12. **A published bundle has to be served to be viewed, and the app does not serve it.** The bundle is
    static files loaded over HTTP from a served folder — the walkthrough's own route is
    `node scripts/serve-bundle.mjs "<destination>" <port>` from a checkout of
    `renderer/bundle-viewer`. The installed application ships no server script and no command-line
    tool of any kind; reading the publish audit log (`publish-bundle --audit-show`) likewise needs a
    development checkout.
```
This is consistent, but it names no address.

The walkthrough's G7, M11 and AC5 send the user to the printed address. G7 names `http://127.0.0.1:8732/viewer/index.html`.

`docs/adr/ADR-017-static-bundle-format-and-publish-semantics.md` §1 lists the layout with `viewer/…` and does not name an entry. ADR-008 says only "hostable anywhere — file share, object storage, any static site" (verbatim, its Decision).

**Verdict on the docs:** where a doc names an address, it is `viewer/index.html`, which matches item 1. No doc names the root as a place to open. README and KNOWN-LIMITATIONS 12 name no address at all.

**4. Tests that pin the layout or the entry**

- `kernel/tests/publish.rs::a_published_bundle_has_the_declared_layout_and_lists_every_asset_it_contains` asserts that `manifest.json`, `style.json`, `build-info.json`, `viewer/index.html` and `data/part-00000.arrows` exist.
  - Its viewer is synthetic (`viewer()` in that file hands in `index.html`, `app.js` and `NOTICE.txt`). So it pins where a viewer asset named `index.html` lands, not that the real viewer build has one.
  - It does not assert that the root holds nothing else.
- No test pins that the root has no page, or what a request for the root returns.
- `renderer/bundle-viewer/e2e/zoom-anchor.mjs` copies the bundle's layout together by hand, starts `serve-bundle.mjs` and opens `/viewer/index.html`. It relies on the entry but does not pin the publish's layout. Its test name is built at run time (`cfg.name`).

**5. Notes**

1. **For the advisor and the human:** the entry is a convention of the viewer build, not a fact of the format. The manifest names no entry, and the publish requires no `index.html`. Whether a bundle should get a page at its root that leads to `viewer/index.html` would be a change to what a publish writes, and to ADR-017 §1's layout. I make no proposal.
2. **For the advisor (words, not the publish):** README and KNOWN-LIMITATIONS 12 say the bundle opens once its folder is served, but not at which address. A user who follows them with `serve-bundle.mjs` and opens the bare address and port gets `not found`. That fits ADV-2026-12-06-03 item 2.
3. **The docs differ on `file://`.**
   - `renderer/README.md` ("What is verified, exactly") says ADR-008's targets include `file://` hosts.
   - `boundaries.test.mjs` says `crypto.subtle` is undefined on `file://` origins.
   - KNOWN-LIMITATIONS 12 says the bundle has to be served.
   - Nothing I read records the viewer run from `file://`. My understanding, not checked in this repo, is that Chromium-family browsers refuse a module script and `fetch` from a `file://` page.
4. **A stale layout comment:** the module doc of `kernel/src/bundle/mod.rs` (its "The layout" block) lists `viewer/index.html, viewer/app.js` but not `viewer/NOTICE.txt`. The real build ships that file, and `viewer_license.notice_path` points at it.
5. **The address has to end in a file name or a slash.** `BUNDLE_BASE` and the page's `./app.js` both resolve against the page's address. On a host that served the entry at `<prefix>/viewer` with no trailing slash, both would resolve one folder too high. Under `serve-bundle.mjs` that address is a 404 anyway.

**6. Every file read, all under D:/wt/read-cov-1216r**

Read, whole or in part:
- `kernel/README.md` (Owner's index)
- `engine/README.md` (Owner's index)
- `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-03-ac5-after-the-humans-answer-the-row-is-not-sighted-and-it-is-not-a-failure-of-the-bundle-on-what-is-known.md`
- `governance/PLAN.yaml` (the node `published-bundle-opened-at-its-root-shows-nothing`)
- `kernel/src/publish/mod.rs`
- `kernel/src/bundle/mod.rs`
- `kernel/src/publish/viewer_assets.rs`
- `renderer/bundle-viewer/build.mjs`
- `renderer/bundle-viewer/index.html`
- `renderer/bundle-viewer/package.json`
- `renderer/bundle-viewer/src/main.ts`
- `renderer/bundle-viewer/scripts/serve-bundle.mjs`
- `renderer/bundle-viewer/scripts/boundaries.test.mjs`
- `renderer/bundle-viewer/e2e/zoom-anchor.mjs`
- `frontends/shell/src-tauri/src/publish.rs` (`bundled_viewer`)
- `kernel/tests/publish.rs`
- `QUICKSTART.md`
- `README.md`
- `KNOWN-LIMITATIONS.md`
- `renderer/README.md`
- `docs/adr/ADR-017-static-bundle-format-and-publish-semantics.md`
- `frontends/shell/MANUAL-WALKTHROUGH.md` (G7, G11, the Part AC rows)

Searched with Grep only:
- `state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-10-the-readers-table-taken-its-node-closes-the-new-nodes-graded-and-placed-row-45-for-the-human.md` (item 4 point 10)
- `state/consults/2026-12-16-advisor-rulings-node-lines-since-2026-12-01-reader-table.md` (row 37)
- `kernel/src/bin/publish-bundle.rs`
- `kernel/src/bundle/` (for writes)
- `renderer/bundle-viewer/scripts/scan-dist.mjs`
- `frontends/shell/src-tauri/tauri.conf.json`
- `frontends/shell/src`
- `frontends/shell/e2e`
- `docs/adr/ADR-008-static-publishing-first.md`
- `docs/*.md`
- the kernel, renderer and shell trees, for `index.html`

Listed with Glob: `kernel/src/publish/`, `renderer/bundle-viewer/`, `renderer/bundle-viewer/scripts/`, and the README, QUICKSTART and KNOWN-LIMITATIONS files.

REPORT PATH: state/consults/2026-12-16-published-bundle-opened-at-its-root-shows-nothing-lead-data-reading.md

No call was refused.
