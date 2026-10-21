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
      <div class="row">
        <!-- Focus/context charts: owned by Vue via template refs. The renderer
             mounts scoped to these elements instead of getElementById. -->
        <div ref="focusGraphEl" data-d3-focus id="focusgraph" style="clear: both; height: 210px; padding: 10px"></div>
      </div>
      <div class="row">
        <div ref="contextGraphEl" data-d3-context id="contextgraph" style="clear: both; height: 50px; padding: 10px"></div>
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
import { ref, computed, onBeforeUnmount } from 'vue'
import { FreppleGrid } from '@spa'
import { useSpaStore } from '@spa'
import { useD3 } from '@spa'
import { createCalendarDetailRenderer } from '../charts/calendardetail'
import { apiFetch } from '@spa'
import { t, capfirst } from '@spa'

const props = defineProps({
  meta: { type: Object, required: true },
  origin: { type: String, required: true },
  search: { type: String, default: '' },
})

const store = useSpaStore()
const { d3, graph } = useD3()
// Template refs own the D3 focus/context containers.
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

let renderer = null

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

function onGridReady() {
  const extra = props.meta.extra || {}
  const horizonStart = toDate(props.meta.report_startdate, new Date())
  const horizonEnd = toDate(props.meta.report_enddate, new Date())
  renderer = createCalendarDetailRenderer({
    t,
    onViewChange: updateAddForm,
    d3: d3.value,
    graph: graph.value || (typeof window !== 'undefined' ? window.graph : null),
  })
  // Mount scoped to the template refs; falls back to #focusgraph/#contextgraph
  // ids for classic compat.
  if (typeof renderer.mount === 'function') {
    renderer.mount(
      { focus: focusGraphEl.value, context: contextGraphEl.value },
      { events: extra.events || [] }
    )
  }
  renderer.init(extra.events || [], horizonStart, horizonEnd)
  // Re-bind to the refs after init (init redraws into resolved elements).
  if (typeof renderer.mount === 'function') {
    renderer.mount({ focus: focusGraphEl.value, context: contextGraphEl.value })
  }
}

function onRowSelected() {
  if (renderer) renderer.drawFocus()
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
    if (renderer && data && data.events) renderer.setEvents(data.events)
  } catch (e) {
    console.error('Failed to refresh calendar events', e)
  }
  if (window.jQuery) window.jQuery('#grid').trigger('reloadGrid')
}

async function onAdd() {
  if (!renderer) return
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

onBeforeUnmount(() => {
  if (renderer) {
    try {
      renderer.destroy({ focus: focusGraphEl.value, context: contextGraphEl.value })
    } catch (e) {
      try {
        renderer.destroy()
      } catch (e2) {
        /* ignore */
      }
    }
    renderer = null
  }
})
</script>
