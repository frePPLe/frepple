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

<!--
  Slots available for override (each renders default content unless replaced):
  - `toolicons`: Report-specific toolbar buttons (e.g. export, custom actions).
  - `toolicons-extra`: Additional toolbar buttons rendered after the standard set.
  Slot props: none are bound today; views forward `scope` empty for future use.
-->
<template>
  <div ref="rootEl">
    <!-- Report title + tools + object tabs (shared detail header) -->
    <DetailHeader
      :meta="meta"
      :title="title"
      :post-title="postTitle"
      :help-url="helpUrl"
    >
      <template #filter
        ><span id="filterform" v-if="report.filterable && !single">
          <span id="curfilter"></span>
          &nbsp;
          <div class="input-group d-inline-flex w-auto">
            <input
              id="addsearch"
              class="form-control"
              :placeholder="ttt('Filter')"
              role="searchbox"
              type="text"
              size="15"
              @input="onFieldList"
              @keydown="onKeyDownSearch"
            />
            <button
              class="input-group-text"
              type="button"
              data-bs-placement="top"
              v-tooltip="ttt('Filter editor')"
              data-bs-offset="0,5"
              @click="showFilter"
            >
              <i class="fa fa-filter"></i>
            </button>
            <span
              v-tooltip="
                capfirst(ttt('Bookmark your favorite report configurations'))
              "
              data-bs-placement="top"
              data-bs-offset="0,12"
              class="d-inline-flex"
              ><span v-html="favoritesSnippet"></span
            ></span>
          </div>
          <div
            class="align-middle d-inline-flex"
            data-bs-placement="top"
            data-bs-offset="0,5"
            v-tooltip="capfirst(ttt('clear filters'))"
          >
            <div class="ms-1">
              <i
                id="resetfilter"
                @click="resetFilter"
                class="fa fa-times fs-6 d-none"
              ></i>
            </div>
          </div>
        </span>
      </template>
    </DetailHeader>

    <!-- Toolbar -->
    <div class="row">
      <div id="save_undo" class="col-auto">
        <template
          v-if="!meta.is_popup && report.editable && permissions.haschangeperm"
        >
          <span
            v-tooltip="capfirst(ttt('save changes'))"
            class="d-inline-block me-1"
          >
            <button
              class="btn btn-primary"
              disabled
              id="save"
              @click="save"
              v-html="capfirst(ttt('Save'))"
            ></button>
          </span>
          <span
            v-tooltip="capfirst(ttt('undo changes'))"
            class="d-inline-block me-1"
          >
            <button
              class="btn btn-primary"
              disabled
              id="undo"
              @click="undo"
              v-html="capfirst(ttt('Undo'))"
            ></button>
          </span>
        </template>
      </div>

      <!-- Tool icons (Django block extra_toolicons). The defaults stay
           as fallback; toolicons-extra appends report-specific buttons. -->
      <div id="toolicons" class="col-auto ver-align-middle ms-auto">
        <slot name="toolicons">
          <div
            class="btn-group me-1"
            role="group"
            v-if="report.hasTimeBuckets && !single"
          >
            <button
              data-bs-placement="top"
              v-tooltip="capfirst(ttt('display table'))"
              :class="[
                'btn',
                'btn-sm',
                'btn-primary',
                mode === 'table' ? 'active' : '',
              ]"
              type="button"
              id="gridmode"
              name="mode"
              @click="displayMode('table')"
            >
              <span
                class="fa fa-table fa-lg"
                style="margin: 2px 0 3px 0"
              ></span>
            </button>
            <button
              data-bs-placement="top"
              v-tooltip="capfirst(ttt('display graph'))"
              :class="[
                'btn',
                'btn-sm',
                'btn-primary',
                mode === 'graph' ? 'active' : '',
              ]"
              type="button"
              id="graphmode"
              name="mode"
              @click="displayMode('graph')"
            >
              <span
                class="fa fa-picture-o fa-lg"
                style="margin: 2px 0 3px 0"
              ></span>
            </button>
          </div>
          <button
            v-if="report.hasTimeBuckets"
            class="btn btn-sm btn-primary me-1"
            @click="showBucket"
            data-bs-placement="top"
            v-tooltip="capfirst(ttt('set time horizon'))"
            id="bucketconfig"
          >
            <span class="fa fa-clock-o"></span>
          </button>
          <button
            v-if="report.editable && permissions.haschangeperm"
            class="btn btn-sm d-none d-md-inline-block btn-primary me-1"
            @click="importCsv"
            data-bs-placement="top"
            v-tooltip="capfirst(ttt('Import CSV or Excel file'))"
          >
            <span id="csvimport" class="fa fa-arrow-up"></span>
          </button>
          <button
            class="btn btn-sm btn-primary me-1"
            @click="showExport"
            data-bs-placement="top"
            v-tooltip="capfirst(ttt('export as CSV or Excel file'))"
          >
            <span class="fa fa-arrow-down"></span>
          </button>
          <button
            class="btn btn-sm btn-primary me-1"
            @click="showCustomize"
            data-bs-placement="top"
            v-tooltip="capfirst(ttt('customize'))"
          >
            <span class="fa fa-wrench"></span>
          </button>
        </slot>
        <slot name="toolicons-extra"></slot>
      </div>
    </div>

    <!-- Single entity graph: owned by Vue via template ref, drawn by the
         injected D3 v3 renderer (see mount/destroy). Keeps id="graph" for
         classic CSS/jqGrid compat. -->
    <div
      v-if="single"
      ref="singleGraphEl"
      id="graph"
      data-d3-single
      style="clear: both; height: 400px; padding: 10px"
    ></div>

    <!-- Grid -->
    <div class="row">
      <div
        id="content-main"
        class="col-md-12"
        style="min-height: 150px; margin-top: 0.7em"
      >
        <table id="grid" class="table table-striped pivotgrid"></table>
      </div>
      <div id="gridpager" class="col-md-12"></div>
    </div>

    <svg width="0" height="0">
      <defs id="gradients"></defs>
    </svg>
  </div>
