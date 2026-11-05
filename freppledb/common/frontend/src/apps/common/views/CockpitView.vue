<template>
  <div class="container-fluid">
    <div v-if="loading" class="text-center mt-5">
      <div class="spinner-border" role="status" aria-hidden="true"></div>
    </div>
    <div v-else-if="error" class="alert alert-danger m-3" role="alert">
      {{ t('Failed to load the dashboard.') }}
      <a href="" class="text-decoration-underline ms-2" @click.prevent="load">{{ t('Retry') }}</a>
    </div>
    <div v-else id="dashboard" class="mb-3">
      <div
        v-for="(row, ri) in rows"
        :key="row.rowname + ri"
        :data-cockpit-row="row.rowname"
      >
        <div class="row mt-3">
          <div class="col-auto">
            <h1 class="widget-title float-start text-capitalize" style="cursor: move">{{ capfirst(row.rowname) }}</h1>
          </div>
          <div class="col-auto ms-auto">
            <h1 class="mb-0">
              <button
                v-if="ri === 0"
                class="btn btn-sm btn-primary"
                type="button"
                v-tooltip="capfirst(t('set time horizon'))"
                @click="showBucket"
              >
                <span class="fa fa-clock-o"></span>
              </button>
              <button
                class="btn btn-sm btn-primary ms-1"
                type="button"
                v-tooltip="capfirst(t('customize'))"
                @click="openCustomize(ri)"
              >
                <span class="fa fa-wrench"></span>
              </button>
              <a
                v-if="ri === 0"
                href="/static/doc/user-interface/cockpit.html"
                target="_blank"
                class="ms-2"
                v-tooltip="capfirst(t('help'))"
              >
                <span class="fa fa-question"></span>
              </a>
            </h1>
          </div>
        </div>

        <div class="row cockpitcolumn widget-list g-3">
          <template v-for="(col, ci) in row.cols" :key="ci">
            <template v-for="(w, wi) in col.widgets" :key="w.name">
              <div :class="widgetClass(w.size) + ' mb-3'">
                <div class="card widget h-100" :data-cockpit-widget="w.name">
                  <div class="card-header d-flex align-items-center" v-tooltip="w.tooltip">
                    <a
                      v-if="w.url"
                      class="text-decoration-underline card-header-color"
                      :href="w.url"
                      >{{ w.title.toUpperCase() }}&nbsp;<span class="fa fa-caret-right"></span
                    ></a>
                    <span v-else class="cursor-default">{{ w.title.toUpperCase() }}</span>
                    <a
                      v-if="w.exporturl"
                      class="fa fa-arrow-down d-inline-block ms-auto"
                      :href="w.export_url"
                    ></a>
                    <span
                      v-if="w.exporturl"
                      class="fa fa-times ms-2 panel-close"
                      role="button"
                      :aria-label="t('close')"
                      @click="closeWidget(row, col, wi)"
                    ></span>
                    <span
                      v-else
                      class="fa fa-times ms-auto panel-close"
                      role="button"
                      :aria-label="t('close')"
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

        <div v-if="customizeOpen === ri" class="card my-2">
          <div class="card-body">
            <div class="d-flex align-items-center mb-2">
              <strong>{{ capfirst(t('customize')) }}</strong>
              <button type="button" class="btn-close ms-auto" @click="customizeOpen = -1"></button>
            </div>
            <div class="mb-3">
              <label class="form-label">{{ capfirst(t('name')) }}:</label>
              <input v-model="customizeName" class="form-control" type="text" />
            </div>
            <div class="mb-3">
              <label class="form-label">{{ capfirst(t('add widget')) }}:</label>
              <div class="dropdown">
                <button class="form-control dropdown-toggle text-start" type="button" @click="toggleWidgetDropdown">
                  {{ selectedWidgetTitle || '-' }}
                </button>
                <ul v-if="widgetDropdownOpen" class="dropdown-menu show w-100" style="position: absolute;">
                  <li v-for="(h, idx) in hidden" :key="h.name">
                    <a class="dropdown-item" href="#" @click.prevent="selectWidget(h, idx)">{{ capfirst(h.title) }}</a>
                  </li>
                </ul>
              </div>
            </div>
            <div class="d-flex flex-wrap gap-2">
              <button type="button" class="btn btn-primary flex-fill" @click="saveCustomization(row, ri)">
                {{ capfirst(t('save')) }}
              </button>
              <button type="button" class="btn btn-primary flex-fill" @click="addRowAction(row, ri, false)">
                {{ capfirst(t('Add new below')) }}
              </button>
              <button type="button" class="btn btn-primary flex-fill" @click="addRowAction(row, ri, true)">
                {{ capfirst(t('Add new above')) }}
              </button>
              <button type="button" class="btn btn-danger flex-fill" @click="deleteRowAction(row, ri)">
                {{ capfirst(t('Delete')) }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useSpaStore, useWidgetSnippet } from '@spa'
