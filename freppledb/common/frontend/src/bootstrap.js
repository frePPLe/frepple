/*
 * SPDX-FileCopyrightText: 2026 Frepple bv
 * SPDX-License-Identifier: MIT
 */

/*
 * Reads the server-rendered SPA bootstrap payload from
 * <script type="application/json" id="frepple-spa-bootstrap">.
 *
 * The payload is parsed once and cached in module state. The DOM node is
 * left in place because the shell bundle (main.js) and the shared bundle
 * (shared.js) each carry their own copy of this helper and need to read
 * the same payload.
 */

const NODE_ID = 'frepple-spa-bootstrap';
let cached = null;

export function readSpaBootstrap() {
  if (cached) return cached;
  if (typeof document === 'undefined') return {};
  let parsed = {};
  try {
    const el = document.getElementById(NODE_ID);
    if (el) {
      const value = JSON.parse(el.textContent || '{}');
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        parsed = value;
      }
    }
  } catch {
    /* malformed bootstrap: fall back to defaults */
  }
  cached = parsed;
  return cached;
}
