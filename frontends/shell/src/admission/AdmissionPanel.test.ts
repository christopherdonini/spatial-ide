// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { describe, expect, it, vi } from "vitest";

import type { DescribeResponse } from "../skp/types";
import { AdmitOptions, Admitted, AdmissionOutcome } from "./admitDataset";
import {
  AdmitPathDeps,
  CANCELLED_REFUSAL_CODE,
  carriedChoiceLine,
  declarationOptions,
  formFamilyForCode,
  identityDeclarationOffer,
  isOpenInFlight,
  nextFormFamily,
  openCancelKey,
  openLivenessText,
  openLivenessTextShouldShow,
  OPEN_LIVENESS_DELAY_MS,
  refusedDeclarationOptions,
  relinkOffer,
  reopenRetryOptions,
  requestOpenCancel,
  rowPositionOffer,
  rowPositionOptions,
  runAdmitPath,
  State,
} from "./AdmissionPanel";
import { FormattedRefusal } from "./formatRefusal";
import { ROW_POSITION_CARRIED_LINE } from "./RowPositionChoice";
import {
  ENGINE_REFUSAL_NOTICE,
  OPEN_ELSEWHERE_OTHER_NOTICE,
  OPEN_ELSEWHERE_OWN_NOTICE,
  REOPEN_LOCATOR_REFUSAL_NOTICE,
  REOPEN_REFUSAL_NOTICE,
} from "../project/reopenNotices";

// `AdmissionPanel.tsx` runs unmocked inside the mounted `App` (`App.layout.test.tsx`); here
// `formFamilyForCode`/`nextFormFamily` are tested as pure functions. They are exported
// specifically so the actual decision -- which remediation form (if any) stays reachable for a
// given refusal -- is testable on its own terms, the same pattern as `App.tsx`'s `nextScanState`.

describe("formFamilyForCode", () => {
  it("engine.crs_undeclared starts the CRS family", () => {
    expect(formFamilyForCode("engine.crs_undeclared")).toBe("crs");
  });

  it("engine.identity_unusable starts the identity family", () => {
    expect(formFamilyForCode("engine.identity_unusable")).toBe("identity");
  });

  it("CF1: engine.format_default_contradicted starts the CRS family, so its own remedy has a form", () => {
    expect(formFamilyForCode("engine.format_default_contradicted")).toBe("crs");
  });

  it("every other code starts no family on its own", () => {
    expect(formFamilyForCode("engine.axis_order_unestablished")).toBeNull();
    expect(formFamilyForCode("engine.axis_order_unsupported")).toBeNull();
    expect(formFamilyForCode("engine.crs_assertion_conflict")).toBeNull();
    expect(formFamilyForCode("engine.ceiling_exceeded")).toBeNull();
  });
});

describe("nextFormFamily (NEXT-CUT.md P3 item D: 're-refusal ... form still reachable')", () => {
  it("a fresh crs_undeclared refusal opens the CRS form regardless of what came before", () => {
    expect(nextFormFamily(null, "engine.crs_undeclared")).toBe("crs");
    expect(nextFormFamily("identity", "engine.crs_undeclared")).toBe("crs");
  });

  it("a fresh identity_unusable refusal opens the identity form regardless of what came before", () => {
    expect(nextFormFamily(null, "engine.identity_unusable")).toBe("identity");
    expect(nextFormFamily("crs", "engine.identity_unusable")).toBe("identity");
  });

  it("CF2: a fresh format_default_contradicted refusal opens the CRS form whatever came before", () => {
    expect(nextFormFamily(null, "engine.format_default_contradicted")).toBe("crs");
    expect(nextFormFamily("crs", "engine.format_default_contradicted")).toBe("crs");
    expect(nextFormFamily("identity", "engine.format_default_contradicted")).toBe("crs");
  });

  it("a re-refusal with the SAME code keeps that code's own form reachable", () => {
    expect(nextFormFamily("identity", "engine.identity_unusable")).toBe("identity");
  });

  it("an axis-order re-refusal after an active CRS-assertion attempt keeps the CRS form reachable", () => {
    // ADR-015 §5: an axis-order refusal following a CRS assertion can only be a property of the
    // definition just asserted -- the operator has to be able to try a different one without the
    // panel dead-ending.
    expect(nextFormFamily("crs", "engine.axis_order_unestablished")).toBe("crs");
    expect(nextFormFamily("crs", "engine.axis_order_unsupported")).toBe("crs");
  });

  it("a FRESH axis-order refusal, with no prior remediation attempt, renders no form", () => {
    // Reached by opening a file whose FILE-DECLARED CRS itself has an axis-order problem --
    // asserting a CRS is not even applicable there (ADR-015 §4: assertion only over a file
    // declaring nothing), so there is no form to show, only `refusalGuidance`'s copy.
    expect(nextFormFamily(null, "engine.axis_order_unestablished")).toBeNull();
    expect(nextFormFamily(null, "engine.axis_order_unsupported")).toBeNull();
  });

  it("I1: engine.crs_assertion_conflict NEVER carries a form forward, no matter the prior family", () => {
    expect(nextFormFamily("crs", "engine.crs_assertion_conflict")).toBeNull();
    expect(nextFormFamily("identity", "engine.crs_assertion_conflict")).toBeNull();
    expect(nextFormFamily(null, "engine.crs_assertion_conflict")).toBeNull();
  });

  it("an unrelated code (e.g. ceiling_exceeded) clears no active family but starts none either", () => {
    expect(nextFormFamily(null, "engine.ceiling_exceeded")).toBeNull();
    expect(nextFormFamily("crs", "engine.ceiling_exceeded")).toBe("crs");
  });
});

// SF11 (reviewer gate, admission-remediation cut): `formFamilyForCode`/`nextFormFamily` above are
// pure, but they were exercised through a `setState` updater whose only real caller (`admitPath`)
// always reset `kind` to `"opening"` first -- so `priorFamily` was ALWAYS `null` in the running
// product, and the non-trivial "carry the family forward" branch above was unreachable outside
// this unit test file (that's WHY MF1/MF2 both shipped green). `runAdmitPath` is `AdmissionPanel`'s
// actual state-transition function, exported specifically so the refused -> submit -> re-refusal
// transition is drivable here without a render harness -- see its own doc comment in
// `AdmissionPanel.tsx`.

function refusal(code: string, fields: Array<[string, string]> = []): FormattedRefusal {
  return { code, message: `refused: ${code}`, fields };
}

