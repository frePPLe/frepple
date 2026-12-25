/*
 * SPDX-FileCopyrightText: 2026 Frepple bv
 * SPDX-License-Identifier: MIT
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