import { apiFetch, apiPost } from '@spa'
import { t, capfirst } from '@spa'

const store = useSpaStore()
const { loadWidget, loadWidgets } = useWidgetSnippet()
const rows = ref([])
const hidden = ref([])
const loading = ref(true)
const error = ref(null)
const customizeOpen = ref(-1)
const customizeName = ref('')
const selectedWidget = ref(null)
const selectedWidgetTitle = ref('-')
const widgetDropdownOpen = ref(false)
const widgetSortables = []

function colClass(width) {
  return `col-12 col-md-${width || 12}`
}

function widgetClass(size) {
  const map = { xl: 12, lg: 6, md: 4, sm: 3 }
  return `col-12 col-md-${map[size] || 4}`
}

function widgets() {
  return rows.value.flatMap((r) => r.cols.flatMap((c) => c.widgets))
}

function openCustomize(ri) {
  customizeOpen.value = ri
  customizeName.value = rows.value[ri].rowname
  selectedWidget.value = null
  selectedWidgetTitle.value = '-'
  widgetDropdownOpen.value = false
}

function toggleWidgetDropdown() {
  widgetDropdownOpen.value = !widgetDropdownOpen.value
}

function selectWidget(h, idx) {
  selectedWidget.value = h
  selectedWidgetTitle.value = capfirst(h.title)
  widgetDropdownOpen.value = false
}

function makeUniqueRowName(name) {
  let newname = name
  let cnt = 2
  while (rows.value.filter(r => r.rowname === newname).length >= 1) {
    newname = name + ' - ' + cnt++
  }
  return newname
}

function saveCustomization(row, ri) {
  const oldname = row.rowname
  let newname = customizeName.value
  if (oldname !== newname) {
    let cnt = 2
    while (rows.value.filter((r, i) => r.rowname === newname && i !== ri).length >= 1) {
      newname = customizeName.value + ' - ' + cnt++
    }
    rows.value[ri].rowname = newname
  }
  
  if (selectedWidget.value) {
    const widget = { ...selectedWidget.value, title: selectedWidget.value.title, size: 'md', options: {}, html: '', asynchronous: true }
    if (rows.value[ri].cols.length === 0) {
      rows.value[ri].cols.push({ width: 12, widgets: [] })
    }
    rows.value[ri].cols[rows.value[ri].cols.length - 1].widgets.push(widget)
    hidden.value = hidden.value.filter((x) => x.name !== selectedWidget.value.name)
    // Load the widget
    nextTick(async () => {
      try {
        const data = await apiFetch('/spa/api/cockpit/', {}, store)
        const found = data.rows
          .flatMap((r) => r.cols.flatMap((c) => c.widgets))
          .find((x) => x.name === widget.name)
        if (found) {
          Object.assign(widget, found)
          await loadWidget(widget)
        }
      } catch (e) {
        /* ignore */
      }
      initSortables()
    })
  }
  
  customizeOpen.value = -1
  persist()
}

function addRowAction(row, ri, positionAbove) {
  let newname = customizeName.value || 'New row'
  let cnt = 2
  while (rows.value.filter(r => r.rowname === newname).length >= 1) {
    newname = (customizeName.value || 'New row') + ' - ' + cnt++
  }
  
  const newRow = { rowname: newname, cols: [{ width: 12, widgets: [] }] }
  if (selectedWidget.value) {
    const widget = { ...selectedWidget.value, title: selectedWidget.value.title, size: 'md', options: {}, html: '', asynchronous: true }
    newRow.cols[0].widgets.push(widget)
    hidden.value = hidden.value.filter((x) => x.name !== selectedWidget.value.name)
    nextTick(async () => {
      try {
        const data = await apiFetch('/spa/api/cockpit/', {}, store)
        const found = data.rows
          .flatMap((r) => r.cols.flatMap((c) => c.widgets))
          .find((x) => x.name === widget.name)
        if (found) {
          Object.assign(widget, found)
          await loadWidget(widget)
        }
      } catch (e) {
        /* ignore */
      }
      initSortables()
    })
  }
  
  if (positionAbove) {
    rows.value.splice(ri, 0, newRow)
  } else {
    rows.value.splice(ri + 1, 0, newRow)
  }
  customizeOpen.value = -1
  persist()
}

function deleteRowAction(row, ri) {
  rows.value.splice(ri, 1)
  customizeOpen.value = -1
  persist()
}

function initSortables() {
  if (typeof window.Sortable === 'undefined') return
  
  // Destroy existing sortables
  widgetSortables.forEach(s => {
    if (s && typeof s.destroy === 'function') {
      try { s.destroy() } catch (e) {}
    }
  })
  widgetSortables.length = 0
  
  document.querySelectorAll('.widget-list').forEach((el) => {
    try {
      const sortable = window.Sortable.create(el, {
        group: 'widgets',
        handle: '.widget-handle',
        animation: 100,
        onEnd: onWidgetDragEnd
      })
      widgetSortables.push(sortable)
    } catch (e) {
      console.error(e)
    }
  })
}