</template>

<script setup>
import {
  computed,
  inject,
  onMounted,
  onBeforeUnmount,
  nextTick,
  ref,
} from 'vue';
import { useRouter } from 'vue-router';
import { useSpaStore } from '../../stores/spaStore';
import DetailHeader from './DetailHeader.vue';
import {
  applyPreferencesResponse,
  publishPreferences,
} from '../../common/preferences';
import { applyGridPreferenceChanges } from '../../common/gridPreferences';
import d3 from '../../d3/client.js';
import graph, { configureGraph } from '../../d3/graph.js';
import {
  createRenderer,
  destroyRenderer,
  mountRenderer,
} from '../../d3/lifecycle.js';
import { PivotRendererKey } from '../../composables/reportProviders';
import { ttt, capfirst } from '../../i18n';

const props = defineProps({
  meta: { type: Object, required: true },
  origin: { type: String, required: true },
  search: { type: String, default: '' },
  // Frontend-owned header overrides (static per-view content). Null falls
  // back to the backend meta values.
  title: { type: String, default: null },
  postTitle: { type: String, default: null },
  helpUrl: { type: String, default: null },
});

const store = useSpaStore();
const router = useRouter();
// inject() only works during setup: resolve the creator here. It is
// provided by the app-owned view (see reportProviders.js).
const pivotCreator = inject(PivotRendererKey, null);
// Template refs own the chart DOM; renderers draw scoped to rootEl instead
// of document.getElementById / $('#grid').
const rootEl = ref(null);
const singleGraphEl = ref(null);

const report = computed(() => props.meta.report || {});
const permissions = computed(() => props.meta.permissions || {});
const mode = computed(() => props.meta.mode || 'table');
const single = computed(
  () => Array.isArray(props.meta.args) && props.meta.args.length > 0,
);

let renderer = null;
let resizing = null;

