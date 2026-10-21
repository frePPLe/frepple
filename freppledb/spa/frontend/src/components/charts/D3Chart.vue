<template>
  <div ref="el" class="d3-chart" :style="style">
    <!-- Slotted chart containers (e.g. focus/context pair). Renderers resolve
         them via querySelector; direct single-chart renderers draw into el. -->
    <slot />
    <div v-if="!ready" class="d3-chart-empty" aria-hidden="true"></div>
    <div v-if="error" class="alert alert-warning m-2" role="alert">
      {{ t('Chart could not be rendered.') }}
    </div>
  </div>
</template>

<script setup>
import { shallowRef, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useD3 } from '../../composables/useD3.js'
import { t } from '../../i18n.js'

// Generic Vue-idiomatic host for D3 v3 renderers.
//
// The D3 library itself stays a classic global script (js/d3.min.js) so all
// graphs work out of the box; this wrapper only owns the element lifecycle:
// template ref instead of getElementById, ResizeObserver instead of
// window.resize, and mount/update/destroy instead of bare drawGraphs().
//
// Renderer contract:
//   factory({ ...rendererOptions, d3, graph }) -> renderer
//   renderer.mount(el, data) | renderer.drawGraphs(data, el?)
//   renderer.update?.(data) | renderer.redraw?.() | renderer.setEvents?.()
//   renderer.destroy?.(el?)

const props = defineProps({
  // Factory receiving injected { d3, graph } plus rendererOptions.
  factory: { type: Function, required: true },
  rendererOptions: { type: Object, default: () => ({}) },
  data: { type: null, default: null },
  autoResize: { type: Boolean, default: true },
  style: { type: [Object, String], default: undefined },
  // Optional: context passed to mount() for multi-root charts (e.g. calendar).
  mountArgs: { type: null, default: null },
})

const emit = defineEmits(['mounted', 'updated', 'error', 'ready'])

const el = shallowRef(null)
const renderer = shallowRef(null)
const error = shallowRef(null)
const { d3, graph, ready, refresh } = useD3()

let resizeObserver = null
let resizeTimer = null

function activeGraph() {
  return graph.value || (typeof window !== 'undefined' ? window.graph : null) || null
}

function buildRenderer() {
  try {
    const instance = props.factory({
      ...props.rendererOptions,
      d3: d3.value,
      graph: activeGraph(),
    })
    return instance
  } catch (e) {
    console.error('Failed to create D3 renderer', e)
    error.value = e
    emit('error', e)
    return null
  }
}

function mountRenderer() {
  if (!el.value || !d3.value) return
  if (!renderer.value) renderer.value = buildRenderer()
  if (!renderer.value) return
  try {
    error.value = null
    const r = renderer.value
    const payload = props.data ?? props.mountArgs
    if (typeof r.mount === 'function') r.mount(el.value, payload, props.mountArgs)
    else if (typeof r.drawGraphs === 'function') {
      // Legacy pivot renderers draw into document globals; pass the host
      // element so they can scope to it (see renderer migration).
      r.drawGraphs(payload, el.value)
    } else if (typeof r.afterLoad === 'function') r.afterLoad(payload, el.value)
    else if (typeof r.redraw === 'function') r.redraw()
    emit('mounted', { el: el.value })
  } catch (e) {
    console.error('Failed to mount D3 chart', e)
    error.value = e
    emit('error', e)
  }
}

function updateRenderer(next) {
  const r = renderer.value
  if (!r || !el.value) return
  try {
    if (typeof r.update === 'function') r.update(next)
    else if (typeof r.setEvents === 'function' && next?.events) r.setEvents(next.events)
    else if (typeof r.drawFocus === 'function' && next !== undefined) r.drawFocus(next)
    else if (typeof r.mount === 'function') r.mount(el.value, next ?? props.data, props.mountArgs)
    else if (typeof r.drawGraphs === 'function') r.drawGraphs(next ?? props.data, el.value)
    else if (typeof r.afterLoad === 'function') r.afterLoad(next ?? props.data, el.value)
    emit('updated', { el: el.value })
  } catch (e) {
    console.error('Failed to update D3 chart', e)
    emit('error', e)
  }
}

function destroyRenderer() {
  try {
    renderer.value?.destroy?.(el.value)
  } catch (e) {
    /* ignore */
  }
  renderer.value = null
  if (el.value) el.value.innerHTML = ''
}

function setupResize() {
  if (!props.autoResize || typeof ResizeObserver === 'undefined' || !el.value) return
  resizeObserver = new ResizeObserver(() => {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(() => {
      try {
        renderer.value?.redraw?.() || renderer.value?.update?.(props.data)
      } catch (e) {
        /* ignore */
      }
    }, 150)
  })
  resizeObserver.observe(el.value)
}

onMounted(async () => {
  await nextTick()
  refresh()
  if (ready.value) {
    mountRenderer()
  } else {
    const stop = watch(
      ready,
      (v) => {
        if (v) {
          mountRenderer()
          emit('ready', { el: el.value })
          stop()
        }
      },
      { immediate: true }
    )
  }
  setupResize()
})

watch(
  () => props.data,
  (next) => updateRenderer(next),
  { deep: false }
)

onBeforeUnmount(() => {
  clearTimeout(resizeTimer)
  if (resizeObserver) {
    resizeObserver.disconnect()
    resizeObserver = null
  }
  destroyRenderer()
})

defineExpose({ el, renderer, refresh, remount: mountRenderer })
</script>
