/*
 * SPDX-FileCopyrightText: 2026 Frepple bv
 * SPDX-License-Identifier: MIT
 */

import { createApp, watch } from 'vue';
import { createPinia } from 'pinia';

import App from './App.vue';
import { createSpaRouter, installScenarioPopstateSync } from './router';
import { useSpaStore } from './stores/spaStore';
import { onJsonResponse } from './api/client';
import { installRequestRewriter } from './interceptRequests';
import { readSpaBootstrap } from './bootstrap';
import { tooltip } from '@common/directives/tooltip.js';
import { ttt, i18nVersion } from './i18n';
import { i18n } from './common/vueI18n.js';
import { resolveCanonicalTitle, setDocumentTitle } from './title';

installRequestRewriter();

const app = createApp(App);
app.directive('tooltip', tooltip);
// Installed once for the whole shell: in-shell components (e.g. the reused
// input widgets) call useI18n(), which needs the plugin before they mount.
app.use(i18n);
const pinia = createPinia();
app.use(pinia);

const spa = useSpaStore();
spa.seedFromBootstrap(readSpaBootstrap());

// Keep the navbar in sync with data responses: the backend attaches a fresh
// menu (and spa apps) whenever our version is stale, so every navigation
// that fetches data can also update the menu — no extra requests, no polling.
onJsonResponse((payload, store) => {
  const target = store || spa;
  if (target && typeof target.syncMenu === 'function') target.syncMenu(payload);
});

// Load the bootstrap payload before mounting so the router base, theme and
// menu are known. A failure still mounts the app: the login redirect (401)
// or an error banner is handled by the client wrapper.
async function start() {
  // The shell is never legitimately embedded: embedded responses are always
  // classic HTML (see the backend _embedded handling). Refuse to boot inside
  // an iframe so a missing or failed app entry degrades to a single error
  // box instead of nesting shells without bound, each level adding a navbar.
  try {
    if (window.self !== window.top) {
      const host = document.getElementById('spa-app');
      if (host) {
        const alert = document.createElement('div');
        alert.className = 'alert alert-danger m-3';
        alert.textContent = ttt('This report failed to load.');
        host.replaceChildren(alert);
      }
      return;
    }
  } catch {
    /* incomparable windows: fall through and boot normally */
  }
  try {
    await spa.load();
  } catch (error) {
    console.error('SPA bootstrap failed', error);
  }

  createSpaRouter(spa)
    .then((router) => {
      installScenarioPopstateSync(spa);

      // Resolve the synchronous (static) title for a route, mirroring the
      // legacy "<title> - branding" format. Returns undefined when the
      // title is only known asynchronously (report/detail/legacy pages).
      // Cockpit/home and public routes are branding-only, like the legacy
      // index.html override.
      function staticTitleFor(to) {
        if (!to) return null;
        if (to.meta?.public) return null;
        if (
          to.name === 'cockpit' ||
          to.path === '/' ||
          (spa.prefix && to.path === `${spa.prefix}/`)
        )
          return null;
        if (to.meta?.crumb) return ttt(to.meta.crumb);
        return undefined;
      }

      // Apply the title for routes whose title is known synchronously.
      // Must only run after the navigation is confirmed (afterEach): any
      // write before pushState would rewrite the previous history entry's
      // label to the new page's title (or branding), which is exactly the
      // "every Back entry reads Frepple" symptom. Async pages deliberately
      // do nothing here; their meta/iframe watcher sets the title once it
      // arrives, while the new entry is current.
      function applyStaticTitle(to) {
        const raw = staticTitleFor(to);
        if (raw === undefined) return;
        const { mainTitle } = resolveCanonicalTitle(raw);
        setDocumentTitle(mainTitle, spa);
      }
      // Keep the breadcrumb trail in sync with navigation, matching the legacy
      // server-rendered crumbs tag: dedup by title, move to end, cap at MAX_CRUMBS,
      // never add home, and never clear the trail when visiting home.
      const homePath = () => `${spa.prefix || ''}/`;
      router.afterEach((to) => {
        if (
          to.meta?.public ||
          to.name === 'cockpit' ||
          to.path === '/' ||
          to.path === homePath()
        ) {
          setDocumentTitle(null, spa);
          return;
        }
        if (to.meta?.reportKey) return;
        if (to.meta?.crumb) {
          const { mainTitle } = resolveCanonicalTitle(ttt(to.meta.crumb));
          spa.pushCrumb(mainTitle, to.fullPath);
          setDocumentTitle(mainTitle, spa);
        }
      });
      // Static titles are translated: re-apply after a language change
      // (reloadCatalog bumps i18nVersion and re-renders labels in place).
      // This runs against the current entry, so it is history-safe.
      watch(i18nVersion, () => {
        try {
          const current = router.currentRoute?.value;
          if (!current) return;
          applyStaticTitle(current);
        } catch {
          /* ignore: title is best-effort */
        }
      });
      app.use(router);
      router
        .isReady()
        .then(() => {
          // Cover the initial load in case afterEach did not run for it:
          // static titles apply immediately, async ones resolve through
          // the report/iframe watchers (including the embedded bootstrap).
          try {
            applyStaticTitle(router.currentRoute?.value);
          } catch {
            /* ignore: title is best-effort */
          }
          return app.mount('#spa-app');
        })
        .catch((e) => console.error('router ready failed', e));
    })
    .catch((e) => console.error('createSpaRouter failed', e));
}

start();