const favoritesSnippet = computed(() => {
  const favs =
    (store.preferences &&
      store.preferences[props.meta.reportkey] &&
      store.preferences[props.meta.reportkey].favorites) ||
    props.meta.favorites ||
    {};
  const items = Object.keys(favs)
    .sort()
    .map(
      (fav) =>
        `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${fav}` +
        `<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`,
    )
    .join('');
  return (
    `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${items}` +
    `<li><a class="dropdown-item d-flex">` +
    `<button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${capfirst(ttt('save'))}</button>` +
    `<input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15">` +
    `</a></li></ul>` +
    `<button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">` +
    `<div>` +
    `<i class="fa fa-star"></i></div></button>`
  );
});

function dataUrl() {
  const hasQuery = props.search && props.search.length > 0;
  return (
    props.origin + (hasQuery ? props.search + '&format=json' : '?format=json')
  );
}

function evalLiteral(raw, fallback) {
  if (!raw || !raw.trim()) return fallback;
  // Trusted server-generated literal.

  return new Function('return [' + raw + '];')();
}

/** Evaluate a trusted JS array literal that already includes its brackets. */
function evalArrayLiteral(raw, fallback) {
  if (!raw || !raw.trim()) return fallback;

  return new Function('return (' + raw + ');')();
}

function buildPivotColModel() {
  const base = evalLiteral(props.meta.colmodel, []);
  const prefs = props.meta.preferences || {};
  if (mode.value === 'graph') {
    return [
      ...base,
      {
        name: 'graph',
        index: 'graph',
        editable: false,
        label: ' ',
        title: false,
        sortable: false,
        formatter: 'graph',
        searchoptions: { searchhidden: true },
        fixed: false,
      },
    ];
  }
  const cols = [
    ...base,
    {
      name: 'columns',
      label: ' ',
      sortable: false,
      width: prefs.label_width || 150,
      align: 'left',
      formatter: window.grid.pivotcolumns,
      search: false,
      frozen: true,
      title: false,
    },
  ];
  for (const b of props.meta.timebuckets || []) {
    cols.push({
      name: b.name,
      label: b.history ? `<i style="font-weight:normal">${b.name}</i>` : b.name,
      history: !!b.history,
      startdate: b.startdate,
      enddate: b.enddate,
      sortable: false,
      width: 90,
      align: 'center',
      // A missing renderer (misconfigured route) renders the raw value
      // instead of crashing the whole grid.
      formatter: (cellvalue, options, rowdata) =>
        renderer ? renderer.crosses(cellvalue, options, rowdata) : cellvalue,
      search: false,
      title: false,
      headerTitle: b.header,
    });
  }
  return cols;
}

function installGlobals() {
  window.reportkey = props.meta.reportkey;
  publishPreferences(props.meta);
  window.initialfilter = props.meta.filters || undefined;
  window.default_sort = props.meta.default_sort || '';
  window.currency = '';
  // The classic grid/pivot helpers read these from the window; the native
  // pivot renderer gets the same values as arguments below.
  const crosses = evalArrayLiteral(
    props.meta.cross_list ? '[' + props.meta.cross_list + ']' : '',
    [],
  );
  const crossIndexes = evalArrayLiteral(props.meta.cross_idx, []);
  const buckets = props.meta.timebuckets || [];
  window.cross = crosses;
  window.cross_idx = crossIndexes;
  window.timebuckets = buckets;
  configureGraph({
    timebuckets: buckets,
    formatNumber: window.grid?.formatNumber,
  });
  const rendererOptions = {
    prefix: store.prefix,
    dateStyleWithHours: !!props.meta.date_style_with_hours,
    mode: props.meta.mode || 'table',
    store,
    extra: props.meta.extra || {},
    d3,
    graph,
  };
  // The renderer creator was resolved during setup (inject only works
  // there). It receives the report meta as second argument so views
  // serving variant renderers (e.g. demand with/without forecast) can
  // honor the server's renderer choice.
  renderer = createRenderer(
    (options) => (pivotCreator ? pivotCreator(options, props.meta) : null),
    rendererOptions,
  );
  if (renderer) {
    renderer.init(crosses, crossIndexes, buckets);
    if (typeof renderer.installGlobals === 'function')
      renderer.installGlobals();
  }
}

