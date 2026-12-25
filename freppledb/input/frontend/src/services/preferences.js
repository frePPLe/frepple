/*
 * SPDX-FileCopyrightText: 2026 Frepple bv
 * SPDX-License-Identifier: MIT
 */

/*
 * Reads and writes the report's preference document.
 *
 * The app never touches `window.preferences` itself: it asks the service, which
 * lives in common/static/common/src/preferencesService.js and is only loaded by
 * the reports that use it. Requests are done with CustomEvents, which
 * dispatch synchronously - so a read gets its answer back on the detail object
 * it passed in, with no promise and no callback.
 */

import { applyPreferencesResponse, useSpaStore } from '@spa';

/* Read one preference, or `fallback` when the report has never stored it. */
export function getPreference(key, fallback) {
  const detail = { key, fallback };
  document.dispatchEvent(new CustomEvent('preferences:get', { detail }));
  return detail.value;
}

export function setPreferences(patch) {
  document.dispatchEvent(
    new CustomEvent('preferences:set', { detail: { patch } }),
  );
}

/*
 * Refresh the cached preference document from a data-response envelope.
 *
 * Grid/pivot data responses (?format=json) embed the fresh server-side
 * document, and so do kanban/calendar ones (they share the same
 * _generate_json_data). FreppleGrid/FrepplePivotGrid write it back on every
 * load; kanban/calendar boards must do the same, otherwise a favorite
 * changed in another screen or tab stays stale here until the screen is
 * re-set-up. Mirrors the grid write-back (store + published globals +
 * menu sync); no-ops on payloads without an envelope.
 */
export function refreshFromDataResponse(data, reportKey) {
  if (!data || typeof data !== 'object') return;
  try {
    if ((data.preferences || data.preferences_version) && reportKey) {
      applyPreferencesResponse(
        useSpaStore(),
        reportKey,
        data.preferences,
        data.preferences_version,
      );
    }
  } catch {
    /* best effort: a stale cache is never fatal */
  }
  try {
    const store = useSpaStore();
    if (store.syncMenu) store.syncMenu(data);
  } catch {
    /* best effort */
  }
}
