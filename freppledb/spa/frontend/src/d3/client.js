// Centralized D3 resolution. All chart renderers should depend on this
// surface instead of reading window.d3 directly.
//
// D3 v3 is bundled via pnpm (`d3@3.5.17`) and preferred; the classic global
// script (`static/js/d3.min.js`, loaded by Django templates for
// server-rendered pages such as the operationplan AngularJS calendar) stays
// as fallback so those pages keep working.
import d3Bundled from 'd3'

export function resolveD3() {
  if (isD3Ready(d3Bundled)) return d3Bundled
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
