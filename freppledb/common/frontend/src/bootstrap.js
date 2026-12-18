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
