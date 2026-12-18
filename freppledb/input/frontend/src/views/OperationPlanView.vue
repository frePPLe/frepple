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
    <!-- Report title + tools + object tabs (shared detail header) -->
    <DetailHeader :meta="meta">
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

    <!-- Save / Undo / Actions / toolicons -->
    <div class="row">
      <div id="save_undo" class="col-auto">
        <template
          v-if="!meta.is_popup && report.editable && permissions.haschangeperm"
        >
          <span
            v-tooltip="capfirst(ttt('save changes'))"
            class="d-inline-block me-1"
          >
            <button class="btn btn-primary" disabled id="save">
              <i class="fa fa-spinner fa-spin d-none"></i>
              {{ capfirst(ttt('Save')) }}
            </button>
          </span>
          <span
            v-tooltip="capfirst(ttt('undo changes'))"
            class="d-inline-block me-1"
          >
            <button class="btn btn-primary" disabled id="undo">
              {{ capfirst(ttt('Undo')) }}
            </button>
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
                    <a class="dropdown-item" :name="a.name">{{
                      capfirst(a.label)
                    }}</a>
                  </li>
                </ul>
              </div>
            </template>
          </template>
        </template>
      </div>

      <div id="toolicons" class="col-auto ver-align-middle ms-auto">
        <div class="btn-group me-1" role="group">
          <button
            data-bs-placement="top"
            v-tooltip="capfirst(ttt('display table'))"
            class="btn btn-sm btn-primary"
            type="button"
            id="gridmode"
            name="mode"
          >
            <span class="fa fa-table fa-lg" style="margin: 2px 0 3px 0"></span>
          </button>
          <button
            data-bs-placement="top"
            v-tooltip="capfirst(ttt('display kanban cards'))"
            class="btn btn-sm btn-primary"
            type="button"
            id="kanbanmode"
            name="mode"
          >
            <span
              class="fa fa-columns fa-lg"
              style="margin: 2px 0 3px 0"
            ></span>
          </button>
          <div
            class="btn-group dropdown"
            data-bs-placement="top"
            v-tooltip="capfirst(ttt('display calendar'))"
          >
            <button
              type="button"
              id="calendarmode"
              name="mode"
              class="btn btn-sm btn-primary dropdown-toggle"
              data-bs-toggle="dropdown"
              aria-haspopup="true"
              aria-expanded="false"
            >
              <span class="fa fa-calendar-o"></span>
              <span class="caret"></span>
            </button>
            <ul class="dropdown-menu">
              <li class="dropdown-item" id="calendarmonth">
                <a href="#">{{ capfirst(ttt('month')) }}</a>
              </li>
              <li class="dropdown-item" id="calendarweek">
                <a href="#">{{ capfirst(ttt('week')) }}</a>
              </li>
              <li class="dropdown-item" id="calendarday">
                <a href="#">{{ capfirst(ttt('day')) }}</a>
              </li>
            </ul>
          </div>
        </div>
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
              permissions.hasaddperm && !meta.is_popup && report.canDuplicate
            "
            class="btn btn-sm btn-primary me-1"
            disabled
            id="copy_selected"
            @click="triggerCopy"
            data-bs-placement="top"
          >
            <span class="fa fa-copy"></span>
          </button>
        </span>
        <span
          v-tooltip="capfirst(ttt('Delete selected objects'))"
          class="d-inline-block"
        >
          <button
            v-if="permissions.hasdeleteperm && !meta.is_popup"
            class="btn btn-sm btn-primary me-1"
            disabled
            id="delete_selected"
            @click="triggerDelete"
            data-bs-placement="top"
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
          class="btn d-none btn-sm btn-primary me-1"
          id="zoomin"
          data-bs-placement="top"
          v-tooltip="capfirst(ttt('Zoom in'))"
        >
          <span class="fa fa-search-plus"></span>
        </button>
        <button
          class="btn d-none btn-sm btn-primary me-1"
          id="zoomout"
          data-bs-placement="top"
          v-tooltip="capfirst(ttt('Zoom out'))"
        >
          <span class="fa fa-search-minus"></span>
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
          class="btn btn-sm btn-primary"
          @click="showCustomize"
          data-bs-placement="top"
          v-tooltip="capfirst(ttt('customize'))"
        >
          <span class="fa fa-wrench"></span>
        </button>
      </div>
    </div>

    <!-- Grid / kanban / calendar containers -->
    <div>
      <div class="row text-center">
        <div
          id="content-main"
          class="col-md-12"
          style="min-height: 150px; margin-top: 0.7em; overflow: hidden"
        >
          <div id="tablemode" :class="{ 'd-none': mode !== 'table' }">
            <table
              id="grid"
              class="table table-striped"
              style="background-color: white"
            ></table>
            <div id="gridpager"></div>
          </div>
          <div
            id="calendar"
            :class="['col-md-12', { 'd-none': !isCalendarMode }]"
          >
            <calendar-board
              v-if="isCalendarMode"
              :key="'cal-' + boardKey"
              :height="contentHeight"
              :report-path="reportPath"
              :search="search"
              :calendar-mode="calendarView"
              :anchor-date="meta.current_date"
              :default-calendarmode="report.calendarmode"
              :horizon-start="meta.report_startdate"
              :horizon-end="meta.report_enddate"
              :editable="canEdit"
              :store="store"
            />
          </div>
          <div
            id="kanban"
            :class="['row', { 'd-none': mode !== 'kanban' }]"
          ></div>
        </div>
      </div>
      <div class="row" style="text-align: center">
        <div class="col">
          <span
            id="resize-handle"
            class="fa fa-bars handle"
            style="display: inline-block; touch-action: none; cursor: ns-resize"
          ></span>
        </div>
      </div>

      <svg width="0" height="0">
        <defs id="gradients"></defs>
      </svg>
    </div>

    <!-- Detail widget / kanban Vue app host -->
    <div style="min-height: 120px">
      <div v-if="widgetStatus === 'loading'" class="text-center py-4">
        <div class="spinner-border" role="status" aria-hidden="true"></div>
      </div>
      <div
        v-else-if="widgetStatus === 'error'"
        class="alert alert-warning py-2 mt-2"
      >
        Detail panel failed to load
        <button
          class="btn btn-sm btn-outline-secondary ms-2"
          type="button"
          @click="retryInit"
        >
          Retry
        </button>
      </div>
      <div id="app"></div>
    </div>
    <div
      id="popup"
      class="modal fade in"
      role="dialog"
      style="z-index: 10000"
    ></div>
  </div>
