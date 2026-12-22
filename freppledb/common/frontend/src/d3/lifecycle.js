/*
 * SPDX-FileCopyrightText: 2026 frePPLe bv
 * SPDX-License-Identifier: MIT
 */

/*
 * Lifecycle of the imperative D3 renderers.
 *
 * Renderer contract:
 *
 *   mount(el, data?, mountArgs?)   attach the host element and draw
 *   update(data)                   redraw with new data
 *   destroy(el?)                   remove the drawing and the internal roots
 *
 * The three methods are optional, but a renderer that draws implements all
 * of them. Feature methods (init, crosses, setEvents, drawFocus,
 * installGlobals, globals, zoom) are called by the screen that owns the
 * renderer and documented next to each factory.
 *
 * This module is the single seam between Vue and the v3 renderers:
 * useD3Chart(), D3Chart.vue, FreppleGrid and FrepplePivotGrid all go
 * through it, so there is no per-component copy of the dispatch.
 */

export function createRenderer(factory, options) {
  return factory(options);
}

export function mountRenderer(renderer, el, data = null, mountArgs = null) {
  if (!renderer || !el) return false;
  if (typeof renderer.mount === 'function') {
    renderer.mount(el, data, mountArgs);
    return true;
  }
  // A renderer without mount (e.g. pegging) draws its initial data through
  // update() and manages its own DOM through the legacy globals.
  if (data && typeof renderer.update === 'function') {
    renderer.update(data);
    return true;
  }
  return false;
}

export function updateRenderer(renderer, data) {
  if (!renderer || typeof renderer.update !== 'function') return false;
  renderer.update(data);
  return true;
}

export function destroyRenderer(renderer, el = null) {
  if (!renderer || typeof renderer.destroy !== 'function') return false;
  renderer.destroy(el);
  return true;
}
