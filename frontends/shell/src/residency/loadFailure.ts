// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * What the app says of a load of the map that started and then stopped with a failure
 * (`governance/forms/frontends/A-FAILED-LOAD-SAYS-ITS-CAUSE-FULL-PREREGISTRATION.md`, sections 2.2 and 2.5). Pure.
 */

import type { FormattedRefusal } from "../admission/formatRefusal";
import { shownRefusal } from "../project/shownText";
import { formatTerminalRefusal } from "../streaming/formatTerminalRefusal";
import { isSessionEndedTerminal } from "../streaming/liveTicketSet";
import type { Terminal, TerminalKind } from "../streaming/transport";

/** The kinds of end that are a failure of a load, as a positive list: a kind added later is not reported until it is named here. */
const FAILED_KINDS: readonly TerminalKind[] = ["ProducerFailed", "TransportFailed", "DecodeFailed", "SinkPoisoned"];
/** The engine's code for a stream the kernel stopped: not a failure. */
const CANCELLED_CODE = "engine.cancelled";
/** The two codes for which the same row stops any load that reads it (section 2.5). */
const ROW_CODES: readonly string[] = ["engine.wkb", "engine.feature_too_large"];

/** The advisor's fenced words, ADV-2026-12-24-53 item 2: 184 bytes, sha256 2086e0790fea1c2611b29d10348e2cd4372595a8dd70aa84a3c7ac8a026a2723. */
const LF1 = "A load of the map’s data stopped, because a row it read cannot be loaded. Any load that reads this row stops in the same way. A filter that leaves this row out can let the rest load.";
/** The advisor's fenced words, ADV-2026-12-24-53 item 2: 91 bytes, sha256 9296763c7a2b94ca5efd9dcada8e7d3c1c3e7396a3bfdf7a00ec14b2672d439b. */
const LF2 = "A load of the map’s data stopped. The app could not tell whether trying again would help.";

/**
 * The cause of a load that stopped, as the engine sent it (code, then message), with hidden characters replaced and a long text cut (`shownRefusal`); `null` for an end that is no failure of a load:
 * a clean or cancelled end, a stream the kernel stopped, the end of the session (told by its own block), and a kind outside the list.
 */
export function reportableLoadFailure(terminal: Terminal): FormattedRefusal | null {
  if (!FAILED_KINDS.includes(terminal.kind) || isSessionEndedTerminal(terminal)) return null;
  const refusal = shownRefusal(formatTerminalRefusal(terminal.detail));
  return refusal.code === CANCELLED_CODE ? null : refusal;
}

/** The words above the code and the message: LF-1 where the row is the cause and a new load that reads it stops the same way, LF-2 for every other code. */
export function loadFailureLead(code: string): string {
  return ROW_CODES.includes(code) ? LF1 : LF2;
}