</template>

<script setup>
import {
  computed,
  onMounted,
  onBeforeUnmount,
  nextTick,
  ref,
  watch,
} from 'vue';
import { useRoute } from 'vue-router';
import { useSpaStore } from '@spa';
const BUNDLE_SCRIPTS = (store) => {
  // Mirror the Django {% if not debug_js %}.min{% endif %} convention: the
  // Gruntfile only minifies when DEBUG_JS is off, so load the matching file.
  const suffix = store && store.ui && store.ui.debug_js ? '' : '.min';
  return [
    { src: `/static/common/src/preferencesService${suffix}.js` },
    { src: `/static/common/src/favoritesService${suffix}.js` },
    // The widget is an ES module build: as a module it keeps its top-level
    // bindings private (a classic script leaks them as globals).
    { src: '/static/input/main.js', module: true },
    { src: '/static/js/frepple-favoritedetails.min.js' },
  ];
};

import {
  OP_MOUNT,
  OP_MOUNTED,
  OP_UNMOUNT,
  OP_UNMOUNTED,
} from '../operationplan/protocol.js';
import {
  applyGridPreferenceChanges,
  applyPreferencesResponse,
  callWidget,
  publishPreferences,
} from '@spa';
import {
  boardDirtyRows,
  clearBoardChanges,
} from '../components/operationplan/boardState';

