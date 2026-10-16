// Centralized D3 resolution. All chart renderers should depend on this
// surface instead of reading window.d3 directly.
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
    typeof (d3.svg && d3.svg.axis) === 'function'
  )
}

export function ensureD3() {
  const d3 = resolveD3()
  if (!isD3Ready(d3)) return null
  return d3
}

export function resolveGraph() {
  if (typeof window === 'undefined') return null
  return window.graph || null
}
