// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { invoke } from "@tauri-apps/api/core";

import { recordNamed } from "../console/recorder";

/** The OS file picker. **Not SKP** -- `open_dataset` takes a path already chosen; how the caller
 * got one is UI, which docs/02 keeps out of the protocol. `null` means the operator cancelled.
 * NEXT-CUT.md P3 item B: name-only, pre-invoke; resolved post-invoke, rethrown unchanged. */
export async function pickFile(): Promise<string | null> {
  const entry = recordNamed("binding-command", "binding_pick_file");
  try {
    const result = await invoke<string | null>("binding_pick_file");
    entry.resolveOk();
    return result;
  } catch (e) {
    // S4 (reviewer gate, action-console P7 fixes): resolveThrew takes no message -- `e` is still
    // rethrown unchanged, so the caller has the real text; the console does not, and the session log has it only where a caller or a global handler writes it.
    entry.resolveThrew();
    throw e;
  }
}

/** The OS folder picker for the first save. **Not SKP**: `save_project` takes a folder already chosen. `null` means the operator cancelled.
 * B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md Amendment 18 item 1: recorded as `pickFile` is -- name-only, pre-invoke; resolved post-invoke, rethrown unchanged. */
export async function pickProjectFolder(): Promise<string | null> {
  const entry = recordNamed("binding-command", "binding_pick_project_folder");
  try {
    const result = await invoke<string | null>("binding_pick_project_folder");
    entry.resolveOk();
    return result;
  } catch (e) {
    entry.resolveThrew();
    throw e;
  }
}
