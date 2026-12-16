/*
 * Copyright (C) 2026 by frePPLe bv
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
 */

/*
 * In-place scenario switching shared by the navbar and breadcrumb bars.
 * Applies the prefetched per-scenario shell data, re-registers the route
 * table under the new prefix, then navigates to the scenario's last
 * breadcrumb (or its cockpit page when it has no trail yet) — no page
 * reload. Falls back to a full navigation when anything fails.
 */

import { syncScenarioRoutes } from './index.js';

export async function switchScenarioAndNavigate(router, store, dbName) {
  const fallbackPrefix = dbName === 'default' ? '' : `/${dbName}`;
  try {
    if (!dbName || !store) throw new Error('no scenario');
    const res = await store.switchScenario(dbName);
    if (!res) throw new Error('unknown scenario');
    await syncScenarioRoutes(router, store);
    await router.push(res.target);
    return res;
  } catch {
    window.location.href = `${fallbackPrefix}/`;
    return null;
  }
}
