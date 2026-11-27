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

<template>
  <div>
    <!-- Report title + tools + object tabs (shared detail header) -->
    <DetailHeader :meta="meta">
      <template #filter>&nbsp;<span id="filterform" v-if="report.filterable">
              <span id="curfilter"></span>
              &nbsp;
              <div class="input-group d-inline-flex w-auto">
                <input id="addsearch" class="form-control ps-2 pe-2" :placeholder="t('Filter')" role="searchbox"
                  type="text" size="15" @input="onFieldList" @keydown="onKeyDownSearch" />
                <button class="input-group-text" type="button" data-bs-placement="top"
                  v-tooltip="t('Filter editor')" data-bs-offset="0,5" @click="showFilter">
                  <i class="fa fa-filter"></i>
                </button>
              </div>
              <div class="align-middle d-inline-flex" data-bs-placement="top"
                data-bs-offset="0,5" v-tooltip="capfirst(t('clear filters'))">
                <div><i id="resetfilter" @click="resetFilter" class="fa fa-times fs-6"></i></div>
              </div>
            </span>
      </template>
    </DetailHeader>

    <!-- Save / Undo / Actions / toolicons -->
    <div class="row">
      <div id="save_undo" class="col-auto">
      <template v-if="!meta.is_popup && report.editable && permissions.haschangeperm">
        <span v-tooltip="capfirst(t('save changes'))" class="d-inline-block">
          <button class="btn btn-primary" disabled id="save">
            <i class="fa fa-spinner fa-spin d-none"></i>
            {{ capfirst(t('Save')) }}
          </button>
        </span>
        <span v-tooltip="capfirst(t('undo changes'))" class="d-inline-block">
          <button class="btn btn-primary" disabled id="undo">
            {{ capfirst(t('Undo')) }}
          </button>
        </span>
          <template v-if="actions.length">
            <template v-if="actions.length === 1">
              <input type="hidden" name="actions" id="actions" :value="actions[0].name" />
              <button class="btn btn-primary" disabled id="actions1" :name="actions[0].name">
                {{ capfirst(actions[0].label) }}
              </button>
            </template>
            <template v-else>
              <input type="hidden" name="actions" id="actions" value="" />
              <div class="dropdown d-inline">
                <button disabled class="d-inline w-auto dropdown-toggle form-control" type="button" name="actions1"
                  id="actions1" data-bs-toggle="dropdown" aria-expanded="false">
                  <span>{{ capfirst(t('select action')) }}</span>
                </button>
                <ul class="dropdown-menu" id="actionsul">
                  <li v-for="a in actions" :key="a.name">
                    <a class="dropdown-item" :name="a.name">{{ capfirst(a.label) }}</a>
                  </li>
                </ul>
              </div>
            </template>
          </template>
        </template>
      </div>

      <div id="toolicons" class="col-auto ver-align-middle ms-auto">
        <div class="btn-group me-1" role="group">
          <button data-bs-placement="top" v-tooltip="capfirst(t('display table'))"
            class="btn btn-sm btn-primary" type="button" id="gridmode" name="mode">
            <span class="fa fa-table fa-lg" style="margin: 2px 0 3px 0"></span>
          </button>
          <button data-bs-placement="top" v-tooltip="capfirst(t('display kanban cards'))"
            class="btn btn-sm btn-primary" type="button" id="kanbanmode" name="mode">
            <span class="fa fa-columns fa-lg" style="margin: 2px 0 3px 0"></span>
          </button>
          <div class="btn-group dropdown" data-bs-placement="top"
            v-tooltip="capfirst(t('display calendar'))">
            <button type="button" id="calendarmode" name="mode" class="btn btn-sm btn-primary dropdown-toggle"
              data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
              <span class="fa fa-calendar-o"></span>
              <span class="caret"></span>
            </button>
            <ul class="dropdown-menu">
              <li class="dropdown-item" id="calendarmonth"><a href="#">{{ capfirst(t('month')) }}</a></li>
              <li class="dropdown-item" id="calendarweek"><a href="#">{{ capfirst(t('week')) }}</a></li>
              <li class="dropdown-item" id="calendarday"><a href="#">{{ capfirst(t('day')) }}</a></li>
            </ul>
          </div>
        </div>
        <button v-if="permissions.hasaddperm" class="btn btn-sm btn-primary me-1" @click="goAdd" data-bs-placement="top" v-tooltip="t('Create new object')">
          <span class="fa fa-plus"></span>
        </button>
        <span v-tooltip="capfirst(t('Copy selected objects'))" class="d-inline-block">
          <button v-if="permissions.hasaddperm && !meta.is_popup && report.canDuplicate"
            class="btn btn-sm btn-primary me-1" disabled id="copy_selected" @click="triggerCopy" data-bs-placement="top">
            <span class="fa fa-copy"></span>
          </button>
        </span>
        <span v-tooltip="capfirst(t('Delete selected objects'))" class="d-inline-block">
          <button v-if="permissions.hasdeleteperm && !meta.is_popup" class="btn btn-sm btn-primary me-1" disabled
            id="delete_selected" @click="triggerDelete" data-bs-placement="top">
            <span class="fa fa-minus"></span>
          </button>
        </span>
        <button v-if="report.hasTimeBuckets" class="btn btn-sm btn-primary me-1" @click="showBucket" data-bs-placement="top" v-tooltip="capfirst(t('set time horizon'))"
          id="bucketconfig">
          <span class="fa fa-clock-o"></span>
        </button>
        <button class="btn d-none btn-sm btn-primary me-1" id="zoomin" data-bs-placement="top"
          v-tooltip="capfirst(t('Zoom in'))"><span class="fa fa-search-plus"></span></button>
        <button class="btn d-none btn-sm btn-primary me-1" id="zoomout" data-bs-placement="top"
          v-tooltip="capfirst(t('Zoom out'))"><span class="fa fa-search-minus"></span></button>
        <button v-if="permissions.hasaddperm" class="btn btn-sm d-none d-md-inline-block btn-primary me-1" id="csvimport" data-bs-placement="top" v-tooltip="capfirst(t('Import CSV or Excel file'))"
          @click="importCsv">
          <span class="fa fa-arrow-up"></span>
        </button>
        <button class="btn btn-sm btn-primary me-1" @click="showExport" data-bs-placement="top"
          v-tooltip="capfirst(t('export as CSV or Excel file'))">
          <span class="fa fa-arrow-down"></span>
        </button>
        <button id="customize" class="btn btn-sm btn-primary" @click="showCustomize"
          data-bs-placement="top" v-tooltip="capfirst(t('customize'))">
          <span class="fa fa-wrench"></span>
        </button>
      </div>
    </div>

    <!-- Grid / kanban / calendar containers -->
    <div>
      <div class="row text-center">
        <div id="content-main" class="col-md-12" style="min-height: 150px; margin-top: 0.7em; overflow: hidden">
          <div id="tablemode" :class="{ 'd-none': mode !== 'table' }">
            <table id="grid" class="table table-striped" style="background-color: white"></table>
            <div id="gridpager"></div>
          </div>
          <div id="calendar" :class="['col-md-12', { 'd-none': !isCalendarMode }]">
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
          <div id="kanban" :class="['row', { 'd-none': mode !== 'kanban' }]"></div>
        </div>
      </div>
      <div class="row" style="text-align: center">
        <div class="col">
          <span id="resize-handle" class="fa fa-bars handle" style="display: inline-block; touch-action: none; cursor: ns-resize"></span>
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
      <div v-else-if="widgetStatus === 'error'" class="alert alert-warning py-2 mt-2">
        Detail panel failed to load
        <button class="btn btn-sm btn-outline-secondary ms-2" type="button" @click="retryInit">Retry</button>
      </div>
      <div id="app"></div>
    </div>
    <div id="popup" class="modal fade in" role="dialog" style="z-index: 10000"></div>
  </div>
