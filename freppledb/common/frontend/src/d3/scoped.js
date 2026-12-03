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
 * DOM helpers for the D3 v3 pivot/tree renderers.
 *
 * The charts no longer resolve the library themselves: they receive the
 * d3/graph instance from the Vue layer (useD3Chart/lifecycle -> renderer
 * factory). These helpers only deal with the host element and the
 * measurement fallbacks, so a renderer works both with a template ref and
 * with the classic document globals.
 */

export function resolveSingleElement(hostEl) {
  if (hostEl) {
    try {
      if (
        typeof hostEl.matches === 'function' &&
        hostEl.matches('#graph,[data-d3-single]')
      )
        return hostEl;
      if (typeof hostEl.querySelector === 'function') {
        const found = hostEl.querySelector('#graph,[data-d3-single]');
        if (found) return found;
      }
    } catch {
      /* ignore */
    }
  }
  if (typeof document !== 'undefined') return document.getElementById('graph');
  return null;
}

function jq() {
  if (typeof window !== 'undefined' && window.jQuery) return window.jQuery;
  return null;
}

export function measureSingle(singleEl, fallbackWidthSel, fallbackHeightSel) {
  const $ = jq();
  let width = 0;
  let height = 0;
  if (singleEl) {
    width = singleEl.clientWidth || 0;
    height = singleEl.clientHeight || 0;
  }
  if ((!width || !height) && $) {
    try {
      if (!width && fallbackWidthSel) width = $(fallbackWidthSel).width() || 0;
      if (!height && fallbackHeightSel)
        height = $(fallbackHeightSel).height() || 0;
    } catch {
      /* ignore */
    }
  }
  return { width, height };
}

export function measureWidth(hostEl, fallbackSel) {
  if (hostEl && typeof hostEl.querySelector === 'function') {
    const node = hostEl.querySelector(fallbackSel);
    if (node && node.clientWidth) return node.clientWidth;
    if (hostEl.clientWidth) return hostEl.clientWidth;
  }
  const $ = jq();
  if ($) {
    try {
      const w = $(fallbackSel).width();
      if (w) return w;
    } catch {
      /* ignore */
    }
  }
  return 0;
}

export function resolveTargets({ hostEl, singleEl, single }) {
  if (single) return singleEl ? [singleEl] : [];
  const $ = jq();
  const scope = hostEl || (typeof document !== 'undefined' ? document : null);
  if ($ && scope) {
    try {
      if (scope === document) return $('#grid').find('.graph').toArray();
      const found = $(scope).find('.graph').toArray();
      if (found.length) return found;
    } catch {
      /* ignore */
    }
  }
  if (scope && typeof scope.querySelectorAll === 'function')
    return Array.from(scope.querySelectorAll('.graph'));
  return [];
}

export function clearScopedSvgs(root) {
  const scope = root || (typeof document !== 'undefined' ? document : null);
  if (!scope || typeof scope.querySelectorAll !== 'function') return;
  try {
    scope.querySelectorAll('svg').forEach((n) => n.remove());
  } catch {
    /* ignore */
  }
}