function displayGrid() {
  const $ = window.jQuery;
  const editable = report.value.editable && permissions.value.haschangeperm;
  const showGraph = single.value || mode.value === 'graph';

  const opts = {
    url: dataUrl(),
    datatype: 'json',
    jsonReader: { repeatitems: false },
    beforeProcessing() {
      if (renderer)
        renderer.init(window.cross, window.cross_idx, window.timebuckets);
    },
    loadBeforeSend: function (xhr) {
      // Tell the backend which menu version we have, so it can push a
      // fresh menu together with the data when we are stale.
      try {
        if (xhr && store.menuVersion != null) {
          xhr.setRequestHeader('X-Menu-Version', String(store.menuVersion));
        }
        const prefVersion =
          store.getPreferenceVersion &&
          store.getPreferenceVersion(props.meta.reportkey);
        if (xhr && prefVersion) {
          xhr.setRequestHeader('X-Preferences-Version', String(prefVersion));
        }
      } catch {
        /* ignore */
      }
    },
    colModel: buildPivotColModel(),
    rowNum: props.meta.pagesize,
    rowList: [
      `${props.meta.pagesize}:${props.meta.pagesize}`,
      `${5 * props.meta.pagesize}:${5 * props.meta.pagesize}`,
      `${10 * props.meta.pagesize}:${10 * props.meta.pagesize}`,
      `9999999:${ttt('All')}`,
    ],
    pager: '#gridpager',
    viewrecords: true,
    pagingDuringEditing: 'cancel',
    sortingDuringEditing: 'cancel',
    reloadingDuringEditing: 'cancel',
    sortorder: props.meta.sord,
    sortname: props.meta.sidx,
    iconSet: 'fontAwesome',
    guiStyle: 'bootstrap5Primary',
    hidegrid: false,
    gridComplete: function () {
      $('#tooltip').css('display', 'none');
      if (window.bootstrap && window.bootstrap.Tooltip) {
        if (window.pivotTooltipList && window.pivotTooltipList.length) {
          for (const instance of window.pivotTooltipList) {
            if (instance && typeof instance.dispose === 'function')
              instance.dispose();
          }
        }
        window.pivotTooltipList = [];
        const triggers = document.querySelectorAll(
          '#grid .fa-warning[data-bs-toggle="tooltip"]',
        );
        window.pivotTooltipList = [...triggers].map((el) =>
          window.bootstrap.Tooltip.getOrCreateInstance(el, {
            container: 'body',
            trigger: 'hover',
            placement: el.getAttribute('data-bs-placement') || 'left',
            delay: { show: 500, hide: 100 },
          }),
        );
      }
    },
    resizeStop: () => window.grid.saveColumnConfiguration(),
    scrollRows: true,
    multiSort: true,
    headertitles: true,
    maxSortColumns: 3,
    viewSort: true,
    onSortCol: () => window.grid.saveColumnConfiguration(),
    onPaging: (pgButton) => window.grid.saveColumnConfiguration(pgButton),
    autowidth: true,
    shrinkToFit: mode.value === 'table' ? false : true,
    searching: {
      multipleSearch: true,
      multipleGroup: true,
      closeOnEscape: true,
      searchOnEnter: true,
      searchOperators: true,
      zIndex: 5000,
      width: 700,
    },
    loadError: function (xhr) {
      if (xhr.status === 401) {
        window.location.reload();
        return;
      }
      $('#load_grid').show();
      if (xhr.status === 200) {
        $('#curerror').html(ttt('Warning: no data found'));
        $('#grid').clearGridData();
      } else {
        $('#curerror').html(
          ttt('Error') + ':&nbsp;' + xhr.status + '&nbsp;' + xhr.statusText,
        );
      }
    },
    customSortOperations: {
      win: {
        operand: 'within',
        text: 'within days',
        filter: (o) =>
          o.item[o.cmName] === undefined ||
          o.item[o.cmName] === null ||
          o.item[o.cmName] === '',
      },
      ico: {
        operand: 'is child of',
        text: 'is child of',
        filter: (o) =>
          o.item[o.cmName] === undefined ||
          o.item[o.cmName] === null ||
          o.item[o.cmName] === '',
      },
    },
    height: report.value.height
      ? report.value.height
      : Math.max(
          150,
          $(window).height() -
            $('#grid').offset().top -
            report.value.heightmargin,
        ),
  };

  if (editable) {
    opts.cellsubmit = 'clientArray';
    opts.editurl = props.origin;
    opts.beforeSaveCell = window.upload.select;
  } else {
    opts.onSelectRow = function () {
      $(this).resetSelection();
    };
    opts.formatCell = function (rowid, cellname, value, iRow, iCol) {
      window.editrow = iRow;
      window.editcol = iCol;
      return value;
    };
  }

  if (props.meta.filters) {
    opts.postData = { filters: JSON.stringify(props.meta.filters) };
    opts.search = true;
  }

  // Scoped to the component root (template ref): the renderer draws into
  // rootEl / [data-d3-single] instead of document globals.
  if (showGraph && renderer)
    opts.loadComplete = (data) => {
      // Refresh cached meta/preferences from the data response.
      try {
        if (data && data.meta)
          store.setReportMeta(props.origin + props.search, data.meta);
      } catch {
        /* ignore */
      }
      let prefPatch = null;
      let mergedPrefs = null;
      try {
        if (data && (data.preferences || data.preferences_version)) {
          mergedPrefs = applyPreferencesResponse(
            store,
            props.meta.reportkey,
            data.preferences,
            data.preferences_version,
          );
          if (data.preferences && typeof data.preferences === 'object') {
            prefPatch = data.preferences;
          }
        }
      } catch {
        /* ignore */
      }
      if (prefPatch) {
        try {
          const fullPrefs =
            (store.preferences &&
              store.preferences[props.meta.reportkey]) ||
            mergedPrefs ||
            {};
          const applied = applyGridPreferenceChanges(
            window.jQuery,
            window.jQuery('#grid'),
            fullPrefs,
            prefPatch,
          );
          if (applied.reload) {
            setTimeout(() => {
              try {
                window.jQuery('#grid').trigger('reloadGrid');
              } catch {
                /* ignore */
              }
            }, 0);
          }
        } catch {
          /* ignore */
        }
      }
      // Same mechanism as preferences: a data response can carry a fresher
      // navigation menu (e.g. after a planning run created new data).
      try {
        if (store.syncMenu) store.syncMenu(data);
      } catch {
        /* ignore */
      }
      try {
        mountRenderer(renderer, rootEl.value, data);
      } catch (e) {
        console.error('Failed to draw pivot graphs', e);
      }
    };
  else {
    // Table mode has no renderer hook: still let pushed menu updates
    // through, like the preferences sync above.
    opts.loadComplete = (data) => {
      let prefPatch = null;
      let mergedPrefs = null;
      try {
        if (data && (data.preferences || data.preferences_version)) {
          mergedPrefs = applyPreferencesResponse(
            store,
            props.meta.reportkey,
            data.preferences,
            data.preferences_version,
          );
          if (data.preferences && typeof data.preferences === 'object') {
            prefPatch = data.preferences;
          }
        }
      } catch {
        /* ignore */
      }
      if (prefPatch) {
        try {
          const fullPrefs =
            (store.preferences &&
              store.preferences[props.meta.reportkey]) ||
            mergedPrefs ||
            {};
          const applied = applyGridPreferenceChanges(
            window.jQuery,
            window.jQuery('#grid'),
            fullPrefs,
            prefPatch,
          );
          if (applied.reload) {
            setTimeout(() => {
              try {
                window.jQuery('#grid').trigger('reloadGrid');
              } catch {
                /* ignore */
              }
            }, 0);
          }
        } catch {
          /* ignore */
        }
      }
      try {
        if (store.syncMenu) store.syncMenu(data);
      } catch {
        /* ignore */
      }
    };
  }

  $('#grid').jqGrid(opts);

  if (mode.value === 'table') $('#grid').jqGrid('setFrozenColumns');
  if (props.meta.filters) {
    window.grid.getFilterGroup(
      $('#grid'),
      props.meta.filters,
      true,
      $('#curfilter'),
    );
  }
  if (editable) $('th').bindFirst('click', window.upload.validateSort);
}

