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
  <frepple-grid
    :meta="meta"
    :origin="origin"
    :search="search"
    :save-callback="refreshAll"
    @grid-ready="onGridReady"
    @row-selected="onRowSelected"
  >
    <template #before-table>
      <div ref="chartHostEl">
        <div class="row">
          <!-- Focus/context charts: owned by Vue via template refs. The renderer
               mounts scoped to these elements instead of getElementById. -->
          <div ref="focusGraphEl" data-d3-focus id="focusgraph" style="clear: both; height: 210px; padding: 10px"></div>
        </div>
        <div class="row">
          <div ref="contextGraphEl" data-d3-context id="contextgraph" style="clear: both; height: 50px; padding: 10px"></div>
        </div>
      </div>
      <form v-if="hasAddPerm">
        <div class="row mt-1 gy-3 align-items-center flex-wrap justify-content-evenly" style="max-width: 1400px">
          <div class="col-auto d-flex align-items-center">
            <div class="d-inline-block me-3">
              <button type="button" class="btn btn-primary d-block" id="add_button" :disabled="!addValue" @click="onAdd">
                {{ capfirst(t('Add')) }}
              </button>
            </div>
            <div class="d-inline-block me-2">
              <input type="datetime-local" class="form-control w-auto" id="add_start_date" v-model="addStartDate" />
              <div class="mt-1 help-block">{{ capfirst(t('start date')) }}</div>
            </div>
            <div class="d-inline-block me-2">
              <input type="datetime-local" class="form-control w-auto" id="add_end_date" v-model="addEndDate" />
              <div class="mt-1 help-block">{{ capfirst(t('end date')) }}</div>
            </div>
            <div class="d-inline-block me-2">
              <input type="number" style="width: 6em" class="form-control d-inline" id="add_value" v-model="addValue" />
              <div class="mt-1 help-block">{{ capfirst(t('value')) }}</div>
            </div>
          </div>
          <div class="col-auto d-flex align-items-center">
            <div v-for="(d, i) in weekdays" :key="d" class="d-inline-block" style="text-align: center">
              <input class="form-check-input" type="checkbox" :id="'add_' + d" v-model="addDays[i]" />
              <div class="mt-1 help-block">&nbsp;{{ capfirst(t(d)) }}&nbsp;</div>
            </div>
          </div>
          <div class="col-auto d-flex align-items-center">
            <div class="d-inline-block ms-2 me-2">
              <input type="time" class="form-control" id="add_start_time" v-model="addStartTime" />
              <div class="mt-1 help-block">{{ capfirst(t('start time')) }}</div>
            </div>
            <div class="d-inline-block">
              <input type="time" class="form-control" id="add_end_time" v-model="addEndTime" />
              <div class="mt-1 help-block">{{ capfirst(t('end time')) }}</div>
            </div>
          </div>
        </div>
      </form>
    </template>
  </frepple-grid>
</template>

<script setup>
import { ref, computed } from 'vue'
import { FreppleGrid, useD3Chart, useSpaStore, apiFetch, t, capfirst } from '@spa'
import { createCalendarDetailRenderer } from '../charts/calendardetail'

const props = defineProps({
  meta: { type: Object, required: true },
  origin: { type: String, required: true },
  search: { type: String, default: '' },
})

const store = useSpaStore()
// Template refs own the D3 focus/context containers.
const chartHostEl = ref(null)
const focusGraphEl = ref(null)
const contextGraphEl = ref(null)
const hasAddPerm = computed(() => !!(props.meta.permissions && props.meta.permissions.hasaddperm))

const weekdays = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
const addDays = ref(weekdays.map(() => true))
const addStartDate = ref('')
const addEndDate = ref('')
const addValue = ref('')
const addStartTime = ref('00:00:00')
const addEndTime = ref('23:59:59')

function toDate(v, fallback) {
  if (!v) return fallback
  const d = new Date(typeof v === 'string' ? v.replace(' ', 'T') : v)
  return isNaN(d.getTime()) ? fallback : d
}

function dayInput(d) {
  const p = (n) => ('0' + n).slice(-2)
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T00:00`
}

function updateAddForm(viewstart, viewend) {
  addStartDate.value = dayInput(viewstart)
  addEndDate.value = dayInput(viewend)
}

function calendarContext() {
  const extra = props.meta.extra || {}
  return {
    events: extra.events || [],
    horizonStart: toDate(props.meta.report_startdate, new Date()),
    horizonEnd: toDate(props.meta.report_enddate, new Date()),
  }
}

// The charts mount on grid-ready, so the composable does not auto-mount; the
// timeline (events + horizon) is fed through prepare() after the first mount.
const { renderer, mount: mountChart } = useD3Chart({
  el: chartHostEl,
  autoResize: false,
  enabled: false,
  factory: ({ d3: library, graph: helpers }) =>
    createCalendarDetailRenderer({
      t,
      onViewChange: updateAddForm,
      d3: library,
      graph: helpers,
    }),
  mountArgs: () => ({ focus: focusGraphEl.value, context: contextGraphEl.value }),
  prepare: (instance) => {
    const ctx = calendarContext()
    instance.init(ctx.events, ctx.horizonStart, ctx.horizonEnd)
  },
})

function onGridReady() {
  mountChart()
}

function onRowSelected() {
  renderer.value?.drawFocus()
}

/**
 * Refresh all data in place, without a page reload: re-fetch the calendar
 * timeline for the charts and reload the grid. Used after both inline grid
 * edits (Save) and adding a new bucket.
 */
async function refreshAll() {
  try {
    const prefix = store.prefix || ''
    const path =
      prefix && props.origin.startsWith(prefix)
        ? props.origin.slice(prefix.length)
        : props.origin
    const data = await apiFetch(`${path}?format=events`, {}, store)
    if (renderer.value && data && data.events) renderer.value.setEvents(data.events)
  } catch (e) {
    console.error('Failed to refresh calendar events', e)
  }
  if (window.jQuery) window.jQuery('#grid').trigger('reloadGrid')
}

async function onAdd() {
  if (!renderer.value) return
  const extra = props.meta.extra || {}
  const payload = [
    {
      calendar: extra.calendar,
      startdate: addStartDate.value,
      enddate: addEndDate.value,
      value: addValue.value,
      priority: extra.minpriority,
      monday: addDays.value[0],
      tuesday: addDays.value[1],
      wednesday: addDays.value[2],
      thursday: addDays.value[3],
      friday: addDays.value[4],
      saturday: addDays.value[5],
      sunday: addDays.value[6],
      starttime: addStartTime.value,
      endtime: addEndTime.value,
    },
  ]
  try {
    await apiFetch(
      '/api/input/calendarbucket/',
      { method: 'POST', body: JSON.stringify(payload), headers: { 'Content-Type': 'application/json' } },
      store,
    )
    await refreshAll()
  } catch (e) {
    console.error('Failed to add calendar bucket', e)
  }
}
</script>
