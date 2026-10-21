import { shallowRef, computed, inject, provide, onMounted } from 'vue'
import {
  D3Key,
  resolveD3,
  isD3Ready,
  resolveGraph,
  resolveGraphWithFallback,
} from '../d3/client.js'

// Provide the D3 v3 globals once at the app root. Classic pages keep
// reading window.d3 / window.graph directly; the SPA reads via useD3().
export function provideD3() {
  const d3 = shallowRef(null)
  const graph = shallowRef(null)

  function refresh() {
    const next = resolveD3()
    d3.value = isD3Ready(next) ? next : null
    // Keep the classic global fallback: window.graph is published by
    // frepple.min.js and shared with server-rendered pages.
    graph.value = resolveGraph()
  }

  if (typeof window !== 'undefined' && !window.__SPA_D3_PROVIDED__) {
    window.__SPA_D3_PROVIDED__ = true
  }
  provide(D3Key, { d3, graph, refresh })
  onMounted(refresh)
  return { d3, graph, refresh }
}

export function useD3() {
  const injected = inject(D3Key, null)

  // Fallback for renderers/hosts used outside the provided app tree
  // (tests, classic embeds): resolve straight from the globals.
  const d3 = injected?.d3 ?? shallowRef(null)
  const graph = injected?.graph ?? shallowRef(null)

  function refresh() {
    if (injected?.refresh) {
      injected.refresh()
      return
    }
    const next = resolveD3()
    d3.value = isD3Ready(next) ? next : null
    graph.value = resolveGraph()
  }

  onMounted(refresh)

  const ready = computed(() => !!d3.value)

  function resolveGraphInjected() {
    return resolveGraphWithFallback(graph.value)
  }

  return { d3, graph, ready, refresh, resolveGraph: resolveGraphInjected }
}
