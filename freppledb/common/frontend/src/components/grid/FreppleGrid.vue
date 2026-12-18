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
  - `save_undo_buttons`: Save/undo button group in the toolbar (shown when the report is editable and the user has change permission).
  - `toolicons`: Report-specific toolbar buttons (e.g. export, custom actions).
  - `toolicons-extra`: Additional toolbar buttons rendered after the standard set.
  - `before-table`: Extra content rendered above the grid (e.g. calendar-detail graphs, add forms). Note the kebab-case name (after_table below uses snake_case).
  - `after_table`: Extra content rendered below the grid.
  - `empty-message`: Content of the empty-state message (shown when the grid
    has no records and no active filter). Falls back to backend meta until
    the view migrates.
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
        >&nbsp;<span id="filterform" v-if="report.filterable">
          <span id="curfilter"></span>
          &nbsp;
          <div class="input-group d-inline-flex w-auto">
            <input
              id="addsearch"
              class="form-control ps-2 pe-2"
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

    <!-- Save / Undo / Actions (Django block save_undo_buttons) -->
    <div class="row">
      <div id="save_undo" class="col-auto">
        <slot name="save_undo_buttons">
          <template
            v-if="
              !report.is_popup && report.editable && permissions.haschangeperm
            "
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
            <template v-if="actions.length">
              <template v-if="actions.length === 1">
                <input
                  type="hidden"
                  name="actions"
                  id="actions"
                  :value="actions[0].name"
                />
                <button
                  class="btn btn-primary me-1"
                  disabled
                  id="actions1"
                  :name="actions[0].name"
                >
                  {{ capfirst(actions[0].label) }}
                </button>
              </template>
              <template v-else>
                <input type="hidden" name="actions" id="actions" value="" />
                <div class="dropdown d-inline">
                  <button
                    disabled
                    class="d-inline w-auto dropdown-toggle form-control"
                    type="button"
                    name="actions1"
                    id="actions1"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <span>{{ capfirst(ttt('select action')) }}</span>
                  </button>
                  <ul class="dropdown-menu" id="actionsul">
                    <li v-for="a in actions" :key="a.name">
                      <a
                        class="dropdown-item"
                        :name="a.name"
                        @click.prevent="runAction(a.name)"
                        >{{ capfirst(a.label) }}</a
                      >
                    </li>
                  </ul>
                </div>
              </template>
            </template>
          </template>
        </slot>
      </div>

      <!-- Tool icons (Django block actions). The defaults stay as fallback;
           toolicons-extra appends report-specific buttons. -->
      <div id="toolicons" class="col-auto ms-auto ver-align-middle">
        <slot name="toolicons">
          <button
            v-if="permissions.hasaddperm"
            class="btn btn-sm btn-primary me-1"
            @click="goAdd"
            data-bs-placement="top"
            v-tooltip="ttt('Create new object')"
          >
            <span class="fa fa-plus"></span>
          </button>
          <span
            v-tooltip="capfirst(ttt('Copy selected objects'))"
            class="d-inline-block"
          >
            <button
              v-if="
                permissions.hasaddperm &&
                !report.is_popup &&
                report.canDuplicate
              "
              class="btn btn-sm btn-primary me-1"
              disabled
              id="copy_selected"
              @click="showCopy"
              data-bs-placement="top"
            >
              <span class="fa fa-copy"></span>
            </button>
          </span>
          <span v-tooltip="ttt('Update objects')" class="d-inline-block">
            <button
              v-if="permissions.haschangeperm && !report.is_popup"
              class="btn btn-sm btn-primary me-1"
              id="edit_selected"
              disabled
              @click="showUpdate"
              data-bs-placement="top"
            >
              <span class="fa fa-edit"></span>
            </button>
          </span>
          <span
            v-tooltip="capfirst(ttt('Delete selected objects'))"
            class="d-inline-block"
          >
            <button
              v-if="permissions.hasdeleteperm && !report.is_popup"
              class="btn btn-sm btn-primary me-1"
              id="delete_selected"
              disabled
              data-bs-placement="top"
              @click="showDelete"
            >
              <span class="fa fa-minus"></span>
            </button>
          </span>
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
            v-if="permissions.hasaddperm"
            class="btn btn-sm d-none d-md-inline-block btn-primary me-1"
            id="csvimport"
            data-bs-placement="top"
            v-tooltip="capfirst(ttt('Import CSV or Excel file'))"
            @click="importCsv"
          >
            <span class="fa fa-arrow-up"></span>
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
            id="customize"
            class="btn btn-sm btn-primary me-1"
            @click="showCustomize"
            data-bs-placement="top"
            v-tooltip="capfirst(ttt('customize'))"
          >
            <span class="fa fa-wrench"></span>
          </button>
          <template v-if="showTreeZoom">
            <button
              id="zoomin"
              class="btn btn-sm btn-primary me-1"
              @click="zoomIn"
              data-bs-placement="top"
              v-tooltip="capfirst(ttt('zoom in'))"
            >
              <span class="fa fa-search-plus"></span>
            </button>
            <button
              id="zoomout"
              class="btn btn-sm btn-primary me-1"
              @click="zoomOut"
              data-bs-placement="top"
              v-tooltip="capfirst(ttt('zoom out'))"
            >
              <span class="fa fa-search-minus"></span>
            </button>
          </template>
        </slot>
        <slot name="toolicons-extra"></slot>
      </div>
    </div>

    <!-- Extra content slot (e.g. calendar-detail graphs and add form) -->
    <slot name="before-table"></slot>

    <!-- Grid -->
    <div class="row" id="main-row" style="text-align: center">
      <div
        id="content-main"
        class="col"
        style="min-height: 150px; margin-top: 0.7em; overflow: hidden"
      >
        <table
          id="grid"
          class="table table-striped"
          style="background-color: white"
        ></table>
        <div id="gridpager"></div>
        <div
          v-if="$slots['empty-message'] || meta.message_when_empty"
          v-show="emptyVisible"
          id="grid_empty_message"
          style="text-align: center; margin-top: 5em"
        >
          <slot name="empty-message"
            ><span v-html="meta.message_when_empty"></span
          ></slot>
        </div>
      </div>
    </div>
    <!-- Content below the table (Django block after_table) -->
    <slot name="after_table"></slot>
    <div style="text-align: center">
      <span
        id="resize-handle"
        class="fa fa-bars handle"
        :style="{
          display: canResize ? 'inline-block' : 'none',
          touchAction: 'none',
          cursor: 'ns-resize',
        }"
        @pointerdown="startResize"
      ></span>
    </div>
  </div>
