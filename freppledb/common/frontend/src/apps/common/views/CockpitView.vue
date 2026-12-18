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
  <div class="container-fluid">
    <div v-if="loading" class="text-center mt-5">
      <div class="spinner-border" role="status" aria-hidden="true"></div>
    </div>
    <div v-else-if="error" class="alert alert-danger m-3" role="alert">
      {{ ttt('Failed to load the dashboard.') }}
      <a href="" class="text-decoration-underline ms-2" @click.prevent="load">{{
        ttt('Retry')
      }}</a>
    </div>
    <div v-else id="dashboard" class="mb-3">
      <div
        v-for="(row, ri) in rows"
        :key="row._key + ':' + row._rev"
        :data-cockpit-row="row.rowname"
      >
        <div class="row mt-3">
          <div class="col-auto">
            <h1
              class="widget-title float-start text-capitalize"
              style="cursor: move"
            >
              {{ capfirst(row.rowname) }}
            </h1>
          </div>
          <div class="col-auto ms-auto">
            <h1 class="mb-0">
              <button
                v-if="ri === 0"
                class="btn btn-sm btn-primary"
                type="button"
                v-tooltip="capfirst(ttt('set time horizon'))"
                @click="showBucket"
              >
                <span class="fa fa-clock-o"></span>
              </button>
              <button
                class="btn btn-sm btn-primary ms-1"
                type="button"
                v-tooltip="capfirst(ttt('customize'))"
                @click="openCustomize(ri)"
              >
                <span class="fa fa-wrench"></span>
              </button>
              <a
                v-if="ri === 0"
                href="/static/doc/user-interface/cockpit.html"
                target="_blank"
                class="ms-2"
                v-tooltip="capfirst(ttt('help'))"
              >
                <span class="fa fa-question"></span>
              </a>
            </h1>
          </div>
        </div>

        <div class="row cockpitcolumn widget-list g-3">
          <template v-for="(col, ci) in row.cols" :key="ci">
            <template v-for="(w, wi) in col.widgets" :key="w.name">
              <div :class="'widget-slot mb-3 ' + widgetClass(w.size)">
                <div class="card widget h-100" :data-cockpit-widget="w.name">
                  <div
                    class="card-header d-flex align-items-center"
                    v-tooltip="w.tooltip"
                  >
                    <a
                      v-if="w.url"
                      class="text-decoration-underline card-header-color"
                      :href="w.url"
                      >{{ w.title.toUpperCase() }}&nbsp;<span
                        class="fa fa-caret-right"
                      ></span
                    ></a>
                    <span v-else style="cursor: default">{{
                      w.title.toUpperCase()
                    }}</span>
                    <a
                      v-if="w.exporturl"
                      class="fa fa-arrow-down d-inline-block ms-auto"
                      :href="w.export_url"
                    ></a>
                    <span
                      v-if="w.exporturl"
                      class="fa fa-times ms-2 panel-close"
                      role="button"
                      :aria-label="ttt('close')"
                      @click="closeWidget(row, col, wi)"
                    ></span>
                    <span
                      v-else
                      class="fa fa-times ms-auto panel-close"
                      role="button"
                      :aria-label="ttt('close')"
                      @click="closeWidget(row, col, wi)"
                    ></span>
                    <span class="fa fa-arrows ms-2 widget-handle"></span>
                  </div>
                  <div class="card-body" v-html="w.html"></div>
                </div>
              </div>
            </template>
          </template>
        </div>
      </div>
    </div>

    <InfoDialog
      v-model="customizeVisible"
      :title="capfirst(ttt('Customize a dashboard row'))"
      closable
      :scrollable="false"
      @close="closeCustomize"
    >
      <template #content>
        <div class="mb-3">
          <label class="form-label">{{ capfirst(ttt('name')) }}:</label>
          <input v-model="customizeName" class="form-control" type="text" />
        </div>
        <div class="mb-3">
          <label class="form-label">{{ capfirst(ttt('Add widget')) }}:</label>
          <div class="dropdown widget-dropdown">
            <button
              class="form-control dropdown-toggle text-start"
              type="button"
              @click="toggleWidgetDropdown"
            >
              {{ selectedWidgetTitle || '-' }}
            </button>
            <ul
              v-if="widgetDropdownOpen"
              class="dropdown-menu show w-100"
              style="position: absolute; max-height: 300px; overflow-y: auto"
            >
              <li v-for="h in hidden" :key="h.name">
                <a
                  class="dropdown-item"
                  href="#"
                  @click.prevent="selectWidget(h)"
                  >{{ capfirst(h.title) }}</a
                >
              </li>
            </ul>
          </div>
        </div>
      </template>
      <template #actions>
        <div class="d-flex flex-wrap gap-2 w-100">
          <button
            type="button"
            class="btn btn-primary flex-fill"
            @click="saveCustomization"
          >
            {{ capfirst(ttt('save')) }}
          </button>
          <button
            type="button"
            class="btn btn-primary flex-fill"
            @click="addRowAction(false)"
          >
            {{ capfirst(ttt('Add new below')) }}
          </button>
          <button
            type="button"
            class="btn btn-primary flex-fill"
            @click="addRowAction(true)"
          >
            {{ capfirst(ttt('Add new above')) }}
          </button>
          <button
            type="button"
            class="btn btn-danger flex-fill"
            @click="deleteRowAction"
          >
            {{ capfirst(ttt('Delete')) }}
          </button>
        </div>
      </template>
    </InfoDialog>
  </div>
