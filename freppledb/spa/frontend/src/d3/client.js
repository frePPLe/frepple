// Centralized D3 resolution. All chart renderers should depend on this
// surface instead of reading window.d3 directly.
//
// D3 v3 is kept as a classic global script (js/d3.min.js, see spa shell).
// It is NOT bundled via npm so every graph keeps working out of the box.
// Vue code accesses it via provide/inject (D3Key) or ensureD3(), never by
// importing a d3 package.
export const D3Key = Symbol('d3')

export function resolveD3() {
  if (typeof window === 'undefined') return null
  return window.d3 || null
}

export const REQUIRED_D3 = ['scale', 'svg', 'select', 'format', 'event']

export function isD3Ready(d3) {
  if (!d3 || !d3.scale) return false
  return (
    typeof d3.scale.ordinal === 'function' &&
    typeof d3.scale.linear === 'function' &&
    typeof d3.select === 'function' &&
    typeof (d3.svg && d3.svg.axis) === 'function' &&
    typeof (d3.svg && d3.svg.line) === 'function'
  )
}

export function ensureD3() {
  const d3 = resolveD3()
  if (!isD3Ready(d3)) return null
  return d3
}

export function getD3OrThrow() {
  const d3 = ensureD3()
  if (!d3) throw new Error('D3 v3 global is not ready (js/d3.min.js)')
  return d3
}

export function resolveGraph() {
  if (typeof window === 'undefined') return null
  // window.graph is published by frepple.min.js (classic script) and used
  // by classic pages as well, so keep the global fallback.
  return window.graph || null
}

export function resolveGraphWithFallback(injected) {
  return injected || resolveGraph()
}
