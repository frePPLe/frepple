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
  <div class="row mt-3">
    <div class="col">
      <h1>{{ capfirst(t('Execute SQL')) }}</h1>
    </div>
    <div class="col-auto d-flex ms-auto align-items-top">
      <h1>
        <a class="ms-1" href="/static/doc/user-interface/executesql.html" target="_blank" data-bs-toggle="tooltip"
          data-bs-placement="top" data-bs-offset="0,7" data-bs-title="{{ capfirst(t('Help')) }} ">
          <span class="fa fa-question"></span>
        </a>
      </h1>
    </div>
  </div>
  <div>
    <div class="row mb-3 form-group">
      <div class="col">
        <button class="btn btn-primary me-1" :disabled="running" @click="run">
          {{ capfirst(t('launch')) }}
        </button>
        <button class="btn btn-primary" :disabled="!running" @click="cancel">
          {{ capfirst(t('Cancel')) }}
        </button>
      </div>
    </div>

    <div class="row mb-3 formgroup">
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
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useSpaStore } from '@spa';
import { apiFetch, apiGet } from '@spa';
import { t, capfirst } from '@spa';

const store = useSpaStore();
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
    const prefs = await apiGet('/spa/api/executesql/', store);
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
      {
        method: 'POST',
        body: JSON.stringify({ 'executesql.executesql': value }),
      },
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
    message.value = (result && result.status) || t('Error');
    columns.value = [];
    data.value = [];
  }
}

async function run() {
  if (running.value) return;
  running.value = true;
  controller = new AbortController();
  try {
    const result = await apiFetch(
      '/executesql/',
      { method: 'POST', body: sql.value, signal: controller.signal },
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
