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
 * Cell formatters shared by the output problem/constraint reports and the
 * forecast constraint report (which inherits output's constraint rows and
 * therefore emits the same bare `probfmt` formatter reference in its
 * colmodel).
 *
 * Owned by the output app (ported from
 * freppledb/output/templates/output/problem.html and
 * freppledb/output/templates/output/constraint*.html). The generic
 * <FreppleGrid> installs the globals before the colmodel is evaluated
 * (the colmodel references them by identifier, e.g. "formatter":probfmt),
 * passing { prefix, t }. Forecast imports createProblemFormatters
 * explicitly (sanctioned cross-app import, like the tree renderers).
 * Pure JS: no jQuery, no window globals.
 */
import { adminEscape, escapeHtml } from '@common/utils.js'

export function createProblemFormatters({ prefix = '' } = {}) {
  function probfmt(cellvalue, options, row) {
    let role
    if (row.entity === 'material') role = 'input/buffer'
    else if (row.entity === 'capacity') role = 'input/resource'
    else if (row.entity === 'forecast') {
      const forecast = row.owner.substring(0, row.owner.lastIndexOf(' - '))
      return (
        escapeHtml(cellvalue) +
        '<a href="' +
        prefix +
        '/detail/forecast/forecast/' +
        adminEscape(forecast) +
        '/"><span class="ps-1 context fa fa-caret-right"></span></a>'
      )
    } else if (row.entity === 'demand') role = 'input/demand'
    else role = 'input/operation'
    return (
      escapeHtml(cellvalue) +
      '<a href="' +
      prefix +
      '/detail/' +
      role +
      '/' +
      adminEscape(cellvalue) +
      '/"><span class="ps-2 context fa fa-caret-right"></span></a>'
    )
  }

  return { globals: { probfmt } }
}
