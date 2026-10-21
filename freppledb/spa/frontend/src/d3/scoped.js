// Scoped helpers for D3 v3 pivot renderers.
//
// D3 v3 stays a classic global script. These helpers let renderers accept an
// injected { d3, graph } plus a host element (template ref) while keeping the
// classic window.d3 / window.graph / document.getElementById fallback so
// server-rendered pages keep working.
import { ensureD3, isD3Ready } from './client.js'

export function activeD3(injected) {
  if (injected && isD3Ready(injected)) return injected
  return ensureD3()
}

export function activeGraph(injected) {
  if (injected) return injected
  if (typeof window !== 'undefined') return window.graph || null
  return null
}

export function resolveSingleElement(hostEl) {
  if (hostEl) {
    try {
      if (typeof hostEl.matches === 'function' && hostEl.matches('#graph,[data-d3-single]'))
        return hostEl
      if (typeof hostEl.querySelector === 'function') {
        const found = hostEl.querySelector('#graph,[data-d3-single]')
        if (found) return found
      }
    } catch (e) {
      /* ignore */
    }
  }
  if (typeof document !== 'undefined') return document.getElementById('graph')
  return null
}

function jq() {
  if (typeof window !== 'undefined' && window.jQuery) return window.jQuery
  return null
}

export function measureSingle(singleEl, fallbackWidthSel, fallbackHeightSel) {
  const $ = jq()
  let width = 0
  let height = 0
  if (singleEl) {
    width = singleEl.clientWidth || 0
    height = singleEl.clientHeight || 0
  }
  if ((!width || !height) && $) {
    try {
      if (!width && fallbackWidthSel) width = $(fallbackWidthSel).width() || 0
      if (!height && fallbackHeightSel) height = $(fallbackHeightSel).height() || 0
    } catch (e) {
      /* ignore */
    }
  }
  return { width, height }
}

export function measureWidth(hostEl, fallbackSel) {
  if (hostEl && typeof hostEl.querySelector === 'function') {
    const node = hostEl.querySelector(fallbackSel)
    if (node && node.clientWidth) return node.clientWidth
    if (hostEl.clientWidth) return hostEl.clientWidth
  }
  const $ = jq()
  if ($) {
    try {
      const w = $(fallbackSel).width()
      if (w) return w
    } catch (e) {
      /* ignore */
    }
  }
  return 0
}

export function resolveTargets({ hostEl, singleEl, single }) {
  if (single) return singleEl ? [singleEl] : []
  const $ = jq()
  const scope = hostEl || (typeof document !== 'undefined' ? document : null)
  if ($ && scope) {
    try {
      if (scope === document) return $('#grid').find('.graph').toArray()
      const found = $(scope).find('.graph').toArray()
      if (found.length) return found
    } catch (e) {
      /* ignore */
    }
  }
  if (scope && typeof scope.querySelectorAll === 'function')
    return Array.from(scope.querySelectorAll('.graph'))
  return []
}

export function clearScopedSvgs(root) {
  const scope = root || (typeof document !== 'undefined' ? document : null)
  if (!scope || typeof scope.querySelectorAll !== 'function') return
  try {
    scope.querySelectorAll('svg').forEach((n) => n.remove())
  } catch (e) {
    /* ignore */
  }
}