</template>

<script setup>
import {
  computed,
  inject,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
} from 'vue';
import { useSpaStore } from '../../stores/spaStore';
import {
  FormatterCreatorKey,
  TreeCreatorKey,
} from '../../composables/reportProviders';
import {
  applyPreferencesResponse,
  publishPreferences,
} from '../../common/preferences';
import { applyGridPreferenceChanges } from '../../common/gridPreferences';
import d3 from '../../d3/client.js';
import graph, { configureGraph } from '../../d3/graph.js';
import {
  destroyRenderer,
  mountRenderer,
  updateRenderer,
} from '../../d3/lifecycle.js';
import DetailHeader from './DetailHeader.vue';
import { capfirst, ttt } from '../../i18n';

const props = defineProps({
  meta: { type: Object, required: true },
  origin: { type: String, required: true },
  search: { type: String, default: '' },
  // Optional callback invoked after a successful grid save (frepple.js
  // upload.save accepts an ok_callback).
  saveCallback: { type: Function, default: null },
  // Frontend-owned header overrides (static per-view content). Null falls
  // back to the backend meta values.
  title: { type: String, default: null },
  postTitle: { type: String, default: null },
  helpUrl: { type: String, default: null },
});

const emit = defineEmits(['row-selected', 'grid-ready', 'grid-data']);

