/*
 * SPDX-FileCopyrightText: 2026 frePPLe bv
 * SPDX-License-Identifier: MIT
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