</template>

<script setup>
import {
  nextTick,
  onBeforeUnmount,
  onMounted,
  onUnmounted,
  ref,
  toRaw,
} from 'vue';
import {
  applyPreferenceEnvelope,
  preferenceVersionHeaders,
  useSpaStore,
  apiGet,
  graph,
} from '@spa';
import d3 from '../../../d3/client.js';

const COCKPIT_PREFERENCE_KEY = 'freppledb.common.cockpit';

function useWidgetSnippet() {
  const store = useSpaStore();
  // Keyed by the raw widget object so lookups work whether the caller holds
  // the raw object or its reactive proxy.
  const timers = new Map();
  // Widgets explicitly stopped while a load was still in flight.
  const stopped = new WeakSet();
  let alive = true;

  function runScript(code) {
    if (!code) return;
    new Function('d3', 'graph', code)(d3, graph);
  }

  function clearTimer(widget) {
    const key = toRaw(widget);
    const timer = timers.get(key);
    if (timer) {
      clearInterval(timer);
      timers.delete(key);
    }
  }

  function stopWidget(widget) {
    stopped.add(toRaw(widget));
    clearTimer(widget);
  }

  function stopAll() {
    for (const [key, timer] of timers) {
      stopped.add(key);
      clearInterval(timer);
    }
    timers.clear();
  }

  /*
   * Legacy repeat widgets used one inline <script> block: the state a
   * `javascript_before_repeat` snippet declared with `var` was still visible
   * in `javascript_after_repeat`. Running the two snippets through separate
   * new Function calls would lose that state (the runplan widget keeps the
   * checkbox selection this way). Build one function body around both
   * snippets so they share a scope again.
   */
  function repeatRunner(widget) {
    const url = `/widget/${widget.name}/${widget.args || ''}`;
    const source =
      'return async function refreshWidget() {\n' +
      (widget.javascript_before_repeat || '') +
      '\n' +
      '  const __widgetData = await apiGet(' +
      JSON.stringify(url) +
      ', store);\n' +
      '  if (!isAlive()) return;\n' +
      '  widget.html = __widgetData;\n' +
      '  await nextTick();\n' +
      '  if (!isAlive()) return;\n' +
      (widget.javascript_after_repeat || '') +
      '\n' +
      '};\n';
    return new Function(
      'd3',
      'graph',
      'apiGet',
      'store',
      'nextTick',
      'isAlive',
      'widget',
      source,
    )(d3, graph, apiGet, store, nextTick, () => alive, widget);
  }

  function scheduleRepeat(widget) {
    const key = toRaw(widget);
    if (stopped.has(key)) return;
    const interval = 5000;
    let refresh;
    try {
      refresh = repeatRunner(widget);
    } catch (e) {
      console.error(`widget ${widget.name} repeat script failed to compile`, e);
      return;
    }
    const timer = setInterval(() => {
      if (!alive) return;
      refresh().catch(() => {
        /* keep the previous body on a transient failure */
      });
    }, interval);
    timers.set(key, timer);
  }

  async function loadWidget(widget) {
    if (!alive) return;
    const key = toRaw(widget);
    // Loading again (retry, drag, re-add) must not leave a second poller
    // running for the same widget.
    stopped.delete(key);
    clearTimer(widget);
    if (widget.asynchronous) {
      try {
        widget.html = await apiGet(
          `/widget/${widget.name}/${widget.args || ''}`,
          store,
        );
      } catch {
        widget.html = capfirst(ttt('failed'));
      }
    }
    if (!alive) return;
    await nextTick();
    if (!alive) return;
    try {
      runScript(widget.javascript);
    } catch (e) {
      console.error(`widget ${widget.name} script failed`, e);
    }
    // The widget may have been removed while its body was loading.
    if (widget.asynchronous && widget.repeat) scheduleRepeat(widget);
  }

  async function loadWidgets(widgets) {
    await Promise.all(widgets.map((widget) => loadWidget(widget)));
  }

  onBeforeUnmount(() => {
    alive = false;
    stopAll();
  });

  return { runScript, loadWidget, loadWidgets, stopWidget, stopAll };
}

