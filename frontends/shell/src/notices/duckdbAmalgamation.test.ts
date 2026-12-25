// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// The FOURTH notice set (DECISIONS-PENDING entry 62 = (a), 2026-09-08; preregistered in
// RELEASE-0.1.md Amendment 10): the third-party works inside DuckDB's amalgamated source tree, which
// `libduckdb-sys` compiles into the packaged application, enumerated from DuckDB's own upstream tree
// at the pinned version and hash-pinned in-tree.
//
// What these tests are for, stated so they are not weakened later by someone who reads them as
// bookkeeping: the 27 files under `LICENSES/third-party/duckdb-1.5.5/` are embedded VERBATIM into
// the NOTICE.txt this application conveys to every recipient. A silent edit to one of them silently
// changes a licence text a recipient relies on, and nothing else in this repository would notice.
// The manifest's hashes are the pin; these tests are what makes the pin bite.
//
// Requires `src/generated/NOTICE.txt` to exist -- `pretest` (`package.json`) runs the full two-pass
// `npm run build` first, same precondition `noticeByteIdentity.test.ts` already carries.
import { createHash } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { collectLinkedCrates } from "../../scripts/rustCrateNotices.mjs";
import {
  AMALGAMATION_HEADING,
  assertCrateVersionMatchesManifest,
  assertTarballMatchesManifest,
  buildAmalgamationSet,
  findLibduckdbSys,
  readAmalgamationManifest,
  resolvePinnedDir,
  tarballThirdPartyDirs,
} from "../../scripts/duckdbAmalgamationNotices.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const generatedPath = join(here, "..", "generated", "NOTICE.txt");

// The generator's own fourth-section entry-line shape (`notice.mjs`'s
// `duckdbAmalgamationSectionLines`: `${lib} (third_party/${lib}) — ${licenseId}`), anchored to a
// real line start -- the same discipline the other three sections' checks use, and for the same
// measured reason (release-cut fix batch, SHOULD-FIX 5: a bare substring match survives deleting the
// entry, because every one of these names recurs in the `--- <lib>/LICENSE ---` delimiters and in
// the pinned texts themselves).
const AMALGAMATION_ENTRY_LINE = /^(\S+) \(third_party\/[^)]+\) — /gm;

function amalgamationSection(text: string): string {
  const start = text.indexOf(AMALGAMATION_HEADING);
  if (start === -1) throw new Error(`section heading ${JSON.stringify(AMALGAMATION_HEADING)} not found`);
  return text.slice(start);
}

// One cargo collection for this file (form: the-notice-tests-ask-cargo-once-and-run-one-after-another). It is
// made inside the first test that needs it, so a cargo that fails still fails tests by name.
let linkedCrates: ReturnType<typeof collectLinkedCrates> | undefined;
function linkedCratesOnce() {
  return (linkedCrates ??= collectLinkedCrates());
}