</template>

<script setup>
import { computed, onMounted, onBeforeUnmount, nextTick, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useSpaStore } from '@spa'
import { useOperationPlanReport } from '../composables/useOperationPlanReport'
import CalendarBoard from '../components/operationplan/CalendarBoard.vue'
import { boardState, hasBoardChanges } from '../components/operationplan/boardState'
import { DetailHeader, t, capfirst } from '@spa'

const props = defineProps({
  meta: { type: Object, required: true },
  origin: { type: String, required: true },
  search: { type: String, default: '' },
})

const route = useRoute()
const store = useSpaStore()
const boardKey = ref(0)

const report = computed(() => props.meta.report || {})
const permissions = computed(() => props.meta.permissions || {})
const actions = computed(() => props.meta.actions || [])
const canEdit = computed(() => !!(report.value.editable && permissions.value.haschangeperm))

const reportPath = computed(() => route.path)

const controller = useOperationPlanReport({
  meta: props.meta,
  origin: { path: props.origin, prefix: '', search: props.search },
  store,
  t,
})

const contentHeight = controller.contentHeight

const mode = controller.mode
const widgetStatus = controller.widgetStatus
const isCalendarMode = computed(() => String(mode.value).startsWith('calendar'))
const calendarView = computed(() => {
  if (mode.value === 'calendarweek') return 'week'
  if (mode.value === 'calendarday') return 'day'
  return 'month'
})