function onWidgetDragEnd() {
  // Rebuild rows from DOM order - widgets can move between any positions
  const newRows = []
  document.querySelectorAll('#dashboard [data-cockpit-row]').forEach((rowEl) => {
    const rowname = rowEl.getAttribute('data-cockpit-row')
    // Collect all widgets in order across the entire widget-list in this row
    const widgetsInOrder = []
    rowEl.querySelectorAll('.widget-list [data-cockpit-widget]').forEach((widgetEl) => {
      const widgetName = widgetEl.getAttribute('data-cockpit-widget')
      // Find the widget object from our current data
      for (let r of rows.value) {
        for (let c of r.cols) {
          const w = c.widgets.find(w => w.name === widgetName)
          if (w && !widgetsInOrder.find(x => x.name === w.name)) {
            widgetsInOrder.push(w)
            break
          }
        }
      }
    })
    if (widgetsInOrder.length > 0) {
      // Put all widgets in one column like old behavior when flattened
      newRows.push({ rowname, cols: [{ width: 12, widgets: widgetsInOrder }] })
    } else {
      // Try to preserve from existing structure
      const existingRow = rows.value.find(r => r.rowname === rowname)
      if (existingRow) {
        newRows.push(existingRow)
      }
    }
  })
  if (newRows.length > 0) {
    // Preserve options etc by merging
    const merged = []
    for (let newRow of newRows) {
      const oldRow = rows.value.find(r => r.rowname === newRow.rowname)
      if (oldRow) {
        // Merge widget objects to preserve all properties
        const mergedWidgets = newRow.cols[0].widgets.map(w => {
          // Find the original widget object
          for (let c of oldRow.cols) {
            const found = c.widgets.find(ow => ow.name === w.name)
            if (found) return found
          }
          return w
        })
        merged.push({ rowname: newRow.rowname, cols: [{ width: 12, widgets: mergedWidgets }] })
      } else {
        merged.push(newRow)
      }
    }
    rows.value = merged
    persist()
    nextTick(() => {
      initSortables()
    })
  }
}

async function load() {
  loading.value = true
  error.value = null
  try {
    const data = await apiFetch('/spa/api/cockpit/', {}, store)
    rows.value = data.rows || []
    hidden.value = data.hidden || []
    if (typeof data.currency !== 'undefined') window.currency = data.currency
    loading.value = false
    await nextTick()
    await loadWidgets(widgets())
    nextTick(() => {
      initSortables()
    })
  } catch (e) {
    error.value = e
    loading.value = false
  }
}

function layoutPayload() {
  return {
    rows: rows.value.map((r) => ({
      rowname: r.rowname,
      cols: r.cols.map((c) => ({
        width: c.width,
        widgets: c.widgets.map((w) => [w.name, w.options || {}]),
      })),
    })),
  }
}

async function persist() {
  try {
    await apiPost('/spa/api/cockpit/', layoutPayload(), store)
  } catch (e) {
    /* best-effort: keep the local layout even if persistence fails */
  }
}

async function closeWidget(row, col, index) {
  const [w] = col.widgets.splice(index, 1)
  if (w) {
    hidden.value.push({ name: w.name, title: w.title })
    hidden.value.sort((a, b) => capfirst(a.title).localeCompare(capfirst(b.title)))
  }
  await persist()
  nextTick(() => {
    initSortables()
  })
}

async function addWidget(row, h) {
  // Append the widget in a fresh full-width column at the end of the row.
  const widget = { ...h, title: h.title, size: 'md', options: {}, html: '', asynchronous: true }
  if (row.cols.length === 0) {
    row.cols.push({ width: 12, widgets: [] })
  }
  row.cols[row.cols.length - 1].widgets.push(widget)
  hidden.value = hidden.value.filter((x) => x.name !== h.name)
  customizeOpen.value = -1
  // Fetch the real definition so the body renders correctly.
  try {
    const data = await apiFetch('/spa/api/cockpit/', {}, store)
    const found = data.rows
      .flatMap((r) => r.cols.flatMap((c) => c.widgets))
      .find((x) => x.name === h.name)
    if (found) {
      Object.assign(widget, found)
      await nextTick()
      await loadWidget(widget)
    }
  } catch (e) {
    /* ignore */
  }
  await persist()
  nextTick(() => {
    initSortables()
  })
}

function showBucket() {
  if (window.grid && typeof window.grid.showBucket === 'function') window.grid.showBucket()
}

onMounted(load)
onUnmounted(() => {
  widgetSortables.forEach(s => {
    if (s && typeof s.destroy === 'function') {
      try { s.destroy() } catch (e) {}
    }
  })
})
</script>

<style scoped>
.cursor-default {
  cursor: default;
}
</style>
