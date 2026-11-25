/*
 * Cell formatters for the common app's own grids (user list, comment list,
 * follower list).
 *
 * Owned by the common app (ported from the Django grid templates of
 * freppledb.common.views). The route that declares one of these reports
 * passes the matching factory as its formatterFactory; the generic
 * <FreppleGrid> installs the globals before the colmodel is evaluated (the
 * colmodel references them by identifier).
 */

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

export function createUserFormatters() {
  return { globals: { grouplistformatter } }
}

export function createCommentFormatters() {
  return { globals: { attachment, objectfmt } }
}

export function createFollowerFormatters() {
  return { globals: { objectfmt } }
}
