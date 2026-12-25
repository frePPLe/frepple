<!--
  SPDX-FileCopyrightText: 2026 Frepple bv
  SPDX-License-Identifier: MIT
-->

<template>
  <div>
    <div v-if="loading" class="text-center mt-5">
      <div class="spinner-border" role="status" aria-hidden="true"></div>
    </div>
    <div v-else-if="error" class="alert alert-danger m-3" role="alert">
      {{ ttt('Failed to load this page.') }}
      <a
        href=""
        class="text-decoration-underline ms-2"
        @click.prevent="reload"
        >{{ ttt('Retry') }}</a
      >
    </div>
    <div v-else-if="embedSrc">
      <div v-if="frameFailed" class="alert alert-danger m-3" role="alert">
        {{ ttt('This page failed to load.') }}
        <a
          href=""
          class="text-decoration-underline ms-2"
          @click.prevent="retryFrame"
          >{{ ttt('Retry') }}</a
        >
      </div>
      <div class="legacy-page-wrapper">
        <iframe
          ref="frame"
          :src="embedSrc"
          class="legacy-page-frame"
          title="Detail"
          @load="onLoad"
        ></iframe>
      </div>
    </div>
  </div>
</template>

<script setup>
/*
 * Native SPA container for /detail/<app>/<model>/<id>/ URLs.
 *
 * The backend serves the SPA shell at the /detail/ URL itself; this view
 * resolves the active tab client-side from the report metadata:
 * - native report tabs redirect to their canonical SPA route (the owning
 *   app view provides the renderer/formatter/tree creators);
 * - anything else (admin edit/messages tabs, non-native reports) is
 *   embedded in this SPA page via an iframe, so navigation never leaves
 *   the shell and never 404s.
 */
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
  useSpaStore,
  useReportMeta,
  getBranding,
  resolveCanonicalTitle,
  ttt,
  setDocumentTitle,
} from '@spa';
import { routeUrl } from '@spa/router/routeTitle.js';
import {
  bindEmbeddedTabNavigation,
  getEmbeddedTitleParts,
  isLoginDocument,
  isPermissionDeniedDocument,
  isShellDocument,
  resolveEmbeddedTabTarget,
} from './useLegacyFrame.js';

const route = useRoute();
const router = useRouter();
const store = useSpaStore();

const pathRef = computed(() => route.fullPath);
const { meta, loading, error, htmlFallback, reload } = useReportMeta(
  store,
  pathRef,
);

const embedSrc = ref('');
const frame = ref(null);
// Shell-in-shell retries: one recovery reload, then an error box.
const shellReloads = ref(0);
const frameFailed = ref(false);
let settledFor = '';

function embeddedSrc(path) {
  const q = path.indexOf('?');
  const base = q >= 0 ? path.slice(0, q) : path;
  const params = new URLSearchParams(q >= 0 ? path.slice(q + 1) : '');
  params.set('_server', '1');
  params.set('_embedded', '1');
  const qs = params.toString();
  return base + (qs ? '?' + qs : '');
}

/** Resolve a tab URL to an in-shell SPA route, or null when it must embed. */
function spaTarget(url) {
  const target = resolveEmbeddedTabTarget(url, {
    router,
    prefix: store.prefix || '',
    allowLegacy: false,
  });
  if (!target || target === route.fullPath) return null;
  return target;
}

function settle() {
  if (loading.value || settledFor === route.fullPath) return;
  if (error.value) return;
  const m = meta.value;
  if (m) {
    // Prefer the active tab, then any tab with a native SPA route.
    const tabs = [...(m.tabs || [])].sort(
      (a, b) => (b.active ? 1 : 0) - (a.active ? 1 : 0),
    );
    for (const tab of tabs) {
      const target = spaTarget(tab.url);
      if (target) {
        settledFor = route.fullPath;
        router.replace(target);
        return;
      }
    }
    // A report without a native tab route: embed the classic page. The
    // crumb and tab title are set from the embedded page's heading once
    // the iframe loads (onLoad), so no title is pushed here.
    settledFor = route.fullPath;
    embedSrc.value = embeddedSrc(route.fullPath);
  } else if (htmlFallback.value) {
    // Admin tabs (edit/messages): embed the classic page in this SPA page.
    settledFor = route.fullPath;
    embedSrc.value = embeddedSrc(htmlFallback.value);
  }
}