function displayMode(m) {
  const cleaned = (props.search || '').replace(/[?&]mode=(table|graph)/, '');
  const query = `${cleaned}${cleaned.length ? '&' : '?'}mode=${m}`;
  router.push(router.currentRoute.value.path + query);
}

/* Toolbar handlers. */
function save() {
  window.upload.save();
}

function undo() {
  window.upload.undo();
}

function showBucket() {
  store.showTimeBuckets();
}

function showExport() {
  window.grid.showExport(false, props.meta.scenario_permissions);
}

function showCustomize() {
  window.grid.showCustomize(true);
}

function importCsv() {
  window.import_show('', undefined, true);
}

function resetFilter() {
  window.grid.resetFilter();
}

function showFilter() {
  window.grid.showFilter();
}

function onFieldList(ev) {
  window.grid.showFieldList(ev.target);
}

function onKeyDownSearch(ev) {
  window.grid.keyDownSearch(ev);
}

onMounted(async () => {
  await nextTick();
  installGlobals();
  if (single.value) sizeSingleGraph();
  displayGrid();
  if (report.value.height) {
    const $ = window.jQuery;
    $('#grid').gridResize({
      handles: 's',
      minHeight: report.value.height,
      resize: () => {
        clearTimeout(resizing);
        resizing = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
      },
    });
  }
  window.addEventListener('resize', onResize);
});