const store = useSpaStore();
// inject() only works during setup: resolve the creators here. They
// are provided by the app-owned view (see reportProviders.js).
const treeCreator = inject(TreeCreatorKey, null);
const formatterCreator = inject(FormatterCreatorKey, null);
// Component root owns chart DOM; tree renderers draw scoped to it instead
// of document.getElementById('svggraph').
const rootEl = ref(null);

const report = computed(() => props.meta.report || {});
const preferences = computed(() => props.meta.preferences || {});
const variableHeight = computed(() => report.value.variableheight !== false);
const canResize = computed(
  () =>
    !!report.value.height &&
    (!variableHeight.value ||
      !preferences.value.details ||
      preferences.value.details === 'bottom'),
);
const permissions = computed(() => props.meta.permissions || {});
const actions = computed(() => props.meta.actions || []);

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

let resizeObserver = null;
let onWindowResize = null;
const isResizing = ref(false);
let resizeStartY = 0;
let resizeStartHeight = 0;
let resizeContentMain = null;
const treeRenderer = ref(null);
const emptyVisible = ref(false);
const showTreeZoom = computed(
  () => !!(treeRenderer.value && treeRenderer.value.zoom),
);

function dataUrl() {
  const hasQuery = props.search && props.search.length > 0;
  return (
    props.origin + (hasQuery ? props.search + '&format=json' : '?format=json')
  );
}

function buildColModel() {
  const raw = props.meta.colmodel || '';
  if (!raw.trim()) return [];
  // Trusted server-generated literal, exactly like base_site_grid.html.

  return new Function('return [' + raw + '];')();
}

function installGlobals() {
  window.reportkey = props.meta.reportkey;
  configureGraph({
    timebuckets: props.meta.timebuckets || [],
    formatNumber: window.grid?.formatNumber,
  });
  publishPreferences(props.meta);
  window.initialfilter = props.meta.filters || undefined;
  window.default_sort = props.meta.default_sort || '';
  window.currency = '';
  window.actions = {};
  for (const a of actions.value) {
    try {
      window.actions[a.name] = new Function(a.function);
    } catch (e) {
      console.error('Invalid action function for', a.name, e);
    }
  }
  // Time-axis globals used by gantt.header/gantt.zoom (frepple.js) and by the
  // pegging/path renderers. The legacy templates defined these inline.
  if (props.meta.report_startdate && props.meta.report_enddate) {
    const parse = (v) => new Date(String(v).replace(' ', 'T'));
    window.horizonstart = parse(props.meta.report_startdate);
    window.horizonend = parse(props.meta.report_enddate);
    window.viewstart = new Date(window.horizonstart.getTime());
    window.viewend = new Date(window.horizonend.getTime());
  }
  // TreeGrid renderers (pegging, supply path) are provided by the
  // app-owned view. They install their
  // cell formatters as globals BEFORE the colmodel is evaluated, since
  // the colmodel references them by identifier (e.g. "formatter:ganttcell").
  if (report.value.isTreeView && typeof treeCreator === 'function') {
    treeRenderer.value = treeCreator({
      prefix: store.prefix,
      d3,
      graph,
    });
    if (treeRenderer.value && treeRenderer.value.globals) {
      Object.assign(window, treeRenderer.value.globals);
    }
  }
  // Grid cell formatters are provided by the app-owned view. They
  // install their globals BEFORE the
  // colmodel is evaluated, since the colmodel references them by
  // identifier (e.g. "formatter:probfmt").
  if (typeof formatterCreator === 'function') {
    const gridRenderer = formatterCreator({
      prefix: store.prefix,
    });
    if (gridRenderer && gridRenderer.globals) {
      Object.assign(window, gridRenderer.globals);
    }
  }
}

