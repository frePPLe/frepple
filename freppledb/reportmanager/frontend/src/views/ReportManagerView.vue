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
  <TitleRow :title="titleText" help-url="user-interface/report-manager.html" />
  <div>
    <div v-if="loadFailed" class="row">
      <div class="col mt-2">
        <div class="alert alert-danger">
          {{ capfirst(ttt('Permission denied')) }}
        </div>
      </div>
    </div>
    <template v-else>
      <div class="row form-group mb-0">
        <div class="col-md-5">
          <button
            v-if="canEdit"
            class="btn me-1"
            :class="dirty ? 'btn-danger' : 'btn-primary'"
            @click="save"
          >
            {{ capfirst(ttt('save')) }}
          </button>
          <button v-if="canEdit" class="btn btn-primary" @click="formatSql">
            {{ capfirst(ttt('format SQL query')) }}
          </button>
          <button
            v-if="canEdit && report && report.id"
            class="btn btn-primary"
            @click="remove"
          >
            {{ capfirst(ttt('Delete')) }}
          </button>
          <button
            v-if="reportId"
            class="btn btn-primary"
            @click="showEditor = !showEditor"
            :title="capfirst(ttt('edit'))"
          >
            <span class="fa fa-pencil"></span>
          </button>
        </div>
      </div>

      <div v-if="message" class="row">
        <div class="col mt-2">
          <div class="alert alert-danger">{{ message }}</div>
        </div>
      </div>

      <div id="editreport" v-show="showEditor">
        <div class="row pt-2 pb-2">
          <div class="col-form-label col-md-2 text-end">
            <label class="fw-bold" for="id_name"
              >{{ capfirst(ttt('name')) }}:</label
            >
          </div>
          <div class="controls col-md-10">
            <input
              id="id_name"
              v-model="name"
              type="text"
              class="form-control vTextField"
              maxlength="300"
              :placeholder="capfirst(ttt('name'))"
              :readonly="!canEdit"
            />
          </div>
        </div>

        <div class="row pt-2 pb-2">
          <div class="col-form-label col-md-2 text-end">
            <label for="id_description"
              >{{ capfirst(ttt('description')) }}:</label
            >
          </div>
          <div class="controls col-md-10">
            <input
              id="id_description"
              v-model="description"
              type="text"
              class="form-control vTextField"
              maxlength="500"
              :placeholder="capfirst(ttt('description'))"
              :readonly="!canEdit"
            />
          </div>
        </div>

        <div class="row pt-2 pb-2">
          <div class="form-check-label col-md-2 text-end">
            <label for="id_public">{{ capfirst(ttt('public')) }}:</label>
          </div>
          <div class="controls col-md-10">
            <input
              id="id_public"
              v-model="isPublic"
              class="form-check-input"
              type="checkbox"
              style="transform: scale(1.5)"
              :disabled="!canEdit"
            />
            <span v-if="showOwner">
              &nbsp;&nbsp;&nbsp;{{ ttt('owned by') }} {{ report.user.username }}
            </span>
          </div>
        </div>

        <div class="row text-center">
          <div class="col-md-12">
            <table style="table-layout: fixed; width: 100%">
              <tr>
                <td style="padding-right: 5px">
                  <h5 class="text-start">{{ capfirst(ttt('SQL query')) }}</h5>
                  <textarea
                    ref="statements"
                    v-model="sql"
                    rows="10"
                    class="form-control w-100 font-monospace"
                    style="
                      height: 200px;
                      resize: vertical;
                      font-size: 1.25em;
                      font-family: courier;
                    "
                    :readonly="!canEdit"
                  ></textarea>
                </td>
                <td style="width: 28em; padding-left: 5px; padding-right: 10px">
                  <h5>{{ capfirst(ttt('schema')) }}</h5>
                  <div
                    ref="schema"
                    style="overflow-y: scroll; height: 200px"
                    v-html="schemaHtml"
                    @click="handleSchemaClick"
                  ></div>
                </td>
              </tr>
            </table>
          </div>
        </div>
      </div>

      <div v-if="previewMeta" class="mt-3">
        <frepple-grid :meta="previewMeta" :origin="previewOrigin" />
      </div>
    </template>
  </div>
</template>

<script setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useSpaStore } from '@spa';
import { routeUrl } from '@spa/router/routeTitle.js';
import { apiPost, apiGet, fetchReportPreferences } from '@spa';
import { FreppleGrid, TitleRow } from '@spa';
import { capfirst } from '@spa';
import { ttt } from '@spa/common/vueI18n.js';

const route = useRoute();
const router = useRouter();
const store = useSpaStore();

const report = ref(null);
const name = ref('');
const description = ref('');
const isPublic = ref(false);
const sql = ref('');
// Server-computed edit right (reportmanager/views.py: add_sqlreport or
// change_sqlreport). Save/Delete/format buttons are hidden without it and
// the fields render read-only, like the legacy permission checks. The POST
// endpoint stays enforced server-side.
const canEdit = ref(false);
// A failed load means the backend refused the report (no view/add
// permission or a private report of another user): show the in-shell
// permission-denied message instead of an empty form, like the legacy 403.
const loadFailed = ref(false);
const schemaHtml = ref('');
const message = ref('');
const dirty = ref(false);
const previewMeta = ref(null);
const statements = ref(null);
const schema = ref(null);
// Legacy reportmanager.html hid the editor when opening an existing report;
// the pencil button toggles it back. New reports start with it open.
const showEditor = ref(true);
const titleText = computed(() =>
  report.value && report.value.name
    ? report.value.name
    : ttt('Add custom report'),
);
// Legacy showed "owned by" only when someone else owns the public report.
const showOwner = computed(() => {
  if (!isPublic.value || !report.value || !report.value.user) return false;
  const owner = report.value.user.username;
  const viewer = store.user && store.user.username;
  return !!owner && owner !== viewer;
});
let applying = false;