describe("the DuckDB amalgamation notice set (DECISIONS-PENDING entry 62 = (a))", { timeout: 30_000 }, () => {
  it("pins exactly one duckdb-<version> directory, with a manifest naming a version and a tag", () => {
    const { manifest } = readAmalgamationManifest();
    expect(manifest.duckdb_version).toBe("1.5.5");
    expect(manifest.duckdb_tag).toBe("v1.5.5");
    // The tag's own commit, and its short form -- which is the string the amalgamation tarball
    // itself carries (`duckdb/src/function/table/version/pragma_version.cpp`: `#define
    // DUCKDB_SOURCE_ID "d8cdaa33fd"`). BOTH assertions below read the MANIFEST, not the tarball:
    // they pin the recorded commit and check that its short form is that SOURCE_ID literal, so the
    // cross-read the pinned directory's own README performs at step 2 stays recorded here. The
    // tarball itself is read by `assertTarballMatchesManifest()` -- its sha256, its third_party/
    // directory count and its listing -- not by this test.
    expect(manifest.duckdb_commit).toBe("d8cdaa33fda8df955cc76ef58a280f68f4cd43fa");
    expect(manifest.duckdb_commit.startsWith("d8cdaa33fd")).toBe(true);
    expect(manifest.crate).toEqual({ name: "libduckdb-sys", version: "1.10505.0", feature: "bundled" });
  });

  // THE HASH PIN. Every pinned file's sha256 recomputed from the bytes on disk. `readAmalgamationManifest`
  // already throws on a mismatch, but asserting it here as well means the failure names the file
  // rather than surfacing as a generator crash in an unrelated test.
  it("has every pinned licence file present and matching its manifest sha256", () => {
    const pinnedDir = resolvePinnedDir();
    const { manifest } = readAmalgamationManifest();
    let fileCount = 0;
    for (const work of manifest.works) {
      for (const f of work.files) {
        const filePath = join(pinnedDir, work.lib, f.file);
        expect(existsSync(filePath), `${work.lib}/${f.file} should be pinned in-tree`).toBe(true);
        const bytes = readFileSync(filePath);
        expect(createHash("sha256").update(bytes).digest("hex"), `${work.lib}/${f.file} content hash`).toBe(
          f.sha256
        );
        expect(bytes.length, `${work.lib}/${f.file} byte count`).toBe(f.bytes);
        // Provenance is not optional: a pinned text with no recorded URL cannot be re-derived by a
        // reader, which is the whole point of pinning it rather than transcribing it.
        expect(f.url).toMatch(/^https:\/\/raw\.githubusercontent\.com\/duckdb\/duckdb\/v1\.5\.5\/third_party\//);
        expect(f.upstream_path).toMatch(/^third_party\//);
        expect(f.git_blob_sha1).toMatch(/^[0-9a-f]{40}$/);
        fileCount += 1;
      }
    }
    expect(fileCount).toBe(27);
  });

  // The blob SHA-1 recorded at pin time is the stronger of the two hashes: it is what
  // `refs/tags/v1.5.5`'s own tree reports for that path, so recomputing it locally proves these
  // bytes are the upstream blobs rather than merely unchanged since somebody copied them. Recomputed
  // here from the same formula git uses; no network access, and none wanted in a test.
  it("reproduces each pinned file's upstream git blob SHA-1", () => {
    const pinnedDir = resolvePinnedDir();
    const { manifest } = readAmalgamationManifest();
    for (const work of manifest.works) {
      for (const f of work.files) {
        const bytes = readFileSync(join(pinnedDir, work.lib, f.file));
        const blob = createHash("sha1")
          .update(Buffer.concat([Buffer.from(`blob ${bytes.length}\0`), bytes]))
          .digest("hex");
        expect(blob, `${work.lib}/${f.file} git blob sha1 (upstream ${f.upstream_path})`).toBe(f.git_blob_sha1);
      }
    }
  });

  // The CRLF class, asserted rather than trusted to `.gitattributes` (the third such instance in
  // this repository, and the first where `text eol=lf` would have been the wrong remedy).
  // `miniz/LICENSE` genuinely carries CRLF upstream; normalising it would change the conveyed
  // licence text and break both hashes above. `-text` is what keeps this true on a CRLF checkout.
  it("preserves upstream line endings exactly, including miniz's CRLF", () => {
    const pinnedDir = resolvePinnedDir();
    const { manifest } = readAmalgamationManifest();
    const withCrlf: string[] = [];
    for (const work of manifest.works) {
      for (const f of work.files) {
        const bytes = readFileSync(join(pinnedDir, work.lib, f.file));
        if (bytes.includes(Buffer.from("\r\n"))) withCrlf.push(`${work.lib}/${f.file}`);
      }
    }
    expect(withCrlf).toEqual(["miniz/LICENSE"]);
  });

  // The UTF-8 round trip (architect advisory A4). The manifest hashes BYTES; the notice embeds
  // `bytes.toString("utf8")`. That decode is lossy for anything that is not valid UTF-8 -- a
  // Latin-1 copyright line would become U+FFFD, silently, under a sha256 that still matches -- so
  // the generator refuses a pinned file that does not round-trip, and this asserts all 27 do.
  it("decodes every pinned file as UTF-8 without loss", () => {
    const pinnedDir = resolvePinnedDir();
    const { manifest } = readAmalgamationManifest();
    for (const work of manifest.works) {
      for (const f of work.files) {
        const bytes = readFileSync(join(pinnedDir, work.lib, f.file));
        expect(
          Buffer.from(bytes.toString("utf8"), "utf8").equals(bytes),
          `${work.lib}/${f.file} must round-trip through UTF-8 -- the notice conveys the decoded text`
        ).toBe(true);
      }
    }
  });

  // THE DRIFT GUARD. The pinned manifest is a snapshot taken by hand; nothing about bumping `duckdb`
  // in `engine/Cargo.toml` would otherwise reveal that the amalgamation gained a 27th bundled work
  // this application now conveys with no text and no name.
  it("matches the pinned crate tarball's own third_party/ listing", () => {
    const crates = linkedCratesOnce();
    const { manifest } = readAmalgamationManifest();
    const crate = findLibduckdbSys(crates);
    const result = assertTarballMatchesManifest({ crateSrcDir: crate.dir, manifest });
    expect(result.count).toBe(26);
    expect(result.dirs).toEqual(manifest.works.map((w: { lib: string }) => w.lib).sort());
  });

  // THE VERSION GUARD (architect must-fix B1 = reviewer must-fix M1). Everything else in this file
  // resolves the crate BY NAME and compares directory NAMES, which leaves the ordinary shape of a
  // DuckDB bump invisible: a new crate version whose amalgamation still carries the same 26
  // directories passes the drift guard, the hashes (of files in THIS repository) still match, and the
  // section goes on printing tag v1.5.5 and commit d8cdaa33… for a tree the application no longer
  // compiles. Both directions are asserted: the real linked crate passes, and a falsified one fails
  // NAMING BOTH VERSIONS, since a guard whose message does not say what it found and what it expected
  // sends the next reader to the wrong file.
  it("refuses a linked libduckdb-sys whose version is not the one the manifest pins", () => {
    const { manifest } = readAmalgamationManifest();
    const crate = findLibduckdbSys(linkedCratesOnce());
    expect(assertCrateVersionMatchesManifest({ crate, manifest })).toEqual({
      name: "libduckdb-sys",
      version: manifest.crate.version,
    });
    expect(() =>
      assertCrateVersionMatchesManifest({ crate: { ...crate, version: "1.10600.0" }, manifest })
    ).toThrow(/this build links libduckdb-sys 1\.10600\.0/);
    expect(() =>
      assertCrateVersionMatchesManifest({ crate: { ...crate, version: "1.10600.0" }, manifest })
    ).toThrow(/pins libduckdb-sys 1\.10505\.0/);
    // And it must say WHY that matters -- the tag and commit the section prints are properties of
    // the pinned version alone.
    expect(() =>
      assertCrateVersionMatchesManifest({ crate: { ...crate, version: "1.10600.0" }, manifest })
    ).toThrow(/v1\.5\.5/);
  });

  // The recorded `crate_tarball` block, which nothing read until this fix batch (reviewer S4). Both
  // fields are checkable offline against the archive cargo resolved, so both are checked on every
  // run -- a recorded-but-unread hash reads to a reviewer as a verified one.
  it("verifies the recorded crate_tarball sha256 and directory count against the archive on disk", () => {
    const { manifest } = readAmalgamationManifest();
    const crate = findLibduckdbSys(linkedCratesOnce());
    const tarballBytes = readFileSync(join(crate.dir, manifest.crate_tarball.file));
    expect(createHash("sha256").update(tarballBytes).digest("hex")).toBe(manifest.crate_tarball.sha256);
    expect(tarballThirdPartyDirs(crate.dir).length).toBe(manifest.crate_tarball.third_party_dir_count);
    // A falsified recorded hash must stop the build, not be quietly outvoted by the listing check.
    expect(() =>
      assertTarballMatchesManifest({
        crateSrcDir: crate.dir,
        manifest: {
          ...manifest,
          crate_tarball: { ...manifest.crate_tarball, sha256: "0".repeat(64) },
        },
      })
    ).toThrow(/crate_tarball\.sha256 records 0{64}/);
  });

  // `upstream_third_party_tree_sha` is the one recorded field that is NOT offline-checkable: it names
  // a git tree object inside DuckDB's own repository, and re-deriving it needs the network this build
  // deliberately never touches. It stays as recorded provenance -- derived at pin time as tag v1.5.5
  // -> commit d8cdaa33… -> that commit's root tree -> its `third_party` subtree, via the GitHub trees
  // API call the pinned directory's README records in step 4. What can be asserted offline is that it
  // is present and well-formed, which is what this asserts, and no more than that.
  it("records the upstream third_party tree sha as well-formed provenance (not re-derived here)", () => {
    const { manifest } = readAmalgamationManifest();
    expect(manifest.upstream_third_party_tree_sha).toMatch(/^[0-9a-f]{40}$/);
    expect(manifest.upstream_repository).toBe("https://github.com/duckdb/duckdb");
  });

  // The pinned DIRECTORY's name and the manifest's own version are two statements of one fact, and
  // the notice prints both (the section cites LICENSES/third-party/duckdb-<version>). A rename on
  // either side must fail rather than send a recipient to a path that does not exist.
  it("requires the pinned directory to be named for the version its manifest pins", () => {
    const { manifest } = readAmalgamationManifest();
    expect(basename(resolvePinnedDir())).toBe(`duckdb-${manifest.duckdb_version}`);
  });

  it("names 26 works, and the four upstream-only directories are deliberately absent", () => {
    const { manifest } = readAmalgamationManifest();
    expect(manifest.works.length).toBe(26);
    const libs = manifest.works.map((w: { lib: string }) => w.lib);
    // `catch`, `imdb`, `jemalloc` and `snowball` exist under third_party/ upstream at this tag (30
    // directories there) but are NOT in the amalgamation tarball, so this application conveys none
    // of them and none is pinned. Recorded in the pinned directory's README, step 3; asserted here
    // so a future re-pin cannot quietly widen the set to "everything upstream has".
    for (const upstreamOnly of ["catch", "imdb", "jemalloc", "snowball"]) {
      expect(libs, `${upstreamOnly} is upstream-only and must not be pinned`).not.toContain(upstreamOnly);
    }
  });

  it("records, for every work, a licence id and which of the two bases it rests on", () => {
    const { manifest } = readAmalgamationManifest();
    for (const work of manifest.works) {
      expect(work.license_id, `${work.lib} licence id`).toBeTruthy();
      // DuckDB declares no SPDX id for these works (there is no per-library licence index upstream
      // at this tag), so every id is either self-declared inside the pinned text or read from its
      // clauses. Which one it is, is recorded per work and never left implicit -- the pinned text is
      // the authority in both cases.
      expect(["self-declared", "read-from-body"], `${work.lib} licence id basis`).toContain(
        work.license_id_basis
      );
    }
  });

  describe("the generated NOTICE.txt", () => {
    it("carries the fourth section with one anchored entry line per pinned work", () => {
      const generated = readFileSync(generatedPath, "utf8");
      const { manifest } = readAmalgamationManifest();
      const section = amalgamationSection(generated);
      const entries = [...section.matchAll(AMALGAMATION_ENTRY_LINE)].map((m) => m[1]);
      expect(entries.length).toBe(manifest.works.length);
      expect(entries.length).toBe(26);
      expect(new Set(entries)).toEqual(new Set(manifest.works.map((w: { lib: string }) => w.lib)));
    });

    it("embeds every pinned licence text verbatim", () => {
      const generated = readFileSync(generatedPath, "utf8");
      const pinnedDir = resolvePinnedDir();
      const { manifest } = readAmalgamationManifest();
      for (const work of manifest.works) {
        for (const f of work.files) {
          const text = readFileSync(join(pinnedDir, work.lib, f.file), "utf8");
          expect(
            generated.includes(text),
            `NOTICE.txt should embed ${work.lib}/${f.file} verbatim -- it is the licence text this ` +
              "application conveys for that work"
          ).toBe(true);
        }
      }
    });

    // The preregistration's own requirement, and the substance of the human's entry-62 ruling: the
    // notice must SAY that this set is enumerated from the upstream tree at the pinned version, and
    // that this is not a build manifest. A section that carried the texts but presented them as if
    // cargo had reported them would misdescribe the one thing that makes this set different.
    it("states its enumeration source, and that it is not a build manifest", () => {
      const section = amalgamationSection(readFileSync(generatedPath, "utf8"));
      expect(section).toContain("UPSTREAM SOURCE TREE");
      expect(section).toContain("it is not a build manifest");
      expect(section).toContain("tag v1.5.5");
      expect(section).toContain("d8cdaa33fda8df955cc76ef58a280f68f4cd43fa");
      expect(section).toContain("LICENSES/third-party/duckdb-1.5.5");
      expect(section).toContain("https://github.com/duckdb/duckdb");
    });

    it("no longer carries the gap paragraph this piece replaced", () => {
      const generated = readFileSync(generatedPath, "utf8");
      expect(generated).not.toContain("Their license texts are NOT carried in this file");
      expect(generated).not.toContain("This gap is tracked, not silently shipped");
      expect(generated).not.toContain("TRACKED AT DECISIONS-PENDING ENTRY 62");
    });

    // The installed header's scope sentence, widened by this piece from three build manifests to
    // four sources. Asserted on the shipped text, because the header is where a recipient learns
    // what the file does and does not cover.
    it("has an installed header naming four sources, not three build manifests", () => {
      const generated = readFileSync(generatedPath, "utf8");
      expect(generated).toContain("It is generated, never hand-copied, from four sources");
      expect(generated).not.toContain("It is generated from three separate build manifests");
      expect(generated).not.toContain("One further, narrower gap");
    });

    it("ends the section with the fixed sentinel check:dist-notice bounds the notice by", () => {
      const generated = readFileSync(generatedPath, "utf8");
      expect(generated).toContain("END OF THE DUCKDB BUNDLED THIRD-PARTY SOURCES SECTION");
    });
  });

  // A published BUNDLE carries the viewer alone and owes no notice for the packaged application's
  // DuckDB build. `notice()`'s two-argument form must therefore be untouched by this set's addition
  // -- the same invariant item 9 established for the other two extra sets, re-asserted because this
  // piece added a fourth branch inside the same `if (extra)` block.
  it("does not leak into the viewer-only (two-argument) notice a published bundle carries", () => {
    const viewerDistPath = join(here, "..", "..", "..", "..", "renderer", "bundle-viewer", "dist", "NOTICE.txt");
    const bundleNotice = readFileSync(viewerDistPath, "utf8");
    expect(bundleNotice).not.toContain(AMALGAMATION_HEADING);
    expect(bundleNotice).not.toContain("END OF THE DUCKDB BUNDLED THIRD-PARTY SOURCES SECTION");
  });

  it("exposes a set shaped for notice(), with the counts the manifest records", () => {
    const set = buildAmalgamationSet(linkedCratesOnce());
    expect(set.heading).toBe(AMALGAMATION_HEADING);
    expect(set.works.length).toBe(26);
    expect(set.duckdbVersion).toBe("1.5.5");
    expect(set.pinnedDirName).toBe("LICENSES/third-party/duckdb-1.5.5");
    for (const work of set.works) {
      expect(work.files.length, `${work.lib} should carry at least one licence file`).toBeGreaterThan(0);
      for (const f of work.files) expect(f.text.length, `${work.lib}/${f.file} text`).toBeGreaterThan(0);
    }
    // tdigest is the only work that ships a second file upstream (a NOTICES beside its LICENSE).
    expect(set.works.find((w: { lib: string }) => w.lib === "tdigest")?.files.map((f: { file: string }) => f.file)).toEqual([
      "LICENSE",
      "NOTICES",
    ]);
  });

  // The tar walker is dependency-free (gunzip plus the 512-byte header format), so it is worth
  // proving it reads the real archive rather than, say, returning an empty set that would make the
  // drift guard vacuously green.
  it("reads the crate tarball's directory listing non-vacuously", () => {
    const crate = findLibduckdbSys(linkedCratesOnce());
    const dirs = tarballThirdPartyDirs(crate.dir);
    expect(dirs.length).toBe(26);
    expect(dirs).toContain("brotli");
    expect(dirs).toContain("zstd");
    expect(dirs).not.toContain("jemalloc");
  });
});