function sizeSingleGraph() {
  const $ = window.jQuery;
  const graphEl =
    singleGraphEl.value ||
    (rootEl.value?.querySelector?.('#graph') ??
      document.getElementById('graph'));
  if (!graphEl) return;
  // Per-report sizing mirrors each Django template's resize block.
  // Renderers may export singleSize(el, {mode}) to match their template;
  // otherwise fall back to the resource/demand/operation default.
  try {
    if (renderer && typeof renderer.singleSize === 'function') {
      const size = renderer.singleSize(graphEl, { mode: mode.value });
      if (size && size.width > 0 && size.height > 0) {
        $(graphEl).width(size.width).height(size.height);
        return;
      }
    }
  } catch {
    /* fall through to the default sizing */
  }
  const h = $(window).height();
  $(graphEl)
    .width($(window).width() - 60)
    .height(
      h > 800 || h < 550 ? (mode.value === 'graph' ? 360 : 400) : h - 450,
    );
}

function onResize() {
  const $ = window.jQuery;
  if (
    (single.value || mode.value === 'graph') &&
    $('#grid').jqGrid('getGridParam', 'width') !== $('#content-main').width()
  ) {
    sizeSingleGraph();
    clearTimeout(resizing);
    resizing = setTimeout(() => $('#grid').trigger('reloadGrid'), 200);
  }
  $('#grid').setGridWidth($('#content-main').width());
}

onBeforeUnmount(() => {
  const $ = window.jQuery;
  window.removeEventListener('resize', onResize);
  if (window.pivotTooltipList && window.pivotTooltipList.length) {
    for (const instance of window.pivotTooltipList) {
      if (instance && typeof instance.dispose === 'function')
        instance.dispose();
    }
    window.pivotTooltipList = [];
  }
  try {
    destroyRenderer(renderer, rootEl.value);
  } catch {
    /* ignore */
  }
  renderer = null;
  configureGraph();
  try {
    if ($('#grid').data('jqGrid')) $('#grid').jqGrid('GridDestroy');
  } catch {
    /* ignore */
  }
  window.reportkey = undefined;
});
</script>