function loadScript(src, asModule = false) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-spa-op="${src}"]`);
    if (existing) {
      resolve();
      return;
    }
    const el = document.createElement('script');
    // Module scripts run in their own scope and execute once per URL.
    if (asModule) el.type = 'module';
    el.src = src;
    el.dataset.spaOp = src;
    el.onload = () => resolve();
    el.onerror = () => reject(new Error(`failed to load ${src}`));
    document.head.appendChild(el);
  });
}

function useOperationPlanReport({ meta, origin, store }) {
  let mode = 'table';
  const modeRef = ref('table');
  let calendarmode = 'duration';
  let groupingdir = 'asc';
  let grouping = null;
  let resizing = null;
  let loaded = false;
  const widgetStatus = ref('idle');
  const widgetError = ref(null);
  const contentHeight = ref(null);
  let widgetGen = 0;

  const serviceUrl =
    meta.extra && meta.extra.proxied
      ? `/svc/${store.database}/`
      : `${location.protocol}//${meta.extra && meta.extra.port}/`;
  const serviceToken = (meta.extra && meta.extra.token) || '';

  let initialfilter = meta.filters || undefined;
  let thefilter = initialfilter;

  const report = meta.report || {};
  const permissions = meta.permissions || {};
  const editable = !!(report.editable && permissions.haschangeperm);

  function installGlobals() {
    // frepple.js grid globals
    window.reportkey = meta.reportkey;
    publishPreferences(meta);
    window.initialfilter = initialfilter;
    window.default_sort = meta.default_sort || '';
    window.currency = '';
    // input bundle globals (config.js reads these)
    window.editable = editable;
    window.service_url = serviceUrl;
    window.svc_url = serviceUrl;
    window.operationplanChanges = {};
    window.isDataSaved = false;
    window.mode = mode;
    window.service_token = serviceToken;
    window.groupingcfg = (meta.extra && meta.extra.groupingcfg) || null;
    window.groupBy = (meta.extra && meta.extra.groupBy) || null;
    window.default_operationplan_type =
      (meta.extra && meta.extra.default_operationplan_type) || null;
    window.language = store.language;
    window.currentdate = meta.extra && meta.extra.currentdate;

    // Actions defined on the report (e.g. status changes)
    window.actions = {};
    for (const a of meta.actions || []) {
      try {
        window.actions[a.name] = new Function(a.function);
      } catch {
        /* ignore */
      }
    }

    // An explicit ?mode= in the URL wins over saved preferences so that
    // deep links boot directly into the requested mode. The backend
    // rejects ?mode=gantt before metadata is produced.
    let urlMode = null;
    try {
      urlMode = new URLSearchParams(origin.search || '').get('mode');
    } catch {
      /* ignore malformed query strings */
    }
    if (
      urlMode &&
      [
        'table',
        'kanban',
        'calendarmonth',
        'calendarweek',
        'calendarday',
      ].includes(urlMode)
    ) {
      mode = urlMode;
    } else {
      mode = (meta.preferences && meta.preferences.mode) || 'table';
      if (mode === 'gantt') mode = 'table'; // stale Gantt preference removed server-side; never render it
    }
    calendarmode =
      (meta.preferences && meta.preferences.calendarmode) ||
      report.calendarmode ||
      'duration';
    grouping = (meta.preferences && meta.preferences.grouping) || null;
    groupingdir = (meta.preferences && meta.preferences.groupingdir) || 'asc';
    window.mode = mode;
    modeRef.value = mode;
  }

  function evalLiteral(raw, fallback) {
    if (!raw || !raw.trim()) return fallback;

    return new Function('return [' + raw + '];')();
  }

  function dataUrl() {
    const hasQuery = origin.search && origin.search.length > 0;
    return (
      origin.path +
      origin.prefix +
      (origin.search || '') +
      (hasQuery ? '&format=json' : '?format=json')
    );
  }

  /* ---------------- toolbar / mode helpers ---------------- */

  function setActiveButton(buttonId) {
    for (const id of ['#gridmode', '#kanbanmode', '#calendarmode']) {
      window.jQuery(id).removeClass('active');
    }
    window.jQuery(`#${buttonId}`).addClass('active');
  }

  function setVisibleByMode(m) {
    // Visibility of the table/calendar containers is driven reactively
    // by OperationPlanView; nothing to do here.
    window.__spaOpMode = m;
  }

  let dispatchQueue = [];

  function dispatchToApp(name, detail) {
    const el = document.getElementById('app');
    const payload = { detail };
    if (widgetStatus.value === 'ready' && el) {
      el.dispatchEvent(new CustomEvent(name, payload));
      return;
    }
    dispatchQueue.push({ name, payload });
  }

  function flushDispatchQueue() {
    const el = document.getElementById('app');
    if (!el) return;
    while (dispatchQueue.length) {
      const it = dispatchQueue.shift();
      el.dispatchEvent(new CustomEvent(it.name, it.payload));
    }
  }

  function attemptModeChange(targetMode, fn) {
    dispatchToApp('attemptModeChange', {
      mode: targetMode,
      modeChangeFunction: fn,
    });
  }

  function onPreferencesSynced(event) {
    const detail = event?.detail;
    if (!detail || detail.preferenceKey !== meta.reportkey) return;
    const patch = detail.patch || {};
    const prefs = detail.document || {};
    if (Object.prototype.hasOwnProperty.call(patch, 'grouping')) {
      grouping = prefs.grouping ?? null;
    }
    if (Object.prototype.hasOwnProperty.call(patch, 'groupingdir')) {
      groupingdir = prefs.groupingdir || 'asc';
    }
    if (Object.prototype.hasOwnProperty.call(patch, 'calendarmode')) {
      calendarmode = prefs.calendarmode || calendarmode;
    }
    if (Object.prototype.hasOwnProperty.call(patch, 'mode')) {
      const target = prefs.mode;
      const valid = [
        'table',
        'kanban',
        'calendarmonth',
        'calendarweek',
        'calendarday',
      ];
      if (
        valid.includes(target) &&
        target !== mode &&
        !(typeof hasBoardChanges === 'function' && hasBoardChanges())
      ) {
        mode = target;
        window.mode = target;
        if (window.preferences) window.preferences.mode = target;
        modeRef.value = target;
        dispatchToApp('setMode', { mode: target });
        setVisibleByMode(target);
        setActiveButton(
          target === 'table'
            ? 'gridmode'
            : target === 'kanban'
              ? 'kanbanmode'
              : 'calendarmode',
        );
      }
    }
  }

  function switchMode(m, buttonId) {
    window.preferences.height = Math.floor(
      window.jQuery('#content-main').height(),
    );
    mode = m;
    window.mode = m;
    window.preferences.mode = m;
    modeRef.value = m;
    dispatchToApp('setMode', { mode: m });
    setVisibleByMode(m);
    setActiveButton(buttonId);
    window.grid.saveColumnConfiguration();
  }

  /* ---------------- grid ---------------- */

  function getVisibleSelectedIds() {
    const $ = window.jQuery;
    const pageIDs =
      ($('#grid').jqGrid && $('#grid').jqGrid('getDataIDs')) || [];
    const selectedRefs = window.upload.selectedReferences || [];
    if (selectedRefs.length === 0) {
      window.upload.selectedRows = [];
    } else {
      window.upload.selectedRows = pageIDs.filter((id) => {
        const rowData = $('#grid').getRowData(id);
        return selectedRefs.includes(rowData.operationplan__reference);
      });
    }
    return window.upload.selectedRows;
  }
  window.getVisibleSelectedIds = getVisibleSelectedIds;

  function displayongrid(id, columnid, value) {
    const $ = window.jQuery;
    $('#' + id)
      .removeClass('edited')
      .addClass('edited');
    const baseCol = columnid.includes('__')
      ? columnid.substring(columnid.lastIndexOf('__') + 2)
      : columnid;
    if (
      baseCol === 'startdate' ||
      baseCol === 'enddate' ||
      baseCol === 'quantity' ||
      baseCol === 'quantity_completed' ||
      baseCol === 'remark' ||
      (baseCol === 'status' &&
        ['proposed', 'approved', 'confirmed', 'completed', 'closed'].indexOf(
          value,
        ) > -1)
    ) {
      let targetCol = baseCol;
      const cols = $('#grid').jqGrid('getGridParam', 'colModel') || [];
      let targetColName = null;
      const prefixedCol = 'operationplan__' + baseCol;
      for (const c of cols) {
        if (c.name === columnid) {
          targetCol = columnid;
          targetColName = columnid;
          break;
        }
      }
      if (!targetColName) {
        for (const c of cols) {
          if (c.name === prefixedCol) {
            targetColName = prefixedCol;
            break;
          }
          if (c.name === baseCol) targetColName = baseCol;
        }
      }
      if (targetColName) targetCol = targetColName;
      $('#grid').jqGrid('setCell', id, targetCol, value, 'dirty-cell');
      $('#save, #undo')
        .removeClass('btn-primary btn-danger')
        .addClass('btn-danger')
        .prop('disabled', false);
    }
  }
  window.displayongrid = displayongrid;

  function setHeights(e, $el) {
    const $ = window.jQuery;
    const h = $el && $el.height ? $el.height() : $('#content-main').height();
    $('#grid').setGridWidth($('#content-main').width());
    $('#grid').setGridHeight(h - 60);
    $('.column-body')
      .removeClass('d-none')
      .css('height', h - 60);
  }
  window.setHeights = setHeights;

  function extraPreference() {
    const $ = window.jQuery;
    const tmp = {
      height: Math.floor($('#content-main').height()),
      width: Math.floor($('#fields').width() || 0),
      mode,
      calendarmode,
      columns: (window.preferences && window.preferences.columns) || undefined,
      grouping,
      groupingdir,
      detailwidth: Math.floor($('#detailspanel').width() || 0),
      widgets:
        window.preferences && window.preferences.widgets !== undefined
          ? window.preferences.widgets
          : undefined,
    };
    const appEl = document.getElementById('app');
    if (appEl) {
      try {
        const evt = new CustomEvent('collect-preferences', { detail: tmp });
        appEl.dispatchEvent(evt);
        const nd = evt.detail;
        if (nd && typeof nd === 'object') Object.assign(tmp, nd);
      } catch (err) {
        console.warn('Failed to collect preferences from Vue', err);
      }
    }
    return tmp;
  }
  window.extraPreference = extraPreference;

  function extraSearchUpdate(filter) {
    thefilter = filter;
    initialfilter = filter;
    if (window.preferences && window.preferences.mode === 'kanban') return true;
    if (
      window.preferences &&
      window.preferences.mode &&
      window.preferences.mode.startsWith('calendar')
    )
      return true;
    return false;
  }
  window.extraSearchUpdate = extraSearchUpdate;

  function getDirtyData() {
    const $ = window.jQuery;
    if (mode === 'kanban' || String(mode).startsWith('calendar')) {
      initialfilter = thefilter;
      return undefined;
    }
    const dirty = $('#grid').getChangedCells('dirty');
    for (const c of dirty) {
      const ref = $('#grid').jqGrid(
        'getCell',
        c.id,
        'operationplan__reference',
      );
      if (ref) c.operationplan__reference = ref;
    }
    return dirty;
  }
  window.getDirtyData = getDirtyData;

  function saveData(rows, ok_callback) {
    const $ = window.jQuery;
    $.ajax({
      url: serviceUrl + 'operationplan/',
      data: JSON.stringify(rows),
      type: 'POST',
      headers: { Authorization: 'Bearer ' + serviceToken },
      contentType: 'application/json',
      success: function () {
        dispatchToApp('triggerUndo', { execute: 'undo' });
        window.upload.undo();
        $('#save i').addClass('hidden');
        $('.ng-dirty').removeClass('ng-dirty');
        if (typeof ok_callback !== 'undefined') ok_callback();
        window.isDataSaved = true;
        if (mode === 'table') {
          $('#grid')
            .jqGrid('setGridParam', { datatype: 'json' })
            .trigger('reloadGrid');
        }
      },
      error: window.ajaxerror,
    });
    window.operationplanChanges = {};
  }
  window.saveData = saveData;

  function buildGridOptions() {
    const $ = window.jQuery;
    const multiselect =
      report.editable &&
      report.multiselect &&
      !meta.is_popup &&
      permissions.hasaddperm;
    const opts = {
      url: dataUrl(),
      datatype: mode === 'table' ? 'json' : 'local',
      jsonReader: { repeatitems: false },
      loadBeforeSend: function (xhr) {
        try {
          if (xhr && store.menuVersion != null) {
            xhr.setRequestHeader('X-Menu-Version', String(store.menuVersion));
          }
          const prefVersion =
            store.getPreferenceVersion &&
            store.getPreferenceVersion(meta.reportkey);
          if (xhr && prefVersion) {
            xhr.setRequestHeader('X-Preferences-Version', String(prefVersion));
          }
        } catch {
          /* ignore */
        }
      },
      colModel: evalLiteral(meta.colmodel, []),
      rowNum: meta.pagesize,
      rowList: [
        `${meta.pagesize}:${meta.pagesize}`,
        `${5 * meta.pagesize}:${5 * meta.pagesize}`,
        `${10 * meta.pagesize}:${10 * meta.pagesize}`,
        `9999999:${ttt('All')}`,
      ],
      autoencode: true,
      pager: '#gridpager',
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
      sortorder: meta.sord,
      sortname: meta.sidx,
      page: meta.page,
      hidegrid: false,
      scrollRows: true,
      onSortCol: () => window.grid.saveColumnConfiguration(),
      onPaging: (pgButton) => window.grid.saveColumnConfiguration(pgButton),
      resizeStop: () => window.grid.saveColumnConfiguration(),
      autowidth: true,
      shrinkToFit: false,
      height: report.height
        ? report.height
        : Math.max(
            150,
            $(window).height() -
              $('#grid').offset().top -
              (report.heightmargin || 85),
          ),
      onSelectRow: function (rowid, status) {
        const rowData = $('#grid').getRowData(rowid);
        const reference = rowData.operationplan__reference
          ? rowData.operationplan__reference
          : rowid;
        const selarrrow = $('#grid').jqGrid('getGridParam', 'selarrrow') || [];
        const rowIds = selarrrow.filter((x) => String(x) !== 'cb');
        const selectedReferences = rowIds.map((rowId) => {
          const rd = $('#grid').getRowData(rowId);
          return rd && rd.operationplan__reference
            ? rd.operationplan__reference
            : rowId;
        });
        dispatchToApp('singleSelect', {
          execute: 'displayInfo',
          reference,
          status,
          selectedRows: rowIds,
          selectedReferences,
        });
        window.upload.selectedRows = rowIds;
        window.upload.selectedReferences = selectedReferences;
      },
      onSelectAll: function (aRowids, status) {
        dispatchToApp('allSelect', {
          execute: 'displayInfo',
          status,
          selectedRows: aRowids,
        });
        $('#actions1').prop('disabled', !status);
        const sel = $('#grid').jqGrid('getGridParam', 'selarrrow') || [];
        window.upload.selectedRows = sel.filter((x) => x.id !== 'cb');
        window.upload.selectedReferences = window.upload.selectedRows.map(
          (rowId) => {
            const rd = $('#grid').getRowData(rowId);
            return rd.operationplan__reference || rowId;
          },
        );
      },
      afterSaveCell: function (rowid, cellname, value) {
        const rowData = $('#grid').getRowData(rowid);
        const reference = rowData.operationplan__reference
          ? rowData.operationplan__reference
          : rowid;
        dispatchToApp('displayonpanel', {
          rowid,
          reference,
          field: cellname,
          value,
        });
        window.isDataSaved = false;
      },
      multiboxonly: false,
      loadComplete: function (data) {
        onLoadComplete(data);
      },
    };
    if (editable) {
      opts.cellEdit = true;
      opts.cellsubmit = 'clientArray';
      opts.editurl = origin.path + origin.prefix;
      opts.afterEditCell = window.grid.afterEditCell;
      opts.beforeSaveCell = window.upload.select;
    }
    if (multiselect) {
      opts.multiselect = true;
      opts.noCellSelection = true;
      opts.formatCell = function (rowid, cellname, value, iRow, iCol) {
        window.editrow = iRow;
        window.editcol = iCol;
        return value;
      };
    }
    if (meta.filters) opts.postData = { filters: JSON.stringify(meta.filters) };
    return opts;
  }

  function onLoadComplete(data) {
    const $ = window.jQuery;
    let prefPatch = null;
    let mergedPrefs = null;
    try {
      if (data && (data.preferences || data.preferences_version)) {
        mergedPrefs = applyPreferencesResponse(
          store,
          meta.reportkey,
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
          (store.preferences && store.preferences[meta.reportkey]) ||
          mergedPrefs ||
          {};
        const applied = applyGridPreferenceChanges(
          $,
          $('#grid'),
          fullPrefs,
          prefPatch,
        );
        if (Object.prototype.hasOwnProperty.call(prefPatch, 'height')) {
          const h = Math.max(150, Math.floor(Number(fullPrefs.height) || 0));
          if (h) {
            contentHeight.value = h;
            $('#content-main').css('height', h + 'px');
            if (typeof window.setHeights === 'function') window.setHeights();
          }
        }
        if (applied.reload) {
          setTimeout(() => {
            try {
              $('#grid').trigger('reloadGrid');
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
    const pageSelectedIDs = getVisibleSelectedIds();
    const changed = Object.keys(window.operationplanChanges || {});
    if (changed.length > 0) {
      for (const reference of changed) {
        if (pageSelectedIDs.includes(reference)) {
          for (const field of Object.keys(
            window.operationplanChanges[reference],
          )) {
            try {
              const selarrrow =
                $('#grid').jqGrid('getGridParam', 'selarrrow') || [];
              let rowId = reference;
              const found = selarrrow.find(
                (id) =>
                  String(id) === String(reference) ||
                  $('#grid').jqGrid(
                    'getCell',
                    id,
                    'operationplan__reference',
                  ) === reference,
              );
              if (found) rowId = found;
              displayongrid(
                rowId,
                field,
                window.operationplanChanges[reference][field],
              );
            } catch {
              /* ignore */
            }
          }
        }
      }
    }
    $('#curerror').html('');
    getVisibleSelectedIds().forEach((op) =>
      $('#grid').jqGrid('setSelection', op, false),
    );
    const scrollToId = getVisibleSelectedIds()[0];
    if (scrollToId && $('#' + scrollToId).length) {
      $('#grid')
        .closest('.ui-jqgrid-bdiv')
        .scrollTop($('#' + scrollToId).position().top);
    }
    const selectedRowId = getVisibleSelectedIds()[0];
    if (getVisibleSelectedIds().length === 1) {
      const rd = $('#grid').getRowData(selectedRowId);
      const ref = rd.operationplan__reference
        ? rd.operationplan__reference
        : selectedRowId;
      dispatchToApp('displayonpanel', rd);
      dispatchToApp('singleSelect', {
        execute: 'displayInfo',
        reference: ref,
        selectedRows: [selectedRowId],
        selectedReferences: [ref],
      });
    } else if (getVisibleSelectedIds().length > 1) {
      const selectiondata = [];
      for (const x of getVisibleSelectedIds())
        selectiondata.push($('#grid').getRowData(x));
      dispatchToApp('processAggregatedInfo', {
        selectiondata,
        colModel: $('#grid').jqGrid('getGridParam', 'colModel'),
      });
    } else {
      dispatchToApp('allSelect', {
        execute: 'displayInfo',
        status: false,
        selectedRows: [],
      });
    }
    void data;
  }

  function initGrid() {
    const $ = window.jQuery;
    $('#grid').jqGrid(buildGridOptions());
    if (report.frozenColumns > 0) $('#grid').jqGrid('setFrozenColumns');
    if (editable) $('th').bindFirst('click', window.upload.validateSort);
    if (meta.filters)
      window.grid.getFilterGroup(
        $('#grid'),
        meta.filters,
        true,
        $('#curfilter'),
      );

    $('#grid').jqGrid('setGridParam', { singleSelectClickMode: 'selectonly' });
  }

  function loadKanbanCardTemplate() {
    if (window.kanban_card_template) {
      window.kanban_card_template_promise = Promise.resolve(
        window.kanban_card_template,
      );
      return window.kanban_card_template_promise;
    }
    window.kanban_card_template_promise = fetch(
      `${store.prefix}/input/kanbancard.html/`,
      {
        credentials: 'same-origin',
      },
    )
      .then((resp) => (resp.ok ? resp.text() : ''))
      .then((html) => {
        const clean = html
          .replace(/\{%\s*verbatim\s*%\}/g, '')
          .replace(/\{%\s*endverbatim\s*%\}/g, '');
        window.kanban_card_template = clean;
        return clean;
      })
      .catch(() => '');
    return window.kanban_card_template_promise;
  }

  async function init() {
    const $ = window.jQuery;
    if (loaded || !$) return;
    loaded = true;
    const gen = ++widgetGen;
    document.addEventListener('preferences:synced', onPreferencesSynced);
    installGlobals();
    await loadKanbanCardTemplate();
    widgetStatus.value = 'loading';
    widgetError.value = null;
    try {
      await Promise.all(
        BUNDLE_SCRIPTS(store).map((s) => loadScript(s.src, s.module)),
      );
    } catch (err) {
      if (gen !== widgetGen) return;
      widgetStatus.value = 'error';
      widgetError.value = (err && err.message) || String(err);
      loaded = false;
      return;
    }
    if (gen !== widgetGen) return;
    try {
      await callWidget(OP_MOUNT, OP_MOUNTED, {
        target: document.getElementById('app'),
      });
    } catch (err) {
      if (gen !== widgetGen) return;
      widgetStatus.value = 'error';
      widgetError.value = (err && err.message) || 'Detail panel failed to load';
      loaded = false;
      return;
    }
    if (gen !== widgetGen) return;
    widgetStatus.value = 'ready';
    widgetError.value = null;
    flushDispatchQueue();
    initGrid();
    if (window.preferences && window.preferences.height) {
      const h = Math.max(150, Math.floor(window.preferences.height));
      $('#content-main').css('height', h + 'px');
      contentHeight.value = h;
      setTimeout(setHeights, 100);
    } else {
      contentHeight.value = Math.max(150, $('#content-main').height() || 220);
    }
    wireButtons();
    setActiveButton(
      mode === 'table'
        ? 'gridmode'
        : mode === 'kanban'
          ? 'kanbanmode'
          : 'calendarmode',
    );
    setVisibleByMode(mode);
    // Native vertical resize (no jQuery resizable).
    try {
      const handle = document.getElementById('resize-handle');
      const contentMain = document.getElementById('content-main');
      if (handle && contentMain) {
        let resizing = false;
        let startY = 0;
        let startHeight = 0;
        const onMove = (e) => {
          if (!resizing) return;
          const newHeight = Math.max(150, startHeight + (e.clientY - startY));
          contentMain.style.height = newHeight + 'px';
          contentHeight.value = newHeight;
          setHeights();
        };
        const onUp = () => {
          if (!resizing) return;
          resizing = false;
          if (typeof window.preferences !== 'undefined') {
            window.preferences.height = Math.floor(
              contentMain.getBoundingClientRect().height,
            );
          }
          contentHeight.value = Math.floor(
            contentMain.getBoundingClientRect().height,
          );
          if (
            window.grid &&
            typeof window.grid.saveColumnConfiguration === 'function'
          ) {
            window.grid.saveColumnConfiguration();
          }
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
        };
        const onDown = (e) => {
          resizing = true;
          startY = e.clientY;
          startHeight = contentMain.getBoundingClientRect().height;
          try {
            e.target.setPointerCapture(e.pointerId);
          } catch {
            /* ignore */
          }
          window.addEventListener('pointermove', onMove);
          window.addEventListener('pointerup', onUp);
        };
        handle.addEventListener('pointerdown', onDown);
        // store cleanup
        window.__opPlanResizeCleanup = () => {
          handle.removeEventListener('pointerdown', onDown);
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
        };
      }
    } catch (err) {
      console.warn('Failed to bind resizable', err);
    }
    window.addEventListener('resize', onResize);
  }

  function isBoardMode(m) {
    return String(m).startsWith('calendar');
  }

  function wireButtons() {
    const $ = window.jQuery;
    $('#gridmode')
      .off('click')
      .on('click', () =>
        attemptModeChange('table', () => switchMode('table', 'gridmode')),
      );
    $('#kanbanmode')
      .off('click')
      .on('click', () =>
        attemptModeChange('kanban', () => switchMode('kanban', 'kanbanmode')),
      );
    $('#calendarmonth')
      .off('click')
      .on('click', () =>
        attemptModeChange('calendarmonth', () =>
          switchMode('calendarmonth', 'calendarmode'),
        ),
      );
    $('#calendarweek')
      .off('click')
      .on('click', () =>
        attemptModeChange('calendarweek', () =>
          switchMode('calendarweek', 'calendarmode'),
        ),
      );
    $('#calendarday')
      .off('click')
      .on('click', () =>
        attemptModeChange('calendarday', () =>
          switchMode('calendarday', 'calendarmode'),
        ),
      );

    $('#save')
      .off('click')
      .on('click', (e) => {
        e.stopImmediatePropagation();
        if (mode === 'kanban')
          dispatchToApp('triggerSave', { execute: 'triggerSave' });
        else if (isBoardMode(mode)) {
          if (hasBoardChanges()) {
            $('#save i').removeClass('d-none').addClass('d-inline');
            window.saveData(boardDirtyRows(), () => {
              clearBoardChanges();
              $('#save i').addClass('d-none');
              $('#save, #undo')
                .addClass('btn-primary')
                .removeClass('btn-danger')
                .prop('disabled', true);
              window.dispatchEvent(new CustomEvent('spa-board-reload'));
            });
          }
        } else window.upload.save();
      });
    $('#undo')
      .off('click')
      .on('click', () => {
        if (isBoardMode(mode)) {
          clearBoardChanges();
          $('#save, #undo')
            .addClass('btn-primary')
            .removeClass('btn-danger')
            .prop('disabled', true);
          window.dispatchEvent(new CustomEvent('spa-board-reload'));
          dispatchToApp('triggerUndo', { execute: 'undo' });
          return;
        }
        dispatchToApp('triggerUndo', { execute: 'undo' });
        window.upload.undo();
      });
    $('#actionsul li a, button#actions1')
      .off('click')
      .on('click', function (event) {
        let action = $(this).attr('name') || $(this).prop('name');
        if (!action)
          action =
            $(this).parent().attr('name') || $(this).parent().prop('name');
        if (!action && $('#actions').length) action = $('#actions').val();
        if (
          (mode === 'kanban' || String(mode).startsWith('calendar')) &&
          action === 'erp_incr_export'
        ) {
          dispatchToApp('triggerERPExport', { mode });
        } else if (action) {
          dispatchToApp('refreshStatus', {
            execute: 'refreshStatus',
            status: action,
          });
          if (mode === 'table') {
            $('#actions1 span').text($(this).text());
            $('#actions').val(action);
            window.grid.runAction(action);
          }
        }
        event.stopImmediatePropagation();
        event.preventDefault();
      });
    $('#zoomin').on('click', () => window.zoom && window.zoom(0.5));
    $('#zoomout').on('click', () => window.zoom && window.zoom(2));
  }

  function onResize() {
    const $ = window.jQuery;
    if (mode === 'kanban' || String(mode).startsWith('calendar')) {
      const w =
        $('#workarea').width() -
        $('#detailspanel').width() -
        $('#resize-handle').parent().width();
      $('#grid').setGridWidth(w);
      $('#kanban').css('width', w - 25);
    } else if (mode === 'table') {
      $('#grid').setGridWidth($('#content-main').width());
    }
  }

  async function destroy() {
    const $ = window.jQuery;
    ++widgetGen;
    document.removeEventListener('preferences:synced', onPreferencesSynced);
    widgetStatus.value = 'idle';
    dispatchQueue = [];
    if (!$) return;
    window.removeEventListener('resize', onResize);
    clearTimeout(resizing);
    try {
      await callWidget(OP_UNMOUNT, OP_UNMOUNTED, {}, 2000);
    } catch {
      /* ignore */
    }
    try {
      if (typeof window.__opPlanResizeCleanup === 'function')
        window.__opPlanResizeCleanup();
      delete window.__opPlanResizeCleanup;
    } catch {
      /* ignore */
    }
    try {
      $('#content-main').off('.rsz');
    } catch {
      /* ignore */
    }
    try {
      if ($('#grid').data('jqGrid')) $('#grid').jqGrid('GridDestroy');
    } catch {
      /* ignore */
    }
    if (window.extraPreference) delete window.extraPreference;
    if (window.extraSearchUpdate) delete window.extraSearchUpdate;
    if (window.setHeights) delete window.setHeights;
    window.reportkey = undefined;
    loaded = false;
  }

  return {
    init,
    destroy,
    mode: modeRef,
    editable,
    getDirtyData,
    widgetStatus,
    widgetError,
    contentHeight,
  };
}

import CalendarBoard from '../components/operationplan/CalendarBoard.vue';
import {
  boardState,
  hasBoardChanges,
} from '../components/operationplan/boardState';
import { DetailHeader, capfirst } from '@spa';
import { ttt } from '@spa/common/vueI18n.js';

const props = defineProps({
  meta: { type: Object, required: true },
  origin: { type: String, required: true },
  search: { type: String, default: '' },
});

const route = useRoute();
const store = useSpaStore();
const boardKey = ref(0);

const report = computed(() => props.meta.report || {});
const permissions = computed(() => props.meta.permissions || {});
const actions = computed(() => props.meta.actions || []);
const canEdit = computed(
  () => !!(report.value.editable && permissions.value.haschangeperm),
);

const reportPath = computed(() => route.path);

const controller = useOperationPlanReport({
  meta: props.meta,
  origin: { path: props.origin, prefix: '', search: props.search },
  store,
});

const contentHeight = controller.contentHeight;

const mode = controller.mode;
const widgetStatus = controller.widgetStatus;
const isCalendarMode = computed(() =>
  String(mode.value).startsWith('calendar'),
);
const calendarView = computed(() => {
  if (mode.value === 'calendarweek') return 'week';
  if (mode.value === 'calendarday') return 'day';
  return 'month';
});

// Reflect unsaved board changes onto the Save/Undo buttons.
watch(
  () => Object.keys(boardState.dirty).length,
  (n) => {
    const save = document.getElementById('save');
    const undo = document.getElementById('undo');
    if (!save) return;
    if (n > 0) {
      save.classList.remove('btn-primary');
      save.classList.add('btn-danger');
      save.disabled = false;
      if (undo) {
        undo.classList.remove('btn-primary');
        undo.classList.add('btn-danger');
        undo.disabled = false;
      }
    } else {
      save.classList.add('btn-primary');
      save.classList.remove('btn-danger');
      save.disabled = true;
      if (undo) {
        undo.classList.add('btn-primary');
        undo.classList.remove('btn-danger');
        undo.disabled = true;
      }
    }
  },
);

function onBoardReload() {
  boardKey.value += 1;
  void hasBoardChanges;
}

function onFieldList(ev) {
  window.grid.showFieldList(ev.target);
}

function onKeyDownSearch(ev) {
  window.grid.keyDownSearch(ev);
}

function showFilter() {
  window.grid.showFilter();
}

function resetFilter() {
  window.grid.resetFilter();
}

function showBucket() {
  window.grid.showBucket();
}

function showExport() {
  window.grid.showExport(true, props.meta.scenario_permissions);
}

function showCustomize() {
  window.grid.showCustomize(false);
}

function retryInit() {
  controller.init().catch(() => {});
}

function importCsv() {
  window.import_show('', undefined, true);
}

function goAdd() {
  const m = props.meta.model;
  if (m)
    window.location.href = `${store.prefix}/data/${m.app_label}/${m.model_name}/add/`;
}

function triggerCopy() {
  const el = document.getElementById('app');
  if (el) el.dispatchEvent(new CustomEvent('triggerCopy'));
  else window.grid.showCopy();
}

function triggerDelete() {
  const m = props.meta.model;
  const url = m ? `${store.prefix}/data/${m.app_label}/${m.model_name}/` : '';
  const el = document.getElementById('app');
  if (el)
    el.dispatchEvent(new CustomEvent('triggerDelete', { detail: { url } }));
  else window.grid.showDelete(url);
}

onMounted(async () => {
  await nextTick();
  await controller.init();
  window.addEventListener('spa-board-reload', onBoardReload);
});

onBeforeUnmount(() => {
  window.removeEventListener('spa-board-reload', onBoardReload);
  controller.destroy();
});
</script>
