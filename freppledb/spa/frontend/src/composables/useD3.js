import { ref, onMounted, onBeforeUnmount } from 'vue'
import { resolveD3, isD3Ready, resolveGraph } from '../d3/client.js'

export function useD3() {
  const ready = ref(false)
  const d3 = ref(null)
  const graph = ref(null)
  let cleanups = []

  function refresh() {
    const next = resolveD3()
    d3.value = isD3Ready(next) ? next : null
    graph.value = resolveGraph()
    ready.value = !!d3.value
  }

  onMounted(refresh)
  onBeforeUnmount(() => {
    for (const fn of cleanups) {
      try { fn() } catch (e) { /* ignore */ }
    }
    cleanups = []
  })

  return { d3, graph, ready, refresh, cleanups }
}