const reportId = computed(() => route.params.id || '');
const previewOrigin = computed(
  () => store.prefix + '/reportmanager/' + reportId.value + '/',
);

function formBody(fields) {
  return new URLSearchParams(fields).toString();
}

async function loadReport() {
  message.value = '';
  dirty.value = false;
  loadFailed.value = false;
  applying = true;
  try {
    const url = reportId.value
      ? `/spa/api/reportmanager/?id=${encodeURIComponent(reportId.value)}`
      : '/spa/api/reportmanager/';
    const data = await apiGet(url, store);
    report.value = data.report;
    canEdit.value = !!data.can_edit;
    name.value = (data.report && data.report.name) || '';
    description.value = (data.report && data.report.description) || '';
    isPublic.value = !!(data.report && data.report.public);
    sql.value = (data.report && data.report.sql) || '';
  } catch {
    report.value = null;
    canEdit.value = false;
    loadFailed.value = true;
  }
  // Legacy hid the editor for existing reports (pencil toggles it).
  showEditor.value = !reportId.value;
  applying = false;
  dirty.value = false;
  await Promise.all([loadSchema(), loadPreview()]);
}

async function loadSchema() {
  try {
    schemaHtml.value = await apiGet('/reportmanager/schema/', store);
  } catch {
    schemaHtml.value = '';
  }
}

async function loadPreview() {
  previewMeta.value = null;
  if (!reportId.value) return;
  try {
    const meta = await apiGet(
      `/reportmanager/${reportId.value}/?format=meta`,
      store,
    );
    if (meta && typeof meta === 'object') {
      // The preferences of the report are a document of their own.
      const preferences = await fetchReportPreferences(store, meta.reportkey);
      previewMeta.value = {
        ...meta,
        preferences,
        favorites: preferences.favorites || {},
      };
    }
  } catch {
    previewMeta.value = null;
  }
}

async function handleSchemaClick(event) {
  if (!canEdit.value) return;
  const header = event.target.closest('.schema-header');
  if (header) {
    // Clicked on a table name
    const body = header.nextElementSibling;
    if (!body?.classList.contains('collapse')) return;
    event.preventDefault();
    const expanded = body.classList.contains('show');
    window.bootstrap.Collapse.getOrCreateInstance(body, {
      toggle: false,
    }).toggle();
    const icon = header.querySelector('span.fa');
    if (icon) {
      icon.classList.toggle('fa-plus', expanded);
      icon.classList.toggle('fa-minus', !expanded);
    }
  } else {
    // Clicked on a field name
    const link = event.target.closest('a.schemafield');
    if (!link) return;
    event.preventDefault();
    const code = link.querySelector('code');
    const field = code ? code.textContent : '';
    if (!field) return;
    const ta = statements.value;
    if (!ta) {
      sql.value += field + ', ';
      return;
    }
    const start = ta.selectionStart || 0;
    const end = ta.selectionEnd || 0;
    sql.value =
      sql.value.substring(0, start) + field + ', ' + sql.value.substring(end);
    // Position the caret after the inserted field
    const caret = start + field.length + 2;
    await nextTick();
    ta.focus();
    ta.setSelectionRange(caret, caret);
  }
}

async function save() {
  if (!canEdit.value) return;
  const fields = {
    sql: sql.value,
    save: 'true',
    name: name.value,
    public: isPublic.value ? 'true' : 'false',
    description: description.value,
  };
  if (reportId.value) fields.id = reportId.value;
  try {
    const data = await apiPost(
      '/reportmanager/',
      {
        body: formBody(fields),
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      },
      store,
    );
    const result = typeof data === 'string' ? JSON.parse(data) : data;
    if (result.status === 'ok') {
      dirty.value = false;
      router.push(routeUrl('/reportmanager/' + result.id + '/', store.prefix));
      await loadReport();
    } else {
      message.value =
        capfirst(ttt('Saving the report failed')) + ' : ' + result.status;
    }
  } catch {
    message.value = capfirst(ttt('Saving the report failed'));
  }
}

async function formatSql() {
  if (!canEdit.value) return;
  try {
    const data = await apiPost(
      '/reportmanager/',
      {
        body: formBody({ sql: sql.value, format: 'true' }),
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      },
      store,
    );
    const result = typeof data === 'string' ? JSON.parse(data) : data;
    if (result.formatted !== undefined) sql.value = result.formatted;
  } catch {
    /* ignore */
  }
}

async function remove() {
  if (!canEdit.value) return;
  try {
    const data = await apiPost(
      '/reportmanager/',
      {
        body: formBody({ id: reportId.value, delete: 'true' }),
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      },
      store,
    );
    if (data === 'ok' || data === '"ok"')
      router.push(routeUrl('/data/reportmanager/sqlreport/', store.prefix));
    else message.value = capfirst(ttt('Deleting the report failed'));
  } catch {
    message.value = capfirst(ttt('Deleting the report failed'));
  }
}

watch([sql, name, description, isPublic], () => {
  if (!applying && canEdit.value) dirty.value = true;
});

// Legacy warned about unsaved changes via beforeunload.
function handleBeforeUnload(event) {
  if (dirty.value) event.preventDefault();
}

watch(reportId, loadReport);

onMounted(() => {
  window.addEventListener('beforeunload', handleBeforeUnload);
  loadReport();
});

onBeforeUnmount(() => {
  window.removeEventListener('beforeunload', handleBeforeUnload);
});
</script>
