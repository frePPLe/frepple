<!--
  Copyright (C) 2026 by frePPLe bv

  Permission is hereby granted, free of charge, to any person obtaining
  a copy of this software and associated documentation files (the
  "Software"), to deal in the Software without restriction, including
  without limitation the rights to use, copy, modify, merge, publish,
  distribute, sublicense, and/or sell copies of the Software, and to
  permit persons to whom the Software is furnished to do so, subject to
  the following conditions:

  The above copyright notice and this permission notice shall be
  included in all copies or substantial portions of the Software.

  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
  EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
  MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
  NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
  LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
  OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
  WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
-->

<template>
  <div>
    <div class="row mt-3">
      <div class="col">
        <h1>
          {{ capfirst(title) }}&nbsp;&nbsp;<small>{{
            capfirst(edition)
          }}</small>
        </h1>
      </div>
      <div class="col-auto d-flex ms-auto align-items-center">
        <h1>
          <a
            href="/static/doc/user-interface/getting-around/apps.html"
            target="_blank"
            v-tooltip="capfirst(ttt('help'))"
          >
            <span class="fa fa-question"></span>
          </a>
        </h1>
      </div>
    </div>

    <div class="row mb-2">
      <div class="col">
        {{
          ttt('From this screen you can install and uninstall extension apps.')
        }}<br />
        {{
          ttt(
            'Extensions can be provided by the frepple team, the frepple user community or developed by yourself.',
          )
        }}
      </div>
    </div>

    <div v-if="actionError" class="row mb-2">
      <div class="col">
        <div class="alert alert-danger mb-0" role="alert">
          {{ actionError }}
        </div>
      </div>
    </div>

    <div class="row mb-2">
      <div class="col">
        <h1>{{ capfirst(ttt('installed apps')) }}</h1>
      </div>
    </div>
    <div
      class="row mb-3 row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 row-cols-xxl-5 g-4"
      id="installedapps"
    >
      <app-card
        v-for="app in installedApps"
        :key="app.name"
        :app="app"
        action="uninstall"
        :superuser="superuser"
        :busy="busyApp === app.name"
        @run="updateApp"
      />
    </div>

    <div class="row mb-2">
      <div class="col">
        <h1>{{ capfirst(ttt('optional extra apps')) }}</h1>
      </div>
    </div>
    <div
      class="row mb-2 row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 row-cols-xxl-5 g-4"
      id="installableapps"
    >
      <app-card
        v-for="app in installableApps"
        :key="app.name"
        :app="app"
        action="install"
        :superuser="superuser"
        :busy="busyApp === app.name"
        @run="updateApp"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useSpaStore } from '@spa';
import { routeUrl } from '@spa/router/routeTitle.js';
import { apiFetch, apiGet } from '@spa';
import { t as ttt, capfirst } from '@spa';
import AppCard from '../../../components/AppCard.vue';
import { loadAppRoutes } from '../../../router/apps.js';

const store = useSpaStore();
const router = useRouter();
const route = useRoute();
const title = ref('apps');
const edition = ref('');
const apps = ref([]);
const superuser = ref(false);
const busyApp = ref(null);
const actionError = ref('');

const installedApps = computed(() => apps.value.filter((a) => a.installed));
const installableApps = computed(() => apps.value.filter((a) => !a.installed));

// Whether an installable app ships an SPA frontend (a dynamically imported
// main.js entry). Other extension apps only affect the navbar menu, never the
// route table. The server reports this per app (has_spa in build_app_list),
// so common never names individual apps.
function appHasSpaFrontend(app) {
  return !!app && app.has_spa === true;
}