watch([meta, htmlFallback, loading, error], settle, { immediate: true });
watch(
  () => route.fullPath,
  () => {
    settledFor = '';
    embedSrc.value = '';
    shellReloads.value = 0;
    frameFailed.value = false;
  },
);

function retryFrame() {
  frameFailed.value = false;
  shellReloads.value = 0;
  if (frame.value) frame.value.src = embedSrc.value;
}

function onLoad() {
  try {
    const doc = frame.value?.contentDocument;
    if (!doc) return;
    if (isShellDocument(doc)) {
      // Flags were lost and Django served the shell inside the frame.
      // Reload once with flags instead of nesting shells; a repeated
      // shell response shows an error instead of looping without bound.
      if (shellReloads.value < 1) {
        shellReloads.value += 1;
        if (frame.value) frame.value.src = embedSrc.value;
      } else {
        frameFailed.value = true;
      }
      return;
    }
    if (isLoginDocument(doc)) {
      router.replace(routeUrl('/data/login/', store.prefix));
      return;
    }
    if (isPermissionDeniedDocument(doc)) {
      router.replace(routeUrl('/permission-denied/', store.prefix));
      return;
    }
    // Keep embedded navigation inside the iframe (same as LegacyPageView).
    // Detail tab-bar links are the exception: they must navigate the outer
    // SPA shell, not the iframe. Report tabs open their native SPA route
    // (with graph and a single navbar); admin tabs open the embedded page.
    doc.querySelectorAll('a[href]').forEach((a) => {
      const href = a.getAttribute('href');
      if (
        !href ||
        ['#', 'javascript:', 'data:', 'vbscript:', 'mailto:'].some((prefix) =>
          href.startsWith(prefix),
        )
      )
        return;
      try {
        const url = new URL(href, doc.baseURI);
        if (url.origin !== window.location.origin) return;
        if (a.closest('#tabs')) {
          const clean = new URL(url);
          clean.searchParams.delete('_server');
          clean.searchParams.delete('_embedded');
          const target = spaTarget(clean.pathname + clean.search);
          if (target) {
            a.setAttribute('href', target);
          } else {
            a.setAttribute('href', clean.pathname + clean.search + clean.hash);
          }
          a.setAttribute('target', '_top');
          return;
        }
        if (!url.searchParams.has('_embedded'))
          url.searchParams.set('_embedded', '1');
        if (!url.searchParams.has('_server'))
          url.searchParams.set('_server', '1');
        a.setAttribute('href', url.pathname + url.search + url.hash);
      } catch {
        /* ignore */
      }
    });
    doc.querySelectorAll('form').forEach((form) => {
      try {
        const action = form.getAttribute('action') || doc.location.pathname;
        const url = new URL(action, doc.baseURI);
        if (url.origin !== window.location.origin) return;
        if (!url.searchParams.has('_embedded'))
          url.searchParams.set('_embedded', '1');
        if (!url.searchParams.has('_server'))
          url.searchParams.set('_server', '1');
        form.setAttribute('action', url.pathname + url.search + url.hash);
      } catch {
        /* ignore */
      }
    });
    shellReloads.value = 0;
    frameFailed.value = false;
    // Tab-bar clicks navigate the outer SPA router instead of reloading the
    // whole document; unresolvable links keep the target="_top" fallback.
    bindEmbeddedTabNavigation(doc, {
      router,
      prefix: store.prefix || '',
      allowLegacy: true,
    });
    // One canonical title derivation for the breadcrumb and browser tab.
    const parts = getEmbeddedTitleParts(doc, getBranding(store));
    const { mainTitle } = resolveCanonicalTitle(parts.title, parts.postTitle);
    if (mainTitle) {
      store.pushCrumb(mainTitle, route.fullPath);
      setDocumentTitle(mainTitle, store);
    }
  } catch {
    // Cross-origin or inaccessible frame; ignore.
  }
}
</script>