import { apiFetch, apiPost } from '@spa';
import { ttt, capfirst } from '@spa';
import InfoDialog from '@common/components/InfoDialog.vue';

const store = useSpaStore();
const { loadWidget, loadWidgets, stopWidget, stopAll } = useWidgetSnippet();

const rows = ref([]);
const hidden = ref([]);
const loading = ref(true);
const error = ref(null);
const customizeVisible = ref(false);
const customizeIndex = ref(-1);
const customizeName = ref('');
const selectedWidget = ref(null);
const selectedWidgetTitle = ref('-');
const widgetDropdownOpen = ref(false);
const widgetSortables = [];
let rowKeySeq = 0;

function nextRowKey() {
  rowKeySeq += 1;
  return `row-${rowKeySeq}`;
}

// The renderer lays every row out as one flow of widgets, so the col width
// was never used. Normalizing on load means a drag only reorders widgets
// inside a row's single column, which Vue can diff safely and without
// re-creating the cards. Cross-row moves change a row's widget set and bump
// `_rev` so that row is rebuilt instead (see onWidgetDragEnd).
function normalizeRows(dataRows) {
  return (dataRows || []).map((row) => ({
    _key: nextRowKey(),
    _rev: 0,
    rowname: row.rowname,
    cols: [
      {
        width: 12,
        widgets: (row.cols || []).flatMap((col) => col.widgets || []),
      },
    ],
  }));
}

function colWidgets(row) {
  if (!row.cols.length) row.cols.push({ width: 12, widgets: [] });
  return row.cols[0].widgets;
}

function widgetClass(size) {
  const map = { xl: 12, lg: 6, md: 4, sm: 3 };
  return `col-12 col-md-${map[size] || 4}`;
}

function widgets() {
  return rows.value.flatMap((row) => (row.cols[0] ? row.cols[0].widgets : []));
}

function openCustomize(ri) {
  customizeIndex.value = ri;
  customizeName.value = rows.value[ri].rowname;
  selectedWidget.value = null;
  selectedWidgetTitle.value = '-';
  widgetDropdownOpen.value = false;
  customizeVisible.value = true;
}

function closeCustomize() {
  customizeVisible.value = false;
  customizeIndex.value = -1;
  selectedWidget.value = null;
  selectedWidgetTitle.value = '-';
  widgetDropdownOpen.value = false;
}

function toggleWidgetDropdown() {
  widgetDropdownOpen.value = !widgetDropdownOpen.value;
}

function selectWidget(h) {
  selectedWidget.value = h;
  selectedWidgetTitle.value = capfirst(h.title);
  widgetDropdownOpen.value = false;
}

function closeDropdownOnOutsideClick(event) {
  if (!event.target.closest?.('.widget-dropdown'))
    widgetDropdownOpen.value = false;
}

async function hydrateWidget(widget) {
  try {
    const full = await apiFetch(
      `/spa/api/cockpit/widget/?name=${encodeURIComponent(widget.name)}`,
      {},
      store,
    );
    Object.assign(widget, full);
  } catch (e) {
    console.warn(`Failed to load the definition of widget ${widget.name}`, e);
  }
  await nextTick();
  await loadWidget(widget);
}

