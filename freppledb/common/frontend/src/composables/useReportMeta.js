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

import { ref, watch } from 'vue';
import { apiFetch } from '../api/client';

let embeddedBootstrap = null;
let embeddedConsumed = false;

function getEmbeddedBootstrap() {
  if (embeddedConsumed) return null;
  if (embeddedBootstrap !== null) return embeddedBootstrap;
  if (typeof document === 'undefined') return null;
  const el = document.getElementById('frepple-report-bootstrap');
  if (!el) {
    // Don't cache failure — DOM may not be ready yet; retry later.
    return null;
  }
  try {
    const text = el.textContent || el.innerText || '';
    if (!text) {
      return null;
    }
    embeddedBootstrap = JSON.parse(text);
    return embeddedBootstrap;
  } catch {
    return null;
  }
}

function consumeEmbeddedBootstrap() {
  if (embeddedConsumed) return;
  if (typeof document === 'undefined') return;
  const el = document.getElementById('frepple-report-bootstrap');
  if (el) {
    try {
      el.remove();
    } catch {
      // ignore
    }
  }
  embeddedConsumed = true;
  embeddedBootstrap = null;
}

export function useReportMeta(store, pathRef) {
  const meta = ref(null);
  const loading = ref(false);
  const error = ref(null);
  const htmlFallback = ref(null);
  // Monotonic token: rapid navigations (e.g. table->graph->table) must not
  // apply an outdated response after a newer one.
  let requestId = 0;

  // The key is the full route path (including query): route paths are
  // registered with the scenario prefix baked in, so the key is already
  // scenario-specific. Parameters such as ?mode= or ?buckets= change the
  // metadata (colmodel, buckets, renderer mode), so a path-only key would
  // serve stale meta after e.g. a mode switch. Data responses write back
  // under the same key (props.origin + props.search), so queried meta
  // never poisons the bare route's cache entry.
  function cacheKey(p) {
    return p || '';
  }

  async function fetchMeta() {
    const routePath = pathRef.value;
    const key = cacheKey(routePath);
    const mine = ++requestId;
    if (!routePath || routePath === '/') {
      htmlFallback.value = routePath || '/';
      return;
    }
    loading.value = true;
    error.value = null;
    htmlFallback.value = null;
    meta.value = null;
    // Read embedded bootstrap lazily — DOM may not have been ready at setup.
    const bootstrap = getEmbeddedBootstrap();
    if (bootstrap && bootstrap.meta) {
      meta.value = bootstrap.meta;
      try {
        store.setReportMeta(key, bootstrap.meta);
      } catch {
        /* ignore */
      }
      loading.value = false;
      return;
    }
    // Check store cache (populated from previous data responses).
    try {
      const cached = store.getReportMeta
        ? store.getReportMeta(key)
        : (store.reportMeta || {})[key];
      if (cached) {
        meta.value = cached;
        loading.value = false;
        return;
      }
    } catch {
      /* ignore */
    }
    const sep = routePath.includes('?') ? '&' : '?';
    try {
      const data = await apiFetch(routePath + sep + 'format=meta', {}, store);
      if (mine !== requestId) return;
      if (typeof data === 'string') {
        htmlFallback.value = routePath;
        return;
      }
      meta.value = data;
      try {
        store.setReportMeta(key, data);
      } catch {
        /* ignore */
      }
    } catch (err) {
      if (mine !== requestId) return;
      if (err && err.status === 404) {
        htmlFallback.value = routePath;
      } else {
        error.value = err;
      }
    } finally {
      if (mine === requestId) loading.value = false;
    }
  }

  watch(pathRef, fetchMeta, { immediate: true });

  return { meta, loading, error, htmlFallback, reload: fetchMeta };
}

export { getEmbeddedBootstrap, consumeEmbeddedBootstrap };