function describeFixture(): DescribeResponse {
  return {
    source: { path_display: "C:/data/parcels.parquet", geoparquet_version: "1.1.0" },
    crs: {
      identifier: "EPSG:2056",
      definition_json: null,
      source: "file",
      asserted_by: null,
      asserted_at: null,
      definition_provenance: null,
      axis_order: "easting,northing",
      axis_normalization: "none-performed",
      // skp/0.3 (Brief A boundary 9): additive, so this builder keeps the shape the wire has.
      provenance: "crs:declared",
      axis_provenance: "axis:declared",
      display_convention: null,
      unit: "metre",
    },
    geometry: {
      column: "geometry",
      encoding: "geoarrow.polygon",
      declared_types: ["Polygon"],
      coordinate_layout: "interleaved-xy",
      frame: "authoritative-project-crs",
    },
    identity: {
      source: "declared:parcel_id",
      uniqueness: "verified-at-open-full-file",
      verified_rows: "100000",
      max_value: "99999",
      js_exact: true,
      class: "native",
      session_statement: null,
    },
    // `parcel_id` is this fixture's identity source column (identity.source: "declared:parcel_id"),
    // which `admit_projection_column` always refuses (ColumnIsIdentity) -- never projectable.
    schema: [{ name: "parcel_id", arrow_type: "UInt64", nullable: false, projectable: false }],
    covering_bbox: true,
    row_count: { basis: "identity-uniqueness-scan-full-file", value: "100000" },
    extent: { basis: "not-established-at-open", value: null },
    license: { license: null, attribution: null, redistribution: null, declares_anything: false },
    // skp/0.3 (Brief A boundary 9). "none" means NOT CHECKED -- never "nothing wrong".
    sanity: { level: "none", reason: "the file declares its own CRS, so no format rule was applied and there is nothing assumed to check. Not checked" },
    // skp/0.5, the advisory source-change watcher: additive, so this builder keeps the wire's
    // baseline (unpopulated) shape.
    coverage: { state: "watching", reason: null },
    checks: { state: "full", components: [] },
    session_end: null,
  };
}

function admittedFixture(): Admitted {
  return {
    dataset: "ds_00000000000000000000000000000000",
    describe: describeFixture(),
    session: "sr_" + "a".repeat(32),
  };
}

/** A tiny, non-React stand-in for `useState`: `state` always holds the value the most recent
 * `setState` updater produced, exactly the way the real hook would after a synchronous re-render. */
function fakeState(): { state: State; setState: AdmitPathDeps["setState"] } {
  const box: { state: State } = { state: { kind: "idle", note: null } };
  return {
    get state() {
      return box.state;
    },
    setState: (updater) => {
      box.state = updater(box.state);
    },
  };
}

function depsFor(admit: (path: string, cancelKey: string, options?: AdmitOptions) => Promise<AdmissionOutcome>) {
  const harness = fakeState();
  const onAdmitted = vi.fn();
  let cancelKeySeq = 0;
  const deps: AdmitPathDeps = {
    admit,
    setState: harness.setState,
    onAdmitted,
    makeCancelKey: () => `k${++cancelKeySeq}`,
  };
  return { harness, onAdmitted, deps };
}

describe("runAdmitPath (SF11: the actual refused -> submit -> re-refusal transition)", () => {
  it("(a) crs_undeclared -> assert -> axis_order_unestablished keeps the CRS form reachable, and " +
    "never drops through a bare 'opening' state while the resubmit is in flight -- which is what " +
    "keeps CrsAssertionForm mounted (same instance, same JSX position) so its pasted text/route " +
    "survives the re-refusal (MF1/SF7)", async () => {
    const admit = vi
      .fn()
      .mockResolvedValueOnce({ kind: "refused", refusal: refusal("engine.crs_undeclared") })
      .mockResolvedValueOnce({ kind: "refused", refusal: refusal("engine.axis_order_unestablished") });
    const { harness, deps } = depsFor(admit);

    await runAdmitPath("C:/f.parquet", {}, deps);
    expect(harness.state.kind).toBe("refused");
    if (harness.state.kind === "refused") {
      expect(harness.state.formFamily).toBe("crs");
      expect(harness.state.inFlight).toBe(false);
    }

    const inFlight = runAdmitPath(
      "C:/f.parquet",
      { crsAssertion: { identifier: "EPSG:2056", definition_json: "{}" } },
      deps
    );
    // Synchronously, before the mocked `admit()` promise resolves: the refused state is RETAINED
    // (only `inFlight` flips), never replaced by `{kind: "opening"}`.
    expect(harness.state.kind).toBe("refused");
    if (harness.state.kind === "refused") {
      expect(harness.state.formFamily).toBe("crs");
      expect(harness.state.inFlight).toBe(true);
    }

    await inFlight;
    expect(harness.state.kind).toBe("refused");
    if (harness.state.kind === "refused") {
      expect(harness.state.formFamily).toBe("crs"); // axis-order carries the CRS family forward
      expect(harness.state.inFlight).toBe(false);
    }
  });

  it("(b) crs_undeclared -> assert -> identity_unusable -> declare -> the final submit carries " +
    "BOTH options (MF2: accumulated remediation options, not a single-option resubmit loop)", async () => {
    const admit = vi
      .fn()
      .mockResolvedValueOnce({ kind: "refused", refusal: refusal("engine.crs_undeclared") })
      .mockResolvedValueOnce({
        kind: "refused",
        refusal: refusal("engine.identity_unusable", [["candidate_columns", "parcel_id"]]),
      })
      .mockResolvedValueOnce({ kind: "admitted", admitted: admittedFixture() });
    const { harness, onAdmitted, deps } = depsFor(admit);

    await runAdmitPath("C:/f.parquet", {}, deps);
    expect(harness.state.kind).toBe("refused");

    // The CRS form's own submit: merges its key over whatever options produced the CURRENT refusal
    // -- exactly what `AdmissionPanel`'s `onSubmit` does with `state.options`.
    const crsAssertion = { identifier: "EPSG:2056", definition_json: "{}" };
    const priorOptions = harness.state.kind === "refused" ? harness.state.options : {};
    await runAdmitPath("C:/f.parquet", { ...priorOptions, crsAssertion }, deps);
    expect(harness.state.kind).toBe("refused");
    if (harness.state.kind === "refused") {
      expect(harness.state.formFamily).toBe("identity"); // identity_unusable wins its own family
      expect(harness.state.options).toEqual({ crsAssertion }); // carried into the NEXT refused state
    }

    // The identity form's own submit: merges its key over the CARRIED crsAssertion.
    const identity = { column: "parcel_id" };
    const nextPriorOptions = harness.state.kind === "refused" ? harness.state.options : {};
    await runAdmitPath("C:/f.parquet", { ...nextPriorOptions, identity }, deps);

    expect(admit).toHaveBeenNthCalledWith(3, "C:/f.parquet", "k3", { crsAssertion, identity });
    expect(harness.state.kind).toBe("admitted");
    expect(onAdmitted).toHaveBeenCalledTimes(1);
  });

  it("(c) I1 through the real transition: a re-refusal with engine.crs_assertion_conflict yields " +
    "no form, even with an active CRS family from the immediately prior refusal", async () => {
    const admit = vi
      .fn()
      .mockResolvedValueOnce({ kind: "refused", refusal: refusal("engine.crs_undeclared") })
      .mockResolvedValueOnce({ kind: "refused", refusal: refusal("engine.crs_assertion_conflict") });
    const { harness, deps } = depsFor(admit);

    await runAdmitPath("C:/f.parquet", {}, deps);
    expect(harness.state.kind === "refused" && harness.state.formFamily).toBe("crs");

    await runAdmitPath(
      "C:/f.parquet",
      { crsAssertion: { identifier: "EPSG:4326", definition_json: "{}" } },
      deps
    );
    expect(harness.state.kind).toBe("refused");
    if (harness.state.kind === "refused") expect(harness.state.formFamily).toBeNull();
  });

  it("(d) inFlight is true for the exact window a remediation submit is pending, and false again " +
    "once it resolves -- the value the forms' own `disabled` prop is set to", async () => {
    let resolveSecond: (outcome: AdmissionOutcome) => void = () => {};
    const admit = vi
      .fn()
      .mockResolvedValueOnce({ kind: "refused", refusal: refusal("engine.identity_unusable") })
      .mockImplementationOnce(
        () =>
          new Promise<AdmissionOutcome>((resolve) => {
            resolveSecond = resolve;
          })
      );
    const { harness, deps } = depsFor(admit);

    await runAdmitPath("C:/f.parquet", {}, deps);
    expect(harness.state.kind === "refused" && harness.state.inFlight).toBe(false);

    const pending = runAdmitPath("C:/f.parquet", { identity: { column: "parcel_id" } }, deps);
    expect(harness.state.kind === "refused" && harness.state.inFlight).toBe(true);

    resolveSecond({ kind: "admitted", admitted: admittedFixture() });
    await pending;
    expect(harness.state.kind).toBe("admitted");
  });
  it("CF3: a fresh path refused engine.format_default_contradicted gets the CRS form, and the " +
    "assertion resubmit keeps it mounted (refused, in flight) until the file is admitted", async () => {
    let resolveSecond: (outcome: AdmissionOutcome) => void = () => {};
    const admit = vi
      .fn()
      .mockResolvedValueOnce({ kind: "refused", refusal: refusal("engine.format_default_contradicted") })
      .mockImplementationOnce(
        () =>
          new Promise<AdmissionOutcome>((resolve) => {
            resolveSecond = resolve;
          })
      );
    const { harness, onAdmitted, deps } = depsFor(admit);

    await runAdmitPath("C:/f.parquet", {}, deps);
    expect(harness.state.kind === "refused" && harness.state.formFamily).toBe("crs");

    const crsAssertion = { identifier: "EPSG:2056", definition_json: "{}" };
    const pending = runAdmitPath("C:/f.parquet", { crsAssertion }, deps);
    expect(harness.state.kind).toBe("refused");
    expect(harness.state.kind === "refused" && harness.state.inFlight).toBe(true);

    resolveSecond({ kind: "admitted", admitted: admittedFixture() });
    await pending;
    expect(harness.state.kind).toBe("admitted");
    expect(onAdmitted).toHaveBeenCalledTimes(1);
    expect(admit).toHaveBeenNthCalledWith(2, "C:/f.parquet", "k2", { crsAssertion });
  });

  it("CF4: format_default_contradicted -> assert a northing-first CRS -> axis_order_unsupported keeps " +
    "the CRS form reachable (the open item, as the app shows it)", async () => {
    const admit = vi
      .fn()
      .mockResolvedValueOnce({ kind: "refused", refusal: refusal("engine.format_default_contradicted") })
      .mockResolvedValueOnce({ kind: "refused", refusal: refusal("engine.axis_order_unsupported") });
    const { harness, deps } = depsFor(admit);

    await runAdmitPath("C:/f.parquet", {}, deps);
    await runAdmitPath("C:/f.parquet", { crsAssertion: { identifier: "EPSG:3035", definition_json: "{}" } }, deps);
    expect(harness.state.kind === "refused" && harness.state.refusal.code).toBe("engine.axis_order_unsupported");
    expect(harness.state.kind === "refused" && harness.state.formFamily).toBe("crs");
  });
});

