<template>
  <div v-if="!meta" class="text-center mt-5">
    <div class="spinner-border" role="status" aria-hidden="true"></div>
  </div>
  <FreppleGrid v-else :meta="meta" :origin="origin" :search="search" />
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useBootstrapStore, FreppleGrid, apiGet } from '@spa'
import descriptor from '../reports/resourcelist.js'

const route = useRoute()
const store = useBootstrapStore()
const context = ref(null)
const origin = computed(() => store.prefix + route.path)
const search = computed(() => route.fullPath.slice(route.path.length))

onMounted(async () => {
  try {
    context.value = await apiGet('/spa/api/input/context/', store)
  } catch (e) {
    context.value = { preferences: {}, reports: {} }
  }
})

function buildColModel(descriptor, prefs) {
  const prefsRows = prefs && prefs.rows
  let ordered = descriptor.columns.slice()
  if (prefsRows) {
    const byName = Object.fromEntries(descriptor.columns.map((c) => [c.name, c]))
    const orderedNames = prefsRows.map((r) => r[0])
    ordered = orderedNames.map((n) => byName[n]).filter(Boolean)
    for (const c of descriptor.columns) {
      if (!orderedNames.includes(c.name)) ordered.push(c)
    }
  }
  const frozen = descriptor.frozenColumns || 0
  return ordered
    .map((c, idx) => {
      const pref = prefsRows ? prefsRows.find((r) => r[0] === c.name) : null
      const hidden = pref ? !!pref[1] : !!c.initiallyHidden
      const width = pref ? pref[2] : c.width || 100
      const obj = {
        name: c.name,
        index: c.name,
        editable: !!c.editable,
        label: typeof c.label === 'function' ? c.label() : c.label || c.name,
        width,
        counter: idx,
        sortable: c.sortable !== false,
        search: c.search !== false,
      }
      if (c.formatter) obj.formatter = c.formatter
      if (c.key) obj.key = true
      if (hidden) obj.hidden = true
      if (idx < frozen) obj.frozen = true
      return JSON.stringify(obj)
    })
    .join(',\n')
}

const meta = computed(() => {
  if (!context.value) return null
  const reportKey = descriptor.reportKey
  const prefs = (context.value.preferences || {})[reportKey] || descriptor.defaultPreferences || {}
  const info = (context.value.reports || {})[reportKey] || {}
  const frozen = descriptor.frozenColumns || 0
  return {
    reportkey: reportKey,
    report_type: 'grid',
    title: typeof descriptor.title === 'function' ? descriptor.title() : descriptor.title,
    report: {
      editable: !!descriptor.editable,
      filterable: descriptor.filterable !== false,
      multiselect: descriptor.multiselect !== false,
      frozenColumns: frozen,
      variableheight: true,
      height: null,
      heightmargin: 85,
      isTreeView: false,
      hasTimeBuckets: !!descriptor.hasTimeBuckets,
      canDuplicate: descriptor.canDuplicate !== false,
    },
    permissions: info.permissions || { hasaddperm: true, haschangeperm: true, hasdeleteperm: true },
    model: info.model || { app_label: 'input', model_name: 'resource' },
    colmodel: buildColModel(descriptor, prefs),
    preferences: prefs,
    favorites: (prefs && prefs.favorites) || {},
    filters: (prefs && prefs.filter) || null,
    sidx: (prefs && prefs.sidx) || (Array.isArray(descriptor.defaultSort) ? descriptor.columns[descriptor.defaultSort[0]]?.name : '') || '',
    sord: (prefs && prefs.sord) || (Array.isArray(descriptor.defaultSort) ? descriptor.defaultSort[1] : 'asc'),
    page: (prefs && prefs.page) || 1,
    pagesize: (store.user && store.user.pagesize) || 100,
    help_url: descriptor.helpUrl || null,
    actions: descriptor.actions || [],
    default_sort: Array.isArray(descriptor.defaultSort) ? descriptor.defaultSort : [],
  }
})
</script>
