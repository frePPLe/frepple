<template>
  <div v-if="!meta" class="text-center mt-5">
    <div class="spinner-border" role="status" aria-hidden="true"></div>
  </div>
  <FrepplePivotGrid v-else :meta="meta" :origin="origin" :search="search" :renderer-factory="rendererFactory" />
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useBootstrapStore, FrepplePivotGrid, apiGet } from '@spa'
import descriptor from '../reports/resource.js'
import { createResourceRenderer } from '../charts/pivot/resource.js'
const rendererFactory = (opts) => createResourceRenderer(opts)

const route = useRoute()
const store = useBootstrapStore()
const context = ref(null)
const origin = computed(() => store.prefix + route.path)
const search = computed(() => route.fullPath.slice(route.path.length))

onMounted(async () => {
  try {
    context.value = await apiGet('/spa/api/output/context/', store)
  } catch (e) {
    context.value = { preferences: {}, reports: {}, horizon: {} }
  }
})

function evalCrosses(descriptor, prefs) {
  const crosses = descriptor.crosses || []
  const visible = (prefs && prefs.crosses) || crosses.map((c) => c.key)
  return crosses
    .map((c, idx) => ({ index: idx, key: c.key, visible: visible.includes(c.key) }))
    .filter((c) => c.visible)
    .map((c) => c.index)
}

const meta = computed(() => {
  if (!context.value) return null
  const reportKey = descriptor.reportKey
  const prefs = (context.value.preferences || {})[reportKey] || descriptor.defaultPreferences || {}
  const info = (context.value.reports || {})[reportKey] || {}
  const horizon = context.value.horizon || {}
  const timebuckets = horizon.timebuckets || []
  const args = route.params && route.params.name ? [route.params.name] : []
  const single = args.length > 0
  const renderer = createResourceRenderer({
    prefix: store.prefix,
    t: (s) => s,
    dateStyleWithHours: !!horizon.date_style_with_hours,
  })
  renderer.init(
    (descriptor.crosses || []).map((c) => c.key),
    (prefs.crosses || (descriptor.crosses || []).map((c) => c.key)),
    timebuckets,
  )
  // build colmodel base (rows)
  const baseCols = descriptor.columns.map((c) => ({
    name: c.name,
    index: c.name,
    editable: !!c.editable,
    label: typeof c.label === 'function' ? c.label() : c.label || c.name,
    width: c.width || 100,
    sortable: false,
    title: false,
  }))
  const crossIdx = (prefs.crosses || (descriptor.crosses || []).map((c) => c.key))
    .map((k) => (descriptor.crosses || []).findIndex((c) => c.key === k))
    .filter((i) => i >= 0)
  return {
    reportkey: reportKey,
    report_type: 'pivot',
    title: typeof descriptor.title === 'function' ? descriptor.title() : descriptor.title,
    post_title: single ? (descriptor.postTitle || '') : '',
    renderer: descriptor.renderer,
    report: {
      editable: !!descriptor.editable,
      filterable: true,
      multiselect: false,
      hasTimeBuckets: !!descriptor.hasTimeBuckets,
      height: null,
      heightmargin: 85,
      isTreeView: false,
      canDuplicate: false,
      variableheight: true,
    },
    permissions: info.permissions || { hasaddperm: false, haschangeperm: false, hasdeleteperm: false },
    model: info.model || { app_label: 'output', model_name: 'resource' },
    colmodel: JSON.stringify(baseCols).slice(1, -1),
    preferences: prefs,
    favorites: (prefs && prefs.favorites) || {},
    filters: (prefs && prefs.filter) || null,
    sidx: (prefs && prefs.sidx) || '',
    sord: (prefs && prefs.sord) || 'asc',
    page: (prefs && prefs.page) || 1,
    pagesize: (store.user && store.user.pagesize) || 100,
    help_url: descriptor.helpUrl || null,
    actions: descriptor.actions || [],
    mode: (prefs && prefs.mode) || 'table',
    args: args,
    timebuckets: timebuckets,
    cross_idx: JSON.stringify(crossIdx),
    cross_list: (descriptor.crosses || [])
      .map((c, idx) => ({ key: c.key, name: typeof c.title === 'function' ? c.title() : c.title || c.key }))
      .map((c) => JSON.stringify(c))
      .join(',\n'),
    date_style_with_hours: !!horizon.date_style_with_hours,
    report_startdate: horizon.report_startdate || null,
    report_enddate: horizon.report_enddate || null,
    current_date: horizon.current_date || null,
    scenario_permissions: [],
    extra: {},
  }
})
</script>