function addWidgetToRow(row, entry) {
  const widget = {
    name: entry.name,
    title: entry.title,
    tooltip: entry.title,
    size: 'md',
    url: null,
    exporturl: false,
    export_url: null,
    asynchronous: true,
    repeat: false,
    args: '',
    javascript: '',
    options: {},
    html: '',
  };
  colWidgets(row).push(widget);
  hidden.value = hidden.value.filter((item) => item.name !== entry.name);
  return widget;
}

async function saveCustomization() {
  const ri = customizeIndex.value;
  if (ri < 0 || ri >= rows.value.length) {
    closeCustomize();
    return;
  }
  const target = rows.value[ri];
  const oldname = target.rowname;
  let newname = customizeName.value;
  if (oldname !== newname) {
    let cnt = 2;
    while (rows.value.some((r, i) => i !== ri && r.rowname === newname)) {
      newname = `${customizeName.value} - ${cnt++}`;
    }
    target.rowname = newname;
  }

  const entry = selectedWidget.value;
  closeCustomize();

  if (!entry) {
    await persist();
    return;
  }
  const widget = addWidgetToRow(target, entry);
  await persist();
  await hydrateWidget(widget);
}

async function addRowAction(positionAbove) {
  const ri = customizeIndex.value;
  if (ri < 0 || ri >= rows.value.length) {
    closeCustomize();
    return;
  }
  const base =
    (customizeName.value || capfirst(ttt('New row'))).trim() || 'New row';
  let newname = base;
  let cnt = 2;
  while (rows.value.some((row) => row.rowname === newname)) {
    newname = `${base} - ${cnt++}`;
  }
  const newRow = {
    _key: nextRowKey(),
    _rev: 0,
    rowname: newname,
    cols: [{ width: 12, widgets: [] }],
  };

  const entry = selectedWidget.value;
  closeCustomize();

  const widget = entry ? addWidgetToRow(newRow, entry) : null;
  if (positionAbove) rows.value.splice(ri, 0, newRow);
  else rows.value.splice(ri + 1, 0, newRow);

  await nextTick();
  initSortables();
  await persist();
  if (widget) await hydrateWidget(widget);
}

function deleteRowAction() {
  const ri = customizeIndex.value;
  closeCustomize();
  if (ri < 0 || ri >= rows.value.length) return;
  const [removed] = rows.value.splice(ri, 1);
  if (removed) {
    for (const col of removed.cols) {
      for (const widget of col.widgets) {
        stopWidget(widget);
        const stillShown = rows.value.some((row) =>
          colWidgets(row).some((w) => w.name === widget.name),
        );
        if (
          !stillShown &&
          !hidden.value.some((item) => item.name === widget.name)
        ) {
          hidden.value.push({ name: widget.name, title: widget.title });
        }
      }
    }
    hidden.value.sort((a, b) =>
      capfirst(a.title).localeCompare(capfirst(b.title)),
    );
  }
  persist();
  nextTick(() => initSortables());
}

function initSortables() {
  if (typeof window.Sortable === 'undefined') return;
  widgetSortables.forEach((sortable) => {
    if (sortable && typeof sortable.destroy === 'function') {
      try {
        sortable.destroy();
      } catch {
        /* best effort */
      }
    }
  });
  widgetSortables.length = 0;
  document.querySelectorAll('#dashboard .widget-list').forEach((el) => {
    try {
      widgetSortables.push(
        window.Sortable.create(el, {
          group: 'widgets',
          draggable: '.widget-slot',
          handle: '.widget-handle',
          animation: 100,
          onEnd: onWidgetDragEnd,
        }),
      );
    } catch (e) {
      console.error(e);
    }
  });
}

