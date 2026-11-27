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

/*
 * Native SPA implementation of the operationplan report (table + kanban +
 * detail panel).
 *
 * It reproduces the DOM and wiring of input/operationplanreport.html and
 * mounts the existing prebuilt Vue bundle (input/main.js) on #app for the
 * kanban board and the detail widget cards. Calendar modes run natively;
 * the Gantt mode has been removed and explicit ?mode=gantt requests are
 * rejected by the backend with Http404("Invalid mode").
 *
 * The prebuilt bundle and the frepple.js grid helper read a number of
 * window globals; installGlobals() publishes them from the report metadata.
 */

const BUNDLE_SCRIPTS = [
  { src: '/static/common/src/preferencesService.js' },
  { src: '/static/common/src/favoritesService.js' },
  // The widget is an ES module build: as a module it keeps its top-level
  // bindings private (a classic script leaks them as globals).
  { src: '/static/input/main.js', module: true },
  { src: '/static/js/frepple-favoritedetails.min.js' },
]

import { ref } from 'vue'
import { OP_MOUNT, OP_MOUNTED, OP_UNMOUNT, OP_UNMOUNTED } from '../operationplan/protocol.js'
import { callWidget, publishPreferences } from '@spa'
import { boardDirtyRows, clearBoardChanges, hasBoardChanges } from '../components/operationplan/boardState'

