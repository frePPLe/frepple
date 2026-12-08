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
 * Shared cell formatters for the common app's grids.
 *
 * objectfmt is used by both the comment list and the follower list, so it
 * lives here; single-view formatters live in their view files. Pure JS
 * (adminEscape/escapeHtml from common utils): no jQuery, no window globals.
 * The generic <FreppleGrid> installs the globals before the colmodel is
 * evaluated (the colmodel references them by identifier).
 */
import { adminEscape, escapeHtml } from '@common/utils.js';

export function createObjectGlobals({ prefix = '' } = {}) {
  function objectfmt(cellvalue, options, row) {
    const role = row.app + '/' + row.model;
    return (
      escapeHtml(cellvalue) +
      '<a href="' +
      prefix +
      '/detail/' +
      role +
      '/' +
      adminEscape(cellvalue) +
      '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="' +
      role +
      '"></span></a>'
    );
  }

  return { globals: { objectfmt } };
}