function displayGrid() {
  const $ = window.jQuery;
  const editable = report.value.editable && permissions.value.haschangeperm;
  const multiselect =
    report.value.editable &&
    report.value.multiselect &&
    !props.meta.is_popup &&
    permissions.value.hasaddperm;

  const opts = {
    url: dataUrl(),
    datatype: 'json',
    jsonReader: { repeatitems: false },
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
    colModel: buildColModel(),
    rowNum: props.meta.pagesize,
    rowList: [
      `${props.meta.pagesize}:${props.meta.pagesize}`,
      `${5 * props.meta.pagesize}:${5 * props.meta.pagesize}`,
      `${10 * props.meta.pagesize}:${10 * props.meta.pagesize}`,
      `9999999:${ttt('All')}`,
    ],
    autoencode: true,
    pager: report.value.isTreeView ? null : '#gridpager',
    iconSet: 'fontAwesome',
    guiStyle: 'bootstrap5Primary',
    viewrecords: true,
    pagingDuringEditing: 'cancel',
    sortingDuringEditing: 'cancel',
    reloadingDuringEditing: 'cancel',
    multiSort: true,
    headertitles: true,
    maxSortColumns: 3,
    viewSort: true,
    sortorder: props.meta.sord,
    sortname: props.meta.sidx,
    page: props.meta.page,
    hidegrid: false,
    resizeStop: () => {
      if (report.value.isTreeView && window.gantt && window.gantt.redraw)
        window.gantt.redraw();
      window.grid.saveColumnConfiguration();
    },
    scrollRows: true,
    onSortCol: () => window.grid.saveColumnConfiguration(),
    onPaging: (pgButton) => window.grid.saveColumnConfiguration(pgButton),
    onRemapColumns: () => window.grid.saveColumnConfiguration(),
    sortable: true,
    autowidth: true,
    shrinkToFit: false,
    search: true,
    searching: {
      multipleSearch: true,
      multipleGroup: true,
      closeOnEscape: true,
      searchOnEnter: true,
      searchOperators: true,
      zIndex: 5000,
      width: 700,
    },
    gridComplete: function () {
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const instance of window.gridTooltipList) {
          if (instance && typeof instance.dispose === 'function')
            instance.dispose();
        }
      }
      window.gridTooltipList = [];
      for (const elem of document.querySelectorAll('#grid td')) {
        if (
          !elem.hasAttribute('data-bs-toggle') &&
          elem.scrollWidth > elem.clientWidth
        ) {
          elem.setAttribute('data-bs-toggle', 'tooltip');
          elem.setAttribute('data-bs-title', elem.textContent);
          elem.setAttribute('data-bs-placement', 'left');
        }
      }
      const triggers = document.querySelectorAll(
        '#grid [data-bs-toggle="tooltip"]',
      );
      window.gridTooltipList = [...triggers].map(
        (el) =>
          new window.bootstrap.Tooltip(el, {
            container: 'body',
            trigger: 'hover',
            delay: el.hasAttribute('data-bs-delay')
              ? JSON.parse(el.getAttribute('data-bs-delay'))
              : {
                  show: 500,
                  hide: 1000,
                },
          }),
      );
    },
    loadError: function (xhr) {
      if (xhr.status === 401) {
        window.location.reload();
        return;
      }
      if (xhr.status === 200) {
        $('#curerror').html(ttt('Warning: no data found'));
        $('#grid').clearGridData();
      } else {
        $('#curerror').html(
          ttt('Error') + ':&nbsp;' + xhr.status + '&nbsp;' + xhr.statusText,
        );
      }
    },
    loadComplete: function (data) {
      // Refresh cached meta/preferences from the data response so the store
      // stays in sync with the backend without separate API calls.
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
          if (Object.prototype.hasOwnProperty.call(prefPatch, 'height')) {
            const $ = window.jQuery;
            const prefs = fullPrefs;
            const variable = report.value.variableheight !== false;
            const newHeight =
              report.value.height &&
              (!variable || !prefs.details || prefs.details === 'bottom')
                ? prefs.height
                  ? Math.max(150, prefs.height)
                  : report.value.height
                : Math.max(
                    150,
                    $(window).height() -
                      $('#grid').offset().top -
                      (report.value.heightmargin || 85),
                  );
            if (newHeight) {
              $('#grid').jqGrid('setGridHeight', newHeight);
            }
          }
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
      // Empty-state message (mirrors the legacy message_when_empty
      // condition: no records and no active filter). The content is
      // frontend-owned via the `empty-message` slot, with backend meta
      // as the deprecated fallback.
      emptyVisible.value =
        data.records === 0 &&
        $(this).getGridParam('postData').filters === undefined;
      try {
        const box = document.getElementById('grid_empty_message');
        if (box && box.parentElement !== $(this).parent()[0])
          $(this).parent().append(box);
      } catch {
        /* ignore */
      }
      $('#curerror').html('');
      // The tree renderer scopes to the template ref mounted in onMounted().
      if (treeRenderer.value) updateRenderer(treeRenderer.value, data);
      window.upload.restoreSelection();
      // Notify embedders of each grid load (e.g. to track background tasks).
      emit('grid-data', data || null);
    },
    customSortOperations: {
      win: {
        operand: 'within',
        text: 'within days',
        filter: (options) => {
          const v = options.item[options.cmName];
          return v === undefined || v === null || v === '';
        },
      },
      ico: {
        operand: 'is child of',
        text: 'is child of',
        filter: (options) => {
          const v = options.item[options.cmName];
          return v === undefined || v === null || v === '';
        },
      },
      isnull: {
        operand: 'is null',
        text: 'is null',
        filter: (options) => {
          const v = options.item[options.cmName];
          return v === undefined || v === null || v === '';
        },
      },
    },
    height:
      report.value.height &&
      (!variableHeight.value ||
        !preferences.value.details ||
        preferences.value.details === 'bottom')
        ? preferences.value.height
          ? Math.max(150, preferences.value.height)
          : report.value.height
        : Math.max(
            150,
            $(window).height() -
              $('#grid').offset().top -
              (report.value.heightmargin || 85),
          ),
  };

  if (props.meta.is_popup) {
    opts.onSelectRow = window.grid.setSelectedRow;
  } else if (editable) {
    opts.cellEdit = true;
    opts.cellsubmit = 'clientArray';
    opts.editurl = props.origin;
    opts.afterEditCell = window.grid.afterEditCell;
    opts.beforeSaveCell = window.upload.select;
  } else {
    opts.onSelectRow = null;
    opts.singleSelectClickMode = 'toggle';
    opts.multiselect = false;
  }

  if (multiselect) {
    opts.multiselect = true;
    opts.multiboxonly = false;
    opts.noCellSelection = true;
    opts.onSelectRow = function () {
      const selection = $(this).jqGrid('getGridParam', 'selarrrow').slice();
      window.grid.markSelectedRow(selection.length);
      emit('row-selected', selection);
    };
    opts.onSelectAll = function (rowids, status) {
      emit('row-selected', status ? rowids || [] : []);
    };
    opts.formatCell = function (rowid, cellname, value, iRow, iCol) {
      window.editrow = iRow;
      window.editcol = iCol;
      return value;
    };
    opts.beforeSelectRow = selectionBefore;
  }

  if (props.meta.filters) {
    opts.postData = { filters: JSON.stringify(props.meta.filters) };
  }

  if (report.value.isTreeView) {
    Object.assign(opts, {
      pager: null,
      treeGrid: true,
      treeGridModel: 'adjacency',
      ExpandColumn: 'depth',
      treeIcons: {
        plus: 'fa-caret-right',
        minus: 'fa-caret-down',
        leaf: 'fa-genderless',
      },
      tree_root_level: 0,
      treeReader: {
        level_field: 'depth',
        parent_id_field: 'parent',
        leaf_field: 'leaf',
        expanded_field: 'expanded',
      },
      ExpandColClick: true,
      shrinkToFit: true,
    });
  }

  $('#grid').jqGrid(opts);

  if (report.value.frozenColumns > 0) $('#grid').jqGrid('setFrozenColumns');
  if (report.value.multiselect && !props.meta.is_popup) {
    $('#cb_grid.cbox').click(window.grid.markAllRows);
  }
  if (editable) $('th').bindFirst('click', window.upload.validateSort);

  const curfilter = $('#curfilter');
  window.grid.getFilterGroup($('#grid'), window.initialfilter, true, curfilter);

  /* resizing is handled by the native #resize-handle below */
}