function onWidgetDragEnd() {
  // Snapshot the widget objects before the drop, so the DOM order can be
  // mapped back to the reactive models.
  const byName = new Map();
  for (const row of rows.value) {
    for (const widget of colWidgets(row)) {
      byName.set(widget.name, widget);
    }
  }

  // Rows whose widget set changed need a forced rebuild: Vue cannot diff a
  // tree that Sortable already mutated (it would leave two copies of the
  // moved card). Order-only changes are diffed safely and keep their DOM,
  // which also keeps a chart's rendered content. Widgets of rebuilt rows are
  // reloaded so their body and script run again.
  const reload = new Set();
  for (const rowEl of document.querySelectorAll(
    '#dashboard [data-cockpit-row]',
  )) {
    const rowname = rowEl.getAttribute('data-cockpit-row');
    const row = rows.value.find((candidate) => candidate.rowname === rowname);
    if (!row) continue;
    const ordered = [];
    const seen = new Set();
    rowEl.querySelectorAll('[data-cockpit-widget]').forEach((el) => {
      const name = el.getAttribute('data-cockpit-widget');
      if (!name || seen.has(name)) return;
      const widget = byName.get(name);
      if (!widget) return;
      seen.add(name);
      ordered.push(widget);
    });
    const current = colWidgets(row);
    const previousNames = current.map((widget) => widget.name);
    const nextNames = ordered.map((widget) => widget.name);
    const sameSet =
      previousNames.length === nextNames.length &&
      previousNames.every((name) => nextNames.includes(name));
    if (!sameSet) {
      row._rev += 1;
      ordered.forEach((widget) => reload.add(widget));
    }
    // An emptied row is kept with no widgets, like the legacy dashboard did.
    current.splice(0, current.length, ...ordered);
  }

  persist();
  nextTick(() => {
    initSortables();
    reload.forEach((widget) => {
      loadWidget(widget).catch(() => {});
    });
  });
}

async function load() {
  loading.value = true;
  error.value = null;
  stopAll();
  try {
    const data = await apiFetch(
      '/spa/api/cockpit/',
      { headers: preferenceVersionHeaders(store, COCKPIT_PREFERENCE_KEY) },
      store,
    );
    applyPreferenceEnvelope(store, COCKPIT_PREFERENCE_KEY, data, {
      replace: true,
    });
    rows.value = normalizeRows(data.rows);
    hidden.value = data.hidden || [];
    if (typeof data.currency !== 'undefined') window.currency = data.currency;
    loading.value = false;
    await nextTick();
    // Attach the drag handlers as soon as the cards are in the DOM; loading
    // the widget bodies afterwards only patches the card bodies.
    initSortables();
    await loadWidgets(widgets());
  } catch (e) {
    error.value = e;
    loading.value = false;
  }
}

function layoutPayload() {
  return {
    rows: rows.value.map((row) => ({
      rowname: row.rowname,
      cols: row.cols.map((col) => ({
        width: col.width,
        widgets: col.widgets.map((widget) => [
          widget.name,
          widget.options || {},
        ]),
      })),
    })),
  };
}

async function persist() {
  try {
    const rowsPayload = layoutPayload().rows;
    const result = await apiPost('/spa/api/cockpit/', { rows: rowsPayload }, store);
    if (store) {
      store.preferences = {
        ...(store.preferences || {}),
        [COCKPIT_PREFERENCE_KEY]: rowsPayload,
      };
      if (result && result.preferences_version) {
        if (typeof store.setPreferenceVersion === 'function') {
          store.setPreferenceVersion(
            COCKPIT_PREFERENCE_KEY,
            result.preferences_version,
          );
        }
      }
    }
  } catch {
    /* best-effort: keep the local layout even if persistence fails */
  }
}

async function closeWidget(row, col, index) {
  const [widget] = col.widgets.splice(index, 1);
  if (widget) {
    stopWidget(widget);
    const stillShown = rows.value.some((candidate) =>
      colWidgets(candidate).some((w) => w.name === widget.name),
    );
    if (
      !stillShown &&
      !hidden.value.some((item) => item.name === widget.name)
    ) {
      hidden.value.push({ name: widget.name, title: widget.title });
      hidden.value.sort((a, b) =>
        capfirst(a.title).localeCompare(capfirst(b.title)),
      );
    }
  }
  await persist();
}

function showBucket() {
  store.showTimeBuckets();
}

onMounted(() => {
  document.addEventListener('click', closeDropdownOnOutsideClick);
  load();
});

onUnmounted(() => {
  document.removeEventListener('click', closeDropdownOnOutsideClick);
  widgetSortables.forEach((sortable) => {
    if (sortable && typeof sortable.destroy === 'function') {
      try {
        sortable.destroy();
      } catch {
        /* best effort */
      }
    }
  });
  stopAll();
});
</script>
