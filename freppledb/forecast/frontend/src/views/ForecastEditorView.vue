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
  <!-- Title needs to include the item name => move to the router -->
  <TitleRow
    :title="ttt('Forecast editor')"
    help-url="user-interface/plan-analysis/forecast-editor.html"
  />
  <div>
    <div v-if="loading" class="text-center mt-5">
      <div class="spinner-border" role="status" aria-hidden="true"></div>
    </div>
    <div v-else-if="error" class="alert alert-warning m-3" role="alert">
      {{ ttt('The forecast editor could not be loaded.') }}
      <a href="" class="text-decoration-underline ms-2" @click.prevent="load">{{
        ttt('Retry')
      }}</a>
    </div>
    <div ref="host" v-show="!error"></div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import {
  apiGet,
  applyPreferenceEnvelope,
  fetchReportPreferences,
  preferenceVersionHeaders,
  publishPreferences,
  callWidget,
  TitleRow,
  useSpaStore,
} from '@spa';
import { ttt } from '@spa/common/vueI18n.js';

/*
 * The forecast editor is the Vue app of freppledb/forecast/frontend, mounted
 * inside the SPA shell. The shell publishes the editor context and mounts the
 * widget with the request/response events of its main.js.
 */

// The key the classic page stores the editor preferences under.
// The key the classic page stored the editor preferences under.
const PREFERENCES_KEY = 'freppledb.forecast.planning';
// The editor widget lives in this app's own SPA bundle (loaded once per
// URL by the module loader, so mounting twice can never redeclare its
// top-level bindings). The shell router import and this script tag share
// the same module record: no double registration, no double mount.
const EDITOR_SCRIPT = '/static/forecast/spa/main.js';
const EDITOR_CSS = '/static/forecast/editor.css';

const route = useRoute();
const store = useSpaStore();
const host = ref(null);
const loading = ref(false);
const error = ref(null);
let mounted = false;

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(
      `script[data-forecast-editor="${src}"]`,
    );
    if (existing) {
      resolve();
      return;
    }
    const el = document.createElement('script');
    // The widget is built as an ES module (like the classic page loads it):
    // a module executes once per URL, so a second mount can never re-run it
    // and redeclare its top-level bindings.
    el.type = 'module';
    el.src = src;
    el.dataset.forecastEditor = src;
    el.onload = () => resolve();
    el.onerror = () => reject(new Error(`failed to load ${src}`));
    document.head.appendChild(el);
  });
}

function loadStylesheet(href) {
  if (document.querySelector(`link[data-forecast-editor="${href}"]`)) return;
  const el = document.createElement('link');
  el.rel = 'stylesheet';
  el.href = href;
  el.dataset.forecastEditor = href;
  document.head.appendChild(el);
}

/* The globals the classic page publishes in its inline script. */
function publishGlobals(context, preferences) {
  window.measures = context.measures || {};
  window.bucketsperyear = context.bucketsperyear || [];
  window.currentbucket = context.currentbucket || '';
  window.currentdate = context.currentdate || '';
  window.language = store.language;
  window.service_token = context.token || '';
  window.service_url = context.proxied
    ? `/svc/${store.database}/`
    : `${location.protocol}//${context.port}/`;
  publishPreferences({ preferences, favorites: preferences.favorites || {} });
}

async function load() {
  loading.value = true;
  error.value = null;
  try {
    loadStylesheet(EDITOR_CSS);
    const [context] = await Promise.all([
      apiGet(`${route.path}?format=json`, store, {
        headers: preferenceVersionHeaders(store, PREFERENCES_KEY),
      }),
      loadScript(EDITOR_SCRIPT),
    ]);
    applyPreferenceEnvelope(store, PREFERENCES_KEY, context);
    const preferences = await fetchReportPreferences(store, PREFERENCES_KEY);
    publishGlobals(context, preferences);
    if (context.title) store.pushCrumb(context.title, route.fullPath);
    await callWidget('forecast:mount-request', 'forecast:mounted', {
      target: host.value,
    });
    mounted = true;
  } catch (e) {
    error.value = e;
    mounted = false;
  } finally {
    loading.value = false;
  }
}

onMounted(load);

onBeforeUnmount(() => {
  if (!mounted) return;
  mounted = false;
  callWidget('forecast:unmount-request', 'forecast:unmounted', {}, 2000).catch(
    () => {},
  );
});
</script>