function selectionBefore(rowid, e) {
  const $this = window.jQuery(this);
  const rows = this.rows;
  const startId = $this.jqGrid('getGridParam', 'selrow');
  if (!e.shiftKey && !e.ctrlKey && !e.target.matches('[type="checkbox"]')) {
    $this.jqGrid('resetSelection');
  }
  if (!e.shiftKey || !startId) return true;
  const startRow = rows.namedItem(startId);
  const endRow = rows.namedItem(rowid);
  const selRowIds = $this.jqGrid('getGridParam', 'selarrrow');
  const iStart = startRow.rowIndex;
  const iEnd = endRow.rowIndex;
  for (let i = Math.min(iStart, iEnd); i <= Math.max(iStart, iEnd); i++) {
    if (i !== endRow.rowIndex) {
      if (window.jQuery.inArray(rows[i].id, selRowIds) < 0)
        $this.jqGrid('setSelection', rows[i].id, false);
    } else if (window.jQuery.inArray(rows[i].id, selRowIds) >= 0) {
      $this.jqGrid('setSelection', rows[i].id, false);
    }
  }
  return true;
}

/* Toolbar handlers delegating to the shared frepple.js library. */
function save() {
  window.upload.save(props.saveCallback || undefined);
}

function undo() {
  window.upload.undo();
}