function spaLabel(appName) {
  return String(appName || '')
    .split('.')
    .pop();
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Retry an async probe until it returns truthy. Backend WSGI reloads and
// migrations can make requests fail transiently (502/404); those are
// swallowed and retried until the timeout expires.
//
// A probe that neither resolves nor rejects (e.g. a request sent into a
// restarting backend) must not wedge the loop: every attempt is bounded and
// its fetch aborted, turning a hung request into a normal retry.
// The poll state machine: stage 1 needs two consecutive confirmations (a
// worker that has not reloaded yet can still serve the old state once),
// and the catch block deliberately does NOT refetch (a stale worker would
// regress the confirmed UI state).
async function pollUntil(
  probe,
  { timeout = 120000, interval = 1500, attemptTimeout = 20000 } = {},
) {
  const deadline = Date.now() + timeout;
  let lastError = null;
  for (;;) {
    const ctrl =
      typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer =
      ctrl && attemptTimeout > 0
        ? setTimeout(() => ctrl.abort(), attemptTimeout)
        : null;
    try {
      const result = await probe(ctrl ? ctrl.signal : undefined);
      if (result) return result;
    } catch (e) {
      lastError = e;
    } finally {
      if (timer) clearTimeout(timer);
    }
    if (Date.now() >= deadline) {
      throw lastError || new Error('Timed out waiting for the server');
    }
    await sleep(interval);
  }
}

async function load() {
  try {
    const data = await apiGet('/spa/api/apps/', store);
    title.value = data.title || 'apps';
    edition.value = data.edition || '';
    apps.value = data.apps || [];
    superuser.value = !!data.superuser;
  } catch {
    /* best-effort */
  }
}

async function addAppRoutes(label) {
  const entry = (store.spaApps || []).find((a) => a.label === label);
  if (!entry || !entry.entry) return;
  const existing = new Set(router.getRoutes().map((r) => r.name));
  const debug = !!(store.ui && (store.ui.debug || store.ui.debug_js));
  const newRoutes = await loadAppRoutes([entry], { debug });
  for (const r of newRoutes) {
    if (r.name && existing.has(r.name)) continue;
    router.addRoute(r);
  }
}

function removeAppRoutes(label) {
  for (const r of router.getRoutes()) {
    if (r.meta && r.meta.app === label && r.name) {
      try {
        router.removeRoute(r.name);
      } catch {
        /* already gone */
      }
    }
  }
}

async function updateApp(app, action) {
  if (busyApp.value) return;
  busyApp.value = app.name;
  actionError.value = '';
  const wantInstalled = action === 'install';
  const label = spaLabel(app.name);
  const hasSpaFrontend = appHasSpaFrontend(app);
  try {
    await apiFetch(
      '/apps/',
      { method: 'POST', body: JSON.stringify({ app: app.name, action }) },
      store,
    );
    // The POST returns just as the backend starts its reload, so polling
    // immediately would hit the dead window on purpose. Give the server a
    // head start before the first probe.
    await sleep(4000);
    // Stage 1: wait until the apps endpoint reflects the change. This
    // survives the transient failures of the backend reload/migrate.
    // Two consecutive confirmations are required: a worker that has not
    // reloaded yet can still serve the old state once.
    let confirmed = 0;
    const data = await pollUntil(async (signal) => {
      const d = await apiGet('/spa/api/apps/', store, signal ? { signal } : {});
      const current = (d.apps || []).find((a) => a.name === app.name);
      if (!current || !!current.installed !== wantInstalled) {
        confirmed = 0;
        return null;
      }
      confirmed += 1;
      return confirmed >= 2 ? d : null;
    });
    apps.value = data.apps || [];
    title.value = data.title || title.value;
    edition.value = data.edition || edition.value;
    superuser.value = !!data.superuser;
    // Stage 2: refresh the navbar menu and the known SPA apps.
    await pollUntil(async (signal) => {
      await store.refreshMenu(signal);
      return true;
    });
    // Stage 3: sync the client-side route table for SPA apps, without a
    // full page reload.
    if (hasSpaFrontend) {
      if (wantInstalled) {
        await pollUntil(async (signal) => {
          const known = (store.spaApps || []).some((a) => a.label === label);
          if (!known) {
            await store.refreshMenu(signal);
            return null;
          }
          return true;
        });
        await addAppRoutes(label);
      } else {
        removeAppRoutes(label);
        if (route.meta && route.meta.app === label) {
          await router.replace(routeUrl('/apps/', store.prefix));
        }
      }
    } else if (!wantInstalled && route.meta && route.meta.app === label) {
      await router.replace(routeUrl('/apps/', store.prefix));
    }
  } catch (e) {
    // Never regress confirmed UI state here: re-fetching can hit a worker
    // that has not reloaded yet and would move the card back. The confirmed
    // list and menu stay as they are; the banner explains the sync died.
    actionError.value = String(
      (e && e.detail) || (e && e.message) || 'Failed to update the app',
    );
  } finally {
    busyApp.value = null;
  }
}

onMounted(load);
</script>
