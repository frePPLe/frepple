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
 * Cell formatters for the input demand and delivery order reports.
 *
 * Owned by the input app (ported from the Django grid templates of
 * freppledb.input.views.sales). DemandListView provides
 * createDemandFormatters and DeliveryOrderListView provides
 * createDeliveryOrderFormatters; the generic <FreppleGrid> installs the
 * globals before the colmodel is evaluated.
 */

import { ttt } from '@spa/common/vueI18n.js';

function delayfmt(cellvalue) {
  const daysWord = ttt('days');
  let days = 0;
  let seconds = 0;
  let sign;
  let d = [];
  let t = [];

  if (cellvalue === undefined || cellvalue === '' || cellvalue === null)
    return '';
  if (typeof cellvalue === 'number') {
    seconds = cellvalue;
    sign = Math.sign(seconds);
  } else {
    sign = cellvalue.indexOf('-') > -1 ? -1 : 1;
    d = cellvalue.replace(/ +/g, ' ').split(' ');
    if (d.length === 1) {
      t = cellvalue.split(':');
      days = 0;
    } else {
      t = d[1].split(':');
      days = d[0] !== '' ? parseFloat(d[0]) : 0;
    }
    switch (t.length) {
      case 0:
        seconds = Math.abs(days) * 86400;
        break;
      case 1:
        seconds =
          Math.abs(days) * 86400 +
          (t[0] !== '' ? Math.abs(parseFloat(t[0])) : 0);
        break;
      case 2:
        seconds =
          Math.abs(days) * 86400 +
          (t[0] !== '' ? Math.abs(parseFloat(t[0])) : 0) * 60 +
          (t[1] !== '' ? parseFloat(t[1]) : 0);
        break;
      default:
        seconds =
          Math.abs(days) * 86400 +
          (t[0] !== '' ? Math.abs(parseFloat(t[0])) : 0) * 3600 +
          (t[1] !== '' ? parseFloat(t[1]) : 0) * 60 +
          (t[2] !== '' ? parseFloat(t[2]) : 0);
    }
  }
  seconds = Math.abs(seconds);
  days = sign < 0 ? Math.floor(seconds / 86400) : Math.ceil(seconds / 86400);

  let thecolor0 = '';
  const thenumber = sign * days;
  if (thenumber <= 0)
    thecolor0 = '<div class="invStatus" style="background-color: #008000">';
  else if (thenumber > 7)
    thecolor0 = '<div class="invStatus" style="background-color: #f00">';
  else
    thecolor0 =
      '<div class="invStatus" style="background-color: rgb(' +
      255 +
      ',' +
      Math.round((1 - thenumber / 7) * 255) +
      ',0)">';
  return thecolor0 + (sign * days).toString() + ' ' + daysWord + '</div>';
}

function plannedquantitycellattr(cellvalue, options, rowdata) {
  const tmp = parseFloat(rowdata.plannedquantity);
  if (
    (isNaN(tmp) || parseFloat(rowdata.quantity) - tmp > 0) &&
    rowdata.status !== 'closed' &&
    rowdata.status !== 'canceled'
  )
    return (
      '<div class="invStatus" style="background-color: #f00">' +
      window.grid.formatNumber(cellvalue) +
      '</div>'
    );
  return window.grid.formatNumber(cellvalue);
}

function enddatecellattr(rowId, value, rowdata) {
  const delay = parseFloat(rowdata.delay);
  if (
    isNaN(delay) ||
    rowdata.status === 'closed' ||
    rowdata.status === 'canceled'
  )
    return '';
  if (delay <= 0) return 'style="background-color: #008000"';
  if (delay > 7) return 'style="background-color: #f00"';
  return (
    'style="background-color: rgb(255,' +
    Math.round((1 - delay / 7) * 255) +
    ',0)"'
  );
}

export function createDemandFormatters() {
  return { globals: { delayfmt, plannedquantitycellattr } };
}

export function createDeliveryOrderFormatters() {
  return { globals: { enddatecellattr } };
}
