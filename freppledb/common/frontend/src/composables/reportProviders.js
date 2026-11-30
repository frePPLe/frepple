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
 * Renderer ownership contracts (no route-level factory props).
 *
 * The app-owned view that renders a report provides the creator functions
 * for its renderers; the generic grids inject them. The import lives in
 * the view file, so "what renders this report" is answered by opening the
 * view — no chasing of route-table lambdas.
 */
import { inject } from 'vue';

/** (options, meta) => D3 pivot renderer, provided by the report view. */
export const PivotRendererKey = Symbol('frepple.pivotRenderer');
/** (options) => { globals }, cell formatters installed on window. */
export const FormatterCreatorKey = Symbol('frepple.formatterCreator');
/** (options) => tree renderer instance, installed globals + grid hooks. */
export const TreeCreatorKey = Symbol('frepple.treeCreator');

/**
 * The creator provided by the owning view.
 */
export function useProvidedCreator(key) {
  const provided = inject(key, null);
  return provided ?? null;
}
