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
 * Shared plumbing for the SPA report screens.
 *
 * A route is declared for one specific kind of report. This composable
 * resolves the report metadata of the current route and reports back
 * whether the URL really serves that kind of report: when the backend
 * answers with another kind of report, or with a page that is not a report
 * at all, the URL does not exist in the SPA and the screen shows a 404.
 *
 * The preferences of the report are a document of their own. The server
 * rendered pages publish them as window.preferences, the SPA fetches them
 * from the settings endpoint - in parallel with the metadata - so that both
 * documents can be refreshed independently.
 */

import { computed, ref, shallowRef, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useSpaStore } from '../stores/spaStore';
import { setDocumentTitle } from '../title';
import { i18nVersion } from '../i18n';
import { resolveRouteTitle } from '../router/routeTitle';
import {
  useReportMeta,
  getEmbeddedBootstrap,
  consumeEmbeddedBootstrap,
} from './useReportMeta';

/**
 * The preference document of a report.
 *
 * Resolved without any request: the store holds every document (preloaded
 * at boot and refreshed from every data response), with the server-rendered
 * embedded bootstrap as fallback. A missing document simply means "no saved
 * preferences", so an empty document is returned in that case. The
 * /settings/ endpoint stays for writes only.
 */
export async function fetchReportPreferences(store, reportKey) {
  if (!reportKey) return {};
  // Check the store cache (populated from the bootstrap and refreshed from
  // every data response) first.
  if (store && store.preferences && store.preferences[reportKey]) {
    return store.preferences[reportKey];
  }
  // Check the embedded bootstrap (initial page load) next. It carries this
  // report's document directly, not keyed by report.
  try {
    const embedded = getEmbeddedBootstrap();
    if (
      embedded &&
      embedded.preferences &&
      typeof embedded.preferences === 'object'
    ) {
      return embedded.preferences;
    }
  } catch {
    // ignore
  }
  return {};
}

export function useReportScreen(expectedTypes) {
  const route = useRoute();
  const store = useSpaStore();
  const pathRef = computed(() => route.fullPath);
  const {
    meta: reportMeta,
    loading,
    error,
    htmlFallback,
    reload,
  } = useReportMeta(store, pathRef);

  // The preference document of the report, keyed by the report key that the
  // route declares. It is a plain document: it is published as a global and
  // shared with the legacy preference services, so it is not made reactive.
  const preferences = shallowRef(null);
  const preferencesLoading = ref(false);

  async function fetchPreferences() {
    const reportKey = route.meta.reportKey;
    if (!reportKey) {
      preferences.value = null;
      return;
    }
    // Read embedded bootstrap lazily.
    const embeddedBootstrap = getEmbeddedBootstrap();
    if (
      embeddedBootstrap &&
      Object.prototype.hasOwnProperty.call(embeddedBootstrap, 'preferences')
    ) {
      preferences.value = embeddedBootstrap.preferences || {};
      if (embeddedBootstrap.preferences_version && store) {
        if (typeof store.setPreferenceVersion === 'function') {
          store.setPreferenceVersion(
            reportKey,
            embeddedBootstrap.preferences_version,
          );
        } else {
          store.preferenceVersions = {
            ...(store.preferenceVersions || {}),
            [reportKey]: embeddedBootstrap.preferences_version,
          };
        }
      }
      preferencesLoading.value = false;
      try {
        consumeEmbeddedBootstrap();
      } catch {
        // ignore
      }
      return;
    }
    preferencesLoading.value = true;
    try {
      preferences.value = await fetchReportPreferences(store, reportKey);
    } finally {
      preferencesLoading.value = false;
    }
  }

  watch(pathRef, fetchPreferences, { immediate: true });

  // Route paths are registered with the scenario prefix baked in, so
  // route.path already is the absolute backend path (origin) for data
  // and meta requests; apiFetch must not prepend the prefix a second time.
  const origin = computed(() => route.path);
  const search = computed(() => route.fullPath.slice(route.path.length));

  // The metadata with the preferences of the user merged in, the shape the
  // report screens consume.
  const meta = computed(() => {
    const value = reportMeta.value;
    if (!value) return null;
    // Wait for the preferences: the screens publish them as globals.
    if (preferencesLoading.value) return null;
    const prefs = preferences.value || {};
    return { ...value, preferences: prefs, favorites: prefs.favorites || {} };
  });

  const isNotFound = computed(
    () =>
      !!htmlFallback.value ||
      (!!meta.value && !expectedTypes.includes(meta.value.report_type)),
  );

  // Route-level title (alongside reportKey): a function receiving the
  // static literal declared in the route. It wins over backend meta so the
  // header, breadcrumb and tab title stay consistent. Null when the route
  // declares no title: callers fall back to backend meta.
  const routeTitle = computed(() => {
    // Re-resolve after a language change so ttt() calls inside the route
    // title function re-render in place.
    void i18nVersion.value;
    return resolveRouteTitle(
      route,
      reportMeta.value ? reportMeta.value.title : null,
      store,
    );
  });
  const displayTitle = computed(
    () =>
      routeTitle.value ??
      (reportMeta.value ? reportMeta.value.title : null) ??
      null,
  );
  const hasRouteTitle = computed(() => routeTitle.value != null);

  // The title of the report is only known once the metadata is loaded,
  // unless the route declares its own title function (resolvable from
  // params/query alone). Immediate: on a fresh mount with a warm store
  // cache, fetchMeta resolves synchronously during setup (before this
  // watcher is registered), so without immediate the null->meta transition
  // is missed entirely: no crumb push, no document.title, and the history
  // entry keeps the previous page's title. The guard no-ops on the initial
  // null for cold/async loads.
  watch(
    [displayTitle, () => route.fullPath],
    ([title]) => {
      if (title) {
        store.pushCrumb(title, route.fullPath);
        setDocumentTitle(title, store);
      }
    },
    { immediate: true },
  );

  return {
    meta,
    loading,
    error,
    isNotFound,
    reload,
    origin,
    search,
    route,
    title: displayTitle,
    hasRouteTitle,
  };
}
