/*
 * SPDX-FileCopyrightText: 2026 Frepple bv
 * SPDX-License-Identifier: MIT
 */

import { clearScopedSvgs } from '../../d3/scoped.js';

/*
 * Shared building blocks for the per-app D3 pivot renderers.
 *
 * The seven pivot renderers (output: buffer, resource, demand,
 * demand_forecast, operation, purchase/distribution order summary;
 * forecast: forecast) are owned by their apps, but their shell —
 * text helpers, mount/update/destroy/setMode lifecycle and the
 * detail-mode sizing presets mirroring each Django template's resize
 * block — is identical. It lives here so a fix is made once.
 * Everything report-specific (crosses, drawGraph, editable forecast
 * machinery) stays in the owning app's renderer.
 */

export const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

export const fmt = (v, dp) => window.grid.formatNumber(v, dp);

export const esc = (v) => window.admin_escape(v);

export function createPivotState(mode = 'table') {
  return { mountRoot: null, currentMode: mode || 'table' };
}

export function pivotMount(state, el, data, drawGraph) {
  state.mountRoot = el || null;
  if (data) drawGraph(data, el);
}

export function pivotUpdate(state, data, drawGraph) {
  if (data) drawGraph(data, state.mountRoot);
}

export function pivotDestroy(state, el) {
  try {
    clearScopedSvgs(el || state.mountRoot);
  } catch {
    /* ignore */
  }
  state.mountRoot = null;
}

export function pivotSetMode(state, m) {
  state.currentMode = m || 'table';
}
