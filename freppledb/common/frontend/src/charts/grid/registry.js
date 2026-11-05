/*
 * Registry of native SPA grid formatter renderers.
 *
 * Some GridReport views override the plain base grid template only to inject
 * extra cell formatters. Their report classes set `spa_renderer` to an id
 * registered here; the SPA then installs those formatters as globals before
 * the colmodel is evaluated (the colmodel references them by identifier,
 * e.g. `"formatter":probfmt`).
 *
 * KEEP IN SYNC with SPA_GRID_RENDERERS in freppledb/common/report.py
 */

/* Shared by the problem and constraint reports. */
function probfmt(cellvalue, options, row) {
  let role
  if (row.entity === 'material') role = 'input/buffer'
  else if (row.entity === 'capacity') role = 'input/resource'
  else if (row.entity === 'forecast') {
    const forecast = row.owner.substring(0, row.owner.lastIndexOf(' - '))
    return (
      cellvalue +
      '<a href="' +
      window.url_prefix +
      '/detail/forecast/forecast/' +
      window.admin_escape(forecast) +
      '/"><span class="ps-1 context fa fa-caret-right"></span></a>'
    )
  } else if (row.entity === 'demand') role = 'input/demand'
  else role = 'input/operation'
  return (
    window.jQuery.jgrid.htmlEncode(cellvalue) +
    '<a href="' +
    window.url_prefix +
    '/detail/' +
    role +
    '/' +
    window.admin_escape(cellvalue) +
    '/"><span class="ps-2 context fa fa-caret-right"></span></a>'
  )
}

/* input demand report. */
function delayfmt(cellvalue, options, rowdata) {
  const daysWord = window.gettext ? window.gettext('days') : 'days'
  let days = 0
  let seconds = 0
  let sign
  let d = []
  let t = []

  if (cellvalue === undefined || cellvalue === '' || cellvalue === null) return ''
  if (typeof cellvalue === 'number') {
    seconds = cellvalue
    sign = Math.sign(seconds)
  } else {
    sign = cellvalue.indexOf('-') > -1 ? -1 : 1
    d = cellvalue.replace(/ +/g, ' ').split(' ')
    if (d.length === 1) {
      t = cellvalue.split(':')
      days = 0
    } else {
      t = d[1].split(':')
      days = d[0] !== '' ? parseFloat(d[0]) : 0
    }
    switch (t.length) {
      case 0:
        seconds = Math.abs(days) * 86400
        break
      case 1:
        seconds = Math.abs(days) * 86400 + (t[0] !== '' ? Math.abs(parseFloat(t[0])) : 0)
        break
      case 2:
        seconds =
          Math.abs(days) * 86400 +
          (t[0] !== '' ? Math.abs(parseFloat(t[0])) : 0) * 60 +
          (t[1] !== '' ? parseFloat(t[1]) : 0)
        break
      default:
        seconds =
          Math.abs(days) * 86400 +
          (t[0] !== '' ? Math.abs(parseFloat(t[0])) : 0) * 3600 +
          (t[1] !== '' ? parseFloat(t[1]) : 0) * 60 +
          (t[2] !== '' ? parseFloat(t[2]) : 0)
    }
  }
  seconds = Math.abs(seconds)
  days = sign < 0 ? Math.floor(seconds / 86400) : Math.ceil(seconds / 86400)

  let thecolor0 = ''
  const thenumber = sign * days
  if (thenumber <= 0) thecolor0 = '<div class="invStatus" style="background-color: #008000">'
  else if (thenumber > 7) thecolor0 = '<div class="invStatus" style="background-color: #f00">'
  else
    thecolor0 =
      '<div class="invStatus" style="background-color: rgb(' +
      255 +
      ',' +
      Math.round((1 - thenumber / 7) * 255) +
      ',0)">'
  return thecolor0 + (sign * days).toString() + ' ' + daysWord + '</div>'
}

function plannedquantitycellattr(cellvalue, options, rowdata) {
  const tmp = parseFloat(rowdata.plannedquantity)
  if (
    (isNaN(tmp) || parseFloat(rowdata.quantity) - tmp > 0) &&
    rowdata.status !== 'closed' &&
    rowdata.status !== 'canceled'
  )
    return '<div class="invStatus" style="background-color: #f00">' + window.grid.formatNumber(cellvalue) + '</div>'
  return window.grid.formatNumber(cellvalue)
}

/* input delivery order report. */
function enddatecellattr(rowId, value, rowdata) {
  const delay = parseFloat(rowdata.delay)
  if (isNaN(delay) || rowdata.status === 'closed' || rowdata.status === 'canceled') return ''
  if (delay <= 0) return 'style="background-color: #008000"'
  if (delay > 7) return 'style="background-color: #f00"'
  return 'style="background-color: rgb(255,' + Math.round((1 - delay / 7) * 255) + ',0)"'
}

/* user list report. */
function grouplistformatter(cellvalue, options, rowdata) {
  if (cellvalue === undefined || cellvalue === '') return ''
  if (options.colModel.popup) return cellvalue
  let result = ''
  const count = cellvalue.length
  for (let i = 0; i < count; i++) {
    if (result !== '') result += '&nbsp;&nbsp;'
    result +=
      '<span><span class="listdetailkey">' +
      window.jQuery.jgrid.htmlEncode(cellvalue[i][1]) +
      '</span><a href="' +
      window.url_prefix +
      '/detail/auth/group/' +
      cellvalue[i][0] +
      '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="auth/group"></span></a></span>&nbsp;'
  }
  return result
}

/* comment list / follower reports. */
function attachment(cellvalue, options, row) {
  return cellvalue
    ? '<a class="text-decoration-underline" href="/uploads/' +
        cellvalue +
        '" target="_blank">.' +
        cellvalue.split('.').pop().toLowerCase() +
        '&nbsp;<i class="fa fa-paperclip"></i></a>'
    : ''
}

function objectfmt(cellvalue, options, row) {
  const role = row.app + '/' + row.model
  return (
    cellvalue +
    '<a href="' +
    window.url_prefix +
    '/detail/' +
    role +
    '/' +
    window.admin_escape(cellvalue) +
    '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="' +
    role +
    '"></span></a>'
  )
}

/* execute screen: task status + log/cancel actions. */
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

/* report manager: link to each saved SQL report. */
function reportlink(cellvalue, options, row) {
  return (
    '<a href="' +
    window.url_prefix +
    '/reportmanager/' +
    row.id +
    '/">' +
    cellvalue +
    '<span class="ps-2 fa fa-caret-right"></span></a><br>'
  )
}

const RENDERERS = {
  problem: () => ({ globals: { probfmt } }),
  demand: () => ({ globals: { delayfmt, plannedquantitycellattr } }),
  deliveryorder: () => ({ globals: { enddatecellattr } }),
  userlist: () => ({ globals: { grouplistformatter } }),
  commentlist: () => ({ globals: { attachment, objectfmt } }),
  follower: () => ({ globals: { objectfmt } }),
  execute: () => ({ globals: { status, logbutton, cancelTask, deletebutton } }),
  reportlist: () => ({ globals: { reportlink, dont_show_related_objects_for_deletion: true } }),
}

export function hasGridRenderer(id) {
  return !!id && Object.prototype.hasOwnProperty.call(RENDERERS, id)
}

export function createGridRenderer(id, options) {
  const factory = RENDERERS[id]
  return factory ? factory(options) : null
}
