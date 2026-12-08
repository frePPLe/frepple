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

import { createApp } from 'vue';
import { createPinia } from 'pinia';

import App from './App.vue';
import { createSpaRouter } from './router';
import { useSpaStore } from './stores/spaStore';
import { onJsonResponse } from './api/client';
import { installRequestRewriter } from './interceptRequests';
import { tooltip } from '@common/directives/tooltip.js';
import { t, capfirst } from './i18n';
import './assets/spa.css';

installRequestRewriter();

const app = createApp(App);
app.directive('tooltip', tooltip);
const pinia = createPinia();
app.use(pinia);

const spa = useSpaStore();
spa.seedFromWindow(window.__SPA__);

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
      if (host)
        host.innerHTML =
          '<div class="alert alert-danger m-3">' +
          t('This report failed to load.') +
          '</div>';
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
      // Keep the breadcrumb trail in sync with navigation, matching the legacy
      // server-rendered crumbs tag: dedup by title, move to end, cap at MAX_CRUMBS,
      // never add home, and never clear the trail when visiting home.
      router.afterEach((to) => {
        if (to.meta?.public || to.meta?.reportKey) return;
        if (to.name === 'cockpit' || to.path === '/') return;
        if (to.meta?.crumb) {
          spa.pushCrumb(capfirst(t(to.meta.crumb)), to.fullPath);
        }
      });
      app.use(router);
      router
        .isReady()
        .then(() => app.mount('#spa-app'))
        .catch((e) => console.error('router ready failed', e));
    })
    .catch((e) => console.error('createSpaRouter failed', e));
}

start();
