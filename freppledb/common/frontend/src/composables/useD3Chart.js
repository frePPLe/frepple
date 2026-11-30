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

import {
  nextTick,
  onBeforeUnmount,
  onMounted,
  shallowRef,
  toValue,
  watch,
} from 'vue';
import d3 from '../d3/client.js';
import graph from '../d3/graph.js';
import {
  createRenderer,
  destroyRenderer,
  mountRenderer,
  updateRenderer,
} from '../d3/lifecycle.js';

/*
 * Vue lifecycle for the imperative D3 renderers.
 *
 * Vue owns the host element (template ref) and this composable owns when to
 * build, mount, update and destroy the renderer. d3 and the graph helpers
 * are passed to the factory, so no renderer reads a global.
 *
 *   const { el, renderer, mount } = useD3Chart({
 *     factory: (options) => createXxxRenderer(options),
 *     data: () => props.rows,
 *   })
 *
 * Options:
 *   factory          ({ d3, graph, ...rendererOptions }) => renderer
 *   rendererOptions  extra options merged into the factory call
 *   data             current payload (value, ref or getter) -> update(data)
 *   mountArgs        extra mount argument (value, ref or getter)
 *   el               host ref owned by the caller (default: a new ref)
 *   autoResize       redraw through a ResizeObserver (default true)
 *   enabled          mount automatically after the first render (default true)
 *   prepare          (renderer, el) hook run once after the first mount
 *   onMount/onUpdate notified with { el, renderer }
 */
export function useD3Chart({
  factory,
  rendererOptions = {},
  data = null,
  mountArgs = null,
  el: hostEl = null,
  autoResize = true,
  enabled = true,
  prepare = null,
  onMount = null,
  onUpdate = null,
} = {}) {
  const el = hostEl || shallowRef(null);
  const renderer = shallowRef(null);
  const error = shallowRef(null);
  let resizeObserver = null;
  let resizeTimer = null;
  let prepared = false;

  const payload = () => toValue(data);
  const args = () => toValue(mountArgs);
  const context = () => ({ el: el.value, renderer: renderer.value });

  function report(message, e) {
    console.error(message, e);
    error.value = e;
    return false;
  }

  function build() {
    try {
      return createRenderer(factory, {
        ...toValue(rendererOptions),
        d3,
        graph,
      });
    } catch (e) {
      report('Failed to create D3 renderer', e);
      return null;
    }
  }

  function mount(overrideArgs) {
    if (!el.value) return false;
    if (!renderer.value) {
      renderer.value = build();
      if (!renderer.value) return false;
    }
    error.value = null;
    try {
      mountRenderer(
        renderer.value,
        el.value,
        payload(),
        overrideArgs ?? args(),
      );
    } catch (e) {
      return report('Failed to mount D3 chart', e);
    }
    if (!prepared) {
      prepared = true;
      if (typeof prepare === 'function') {
        try {
          prepare(renderer.value, el.value);
        } catch (e) {
          report('Failed to prepare D3 chart', e);
        }
      }
    }
    if (typeof onMount === 'function') onMount(context());
    return true;
  }

  function update(next) {
    if (!renderer.value) return false;
    try {
      if (!updateRenderer(renderer.value, next ?? payload())) return false;
    } catch (e) {
      return report('Failed to update D3 chart', e);
    }
    if (typeof onUpdate === 'function') onUpdate(context());
    return true;
  }

  function destroy() {
    try {
      destroyRenderer(renderer.value, el.value);
    } catch {
      /* the renderer may already be gone */
    }
    renderer.value = null;
    prepared = false;
  }

  function remount() {
    destroy();
    return mount();
  }

  function setupResize() {
    if (!autoResize || typeof ResizeObserver === 'undefined' || !el.value)
      return;
    resizeObserver = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => update(), 150);
    });
    resizeObserver.observe(el.value);
  }

  onMounted(async () => {
    await nextTick();
    if (enabled) mount();
    setupResize();
  });

  watch(
    () => toValue(data),
    (next) => {
      if (renderer.value) update(next);
    },
  );

  onBeforeUnmount(() => {
    clearTimeout(resizeTimer);
    if (resizeObserver) {
      resizeObserver.disconnect();
      resizeObserver = null;
    }
    destroy();
  });

  return { el, renderer, error, mount, update, remount };
}