// NEXT-CUT.md P4 (principle 7): liveness + a working Cancel on `open` -- the ADR-021 filter-panel
// acceptance-condition pattern (`App.tsx`'s `SCAN_LIVENESS_DELAY_MS`/`scanLivenessText`/
// `isScanInFlight`) applied to the whole-column uniqueness scan a declared identity mapping
// triggers at open.

describe("openLivenessText / openLivenessTextShouldShow (P4 item A)", () => {
  const openingPlain: State = { kind: "opening", cancelKey: "k1", options: {} };
  const openingIdentity: State = {
    kind: "opening",
    cancelKey: "k1",
    options: { identity: { column: "parcel_id" } },
  };
  const refusedInFlightIdentity: State = {
    kind: "refused",
    path: "C:/f.parquet",
    refusal: refusal("engine.crs_undeclared"),
    formFamily: "crs",
    options: {},
    inFlight: true,
    cancelKey: "k2",
    pendingOptions: { identity: { column: "parcel_id" } },
  };
  const idle: State = { kind: "idle", note: null };

  it("a plain open in flight: 'Opening…', no identity mentioned", () => {
    expect(openLivenessText(openingPlain)).toBe("Opening…");
  });

  it("an in-flight identity declaration (first submit OR a resubmit): the whole-file uniqueness " +
    "line verbatim (I11: what is being paid, named plainly)", () => {
    expect(openLivenessText(openingIdentity)).toBe("Opening — checking the declared column across the whole file…");
    expect(openLivenessText(refusedInFlightIdentity)).toBe(
      "Opening — checking the declared column across the whole file…"
    );
  });

  it("null (no line at all) when nothing is in flight", () => {
    expect(openLivenessText(idle)).toBeNull();
  });

  it("openLivenessTextShouldShow is false below OPEN_LIVENESS_DELAY_MS, true at and above it", () => {
    expect(openLivenessTextShouldShow(openingPlain, 0)).toBe(false);
    expect(openLivenessTextShouldShow(openingPlain, OPEN_LIVENESS_DELAY_MS - 1)).toBe(false);
    expect(openLivenessTextShouldShow(openingPlain, OPEN_LIVENESS_DELAY_MS)).toBe(true);
    expect(openLivenessTextShouldShow(openingPlain, OPEN_LIVENESS_DELAY_MS + 500)).toBe(true);
  });

  it("openLivenessTextShouldShow is false when not in flight, regardless of elapsed time", () => {
    expect(openLivenessTextShouldShow(idle, OPEN_LIVENESS_DELAY_MS + 1000)).toBe(false);
  });
});

describe("openCancelKey / requestOpenCancel (P4 item B)", () => {
  it("openCancelKey reads a plain open's own retained cancel_key", () => {
    expect(openCancelKey({ kind: "opening", cancelKey: "k9", options: {} })).toBe("k9");
  });

  it("openCancelKey reads an in-flight remediation resubmit's own retained cancel_key", () => {
    expect(
      openCancelKey({
        kind: "refused",
        path: "C:/f.parquet",
        refusal: refusal("engine.identity_unusable"),
        formFamily: "identity",
        options: {},
        inFlight: true,
        cancelKey: "k10",
        pendingOptions: { identity: { column: "parcel_id" } },
      })
    ).toBe("k10");
  });

  it("openCancelKey is null for idle, admitted, and a refused state that is NOT in flight", () => {
    expect(openCancelKey({ kind: "idle", note: null })).toBeNull();
    expect(openCancelKey({ kind: "admitted", admitted: admittedFixture(), path: "C:/f.parquet", options: {} })).toBeNull();
    expect(
      openCancelKey({
        kind: "refused",
        path: "C:/f.parquet",
        refusal: refusal("engine.identity_unusable"),
        formFamily: "identity",
        options: {},
        inFlight: false,
        cancelKey: null,
        pendingOptions: null,
      })
    ).toBeNull();
  });

  it("requestOpenCancel calls the client with the EXACT retained cancel_key, once, nothing else", () => {
    const cancelClient = vi.fn().mockResolvedValue({ state: "requested" });
    requestOpenCancel({ kind: "opening", cancelKey: "k11", options: {} }, cancelClient);
    expect(cancelClient).toHaveBeenCalledTimes(1);
    expect(cancelClient).toHaveBeenCalledWith("k11");
  });

  it("requestOpenCancel is a no-op when nothing is in flight", () => {
    const cancelClient = vi.fn();
    requestOpenCancel({ kind: "idle", note: null }, cancelClient);
    expect(cancelClient).not.toHaveBeenCalled();
  });
});

