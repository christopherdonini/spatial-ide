// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md section 4 and Amendments 4, 20 and 21: S-1 to S-3 and S-7 to S-10, the recovery offer's list and its two `admit`s over the mocked
 * client. The strings are asserted through `RecoveryOffer.tsx`'s own constants (each is the ruling's text under the P6 mark; the script that copied them compared the bytes).
 */

import { act, StrictMode } from "react";
import { createRoot, Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  list: null as null | (() => Promise<unknown>),
  recover: null as null | (() => Promise<unknown>),
  discard: null as null | (() => Promise<unknown>),
  describe: null as null | (() => Promise<unknown>),
  listed: [] as (string | null)[],
  recovers: [] as { record: string; dataset: string | null }[],
  discards: [] as string[],
  closes: [] as string[],
  logs: [] as { level: string; message: string }[],
}));

vi.mock("../skp/client", () => {
  class SkpCallError extends Error {
    readonly skpError: import("../skp/types").SkpError;
    constructor(skpError: import("../skp/types").SkpError) {
      super(skpError.message);
      this.skpError = skpError;
    }
  }
  return {
    SkpCallError,
    listRecoverable: async (dataset: string | null) => {
      mocks.listed.push(dataset);
      return mocks.list!();
    },
    recoverSession: async (record: string, _cancelKey: string, dataset: string | null) => {
      mocks.recovers.push({ record, dataset });
      return mocks.recover!();
    },
    discardRecoverable: async (record: string) => {
      mocks.discards.push(record);
      return mocks.discard!();
    },
    describe: async () => (mocks.describe === null ? { schema: [] } : mocks.describe()),
    closeDataset: async (dataset: string) => {
      mocks.closes.push(dataset);
      return { cancelled_streams: 0 };
    },
    cancel: async () => ({ state: "requested" }),
  };
});
vi.mock("../diagnostics/log", () => ({ logSessionEvent: (level: string, message: string) => mocks.logs.push({ level, message }) }));

import { CANCELLED_REFUSAL_CODE } from "../admission/AdmissionPanel";
import { SkpCallError } from "../skp/client";
import type { ListRecoverableResponse, RecoverableRecord, RecoverSessionResponse } from "../skp/types";
import RecoveryOffer, {
  admitRecovered,
  discardEntry,
  DISCARD_LABEL,
  DISCARDED_TEXT,
  ENTRY_TEXT,
  LATER_VERSION_TEXT,
  MORE_TEXT,
  NOT_FOUND_TEXT,
  OFFER_HEADING,
  RECOVER_LABEL,
  RECOVERED_TEXT,
  UNREADABLE_TEXT,
} from "./RecoveryOffer";
import { shownText } from "./shownText";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const UNSAVED = `unsaved-${"0".repeat(32)}`;
const OTHER = `unsaved-${"1".repeat(32)}`;
const AT = "2026-11-27T10:15:30.000Z";
const recordOf = (over: Partial<RecoverableRecord> = {}): RecoverableRecord => ({ record: UNSAVED, file_name: "parcels.parquet", last_step_at: AT, steps: 2, data: { state: "found" }, ...over });
const listing = (records: RecoverableRecord[], more = false): (() => Promise<ListRecoverableResponse>) => async () => ({ records, more });
const opened: RecoverSessionResponse = { dataset: "ds_1", opened: { session: "sr_1", check: { observed: [], admission: [] } }, steps: [{ action: "style.set", params: { property: "fillOpacity", value: 0.5 } }] };
const refusal = (code: string, message: string) => new SkpCallError({ code, message, fields: {} });
/** App's question before a Discard, answered yes at once. */
const yes = { ask: async () => true, drop: () => undefined };