// Reflect unsaved board changes onto the Save/Undo buttons.
watch(
  () => Object.keys(boardState.dirty).length,
  (n) => {
    const save = document.getElementById('save')
    const undo = document.getElementById('undo')
    if (!save) return
    if (n > 0) {
      save.classList.remove('btn-primary')
      save.classList.add('btn-danger')
      save.disabled = false
      if (undo) {
        undo.classList.remove('btn-primary')
        undo.classList.add('btn-danger')
        undo.disabled = false
      }
    } else {
      save.classList.add('btn-primary')
      save.classList.remove('btn-danger')
      save.disabled = true
      if (undo) {
        undo.classList.add('btn-primary')
        undo.classList.remove('btn-danger')
        undo.disabled = true
      }
    }
  },
)

function onBoardReload() {
  boardKey.value += 1
  void hasBoardChanges
}

function onFieldList(ev) {
  window.grid.showFieldList(ev.target)
}
function onKeyDownSearch(ev) {
  window.grid.keyDownSearch(ev)
}
function showFilter() {
  window.grid.showFilter()
}
function resetFilter() {
  window.grid.resetFilter()
}
function showBucket() {
  window.grid.showBucket()
}
function showExport() {
  window.grid.showExport(true, props.meta.scenario_permissions)
}
function showCustomize() {
  window.grid.showCustomize(false)
}
function retryInit() {
  controller.init().catch(() => {})
}
function importCsv() {
  window.import_show('', undefined, true)
}
function goAdd() {
  const m = props.meta.model
  if (m) window.location.href = `${store.prefix}/data/${m.app_label}/${m.model_name}/add/`
}
function triggerCopy() {
  const el = document.getElementById('app')
  if (el) el.dispatchEvent(new CustomEvent('triggerCopy'))
  else window.grid.showCopy()
}
function triggerDelete() {
  const m = props.meta.model
  const url = m ? `${store.prefix}/data/${m.app_label}/${m.model_name}/` : ''
  const el = document.getElementById('app')
  if (el) el.dispatchEvent(new CustomEvent('triggerDelete', { detail: { url } }))
  else window.grid.showDelete(url)
}

onMounted(async () => {
  await nextTick()
  await controller.init()
  window.addEventListener('spa-board-reload', onBoardReload)
})

onBeforeUnmount(() => {
  window.removeEventListener('spa-board-reload', onBoardReload)
  controller.destroy()
})
</script>