describe("isOpenInFlight (P4 item C: the top-level Open button's own disabled condition)", () => {
  it("true while a plain open is running", () => {
    expect(isOpenInFlight({ kind: "opening", cancelKey: "k1", options: {} })).toBe(true);
  });

  it("true while a remediation resubmit is running, even though `kind` stays 'refused' (MF1) -- " +
    "this is the exact gap P3b's own off-scope note named: the button used to check only " +
    "`state.kind === 'opening'`, which a resubmit never is", () => {
    expect(
      isOpenInFlight({
        kind: "refused",
        path: "C:/f.parquet",
        refusal: refusal("engine.crs_undeclared"),
        formFamily: "crs",
        options: {},
        inFlight: true,
        cancelKey: "k1",
        pendingOptions: {},
      })
    ).toBe(true);
  });

  it("false for idle, admitted, and a refused state that is not in flight", () => {
    expect(isOpenInFlight({ kind: "idle", note: null })).toBe(false);
    expect(isOpenInFlight({ kind: "admitted", admitted: admittedFixture(), path: "C:/f.parquet", options: {} })).toBe(false);
    expect(
      isOpenInFlight({
        kind: "refused",
        path: "C:/f.parquet",
        refusal: refusal("engine.crs_undeclared"),
        formFamily: "crs",
        options: {},
        inFlight: false,
        cancelKey: null,
        pendingOptions: null,
      })
    ).toBe(false);
  });
});

describe("runAdmitPath cancellation (P4, I8): a refusal carrying CANCELLED_REFUSAL_CODE " +
  "('engine.cancelled', kernel/src/skp.rs::error_of) is never product refusal UX", () => {
  it("a cancelled PLAIN open returns to idle with the plain 'Open cancelled' note -- no duration, " +
    "no 'acknowledged' (ADR-018 §1)", async () => {
    const admit = vi.fn().mockResolvedValue({ kind: "refused", refusal: refusal(CANCELLED_REFUSAL_CODE) });
    const { harness, deps } = depsFor(admit);

    await runAdmitPath("C:/f.parquet", {}, deps);

    expect(harness.state).toEqual({ kind: "idle", note: "Open cancelled" });
  });

  it("a cancelled remediation RESUBMIT returns to the SAME refused state it started from -- refusal, " +
    "formFamily, and options (the carried-options line's own source) untouched, only " +
    "inFlight/cancelKey/pendingOptions clear -- so the form and whatever the operator had typed " +
    "survive exactly like a re-refusal does (P3b's carry-forward)", async () => {
    const admit = vi
      .fn()
      .mockResolvedValueOnce({ kind: "refused", refusal: refusal("engine.crs_undeclared") })
      .mockResolvedValueOnce({ kind: "refused", refusal: refusal(CANCELLED_REFUSAL_CODE) });
    const { harness, deps } = depsFor(admit);

    await runAdmitPath("C:/f.parquet", {}, deps);
    expect(harness.state.kind === "refused" && harness.state.formFamily).toBe("crs");
    const priorOptions = harness.state.kind === "refused" ? harness.state.options : {};

    const crsAssertion = { identifier: "EPSG:2056", definition_json: "{}" };
    await runAdmitPath("C:/f.parquet", { ...priorOptions, crsAssertion }, deps);

    expect(harness.state.kind).toBe("refused");
    if (harness.state.kind === "refused") {
      expect(harness.state.refusal.code).toBe("engine.crs_undeclared"); // the ORIGINAL refusal, not the cancellation
      expect(harness.state.formFamily).toBe("crs");
      expect(harness.state.options).toEqual({}); // carried-options line stays accurate: unchanged by the cancel
      expect(harness.state.inFlight).toBe(false);
      expect(harness.state.cancelKey).toBeNull();
      expect(harness.state.pendingOptions).toBeNull();
    }
  });

  it("Cancel reaches the EXACT cancel_key runAdmitPath minted and retained for the in-flight " +
    "resubmit -- not a fresh key, not the plain-open key from the FIRST attempt", async () => {
    let resolveSecond: (outcome: AdmissionOutcome) => void = () => {};
    const admit = vi
      .fn()
      .mockResolvedValueOnce({ kind: "refused", refusal: refusal("engine.identity_unusable") })
      .mockImplementationOnce(
        () =>
          new Promise<AdmissionOutcome>((resolve) => {
            resolveSecond = resolve;
          })
      );
    const { harness, deps } = depsFor(admit);

    await runAdmitPath("C:/f.parquet", {}, deps);
    const pending = runAdmitPath("C:/f.parquet", { identity: { column: "parcel_id" } }, deps);

    const cancelClient = vi.fn().mockResolvedValue({ state: "requested" });
    requestOpenCancel(harness.state, cancelClient);
    expect(cancelClient).toHaveBeenCalledTimes(1);
    expect(cancelClient).toHaveBeenCalledWith(admit.mock.calls[1][1]); // the SECOND call's own cancel_key

    resolveSecond({ kind: "refused", refusal: refusal(CANCELLED_REFUSAL_CODE) });
    await pending;
    expect(harness.state.kind).toBe("refused");
    if (harness.state.kind === "refused") {
      expect(harness.state.inFlight).toBe(false);
      expect(harness.state.formFamily).toBe("identity"); // untouched by the cancellation
    }
  });
});

// RECORDED MUTATION for "UB13": in `runAdmitPath` (AdmissionPanel.tsx) move the `confirmOpen` check below the `deps.admit` call (`admit` is then called before the answer is read).
// Expected failure: the `admit` count after a `false` answer.
// OBSERVED AT aa25137f91bf4b35f71de5f1e42e9b646c86989a: FAILED -- "false means no admit, no setState and null; true means today's flow": AssertionError: no admit: expected "vi.fn()" to be called +0 times, but got 1 times. Reverted after observing.
describe("UB13 (Amendment 1 B3): runAdmitPath asks confirmOpen before it admits or sets any state", () => {
  it("false means no admit, no setState and null; true means today's flow", async () => {
    const admitted: AdmissionOutcome = { kind: "admitted", admitted: admittedFixture() };
    const admit = vi.fn().mockResolvedValue(admitted);
    const { harness, onAdmitted, deps } = depsFor(admit);
    const setState = vi.fn(harness.setState);

    const dropped = await runAdmitPath("C:/f.parquet", {}, { ...deps, setState, confirmOpen: async () => false });
    expect(dropped, "a dropped open is null").toBeNull();
    expect(admit, "no admit").toHaveBeenCalledTimes(0);
    expect(setState, "no setState").toHaveBeenCalledTimes(0);
    expect(onAdmitted).toHaveBeenCalledTimes(0);

    const confirmOpen = vi.fn().mockResolvedValue(true);
    const outcome = await runAdmitPath("C:/f.parquet", {}, { ...deps, confirmOpen });
    expect(confirmOpen).toHaveBeenCalledTimes(1);
    expect(outcome).toBe(admitted);
    expect(admit).toHaveBeenCalledTimes(1);
    expect(harness.state.kind).toBe("admitted");
    expect(onAdmitted).toHaveBeenCalledTimes(1);
  });
});

