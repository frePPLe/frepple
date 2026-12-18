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
  <TitleRow
    :title="ttt('Execute SQL')"
    help-url="user-interface/executesql.html"
  />
  <div v-if="isSuperuser">
    <div class="row mb-3 form-group">
      <div class="col">
        <button class="btn btn-primary me-1" :disabled="running" @click="run">
          {{ capfirst(ttt('launch')) }}
        </button>
        <button class="btn btn-primary" :disabled="!running" @click="cancel">
          {{ capfirst(ttt('Cancel')) }}
        </button>
      </div>
    </div>

    <div class="row formgroup">
      <div class="col">
        <textarea
          ref="statements"
          v-model="sql"
          rows="10"
          class="w-100 form-control font-monospace"
          :style="textareaStyle"
          spellcheck="false"
        ></textarea>
      </div>
    </div>
    <div class="row mb-3" style="text-align: center">
      <div class="col">
        <span
          class="fa fa-bars handle"
          style="display: inline-block; touch-action: none; cursor: ns-resize"
          @pointerdown="startResize"
        ></span>
      </div>
    </div>

    <div class="row mb-3 form-group">
      <div class="col">
        <div
          v-if="message"
          class="alert"
          :class="ok ? 'alert-success' : 'alert-danger'"
        >
          {{ message }}
        </div>
        <!-- TODO replace with jqgrid component. -->
        <div
          v-if="columns.length"
          style="padding-right: 10px; width: 100%; overflow-x: auto"
        >
          <table class="table table-striped" style="background-color: white">
            <thead>
              <tr>
                <th>#</th>
                <th v-for="(c, i) in columns" :key="i">{{ c }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, r) in data" :key="r">
                <td>{{ r + 1 }}</td>
                <td v-for="(c, i) in columns" :key="i">{{ row[String(i)] }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="alert alert-danger mt-4" role="alert">
    <h2>{{ capfirst(ttt('Permission denied')) }}</h2>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useSpaStore } from '@spa';
import { usePermissions } from '@spa';
import {
  apiFetch,
  apiPost,
  apiGet,
  applyPreferenceEnvelope,
  preferenceVersionHeaders,
} from '@spa';
import { ttt } from '@spa/common/vueI18n.js';
import { capfirst } from '@spa';
import { TitleRow } from '@spa';

const EXECUTESQL_PREFERENCE_KEY = 'executesql.executesql';
const store = useSpaStore();
// Superuser-only screen (executesql/views.py::has_permission): the launch
// UI is hidden from everyone else, like the legacy 403 page. The POST
// endpoint stays enforced server-side.
const { isSuperuser } = usePermissions();
const sql = ref('');
const height = ref(null);
const columns = ref([]);
const data = ref([]);
const message = ref('');
const ok = ref(true);
const running = ref(false);
const statements = ref(null);
let controller = null;
let saveTimeout = null;
const isResizing = ref(false);
let resizeStartY = 0;
let resizeStartHeight = 0;

const textareaStyle = computed(() => ({
  height: height.value ? `${height.value}px` : null,
  resize: 'none',
  fontSize: '1.25em',
  fontFamily: 'courier',
}));

async function load() {
  try {
    const prefs = await apiGet('/spa/api/executesql/', store, {
      headers: preferenceVersionHeaders(store, EXECUTESQL_PREFERENCE_KEY),
    });
    applyPreferenceEnvelope(store, EXECUTESQL_PREFERENCE_KEY, prefs);
    // Do not overwrite what the user typed while the preferences loaded.
    if (!sql.value) sql.value = prefs.sql || '';
    height.value = prefs.height || null;
  } catch {
    /* ignore: start with an empty editor */
  }
}

function scheduleSave() {
  if (saveTimeout) clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    const value = { sql: sql.value };
    if (height.value) value.height = height.value;
    apiFetch(
      '/settings/',
      { method: 'POST', body: { 'executesql.executesql': value } },
      store,
    ).catch(() => {});
  }, 2000);
}

function render(result) {
  running.value = false;
  if (result && result.status === 'ok') {
    ok.value = true;
    message.value = '';
    columns.value = result.columns || [];
    data.value = result.data || [];
  } else {
    ok.value = false;
    message.value = (result && result.status) || ttt('Error');
    columns.value = [];
    data.value = [];
  }
}

async function run() {
  if (running.value || !isSuperuser.value) return;
  running.value = true;
  controller = new AbortController();
  try {
    const result = await apiPost(
      '/executesql/',
      { body: sql.value, signal: controller.signal },
      store,
    );
    render(typeof result === 'string' ? JSON.parse(result) : result);
  } catch (e) {
    if (e && e.name === 'AbortError') running.value = false;
    else render({ status: (e && e.detail) || String(e) });
  } finally {
    controller = null;
  }
}

function cancel() {
  if (controller) controller.abort();
  running.value = false;
}

function onKeydown(e) {
  if (e.code === 'F5') {
    e.preventDefault();
    run();
  }
}

function startResize(e) {
  isResizing.value = true;
  resizeStartY = e.clientY;
  resizeStartHeight =
    height.value ||
    (statements.value ? statements.value.getBoundingClientRect().height : 0);
  try {
    e.target.setPointerCapture(e.pointerId);
  } catch {
    /* ignore */
  }
}

function handleResizeMove(e) {
  if (!isResizing.value) return;
  const newHeight = Math.max(
    100,
    resizeStartHeight + (e.clientY - resizeStartY),
  );
  height.value = newHeight;
}

function handleResizeEnd() {
  if (!isResizing.value) return;
  isResizing.value = false;
}

onMounted(() => {
  load();
  window.addEventListener('keydown', onKeydown);
  window.addEventListener('pointermove', handleResizeMove);
  window.addEventListener('pointerup', handleResizeEnd);
});

watch([sql, height], scheduleSave);

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
  window.removeEventListener('pointermove', handleResizeMove);
  window.removeEventListener('pointerup', handleResizeEnd);
  if (controller) controller.abort();
});
</script>