function loadScript(src, asModule = false) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-spa-op="${src}"]`)
    if (existing) {
      resolve()
      return
    }
    const el = document.createElement('script')
    // Module scripts run in their own scope and execute once per URL.
    if (asModule) el.type = 'module'
    el.src = src
    el.dataset.spaOp = src
    el.onload = () => resolve()
    el.onerror = () => reject(new Error(`failed to load ${src}`))
    document.head.appendChild(el)
  })
}

export function useOperationPlanReport({ meta, origin, store, t }) {
  let mode = 'table'
  const modeRef = ref('table')
  let calendarmode = 'duration'
  let groupingdir = 'asc'
  let grouping = null
  let resizing = null
  let loaded = false
  const widgetStatus = ref('idle')
  const widgetError = ref(null)
  const contentHeight = ref(null)
  let widgetGen = 0

  const serviceUrl = meta.extra && meta.extra.proxied
    ? `/svc/${store.database}/`
    : `${location.protocol}//${meta.extra && meta.extra.port}/`
  const serviceToken = (meta.extra && meta.extra.token) || ''

  let initialfilter = meta.filters || undefined
  let thefilter = initialfilter

  const report = meta.report || {}
  const permissions = meta.permissions || {}
  const editable = !!(report.editable && permissions.haschangeperm)

  function installGlobals() {
    // frepple.js grid globals
    window.reportkey = meta.reportkey
    publishPreferences(meta)
    window.initialfilter = initialfilter
    window.default_sort = meta.default_sort || ''
    window.currency = ''
    // input bundle globals (config.js reads these)
    window.editable = editable
    window.service_url = serviceUrl
    window.svc_url = serviceUrl
    window.operationplanChanges = {}
    window.isDataSaved = false
    window.mode = mode
    window.service_token = serviceToken
    window.groupingcfg = (meta.extra && meta.extra.groupingcfg) || null
    window.groupBy = (meta.extra && meta.extra.groupBy) || null
    window.default_operationplan_type =
      (meta.extra && meta.extra.default_operationplan_type) || null
    window.language = store.language
    window.currentdate = meta.extra && meta.extra.currentdate

    // Actions defined on the report (e.g. status changes)
    window.actions = {}
    for (const a of meta.actions || []) {
      try {
        window.actions[a.name] = new Function(a.function)
      } catch (e) {
        /* ignore */
      }
    }

    // An explicit ?mode= in the URL wins over saved preferences so that
    // deep links boot directly into the requested mode. The backend
    // rejects ?mode=gantt before metadata is produced.
    let urlMode = null
    try {
      urlMode = new URLSearchParams(origin.search || '').get('mode')
    } catch (e) {
      /* ignore malformed query strings */
    }
    if (
      urlMode &&
      ['table', 'kanban', 'calendarmonth', 'calendarweek', 'calendarday'].includes(urlMode)
    ) {
      mode = urlMode
    } else {
      mode = (meta.preferences && meta.preferences.mode) || 'table'
      if (mode === 'gantt') mode = 'table' // stale Gantt preference removed server-side; never render it
    }
    calendarmode =
      (meta.preferences && meta.preferences.calendarmode) ||
      report.calendarmode ||
      'duration'
    grouping = (meta.preferences && meta.preferences.grouping) || null
    groupingdir = (meta.preferences && meta.preferences.groupingdir) || 'asc'
    window.mode = mode
    modeRef.value = mode
  }

  function evalLiteral(raw, fallback) {
    if (!raw || !raw.trim()) return fallback
    // eslint-disable-next-line no-new-func
    return new Function('return [' + raw + '];')()
  }

  function dataUrl() {
    const hasQuery = origin.search && origin.search.length > 0
    return origin.path + origin.prefix + (origin.search || '') + (hasQuery ? '&format=json' : '?format=json')
  }

  /* ---------------- toolbar / mode helpers ---------------- */

  function setActiveButton(buttonId) {
    for (const id of ['#gridmode', '#kanbanmode', '#calendarmode']) {
      window.jQuery(id).removeClass('active')
    }
    window.jQuery(`#${buttonId}`).addClass('active')
  }

  function setVisibleByMode(m) {
    // Visibility of the table/calendar containers is driven reactively
    // by OperationPlanView; nothing to do here.
    window.__spaOpMode = m
  }

  let dispatchQueue = []
  function dispatchToApp(name, detail) {
    const el = document.getElementById('app')
    const payload = { detail }
    if (widgetStatus.value === 'ready' && el) {
      el.dispatchEvent(new CustomEvent(name, payload))
      return
    }
    dispatchQueue.push({ name, payload })
  }
  function flushDispatchQueue() {
    const el = document.getElementById('app')
    if (!el) return
    while (dispatchQueue.length) {
      const it = dispatchQueue.shift()
      el.dispatchEvent(new CustomEvent(it.name, it.payload))
    }
  }

  function attemptModeChange(targetMode, fn) {
    dispatchToApp('attemptModeChange', { mode: targetMode, modeChangeFunction: fn })
  }

  function switchMode(m, buttonId) {
    window.preferences.height = Math.floor(window.jQuery('#content-main').height())
    mode = m
    window.mode = m
    window.preferences.mode = m
    modeRef.value = m
    dispatchToApp('setMode', { mode: m })
    setVisibleByMode(m)
    setActiveButton(buttonId)
    window.grid.saveColumnConfiguration()
  }

  /* ---------------- grid ---------------- */

  function getVisibleSelectedIds() {
    const $ = window.jQuery
    const pageIDs = ($('#grid').jqGrid && $('#grid').jqGrid('getDataIDs')) || []
    const selectedRefs = window.upload.selectedReferences || []
    if (selectedRefs.length === 0) {
      window.upload.selectedRows = []
    } else {
      window.upload.selectedRows = pageIDs.filter((id) => {
        const rowData = $('#grid').getRowData(id)
        return selectedRefs.includes(rowData.operationplan__reference)
      })
    }
    return window.upload.selectedRows
  }
  window.getVisibleSelectedIds = getVisibleSelectedIds

  function displayongrid(id, columnid, value) {
    const $ = window.jQuery
    $('#' + id).removeClass('edited').addClass('edited')
    const baseCol = columnid.includes('__')
      ? columnid.substring(columnid.lastIndexOf('__') + 2)
      : columnid
    if (
      baseCol === 'startdate' ||
      baseCol === 'enddate' ||
      baseCol === 'quantity' ||
      baseCol === 'quantity_completed' ||
      baseCol === 'remark' ||
      (baseCol === 'status' &&
        ['proposed', 'approved', 'confirmed', 'completed', 'closed'].indexOf(value) > -1)
    ) {
      let targetCol = baseCol
      const cols = $('#grid').jqGrid('getGridParam', 'colModel') || []
      let targetColName = null
      const prefixedCol = 'operationplan__' + baseCol
      for (const c of cols) {
        if (c.name === columnid) {
          targetCol = columnid
          targetColName = columnid
          break
        }
      }
      if (!targetColName) {
        for (const c of cols) {
          if (c.name === prefixedCol) {
            targetColName = prefixedCol
            break
          }
          if (c.name === baseCol) targetColName = baseCol
        }
      }
      if (targetColName) targetCol = targetColName
      $('#grid').jqGrid('setCell', id, targetCol, value, 'dirty-cell')
      $('#save, #undo').removeClass('btn-primary btn-danger').addClass('btn-danger').prop('disabled', false)
    }
  }
  window.displayongrid = displayongrid

  function setHeights(e, $el) {
    const $ = window.jQuery
    const h = $el && $el.height ? $el.height() : $('#content-main').height()
    $('#grid').setGridWidth($('#content-main').width())
    $('#grid').setGridHeight(h - 60)
    $('.column-body').removeClass('d-none').css('height', h - 60)
  }
  window.setHeights = setHeights

  function extraPreference() {
    const $ = window.jQuery
    const tmp = {
      height: Math.floor($('#content-main').height()),
      width: Math.floor(($('#fields').width() || 0)),
      mode,
      calendarmode,
      columns: (window.preferences && window.preferences.columns) || undefined,
      grouping,
      groupingdir,
      detailwidth: Math.floor(($('#detailspanel').width() || 0)),
      widgets:
        window.preferences && window.preferences.widgets !== undefined
          ? window.preferences.widgets
          : undefined,
    }
    const appEl = document.getElementById('app')
    if (appEl) {
      try {
        const evt = new CustomEvent('collect-preferences', { detail: tmp })
        appEl.dispatchEvent(evt)
        const nd = evt.detail
        if (nd && typeof nd === 'object') Object.assign(tmp, nd)
      } catch (err) {
        console.warn('Failed to collect preferences from Vue', err)
      }
    }
    return tmp
  }
  window.extraPreference = extraPreference

  function extraSearchUpdate(filter) {
    thefilter = filter
    initialfilter = filter
    if (window.preferences && window.preferences.mode === 'kanban') return true
    if (window.preferences && window.preferences.mode && window.preferences.mode.startsWith('calendar'))
      return true
    return false
  }
  window.extraSearchUpdate = extraSearchUpdate

  function getDirtyData() {
    const $ = window.jQuery
    if (mode === 'kanban' || String(mode).startsWith('calendar')) {
      initialfilter = thefilter
      return undefined
    }
    const dirty = $('#grid').getChangedCells('dirty')
    for (const c of dirty) {
      const ref = $('#grid').jqGrid('getCell', c.id, 'operationplan__reference')
      if (ref) c.operationplan__reference = ref
    }
    return dirty
  }
  window.getDirtyData = getDirtyData

  function saveData(rows, ok_callback) {
    const $ = window.jQuery
    $.ajax({
      url: serviceUrl + 'operationplan/',
      data: JSON.stringify(rows),
      type: 'POST',
      headers: { Authorization: 'Bearer ' + serviceToken },
      contentType: 'application/json',
      success: function () {
        dispatchToApp('triggerUndo', { execute: 'undo' })
        window.upload.undo()
        $('#save i').addClass('hidden')
        $('.ng-dirty').removeClass('ng-dirty')
        if (typeof ok_callback !== 'undefined') ok_callback()
        window.isDataSaved = true
        if (mode === 'table') {
          $('#grid').jqGrid('setGridParam', { datatype: 'json' }).trigger('reloadGrid')
        }
      },
      error: window.ajaxerror,
    })
    window.operationplanChanges = {}
  }
  window.saveData = saveData

  function buildGridOptions() {
    const $ = window.jQuery
    const multiselect = report.editable && report.multiselect && !meta.is_popup && permissions.hasaddperm
    const opts = {
      url: dataUrl(),
      datatype: mode === 'table' ? 'json' : 'local',
      jsonReader: { repeatitems: false },
      colModel: evalLiteral(meta.colmodel, []),
      rowNum: meta.pagesize,
      rowList: [
        `${meta.pagesize}:${meta.pagesize}`,
        `${5 * meta.pagesize}:${5 * meta.pagesize}`,
        `${10 * meta.pagesize}:${10 * meta.pagesize}`,
        `9999999:${t('All')}`,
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
        : Math.max(150, $(window).height() - $('#grid').offset().top - (report.heightmargin || 85)),
      onSelectRow: function (rowid, status) {
        const rowData = $('#grid').getRowData(rowid)
        const reference = rowData.operationplan__reference ? rowData.operationplan__reference : rowid
        const selarrrow = $('#grid').jqGrid('getGridParam', 'selarrrow') || []
        const rowIds = selarrrow.filter((x) => String(x) !== 'cb')
        const selectedReferences = rowIds.map((rowId) => {
          const rd = $('#grid').getRowData(rowId)
          return rd && rd.operationplan__reference ? rd.operationplan__reference : rowId
        })
        dispatchToApp('singleSelect', {
          execute: 'displayInfo',
          reference,
          status,
          selectedRows: rowIds,
          selectedReferences,
        })
        window.upload.selectedRows = rowIds
        window.upload.selectedReferences = selectedReferences
      },
      onSelectAll: function (aRowids, status) {
        dispatchToApp('allSelect', { execute: 'displayInfo', status, selectedRows: aRowids })
        $('#actions1').prop('disabled', !status)
        const sel = $('#grid').jqGrid('getGridParam', 'selarrrow') || []
        window.upload.selectedRows = sel.filter((x) => x.id !== 'cb')
        window.upload.selectedReferences = window.upload.selectedRows.map((rowId) => {
          const rd = $('#grid').getRowData(rowId)
          return rd.operationplan__reference || rowId
        })
      },
      afterSaveCell: function (rowid, cellname, value) {
        const rowData = $('#grid').getRowData(rowid)
        const reference = rowData.operationplan__reference ? rowData.operationplan__reference : rowid
        dispatchToApp('displayonpanel', { rowid, reference, field: cellname, value })
        window.isDataSaved = false
      },
      multiboxonly: false,
      loadComplete: function (data) {
        onLoadComplete(data)
      },
    }
    if (editable) {
      opts.cellEdit = true
      opts.cellsubmit = 'clientArray'
      opts.editurl = origin.path + origin.prefix
      opts.afterEditCell = window.grid.afterEditCell
      opts.beforeSaveCell = window.upload.select
    }
    if (multiselect) {
      opts.multiselect = true
      opts.noCellSelection = true
      opts.formatCell = function (rowid, cellname, value, iRow, iCol) {
        window.editrow = iRow
        window.editcol = iCol
        return value
      }
    }
    if (meta.filters) opts.postData = { filters: JSON.stringify(meta.filters) }
    return opts
  }

  function onLoadComplete(data) {
    const $ = window.jQuery
    const pageSelectedIDs = getVisibleSelectedIds()
    const changed = Object.keys(window.operationplanChanges || {})
    if (changed.length > 0) {
      for (const reference of changed) {
        if (pageSelectedIDs.includes(reference)) {
          for (const field of Object.keys(window.operationplanChanges[reference])) {
            try {
              const selarrrow = $('#grid').jqGrid('getGridParam', 'selarrrow') || []
              let rowId = reference
              const found = selarrrow.find(
                (id) =>
                  String(id) === String(reference) ||
                  $('#grid').jqGrid('getCell', id, 'operationplan__reference') === reference
              )
              if (found) rowId = found
              displayongrid(rowId, field, window.operationplanChanges[reference][field])
            } catch (e) {
              /* ignore */
            }
          }
        }
      }
    }
    $('#curerror').html('')
    getVisibleSelectedIds().forEach((op) => $('#grid').jqGrid('setSelection', op, false))
    const scrollToId = getVisibleSelectedIds()[0]
    if (scrollToId && $('#' + scrollToId).length) {
      $('#grid').closest('.ui-jqgrid-bdiv').scrollTop($('#' + scrollToId).position().top)
    }
    const selectedRowId = getVisibleSelectedIds()[0]
    if (getVisibleSelectedIds().length === 1) {
      const rd = $('#grid').getRowData(selectedRowId)
      const ref = rd.operationplan__reference ? rd.operationplan__reference : selectedRowId
      dispatchToApp('displayonpanel', rd)
      dispatchToApp('singleSelect', {
        execute: 'displayInfo',
        reference: ref,
        selectedRows: [selectedRowId],
        selectedReferences: [ref],
      })
    } else if (getVisibleSelectedIds().length > 1) {
      const selectiondata = []
      for (const x of getVisibleSelectedIds()) selectiondata.push($('#grid').getRowData(x))
      dispatchToApp('processAggregatedInfo', {
        selectiondata,
        colModel: $('#grid').jqGrid('getGridParam', 'colModel'),
      })
    } else {
      dispatchToApp('allSelect', { execute: 'displayInfo', status: false, selectedRows: [] })
    }
    void data
  }

  function initGrid() {
    const $ = window.jQuery
    $('#grid').jqGrid(buildGridOptions())
    if (report.frozenColumns > 0) $('#grid').jqGrid('setFrozenColumns')
    if (editable) $('th').bindFirst('click', window.upload.validateSort)
    if (meta.filters) window.grid.getFilterGroup($('#grid'), meta.filters, true, $('#curfilter'))

    $('#grid').jqGrid('setGridParam', { singleSelectClickMode: 'selectonly' })
  }

  function loadKanbanCardTemplate() {
    if (window.kanban_card_template) {
      window.kanban_card_template_promise = Promise.resolve(window.kanban_card_template)
      return window.kanban_card_template_promise
    }
    window.kanban_card_template_promise = fetch(`${store.prefix}/input/kanbancard.html/`, {
      credentials: 'same-origin',
    })
      .then((resp) => (resp.ok ? resp.text() : ''))
      .then((html) => {
        const clean = html
          .replace(/\{%\s*verbatim\s*%\}/g, '')
          .replace(/\{%\s*endverbatim\s*%\}/g, '')
        window.kanban_card_template = clean
        return clean
      })
      .catch(() => '')
    return window.kanban_card_template_promise
  }

  async function init() {
    const $ = window.jQuery
    if (loaded || !$) return
    loaded = true
    const gen = ++widgetGen
    installGlobals()
    await loadKanbanCardTemplate()
    widgetStatus.value = 'loading'
    widgetError.value = null
    try {
      await Promise.all(
        BUNDLE_SCRIPTS.map((s) => loadScript(s.src, s.module))
      )
    } catch (err) {
      if (gen !== widgetGen) return
      widgetStatus.value = 'error'
      widgetError.value = (err && err.message) || String(err)
      loaded = false
      return
    }
    if (gen !== widgetGen) return
    try {
      await callWidget(OP_MOUNT, OP_MOUNTED, { target: document.getElementById('app') })
    } catch (err) {
      if (gen !== widgetGen) return
      widgetStatus.value = 'error'
      widgetError.value = (err && err.message) || 'Detail panel failed to load'
      loaded = false
      return
    }
    if (gen !== widgetGen) return
    widgetStatus.value = 'ready'
    widgetError.value = null
    flushDispatchQueue()
    initGrid()
    if (window.preferences && window.preferences.height) {
      const h = Math.max(150, Math.floor(window.preferences.height))
      $('#content-main').css('height', h + 'px')
      contentHeight.value = h
      setTimeout(setHeights, 100)
    } else {
      contentHeight.value = Math.max(150, $('#content-main').height() || 220)
    }
    wireButtons()
    setActiveButton(mode === 'table' ? 'gridmode' : mode === 'kanban' ? 'kanbanmode' : 'calendarmode')
    setVisibleByMode(mode)
    // Native vertical resize (no jQuery resizable).
    try {
      const handle = document.getElementById('resize-handle')
      const contentMain = document.getElementById('content-main')
      if (handle && contentMain) {
        let resizing = false
        let startY = 0
        let startHeight = 0
        const onMove = (e) => {
          if (!resizing) return
          const newHeight = Math.max(150, startHeight + (e.clientY - startY))
          contentMain.style.height = newHeight + 'px'
          contentHeight.value = newHeight
          setHeights()
        }
        const onUp = () => {
          if (!resizing) return
          resizing = false
          if (typeof window.preferences !== 'undefined') {
            window.preferences.height = Math.floor(contentMain.getBoundingClientRect().height)
          }
          contentHeight.value = Math.floor(contentMain.getBoundingClientRect().height)
          if (window.grid && typeof window.grid.saveColumnConfiguration === 'function') {
            window.grid.saveColumnConfiguration()
          }
          window.removeEventListener('pointermove', onMove)
          window.removeEventListener('pointerup', onUp)
        }
        const onDown = (e) => {
          resizing = true
          startY = e.clientY
          startHeight = contentMain.getBoundingClientRect().height
          try { e.target.setPointerCapture(e.pointerId) } catch { /* ignore */ }
          window.addEventListener('pointermove', onMove)
          window.addEventListener('pointerup', onUp)
        }
        handle.addEventListener('pointerdown', onDown)
        // store cleanup
        window.__opPlanResizeCleanup = () => {
          handle.removeEventListener('pointerdown', onDown)
          window.removeEventListener('pointermove', onMove)
          window.removeEventListener('pointerup', onUp)
        }
      }
    } catch (err) {
      console.warn('Failed to bind resizable', err)
    }
    window.addEventListener('resize', onResize)
  }

  function isBoardMode(m) {
    return String(m).startsWith('calendar')
  }

  function wireButtons() {
    const $ = window.jQuery
    $('#gridmode').off('click').on('click', () =>
      attemptModeChange('table', () => switchMode('table', 'gridmode'))
    )
    $('#kanbanmode').off('click').on('click', () =>
      attemptModeChange('kanban', () => switchMode('kanban', 'kanbanmode'))
    )
    $('#calendarmonth').off('click').on('click', () =>
      attemptModeChange('calendarmonth', () => switchMode('calendarmonth', 'calendarmode'))
    )
    $('#calendarweek').off('click').on('click', () =>
      attemptModeChange('calendarweek', () => switchMode('calendarweek', 'calendarmode'))
    )
    $('#calendarday').off('click').on('click', () =>
      attemptModeChange('calendarday', () => switchMode('calendarday', 'calendarmode'))
    )

    $('#save').off('click').on('click', (e) => {
      e.stopImmediatePropagation()
      if (mode === 'kanban') dispatchToApp('triggerSave', { execute: 'triggerSave' })
      else if (isBoardMode(mode)) {
        if (hasBoardChanges()) {
          $('#save i').removeClass('d-none').addClass('d-inline')
          window.saveData(boardDirtyRows(), () => {
            clearBoardChanges()
            $('#save i').addClass('d-none')
            $('#save, #undo').addClass('btn-primary').removeClass('btn-danger').prop('disabled', true)
            window.dispatchEvent(new CustomEvent('spa-board-reload'))
          })
        }
      } else window.upload.save()
    })
    $('#undo').off('click').on('click', () => {
      if (isBoardMode(mode)) {
        clearBoardChanges()
        $('#save, #undo').addClass('btn-primary').removeClass('btn-danger').prop('disabled', true)
        window.dispatchEvent(new CustomEvent('spa-board-reload'))
        dispatchToApp('triggerUndo', { execute: 'undo' })
        return
      }
      dispatchToApp('triggerUndo', { execute: 'undo' })
      window.upload.undo()
    })
    $('#actionsul li a, button#actions1').off('click').on('click', function (event) {
      let action = $(this).attr('name') || $(this).prop('name')
      if (!action) action = $(this).parent().attr('name') || $(this).parent().prop('name')
      if (!action && $('#actions').length) action = $('#actions').val()
      if ((mode === 'kanban' || String(mode).startsWith('calendar')) && action === 'erp_incr_export') {
        dispatchToApp('triggerERPExport', { mode })
      } else if (action) {
        dispatchToApp('refreshStatus', { execute: 'refreshStatus', status: action })
        if (mode === 'table') {
          $('#actions1 span').text($(this).text())
          $('#actions').val(action)
          window.grid.runAction(action)
        }
      }
      event.stopImmediatePropagation()
      event.preventDefault()
    })
    $('#zoomin').on('click', () => window.zoom && window.zoom(0.5))
    $('#zoomout').on('click', () => window.zoom && window.zoom(2))
  }

  function onResize() {
    const $ = window.jQuery
    if (mode === 'kanban' || String(mode).startsWith('calendar')) {
      const w =
        $('#workarea').width() - $('#detailspanel').width() - $('#resize-handle').parent().width()
      $('#grid').setGridWidth(w)
      $('#kanban').css('width', w - 25)
    } else if (mode === 'table') {
      $('#grid').setGridWidth($('#content-main').width())
    }
  }

  async function destroy() {
    const $ = window.jQuery
    ++widgetGen
    widgetStatus.value = 'idle'
    dispatchQueue = []
    if (!$) return
    window.removeEventListener('resize', onResize)
    clearTimeout(resizing)
    try { await callWidget(OP_UNMOUNT, OP_UNMOUNTED, {}, 2000) } catch (e) { /* ignore */ }
    try {
      if (typeof window.__opPlanResizeCleanup === 'function') window.__opPlanResizeCleanup()
      delete window.__opPlanResizeCleanup
    } catch (e) { /* ignore */ }
    try { $('#content-main').off('.rsz') } catch (e) { /* ignore */ }
    try {
      if ($('#grid').data('jqGrid')) $('#grid').jqGrid('GridDestroy')
    } catch (e) { /* ignore */ }
    if (window.extraPreference) delete window.extraPreference
    if (window.extraSearchUpdate) delete window.extraSearchUpdate
    if (window.setHeights) delete window.setHeights
    window.reportkey = undefined
    loaded = false
  }

  return { init, destroy, mode: modeRef, editable, getDirtyData, widgetStatus, widgetError, contentHeight }
}
