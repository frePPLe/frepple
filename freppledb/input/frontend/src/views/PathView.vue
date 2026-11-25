<template>
  <frepple-grid :meta="meta" :origin="origin" :search="search" :tree-factory="treeFactory">
    <template #before-table>
      <!-- Force-graph host: owned by Vue via template ref. The path renderer
           scopes to this element (mountRoot) instead of getElementById. -->
      <div
        ref="graphHost"
        data-d3-path
        id="svggraph"
        :style="{ clear: 'both', height: graphHeight + 'px', overflow: 'hidden' }"
      ></div>
      <div style="text-align: center">
        <span
          id="graph-resize-handle"
          class="fa fa-bars handle"
          style="touch-action: none"
          @pointerdown="startResize"
        ></span>
      </div>
      <!-- Instant node tooltip, positioned by the path renderer (classic
           parity: the markup lived in input/path.html). -->
      <div id="buffer-tooltip" class="card p-2"></div>
    </template>
  </frepple-grid>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { FreppleGrid } from '@spa'

defineProps({
  meta: { type: Object, required: true },
  origin: { type: String, required: true },
  search: { type: String, default: '' },
  // Owned by the app route that declares this screen (the routes are the
  // registry): a factory turning options into the D3 path renderer.
  treeFactory: { type: Function, default: null },
})

// Template ref owns the D3 force-graph container. FreppleGrid passes its own
// root to the tree renderer; this ref documents ownership and keeps the
// legacy id for classic CSS compat.
const graphHost = ref(null)

// The classic page opens the graph at 345px, shrunk for short windows, and
// lets the user drag the bottom handle (path.html graph resizing).
const MIN_HEIGHT = 150

function defaultHeight() {
  if (typeof window === 'undefined') return 345
  return Math.max(MIN_HEIGHT, Math.min(345, window.innerHeight - 340))
}

function maxHeight() {
  if (typeof window === 'undefined') return Infinity
  return Math.max(MIN_HEIGHT, window.innerHeight - 150)
}

const graphHeight = ref(defaultHeight())
let resizing = false
let resizeStartY = 0
let resizeStartHeight = 0

function startResize(e) {
  resizing = true
  resizeStartY = e.clientY
  resizeStartHeight = graphHeight.value
  try {
    e.target.setPointerCapture(e.pointerId)
  } catch {
    /* ignore */
  }
  e.preventDefault()
}

function handleResizeMove(e) {
  if (!resizing) return
  const next = resizeStartHeight + (e.clientY - resizeStartY)
  graphHeight.value = Math.max(MIN_HEIGHT, Math.min(maxHeight(), next))
}

function handleResizeEnd() {
  resizing = false
}

function clampToViewport() {
  if (graphHeight.value > maxHeight()) graphHeight.value = maxHeight()
}

onMounted(() => {
  window.addEventListener('pointermove', handleResizeMove)
  window.addEventListener('pointerup', handleResizeEnd)
  window.addEventListener('resize', clampToViewport)
})

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', handleResizeMove)
  window.removeEventListener('pointerup', handleResizeEnd)
  window.removeEventListener('resize', clampToViewport)
})
</script>