// S-1 (RELINK-AFTER-REFUSAL-AT-THE-RECORDED-PLACE-PREREGISTRATION.md section 4): the re-link choice is offered after the one refusal item 73 names, and nowhere else.
const RELINK_FOLDER = "C:/projects/p";
const RELINK_OPTIONS: AdmitOptions = { reopen: { answer: null, relink: null } };

/** A reopen's refused state with the given owner place, not in flight; `over` replaces members of it. */
function refusedReopen(owner: string | null, over: Partial<Extract<State, { kind: "refused" }>> = {}): State {
  return {
    kind: "refused",
    path: RELINK_FOLDER,
    refusal: refusal("skp.project_target_unresolvable", [["locator", "project-relative"]]),
    formFamily: null,
    options: RELINK_OPTIONS,
    inFlight: false,
    cancelKey: null,
    pendingOptions: null,
    owner,
    ...over,
  };
}

// RECORDED MUTATIONS for "relinkOffer offers the re-link after a refused locator and nowhere else": M-S1, the owner test removed from `relinkOffer`, fails at (iii); M-S2, the `inFlight` test removed, fails at (v); M-S3, the `options.reopen` test removed, fails at (iv).
it("relinkOffer offers the re-link after a refused locator and nowhere else", () => {
  const offered = { folder: RELINK_FOLDER, options: RELINK_OPTIONS };

  // (i) `not_found` gives an offer.
  const notFound: State = { kind: "not_found", folder: RELINK_FOLDER, options: RELINK_OPTIONS, fileName: "parcels.parquet" };
  expect(relinkOffer(notFound), "(i)").toEqual(offered);

  // (ii) a reopen refused with owner `REOPEN_LOCATOR_REFUSAL_NOTICE` gives `{folder: path, options}`.
  expect(relinkOffer(refusedReopen(REOPEN_LOCATOR_REFUSAL_NOTICE)), "(ii)").toEqual(offered);

  // (iii) a reopen refused with `REOPEN_REFUSAL_NOTICE`, either `OPEN_ELSEWHERE_*` or `ENGINE_REFUSAL_NOTICE` gives null.
  for (const owner of [REOPEN_REFUSAL_NOTICE, OPEN_ELSEWHERE_OWN_NOTICE, OPEN_ELSEWHERE_OTHER_NOTICE, ENGINE_REFUSAL_NOTICE]) {
    expect(relinkOffer(refusedReopen(owner)), `(iii) ${owner}`).toBeNull();
  }

  // (iv) a dataset-open refusal, built with `options.reopen` absent, `inFlight` false and owner `REOPEN_LOCATOR_REFUSAL_NOTICE`, gives null.
  expect(relinkOffer(refusedReopen(REOPEN_LOCATOR_REFUSAL_NOTICE, { options: {} })), "(iv)").toBeNull();

  // (v) case (ii) with `inFlight: true` gives null.
  const inFlight = refusedReopen(REOPEN_LOCATOR_REFUSAL_NOTICE, { inFlight: true, cancelKey: "k1", pendingOptions: RELINK_OPTIONS });
  expect(relinkOffer(inFlight), "(v)").toBeNull();
});

// identity-declaration-route-for-session-tier, section 4 and Amendment 2 item 5. U-1 is an `admitted` state for a plain open of `no-id-column.parquet`: session-ordinal, with the engine's list `["parcel_key"]`.
const U1_PATH = "C:/data/no-id-column.parquet";
const U1_LIST = ["parcel_key"];

/** A session-tier describe. `candidate_columns` is a member of `identity` as the wire sends it (`skp/0.15`); `over` replaces members of that identity. */
function sessionDescribe(over: Record<string, unknown> = {}): DescribeResponse {
  const base = describeFixture();
  return {
    ...base,
    identity: {
      source: "session-ordinal:file_row_number",
      uniqueness: "by-construction-within-generation",
      verified_rows: null,
      max_value: null,
      js_exact: null,
      class: "session-ordinal",
      session_statement: "this dataset has no admissible identity column",
      candidate_columns: U1_LIST,
      ...over,
    } as DescribeResponse["identity"],
  };
}

/** An `admitted` state: `describe` is the dataset's own, `options` the run's, `path` the file's. */
function admittedState(describe: DescribeResponse, options: AdmitOptions = {}, path: string = U1_PATH): Extract<State, { kind: "admitted" }> {
  return { kind: "admitted", admitted: { ...admittedFixture(), describe }, path, options };
}

const U1_HANDLE = admittedFixture().dataset;

// RECORDED MUTATION for "identityDeclarationOffer offers the declaration for a directly opened session-tier dataset and nowhere else": M-S1, the `class` test removed from `identityDeclarationOffer`. Expected failure: (ii).
it("identityDeclarationOffer offers the declaration for a directly opened session-tier dataset and nowhere else", () => {
  const u1 = admittedState(sessionDescribe());

  // (i) U-1 gives the offer, with the engine's list as it came and the run's own path and options.
  expect(identityDeclarationOffer(u1, U1_HANDLE), "(i)").toEqual({ path: U1_PATH, options: {}, candidateColumns: U1_LIST });

  // (ii) a native identity gives null, though its `candidate_columns` is set to a shape the wire never sends, so that only the class test refuses it.
  const native = admittedState(sessionDescribe({ source: "file:id", uniqueness: "verified-at-open-full-file", class: "native", session_statement: null }));
  expect(identityDeclarationOffer(native, U1_HANDLE), "(ii)").toBeNull();

  // (iii) a mapped identity gives null, built the same way.
  const mapped = admittedState(sessionDescribe({ source: "mapped:parcel_key", uniqueness: "verified-at-open-full-file", class: "mapped", session_statement: null }));
  expect(identityDeclarationOffer(mapped, U1_HANDLE), "(iii)").toBeNull();

  // (iv) a reopen's admission gives null.
  const reopened = admittedState(sessionDescribe(), { reopen: { answer: null, relink: null } });
  expect(identityDeclarationOffer(reopened, U1_HANDLE), "(iv)").toBeNull();

  // (v) idle, opening and refused give null.
  expect(identityDeclarationOffer({ kind: "idle", note: null }, U1_HANDLE), "(v) idle").toBeNull();
  expect(identityDeclarationOffer({ kind: "opening", cancelKey: "k1", options: {} }, U1_HANDLE), "(v) opening").toBeNull();
  expect(identityDeclarationOffer(refusedReopen(null, { options: {} }), U1_HANDLE), "(v) refused").toBeNull();

  // (vi) U-1 opened under a CRS assertion carries it in `options`.
  const assertion = { identifier: "EPSG:2056", definition_json: "{}" };
  const asserted = admittedState(sessionDescribe(), { crsAssertion: assertion });
  expect(identityDeclarationOffer(asserted, U1_HANDLE), "(vi)").toEqual({ path: U1_PATH, options: { crsAssertion: assertion }, candidateColumns: U1_LIST });
});

