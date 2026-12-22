/*
 * SPDX-FileCopyrightText: 2026 frePPLe bv
 * SPDX-License-Identifier: MIT
 */

/*
 * In-place scenario switching shared by the navbar and breadcrumb bars.
 * Applies the prefetched per-scenario shell data, re-registers the route
 * table under the new prefix, then navigates to the current page in the
 * target scenario — no page reload. Falls back to a full navigation when
 * anything fails.
 */

import { syncScenarioRoutes } from './index.js';

export async function switchScenarioAndNavigate(router, store, dbName) {
  const fallbackPrefix = dbName === 'default' ? '' : `/${dbName}`;
  try {
    if (!dbName || !store) throw new Error('no scenario');
    const res = await store.switchScenario(
      dbName,
      router.currentRoute.value.fullPath,
    );
    if (!res) throw new Error('unknown scenario');
    await syncScenarioRoutes(router, store);
    await router.push(res.target);
    return res;
  } catch {
    window.location.href = `${fallbackPrefix}/`;
    return null;
  }
}
