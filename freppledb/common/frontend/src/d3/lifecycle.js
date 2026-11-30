/*
 * Copyright (C) 2026 by frePPLe bv
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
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