// RECORDED MUTATION for "identityDeclarationOffer is made only while the dataset the panel admitted is the dataset on the map": M-S4, the handle condition removed. Expected failure: (ii).
it("identityDeclarationOffer is made only while the dataset the panel admitted is the dataset on the map", () => {
  const u1 = admittedState(sessionDescribe());
  expect(identityDeclarationOffer(u1, U1_HANDLE), "(i) its own handle").not.toBeNull();
  expect(identityDeclarationOffer(u1, "ds_11111111111111111111111111111111"), "(ii) another handle").toBeNull();
  expect(identityDeclarationOffer(u1, null), "(iii) no dataset on the map").toBeNull();
});

// RECORDED MUTATION for "a cancelled declaration from a session-tier admission returns to that admission with its offer": M-S2, the `resume` return removed from the cancelled arm. Expected failure: the idle state.
it("a cancelled declaration from a session-tier admission returns to that admission with its offer", async () => {
  const admit = vi
    .fn()
    .mockResolvedValueOnce({ kind: "admitted", admitted: { ...admittedFixture(), describe: sessionDescribe() } })
    .mockResolvedValueOnce({ kind: "refused", refusal: refusal(CANCELLED_REFUSAL_CODE) });
  const { harness, deps } = depsFor(admit);

  await runAdmitPath(U1_PATH, {}, deps);
  const before = harness.state;
  const offer = identityDeclarationOffer(before, U1_HANDLE);
  expect(offer, "U-1's offer").not.toBeNull();
  if (offer === null) return;

  // The declaration starts: the panel is `opening`, and the admission it started from is held.
  const pending = runAdmitPath(offer.path, declarationOptions(offer, { column: "parcel_key" }), deps);
  expect(harness.state.kind, "in flight").toBe("opening");
  await pending;

  // Cancelled: back to U-1's admitted state, with its offer, and not to idle.
  expect(harness.state).toEqual(before);
  expect(identityDeclarationOffer(harness.state, U1_HANDLE)).toEqual(offer);
});

// RECORDED MUTATION for "a declaration from a session-tier admission under a CRS assertion carries that assertion and is refused into the identity form with both": M-S3, `declarationOptions` returns `{ identity }` alone. Expected failure: the merged `crsAssertion`.
it("a declaration from a session-tier admission under a CRS assertion carries that assertion and is refused into the identity form with both", async () => {
  const assertion = { identifier: "EPSG:2056", definition_json: "{}" };
  const identity = { column: "parcel_key" };
  const refused = { kind: "refused", refusal: refusal("engine.identity_unusable", [["candidate_columns", "parcel_key"]]) };
  const admit = vi
    .fn()
    .mockResolvedValueOnce({ kind: "admitted", admitted: { ...admittedFixture(), describe: sessionDescribe() } })
    .mockResolvedValueOnce(refused);
  const { harness, deps } = depsFor(admit);

  // U-1 is admitted under the assertion.
  await runAdmitPath(U1_PATH, { crsAssertion: assertion }, deps);
  const offer = identityDeclarationOffer(harness.state, U1_HANDLE);
  expect(offer, "the offer").not.toBeNull();
  if (offer === null) return;

  await runAdmitPath(offer.path, declarationOptions(offer, identity), deps);

  // The call carried both the assertion the session open was admitted under and the declaration.
  expect(admit.mock.calls[1][2]).toEqual({ crsAssertion: assertion, identity });
  // The refusal is the identity family's, and its options are the merged ones.
  expect(harness.state.kind).toBe("refused");
  if (harness.state.kind === "refused") {
    expect(harness.state.formFamily).toBe("identity");
    expect(harness.state.options).toEqual({ crsAssertion: assertion, identity });
  }
});

// text-id-opens-for-the-session-by-row-position, section 4 and Amendments 4 to 6. The refused states below are what `runAdmitPath` leaves for a refusal of the file's own `id`.
const T1_PATH = "C:/data/text-id-no-integer-refused.parquet";
const T1_OPTIONS: AdmitOptions = {};

/** A dataset open's refused state for the given refusal; `over` replaces members of it. */
function refusedOpen(code: string, fields: Array<[string, string]>, options: AdmitOptions = T1_OPTIONS, over: Partial<Extract<State, { kind: "refused" }>> = {}): Extract<State, { kind: "refused" }> {
  return {
    kind: "refused",
    path: T1_PATH,
    refusal: refusal(code, fields),
    formFamily: code === "engine.identity_unusable" ? "identity" : null,
    options,
    inFlight: false,
    cancelKey: null,
    pendingOptions: null,
    ...over,
  };
}

const ID_REFUSAL: Array<[string, string]> = [["column", "id"], ["candidate_columns", ""], ["identity_source", "file:id"]];

// RECORDED MUTATION for S-T1 (M-18): `rowPositionOffer` ignores `options.identity` (the test for it removed). Expected failure: the declared-identity case below is offered.
it("an_identity_refusal_naming_id_with_no_declaration_offers_row_position", () => {
  // (i) a refusal of `id` with nothing declared is offered, with the run's own path and options.
  expect(rowPositionOffer(refusedOpen("engine.identity_unusable", ID_REFUSAL)), "(i)").toEqual({ path: T1_PATH, options: T1_OPTIONS });

  // (ii) not when the run declared a column: that refusal is the declared column's, and the two are never sent together.
  const declared: AdmitOptions = { identity: { column: "id" } };
  expect(rowPositionOffer(refusedOpen("engine.identity_unusable", ID_REFUSAL, declared)), "(ii)").toBeNull();

  // (iii) not when the column the refusal names is not `id`.
  expect(rowPositionOffer(refusedOpen("engine.identity_unusable", [["column", "parcel_key"]])), "(iii)").toBeNull();

  // (iv) not on the partitioned refusal, nor on any other code, even when a column named `id` is in its fields.
  expect(rowPositionOffer(refusedOpen("engine.identity_ordinal_partitioned_unsupported", [["detail", "x"]])), "(iv) partitioned").toBeNull();
  expect(rowPositionOffer(refusedOpen("engine.crs_undeclared", ID_REFUSAL)), "(iv) crs").toBeNull();

  // (v) not once the run carries the choice, and not for a state that is not refused.
  expect(rowPositionOffer(refusedOpen("engine.identity_unusable", ID_REFUSAL, { setAsideFileId: true })), "(v) chosen").toBeNull();
  expect(rowPositionOffer({ kind: "idle", note: null }), "(v) idle").toBeNull();
  expect(rowPositionOffer(admittedState(sessionDescribe())), "(v) admitted").toBeNull();
});

