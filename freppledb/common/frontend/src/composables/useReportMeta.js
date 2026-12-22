/*
 * SPDX-FileCopyrightText: 2026 frePPLe bv
 * SPDX-License-Identifier: MIT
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

function readReportKey(source) {
  if (!source) return null;
  try {
    if (typeof source === 'function') return source();
    if (typeof source === 'string') return source;
    if (typeof source === 'object' && 'value' in source) return source.value;
  } catch {
    /* ignore */
  }
  return null;
}

/** Static report metadata prefetched for the current scenario. */
function staticReportMeta(store, reportKeySource) {
  const reportKey = readReportKey(reportKeySource);
  if (!reportKey || !store) return null;
  try {
    if (typeof store.getStaticReportMeta === 'function')
      return store.getStaticReportMeta(reportKey);
    const catalog = store.reportCatalog || {};
    return catalog[reportKey] || null;
  } catch {
    return null;
  }
}

/** Overlay route-specific metadata on the static report base. */
function mergeMeta(staticMeta, meta) {
  if (!meta || !staticMeta) return meta;
  return { ...staticMeta, ...meta };
}

export function useReportMeta(store, pathRef, reportKeySource = null) {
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
    const staticMeta = staticReportMeta(store, reportKeySource);
    // Read embedded bootstrap lazily — DOM may not have been ready at setup.
    const bootstrap = getEmbeddedBootstrap();
    if (bootstrap && bootstrap.meta) {
      const value = mergeMeta(staticMeta, bootstrap.meta);
      meta.value = value;
      try {
        store.setReportMeta(key, value);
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
        meta.value = mergeMeta(staticMeta, cached);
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
      const value = mergeMeta(staticMeta, data);
      meta.value = value;
      try {
        store.setReportMeta(key, value);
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