describe("RecoveryOffer and its two admits (the recovery offer's Part 1)", () => {
  let container: HTMLDivElement;
  let root: Root;
  const recovered: unknown[][] = [];

  beforeEach(() => {
    Object.assign(mocks, { list: listing([]), recover: async () => opened, discard: async () => ({}), describe: null, listed: [], recovers: [], discards: [], closes: [], logs: [] });
    recovered.length = 0;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });
  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  const settle = () => act(async () => { for (let i = 0; i < 4; i += 1) await new Promise((resolve) => setTimeout(resolve, 0)); });
  const texts = (selector: string): string[] => [...container.querySelectorAll(selector)].map((el) => el.textContent ?? "");
  async function mount(formatTime?: (date: Date, options: Intl.DateTimeFormatOptions) => string, discardQuestion: { ask: () => Promise<boolean>; drop: () => void } = yes): Promise<void> {
    await act(async () => {
      root.render(<RecoveryOffer discardQuestion={discardQuestion} projectDataset={null} confirmOpen={async () => true} onRecovered={(...args) => void recovered.push(args)} openInFlight={false} onOpenInFlightChange={() => undefined} formatTime={formatTime} />);
    });
    await settle();
  }
  async function click(selector: string, index = 0): Promise<void> {
    const button = container.querySelectorAll<HTMLButtonElement>(selector)[index];
    if (button === undefined) throw new Error(`no element matches ${selector}`);
    await act(async () => button.click());
    await settle();
  }

  // RECORDED MUTATION for S-1: the entry's text is built without the time. Expected failure: the formatter is not called, and the text lacks it.
  it("the_offer_names_the_file_and_the_time", async () => {
    mocks.list = listing([recordOf()], true);
    const given: [Date, Intl.DateTimeFormatOptions][] = [];
    await mount((date, options) => (given.push([date, options]), "THE-TIME"));
    expect(mocks.listed, "the list at mount asks for no project's record").toEqual([null]);
    expect(given, "the instant is the last step's UTC at, and the options are the local date and time").toEqual([[new Date(AT), { dateStyle: "medium", timeStyle: "short" }]]);
    expect(texts(".recovery-heading")).toEqual([OFFER_HEADING]);
    expect(texts(".recovery-entry-text")).toEqual([ENTRY_TEXT.replace("{file}", "parcels.parquet").replace("{time}", "THE-TIME")]);
    expect(texts(".recovery-recover")).toEqual([RECOVER_LABEL]);
    expect(texts(".recovery-discard")).toEqual([DISCARD_LABEL]);
    expect(texts(".recovery-more")).toEqual([MORE_TEXT]);
  });

  // RECORDED MUTATION for "Q13": in `discard` (RecoveryOffer.tsx) do not answer the standing question. Expected failure: the Discard runs while the question of this list's Recover stands.
  it("Q13: a Discard in the list whose own Recover asked answers that question no first, then discards (W9)", async () => {
    mocks.list = listing([recordOf(), recordOf({ record: OTHER })]);
    const asked: string[] = [];
    const order: string[] = [];
    let answer: (go: boolean) => void = () => undefined;
    const confirmOpen = (run: string) => (asked.push(run), new Promise<boolean>((resolve) => (answer = resolve)));
    const dropOpen = (run: string) => (order.push(`no:${run}`), answer(false));
    mocks.discard = async () => (order.push("discard"), {});
    await act(async () => {
      root.render(<RecoveryOffer discardQuestion={yes} projectDataset={null} confirmOpen={confirmOpen} dropOpen={dropOpen} onRecovered={() => undefined} openInFlight={false} onOpenInFlightChange={() => undefined} />);
    });
    await settle();
    await click(".recovery-recover");
    expect(order, "the question stands").toEqual([]);
    await click(".recovery-discard", 1);
    expect(order).toEqual([`no:${asked[0]}`, "discard"]);
    expect(mocks.recovers, "nothing was recovered").toEqual([]);
    await click(".recovery-discard");
    expect(order, "with no question standing a Discard answers none").toEqual([`no:${asked[0]}`, "discard", "discard"]);
  });

  // RECORDED MUTATION for S-13: the offer returns null on an empty list whatever `more` says. Expected failure: no footer shows.
  it("an_empty_list_with_more_shows_the_footer", async () => {
    mocks.list = listing([], true);
    await mount();
    expect(container.querySelectorAll(".recovery-entry")).toHaveLength(0);
    expect(texts(".recovery-more")).toEqual([MORE_TEXT]);
  });

  // RECORDED MUTATION for S-2: Discard drops the entry without calling the client. Expected failure: no discard call.
  it("discard_calls_the_kernel_and_drops_the_entry", async () => {
    mocks.list = listing([recordOf(), recordOf({ record: OTHER })]);
    await mount();
    await click(".recovery-discard");
    expect(mocks.discards).toEqual([UNSAVED]);
    expect(container.querySelectorAll(".recovery-discard")).toHaveLength(1);
  });

  // RECORDED MUTATION for "T1": in `discard` (RecoveryOffer.tsx) do not await the ask (`void discardQuestion.ask(...)` with no early return). Expected failure: the kernel is called at the press.
  it("a_press_on_discard_calls_the_kernel_for_nothing_before_the_answer", async () => {
    for (const state of ["found", "not-found"] as const) {
      mocks.discards = [];
      mocks.list = listing([recordOf({ data: { state } })]);
      let answer: (go: boolean) => void = () => undefined;
      const ask = () => new Promise<boolean>((resolve) => (answer = resolve));
      await act(async () => root.render(null));
      await mount(undefined, { ask, drop: () => undefined });
      expect(container.querySelectorAll(".recovery-recover"), "with Recover, and Discard alone").toHaveLength(state === "found" ? 1 : 0);
      await click(".recovery-discard");
      expect([mocks.discards, mocks.recovers], "nothing before the answer").toEqual([[], []]);
      await act(async () => answer(false));
      await settle();
      expect([mocks.discards, container.querySelectorAll(".recovery-discard").length], "at no the entry is as it was").toEqual([[], 1]);
      await click(".recovery-discard");
      await act(async () => answer(true));
      await settle();
      expect(mocks.discards, "at yes").toEqual([UNSAVED]);
    }
  });

  // RECORDED MUTATION for S-3: Recover is shown for a `not-found` entry. Expected failure: a Recover control stands.
  it("a_not_found_entry_offers_discard_only", async () => {
    mocks.list = listing([recordOf({ data: { state: "not-found" } })]);
    await mount();
    expect(texts(".recovery-entry-text")).toEqual([NOT_FOUND_TEXT.replace("{file}", "parcels.parquet")]);
    expect(container.querySelectorAll(".recovery-recover")).toHaveLength(0);
    expect(container.querySelectorAll(".recovery-discard")).toHaveLength(1);
  });

  // RECORDED MUTATION for S-7: the entry keeps its buttons after a Recover that succeeded. Expected failure: two Discard controls stand.
  it("an_entry_leaves_the_list_once_recover_succeeds", async () => {
    mocks.list = listing([recordOf(), recordOf({ record: OTHER })]);
    await mount();
    await click(".recovery-recover");
    expect(mocks.recovers).toEqual([{ record: UNSAVED, dataset: null }]);
    expect(recovered).toHaveLength(1);
    expect(container.querySelectorAll(".recovery-discard")).toHaveLength(1);
  });

  const two = (more = false) => listing([recordOf(), recordOf({ record: OTHER })], more);
  const entries = (): HTMLLIElement[] => [...container.querySelectorAll<HTMLLIElement>(".recovery-entry")];
  const buttonCounts = (): number[] => entries().map((li) => li.querySelectorAll("button").length);

  // RECORDED MUTATION for U1: Discard takes the entry out of the list, as before. Expected failure: one entry stands, with its two buttons.
  it("a_discarded_entry_keeps_its_place_without_its_buttons_and_with_the_sentence", async () => {
    mocks.list = two();
    await mount();
    await click(".recovery-discard");
    expect(buttonCounts(), "both entries stand, the first with no button").toEqual([0, 2]);
    expect(entries()[0].querySelector(".recovery-answered")?.textContent).toBe(DISCARDED_TEXT);
    expect(texts(".recovery-answered")).toEqual([DISCARDED_TEXT]);
    expect(texts(".recovery-entry-text"), "each entry keeps its words").toHaveLength(2);
  });

  // RECORDED MUTATION for U2: Recover takes the entry out of the list. Expected failure: one entry stands, with its two buttons.
  it("a_recovered_entry_keeps_its_place_without_its_buttons_and_with_the_sentence", async () => {
    mocks.list = two();
    await mount();
    await click(".recovery-recover");
    expect(buttonCounts(), "both entries stand, the first with no button").toEqual([0, 2]);
    expect(entries()[0].querySelector(".recovery-answered")?.textContent).toBe(RECOVERED_TEXT);
    expect(texts(".recovery-answered")).toEqual([RECOVERED_TEXT]);
    expect(texts(".recovery-entry-text"), "each entry keeps its words").toHaveLength(2);
  });

  // RECORDED MUTATION for U3: the answered lines leave once the list holds no entry at all, answered ones counted. Expected failure: the offer stands.
  it("the_answered_lines_leave_with_the_last_entry_that_has_a_button", async () => {
    for (const more of [false, true]) {
      mocks.list = listing([recordOf(), recordOf({ record: OTHER, data: { state: "not-found" } })], more);
      await act(async () => root.render(null));
      await mount();
      await click(".recovery-recover");
      expect(buttonCounts(), "while one entry has a button, the answered line stands").toEqual([0, 1]);
      await click(".recovery-discard");
      expect(container.querySelectorAll(".recovery-entry, .recovery-answered"), "no line is left").toHaveLength(0);
      expect(texts(".recovery-heading, .recovery-more")).toEqual(more ? [OFFER_HEADING, MORE_TEXT] : []);
      expect(container.querySelector(".recovery-offer") === null).toBe(!more);
    }
  });

  // RECORDED MUTATION for U4: the entry is marked as answered whatever the reply is. Expected failure: the first entry has no button.
  it("a_refused_discard_and_a_refused_or_cancelled_recover_leave_the_entry_as_it_was", async () => {
    mocks.list = two();
    await mount();
    const unchanged = (after: string) => {
      expect(buttonCounts(), `both buttons stand after ${after}`).toEqual([2, 2]);
      expect(texts(".recovery-answered"), `no sentence after ${after}`).toEqual([]);
    };
    mocks.discard = async () => { throw refusal("skp.recoverable_record_unknown", "m"); };
    await click(".recovery-discard");
    expect(mocks.discards).toEqual([UNSAVED]);
    unchanged("a refused Discard");
    mocks.recover = async () => { throw refusal(CANCELLED_REFUSAL_CODE, "m"); };
    await click(".recovery-recover");
    expect(texts(".recovery-note")).toEqual(["Open cancelled"]);
    unchanged("a cancelled Recover");
    mocks.recover = async () => { throw refusal("skp.recoverable_record_locked", "m"); };
    await click(".recovery-recover");
    expect(mocks.recovers).toHaveLength(2);
    unchanged("a refused Recover");
  });

  // RECORDED MUTATION for U5: the height is read after the buttons have gone. Expected failure: the least height is the stand-in's 10px.
  it("an_answered_entry_keeps_at_least_the_height_it_had_at_the_press", async () => {
    mocks.list = listing([recordOf(), recordOf({ record: OTHER }), recordOf({ record: `unsaved-${"2".repeat(32)}` })]);
    await mount();
    // The stand-in for the layout, which jsdom does not have: an entry is this high while it has a button, and 10px after.
    const standIn = (li: HTMLLIElement, height: number): HTMLLIElement => {
      li.getBoundingClientRect = () => ({ height: li.querySelector("button") ? height : 10 }) as DOMRect;
      return li;
    };
    const [first, second] = [standIn(entries()[0], 84), standIn(entries()[1], 66)];
    await click(".recovery-discard");
    expect(first.style.minHeight, "after a Discard").toBe("84px");
    await click(".recovery-recover");
    expect(second.style.minHeight, "after a Recover").toBe("66px");
  });

  // RECORDED MUTATION for S-8: Recover is shown for a `cannot-be-offered` entry. Expected failure: a Recover control stands.
  it("a_cannot_be_offered_entry_offers_discard_only", async () => {
    mocks.list = listing([
      recordOf({ record: UNSAVED, file_name: null, last_step_at: null, steps: 0, data: { state: "cannot-be-offered", reason: "no-step" } }),
      recordOf({ record: OTHER, file_name: null, last_step_at: null, steps: 0, data: { state: "cannot-be-offered", reason: "later-version" } }),
    ]);
    await mount();
    expect(texts(".recovery-entry-text")).toEqual([UNREADABLE_TEXT, LATER_VERSION_TEXT]);
    expect(container.querySelectorAll(".recovery-recover")).toHaveLength(0);
    expect(container.querySelectorAll(".recovery-discard")).toHaveLength(2);
  });

  // RECORDED MUTATION for M-S9: Old the `recover-refused` line, New the same with `e.skpError` for `refusal`. Expected failure: S-9, at its first case's logs equality.
  // RECORDED MUTATION for M-S9-D: Old the `recover-describe-refused` line, New the same line with the level `recover-refused`. Expected failure: S-9, at its third case's logs equality.
  it("a_refused_recover_or_a_describe_refused_after_it_logs_one_line_with_its_code_and_bounded_message_and_a_success_logs_none", async () => {
    const message = `held \u202E ${"x".repeat(1100)}`;
    mocks.recover = async () => { throw refusal("skp.recoverable_record_locked", message); };
    expect((await admitRecovered(UNSAVED, "k", null)).kind).toBe("refused");
    expect(mocks.logs).toEqual([{ level: "recover-refused", message: `skp.recoverable_record_locked: ${shownText(message)}` }]);

    mocks.logs = [];
    mocks.recover = async () => opened;
    expect((await admitRecovered(UNSAVED, "k", null)).kind).not.toBe("refused");
    expect(mocks.logs).toEqual([]);

    mocks.describe = async () => { throw refusal("skp.unknown_dataset", message); };
    expect((await admitRecovered(UNSAVED, "k", null)).kind).toBe("refused");
    expect(mocks.closes, "describeOpened closed the open").toEqual(["ds_1"]);
    expect(mocks.logs).toEqual([{ level: "recover-describe-refused", message: `skp.unknown_dataset: ${shownText(message)}` }]);
  });

  // RECORDED MUTATION for S-10: Old the `discard-refused` line, New: the line removed. Expected failure: S-10, at its logs equality.
  it("a_refused_discard_logs_one_line_with_its_code_and_message_and_one_that_succeeds_logs_none", async () => {
    mocks.discard = async () => { throw refusal("skp.recoverable_record_unknown", "m"); };
    expect((await discardEntry(UNSAVED))?.code).toBe("skp.recoverable_record_unknown");
    expect(mocks.logs).toEqual([{ level: "discard-refused", message: "skp.recoverable_record_unknown: m" }]);

    mocks.logs = [];
    mocks.discard = async () => ({});
    expect(await discardEntry(UNSAVED)).toBeNull();
    expect(mocks.logs).toEqual([]);
  });

  // RECORDED MUTATION for M-S11: Old the `recover-list-refused` line, New: the line removed. Expected failure: S-11, at case 1's logs equality.
  it("a_refused_listing_logs_one_line_with_its_code_and_bounded_message_and_shows_no_offer_and_any_other_listing_logs_none", async () => {
    let n = 0;
    const listAs = async (projectDataset: string | null): Promise<void> => {
      Object.assign(mocks, { listed: [], logs: [] });
      n += 1;
      await act(async () => {
        root.render(<RecoveryOffer discardQuestion={yes} key={n} projectDataset={projectDataset} confirmOpen={async () => true} onRecovered={() => undefined} openInFlight={false} onOpenInFlightChange={() => undefined} />);
      });
      await settle();
    };
    const nothingShown = () => {
      expect(container.textContent, "no text").toBe("");
      expect(container.querySelector(".recovery-offer"), "no offer").toBeNull();
    };

    const message = `held ‮ ${"x".repeat(1100)}`;
    mocks.list = async () => { throw refusal("skp.session_history_unwritable", message); };
    await listAs(null);
    expect(mocks.listed, "case 1 asks at mount").toEqual([null]);
    expect(mocks.logs, "case 1's line").toEqual([{ level: "recover-list-refused", message: `skp.session_history_unwritable: ${shownText(message)}` }]);
    nothingShown();

    mocks.list = async () => { throw refusal("skp.unknown_dataset", "m"); };
    await listAs("ds_1");
    expect(mocks.listed, "case 2 asks at a project's open").toEqual(["ds_1"]);
    expect(mocks.logs, "case 2's line").toEqual([{ level: "recover-list-refused", message: "skp.unknown_dataset: m" }]);
    nothingShown();

    mocks.list = listing([recordOf()]);
    await listAs(null);
    expect(container.querySelectorAll(".recovery-entry"), "case 3 shows its entry").toHaveLength(1);
    expect(mocks.logs, "case 3 logs none").toEqual([]);

    mocks.list = async () => { throw new Error("the page cannot reach the host"); };
    await listAs(null);
    expect(mocks.logs, "case 4 logs none").toEqual([]);
    nothingShown();
  });

  // S-12a (Amendment 54 item 5, ADV-2026-12-01-09 item 5; restated by Amendment 61 item 3). RECORDED MUTATION for M-S12a: in the refused branch of the list's effect, the test `|| logged.current === projectDataset` removed. Expected failure: S-12a, at its logs equality (two lines).
  it("a_refused_listing_mounted_in_strict_mode_logs_one_line", async () => {
    mocks.list = async () => { throw refusal("skp.session_history_unwritable", "m"); };
    await act(async () => {
      root.render(
        <StrictMode>
          <RecoveryOffer discardQuestion={yes} projectDataset={null} confirmOpen={async () => true} onRecovered={() => undefined} openInFlight={false} onOpenInFlightChange={() => undefined} />
        </StrictMode>
      );
    });
    await settle();
    expect(mocks.listed, "strict mode runs the effect twice, so the list is asked for twice").toEqual([null, null]);
    expect(mocks.logs, "one refused list writes one line").toEqual([{ level: "recover-list-refused", message: "skp.session_history_unwritable: m" }]);
    expect(container.textContent, "no text").toBe("");
  });

  // S-12b (ADV-2026-12-01-17 item 6, Amendment 61 item 3). RECORDED MUTATION for M-S12b: the refused branch of the list's effect returns first when the offer is no longer mounted (`!current ||` added before the `instanceof` test). Expected failure: S-12b, at its logs equality (no line).
  it("an_offer_unmounted_before_its_list_is_refused_logs_one_line", async () => {
    let refuse: (e: unknown) => void = () => undefined;
    mocks.list = () => new Promise<ListRecoverableResponse>((_resolve, reject) => { refuse = reject; });
    await mount();
    expect(mocks.listed, "the list is asked for once and is not answered yet").toEqual([null]);
    await act(async () => root.render(null));
    expect(mocks.logs, "nothing is logged while the list is pending").toEqual([]);
    await act(async () => refuse(refusal("skp.session_history_unwritable", "m")));
    await settle();
    expect(mocks.logs, "one refused list writes one line, though its offer is gone").toEqual([{ level: "recover-list-refused", message: "skp.session_history_unwritable: m" }]);
  });
});