// RECORDED MUTATION for S-T2 (M-19): `rowPositionOptions` also sends `identity: { column: "id" }`. Expected failure: the options below hold an identity, and the call carries one.
it("choosing_row_position_sends_set_aside_true_and_no_identity", async () => {
  const refused = refusedOpen("engine.identity_unusable", ID_REFUSAL, { crsAssertion: { identifier: "EPSG:2056", definition_json: "{}" } });
  const offer = rowPositionOffer(refused);
  expect(offer, "the offer").not.toBeNull();
  if (offer === null) return;

  // The choice's options: the run's CRS assertion, the choice, and no identity at all.
  const chosen = rowPositionOptions(offer);
  expect(chosen).toEqual({ crsAssertion: { identifier: "EPSG:2056", definition_json: "{}" }, setAsideFileId: true });
  expect("identity" in chosen).toBe(false);

  // Through the real transition: the call carries exactly those options and the file's path.
  const admit = vi.fn().mockResolvedValueOnce({ kind: "admitted", admitted: { ...admittedFixture(), describe: sessionDescribe({ set_aside_column: "id" }) } });
  const { harness, deps } = depsFor(admit);
  harness.setState(() => refused);
  await runAdmitPath(offer.path, chosen, deps);
  expect(admit.mock.calls[0][0]).toBe(T1_PATH);
  expect(admit.mock.calls[0][2]).toEqual(chosen);
  expect(harness.state.kind).toBe("admitted");
});

// RECORDED MUTATION for S-T4 (M-21): the reopen's re-run drops `relink` (`rowPositionOptions` builds `{ reopen: { answer, relink: null } }`). Expected failure: the relink below is lost.
it("a_reopen_refused_for_its_own_id_offers_only_row_position", async () => {
  const reopen = { answer: "same" as const, relink: "C:/moved/parcels.parquet" };
  const refused = refusedOpen("engine.identity_unusable", ID_REFUSAL, { reopen }, { path: RELINK_FOLDER, formFamily: null });
  const offer = rowPositionOffer(refused);
  expect(offer, "a reopen's refusal of its own id is offered the choice").toEqual({ path: RELINK_FOLDER, options: { reopen } });
  if (offer === null) return;

  // No declaration form: the family stays null, and a reopen's re-run keeps its answer and its re-link.
  expect(refused.formFamily).toBeNull();
  expect(rowPositionOptions(offer)).toEqual({ reopen, setAsideFileId: true });

  // The reopen's own refusal, through `runAdmitPath`, still opens no form (the offer is the choice alone).
  const admit = vi.fn().mockResolvedValueOnce({ kind: "refused", refusal: refusal("engine.identity_unusable", ID_REFUSAL), owner: ENGINE_REFUSAL_NOTICE });
  const { harness, deps } = depsFor(admit);
  await runAdmitPath(RELINK_FOLDER, { reopen }, deps);
  expect(harness.state.kind).toBe("refused");
  if (harness.state.kind === "refused") expect(harness.state.formFamily).toBeNull();
  expect(rowPositionOffer(harness.state)).toEqual({ path: RELINK_FOLDER, options: { reopen } });
});

// RECORDED MUTATION for S-R1 (M-RD5): `rowPositionOffer` no longer checks `identity_source`. Expected failure: the `mapped:id` case below is offered.
it("a_reopen_refused_for_a_recorded_declaration_of_id_is_not_offered_row_position", () => {
  const reopen = { answer: "same" as const, relink: null };
  const reopened = (source: Array<[string, string]>) =>
    refusedOpen("engine.identity_unusable", [["column", "id"], ["candidate_columns", ""], ...source], { reopen }, { path: RELINK_FOLDER, formFamily: null });

  // The control: the file's own `id`, checked with no declaration, is offered the choice.
  expect(rowPositionOffer(reopened([["identity_source", "file:id"]])), "control").toEqual({ path: RELINK_FOLDER, options: { reopen } });
  // A declaration of `id` the project file records: refused, and no choice offered beside it.
  expect(rowPositionOffer(reopened([["identity_source", "mapped:id"]])), "mapped:id").toBeNull();
  // The field absent: the check fails closed.
  expect(rowPositionOffer(reopened([])), "absent").toBeNull();
});

// RECORDED MUTATION for S-T5 (M-22): `carriedChoiceLine` returns null. Expected failure: the first assertion below.
it("a_carried_choice_is_shown_in_the_crs_block", () => {
  expect(carriedChoiceLine({ setAsideFileId: true, crsAssertion: { identifier: "EPSG:2056", definition_json: "{}" } })).toBe(ROW_POSITION_CARRIED_LINE);
  expect(carriedChoiceLine({ crsAssertion: { identifier: "EPSG:2056", definition_json: "{}" } })).toBeNull();
  expect(carriedChoiceLine({})).toBeNull();
});

// RECORDED MUTATION for S-T6 (M-23): `declarationOptions` keeps the flag (`{ ...offer.options, identity }`). Expected failure: the options below hold `setAsideFileId`.
it("declaring_from_a_row_position_open_carries_no_set_aside", async () => {
  // A file opened by the choice is on the session tier and offered the declaration as any session-tier open is.
  const state = admittedState(sessionDescribe({ set_aside_column: "id" }), { setAsideFileId: true, crsAssertion: { identifier: "EPSG:2056", definition_json: "{}" } });
  const offer = identityDeclarationOffer(state, U1_HANDLE);
  expect(offer, "the offer").not.toBeNull();
  if (offer === null) return;

  const declared = declarationOptions(offer, { column: "parcel_key" });
  expect(declared).toEqual({ crsAssertion: { identifier: "EPSG:2056", definition_json: "{}" }, identity: { column: "parcel_key" } });
  expect("setAsideFileId" in declared).toBe(false);
});

// RECORDED MUTATION for S-T6b (M-23b): `refusedDeclarationOptions` keeps the flag (`{ ...options, identity }`). Expected failure: the options below hold `setAsideFileId`.
it("a_declaration_after_a_refused_set_aside_carries_no_set_aside", () => {
  const options: AdmitOptions = { setAsideFileId: true, crsAssertion: { identifier: "EPSG:2056", definition_json: "{}" } };
  const declared = refusedDeclarationOptions(options, { column: "parcel_key" });
  expect(declared).toEqual({ crsAssertion: { identifier: "EPSG:2056", definition_json: "{}" }, identity: { column: "parcel_key" } });
  expect("setAsideFileId" in declared).toBe(false);
});

// RECORDED MUTATION for S-T10 (M-28): `runAdmitPath` sends the earlier admission's options with the new ones when the path is the same (`{ ...prev.options, ...options }`). Expected failure: the options below hold `setAsideFileId`. A guard: green before the mutation.
// OBSERVED 2026-12-10, on the tree of this commit over aac98c7a: FAILED -- AssertionError: expected { setAsideFileId: true } to deeply equal {}. Reverted.
it("a_plain_open_of_the_same_file_after_the_choice_does_not_carry_it", async () => {
  // The file stands admitted by the choice; opened again plainly, `admit` refuses its `id` again and the user is asked again.
  const chosen = admittedState(sessionDescribe({ set_aside_column: "id" }), { setAsideFileId: true });
  const admit = vi.fn().mockResolvedValueOnce({ kind: "refused", refusal: refusal("engine.identity_unusable", ID_REFUSAL), owner: ENGINE_REFUSAL_NOTICE });
  const { harness, deps } = depsFor(admit);
  harness.setState(() => chosen);
  await runAdmitPath(U1_PATH, {}, deps);
  expect(admit.mock.calls[0][2]).toEqual({});
  expect(rowPositionOffer(harness.state), "the user is asked again").not.toBeNull();
});

