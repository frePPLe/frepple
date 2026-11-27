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
 * Cell formatters for the execute task grid.
 *
 * Owned by the execute app (ported from the Django grid template of
 * freppledb.execute.views.TaskReport). ExecuteView provides
 * createExecuteFormatters for the generic <FreppleGrid>, which installs
 * the globals before the colmodel is evaluated.
 */

function tr(text) {
  return window.gettext ? window.gettext(text) : text
}

function status(cellvalue, options, rowdata) {
  const cancelBtn =
    "<button class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%' onclick='cancelTask(" +
    rowdata.id +
    ")'>" +
    tr('Cancel') +
    '</button>'
  if (cellvalue === 'Failed')
    return "<span class='bg-danger' style='display:block; margin:-5px; line-height:32px'>" + tr('failed') + '</span>'
  if (cellvalue === 'Waiting') return tr('waiting') + '&nbsp;&nbsp;' + cancelBtn
  if (cellvalue === 'Done') return tr('done')
  if (cellvalue === 'Canceled') return tr('canceled')
  if (rowdata.cancelable === 'True' || rowdata.cancelable === true)
    return cellvalue + '&nbsp;&nbsp;' + cancelBtn
  return cellvalue
}

function deletebutton(url) {
  window.jQuery.ajax({
    url: url,
    type: 'POST',
    error: window.ajaxerror || function () {},
  })
}

function logbutton(cellvalue, options, rowdata) {
  if (typeof cellvalue === 'undefined' || cellvalue === null) return ''
  const taskid = rowdata.id
  const btn = "class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%'"
  if (rowdata.name === 'backup')
    return (
      "<a " +
      btn +
      ' href="' +
      window.url_prefix +
      '/execute/logdownload/' +
      taskid +
      '/">' +
      tr('download') +
      '</a>&nbsp;<a ' +
      btn +
      " onclick=\"deletebutton('" +
      window.url_prefix +
      '/execute/logdelete/' +
      taskid +
      "/')\">" +
      tr('Delete') +
      '</a>'
    )
  return '<a ' + btn + ' href="' + window.url_prefix + '/execute/logfrepple/' + taskid + '/">' + tr('view') + '</a>'
}

function cancelTask(id) {
  const msg = (window.interpolate ? window.interpolate(tr('You are about to cancel task %s'), [id]) : tr('You are about to cancel task') + ' ' + id)
  if (!window.confirm(msg)) return
  window.jQuery.ajax({
    url: window.url_prefix + '/execute/cancel/' + id + '/',
    type: 'POST',
    success: () => window.jQuery('#grid').trigger('reloadGrid', [{ current: true }]),
    error: (result) => {
      if (result.status === 401) window.location.reload()
      else window.alert(result.responseText)
    },
  })
}

export function createExecuteFormatters() {
  return { globals: { status, logbutton, cancelTask, deletebutton } }
}
