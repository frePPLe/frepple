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

import { useD3 } from '../composables/useD3.js'
import { createGraphTooltipHelper } from './utils.js'

// Vue-idiomatic tooltip accessor. Uses the injected D3 v3 instance via
// useD3() with a classic window.d3 fallback, so server-rendered pages keep
// working. Prefer passing the returned helpers into renderers over calling
// window.d3 / window.graph directly.
export function useGraphTooltip() {
  const { d3, resolveGraph } = useD3()

  function activeD3() {
    return d3.value || (typeof window !== 'undefined' ? window.d3 : null)
  }

  function activeHelper() {
    const instance = activeD3()
    if (!instance) {
      return { showTooltip: () => {}, hideTooltip: () => {}, moveTooltip: () => {} }
    }
    return createGraphTooltipHelper(instance)
  }

  function showTooltip(txt) {
    const graph = resolveGraph()
    if (graph && typeof graph.showTooltip === 'function') {
      graph.showTooltip(txt)
      return
    }
    activeHelper().showTooltip(txt)
  }

  function hideTooltip() {
    const graph = resolveGraph()
    if (graph && typeof graph.hideTooltip === 'function') {
      graph.hideTooltip()
      return
    }
    activeHelper().hideTooltip()
  }

  function moveTooltip() {
    const graph = resolveGraph()
    if (graph && typeof graph.moveTooltip === 'function') {
      graph.moveTooltip()
      return
    }
    activeHelper().moveTooltip()
  }

  return { showTooltip, hideTooltip, moveTooltip };
}