// RECORDED MUTATION for S-T9 (A) (M-27): `reopenRetryOptions` spreads the run's options (`{ ...options, reopen }`). Expected failure: the retry carries `setAsideFileId`. A guard: green before the mutation, as `reopenPath` built a retry's options from the reopen alone.
it("a_retry_after_a_question_or_a_not_found_reply_does_not_carry_the_choice", () => {
  const run: AdmitOptions = { reopen: { answer: "copy", relink: "C:/moved/parcels.parquet" }, setAsideFileId: true };

  expect(reopenRetryOptions(run, { answer: "same" })).toStrictEqual({ reopen: { answer: "same", relink: "C:/moved/parcels.parquet" } });
  expect(reopenRetryOptions(run, { answer: "copy" })).toStrictEqual({ reopen: { answer: "copy", relink: "C:/moved/parcels.parquet" } });
  expect(reopenRetryOptions(run, { relink: "C:/other/parcels.parquet" })).toStrictEqual({ reopen: { answer: "copy", relink: "C:/other/parcels.parquet" } });

  // A first call's options (nothing given yet) read as nulls.
  expect(reopenRetryOptions({}, { answer: "copy" })).toStrictEqual({ reopen: { answer: "copy", relink: null } });
});

// S-5 (Amendment 22 item 4; ADV-2026-12-10-16 item 3). `engine.query` starts no family of its own. The identity form stays after a declaration from the offer is refused with it; a plain open of the same file, and a declaration from idle, show no form.
// RECORDED MUTATIONS for "a declaration from the offer that is refused with a code of no family keeps the identity form": M-S5a, the whole condition removed from the refused arm of `runAdmitPath`, fails at (i); M-S5b, its declaration clause removed, fails at (ii); M-S5c, its `resume` clause removed, fails at (iii).
// OBSERVED 2026-12-10 on the uncommitted tree over 50a6b0f50830ad44d533fed6d8acec914b11f45e, M-S5a: FAILED -- "a declaration from the offer that is refused with a code of no family keeps the identity form": AssertionError: (i) family: expected null to be 'identity' // Object.is equality. Reverted after observing.
// OBSERVED 2026-12-10 on the uncommitted tree over 50a6b0f50830ad44d533fed6d8acec914b11f45e, M-S5b: FAILED -- "a declaration from the offer that is refused with a code of no family keeps the identity form": AssertionError: (ii) family: expected 'identity' to be null. Reverted after observing.
// OBSERVED 2026-12-10 on the uncommitted tree over 50a6b0f50830ad44d533fed6d8acec914b11f45e, M-S5c: FAILED -- "a declaration from the offer that is refused with a code of no family keeps the identity form": AssertionError: (iii) family: expected 'identity' to be null. Reverted after observing.
it("a declaration from the offer that is refused with a code of no family keeps the identity form", async () => {
  const assertion = { identifier: "EPSG:2056", definition_json: "{}" };
  const identity = { column: "parcel_key" };
  const sessionTier = { kind: "admitted", admitted: { ...admittedFixture(), describe: sessionDescribe() } };
  const refusedQuery = { kind: "refused", refusal: refusal("engine.query") };

  // (i) a declaration from the offer of a session-tier admission under a CRS assertion: the identity form, with the assertion and the declaration.
  const declared = depsFor(vi.fn().mockResolvedValueOnce(sessionTier).mockResolvedValueOnce(refusedQuery));
  await runAdmitPath(U1_PATH, { crsAssertion: assertion }, declared.deps);
  const offer = identityDeclarationOffer(declared.harness.state, U1_HANDLE);
  expect(offer, "the offer").not.toBeNull();
  if (offer === null) return;
  const declaration = declarationOptions(offer, identity);
  await runAdmitPath(offer.path, declaration, declared.deps);
  expect(declared.harness.state.kind, "(i)").toBe("refused");
  if (declared.harness.state.kind === "refused") {
    expect(declared.harness.state.formFamily, "(i) family").toBe("identity");
    expect(declared.harness.state.options, "(i) options").toEqual({ crsAssertion: assertion, identity });
  }

  // (ii) a plain open of the same file from that admission holds `resume` and carries no declaration: no form.
  const plain = depsFor(vi.fn().mockResolvedValueOnce(sessionTier).mockResolvedValueOnce(refusedQuery));
  await runAdmitPath(U1_PATH, {}, plain.deps);
  const reopening = runAdmitPath(U1_PATH, {}, plain.deps);
  expect(plain.harness.state, "(ii) in flight").toMatchObject({ kind: "opening", resume: { kind: "admitted" } });
  await reopening;
  expect(plain.harness.state.kind, "(ii)").toBe("refused");
  if (plain.harness.state.kind === "refused") expect(plain.harness.state.formFamily, "(ii) family").toBeNull();

  // (iii) the same declaration run from idle: no admission is held, so no form.
  const fromIdle = depsFor(vi.fn().mockResolvedValueOnce(refusedQuery));
  await runAdmitPath(U1_PATH, declaration, fromIdle.deps);
  expect(fromIdle.harness.state.kind, "(iii)").toBe("refused");
  if (fromIdle.harness.state.kind === "refused") expect(fromIdle.harness.state.formFamily, "(iii) family").toBeNull();
});

// RECORDED MUTATIONS for "Q16": (a) in `runAdmitPath` (AdmissionPanel.tsx) free the key after a success only, not in a `finally`. Expected failure: the refusal frees nothing.
// (b) in `runAdmitPath` free the key when the call is dropped too. Expected failure: a dropped call frees.
describe("Q16 (AN-OPEN-OVER-CHANGES, sections 2.4 and 2.5): runAdmitPath's cancel key is its run: asked with it, and freed by it", () => {
  it("frees its key on success, on a refusal and on a throw, after the admission is applied; a dropped call frees nothing", async () => {
    const admit = vi
      .fn()
      .mockResolvedValueOnce({ kind: "admitted", admitted: admittedFixture() })
      .mockResolvedValueOnce({ kind: "refused", refusal: refusal("engine.query") })
      .mockRejectedValueOnce(new Error("untyped"));
    const { onAdmitted, deps } = depsFor(admit);
    const confirmOpen = vi.fn(async (_run: string) => true);
    const appliedAtFree: number[] = [];
    const releaseOpen = vi.fn((_run: string) => void appliedAtFree.push(onAdmitted.mock.calls.length));
    const all = { ...deps, confirmOpen, releaseOpen };

    await runAdmitPath("C:/f.parquet", {}, all);
    expect(confirmOpen.mock.calls, "asked with its own key").toEqual([["k1"]]);
    expect(releaseOpen.mock.calls, "freed on success").toEqual([["k1"]]);
    expect(appliedAtFree, "after the admission is applied").toEqual([1]);
    await runAdmitPath("C:/g.parquet", {}, all);
    expect(releaseOpen.mock.calls, "freed on a refusal").toEqual([["k1"], ["k2"]]);
    await expect(runAdmitPath("C:/h.parquet", {}, all)).rejects.toThrow("untyped");
    expect(releaseOpen.mock.calls, "freed on a throw").toEqual([["k1"], ["k2"], ["k3"]]);

    confirmOpen.mockResolvedValueOnce(false);
    await runAdmitPath("C:/i.parquet", {}, all);
    expect(releaseOpen, "a dropped call frees nothing").toHaveBeenCalledTimes(3);
    expect(admit).toHaveBeenCalledTimes(3);
  });
});