function runAction(name) {
  window.jQuery('#actions').val(name);
  window.jQuery('#actions1 span').text(name);
  window.grid.runAction(name);
}

function showCopy() {
  window.grid.showCopy();
}

function showUpdate() {
  window.grid.showUpdate(props.origin);
}

function showDelete() {
  window.grid.showDelete(props.origin);
}

function showBucket() {
  store.showTimeBuckets();
}

function showExport() {
  window.grid.showExport(true, props.meta.scenario_permissions);
}

function showCustomize() {
  window.grid.showCustomize(false);
}

function zoomIn() {
  if (window.gantt && window.gantt.zoom) window.gantt.zoom(0.5);
}

function zoomOut() {
  if (window.gantt && window.gantt.zoom) window.gantt.zoom(2.0);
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

function goAdd() {
  const m = props.meta.model;
  if (!m) return;
  window.location.href = `${store.prefix}/data/${m.app_label}/${m.model_name}/add/`;
}

function setupResize() {
  const $ = window.jQuery;
  const contentMain = document.getElementById('content-main');
  if (!contentMain) return;
  resizeObserver = new ResizeObserver(() => {
    $('#grid').setGridWidth($('#content-main').width());
  });
  resizeObserver.observe(contentMain);
  onWindowResize = () => {
    let h = $(window).height() - $('#grid').offset().top - 63;
    if (h < 150) h = 150;
    $('#grid').setGridWidth($('#content-main').width());
    if (!report.value.height) $('#grid').setGridHeight(h);
  };
  $(window).bind('resize', onWindowResize);
}

function startResize(e) {
  if (!canResize.value) return;
  isResizing.value = true;
  resizeStartY = e.clientY;
  resizeContentMain = document.getElementById('content-main');
  resizeStartHeight = resizeContentMain
    ? resizeContentMain.getBoundingClientRect().height
    : 0;
  try {
    e.target.setPointerCapture(e.pointerId);
  } catch {
    /* ignore */
  }
}

function handleResizeMove(e) {
  if (!isResizing.value || !resizeContentMain) return;
  const newHeight = Math.max(
    150,
    resizeStartHeight + (e.clientY - resizeStartY),
  );
  resizeContentMain.style.height = newHeight + 'px';
  const $grid = window.jQuery?.('#grid');
  if ($grid && typeof $grid.setGridHeight === 'function')
    $grid.setGridHeight(newHeight - 52);
}

function handleResizeEnd() {
  if (!isResizing.value) return;
  isResizing.value = false;
  resizeContentMain = null;
  try {
    window.grid?.saveColumnConfiguration?.();
  } catch {
    /* ignore */
  }
}

function setupDragUpload() {
  if (!permissions.value.hasaddperm) return;
  if (
    typeof window.isDragnDropUploadCapable === 'function' &&
    !window.isDragnDropUploadCapable()
  )
    return;
  const $ = window.jQuery;
  $('#content-main')
    .on('dragover', function (e) {
      if (e.originalEvent.dataTransfer.types) {
        for (const t of e.originalEvent.dataTransfer.types) {
          if (t === 'Files') {
            $('#content-main').addClass('dropfile');
            e.stopPropagation();
            e.preventDefault();
          }
        }
      }
    })
    .on('dragleave', function (e) {
      $('#content-main').removeClass('dropfile');
      e.stopPropagation();
      e.preventDefault();
    })
    .on('drop', function (e) {
      if (e.originalEvent.dataTransfer.files.length > 0) {
        window.import_show(
          '',
          undefined,
          true,
          undefined,
          e.originalEvent.dataTransfer.files,
        );
        e.preventDefault();
      }
    });
}

onMounted(async () => {
  await nextTick();
  installGlobals();
  displayGrid();
  if (treeRenderer.value && treeRenderer.value.init) {
    treeRenderer.value.init();
  }
  // Bind the tree renderer to the component root; its data arrives through
  // loadComplete -> update().
  if (treeRenderer.value && rootEl.value) {
    try {
      mountRenderer(treeRenderer.value, rootEl.value);
    } catch {
      /* data arrives via loadComplete */
    }
  }
  setupResize();
  setupDragUpload();
  window.addEventListener('pointermove', handleResizeMove);
  window.addEventListener('pointerup', handleResizeEnd);
  emit('grid-ready');
});

onBeforeUnmount(() => {
  const $ = window.jQuery;
  if (window.gridTooltipList && window.gridTooltipList.length) {
    for (const instance of window.gridTooltipList) {
      if (instance && typeof instance.dispose === 'function')
        instance.dispose();
    }
    window.gridTooltipList = [];
  }
  try {
    destroyRenderer(treeRenderer.value, rootEl.value);
  } catch {
    /* ignore */
  }
  treeRenderer.value = null;
  if (resizeObserver) {
    resizeObserver.disconnect();
    resizeObserver = null;
  }
  window.removeEventListener('pointermove', handleResizeMove);
  window.removeEventListener('pointerup', handleResizeEnd);
  if (onWindowResize) {
    $(window).unbind('resize', onWindowResize);
    onWindowResize = null;
  }
  try {
    // Move the empty-state message back to its Vue-rendered home before
    // jqGrid destroys its wrapper (which would otherwise take the
    // Vue-managed node with it and break unmount).
    const box = document.getElementById('grid_empty_message');
    const home = document.getElementById('content-main');
    if (box && home && box.parentElement !== home) home.appendChild(box);
    if ($('#grid').data('jqGrid')) $('#grid').jqGrid('GridDestroy');
  } catch {
    /* ignore */
  }
  window.reportkey = undefined;
});
</script>
