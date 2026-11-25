/*
 * Cell formatters for the output problem and constraint reports.
 *
 * Owned by the output app (ported from
 * freppledb/output/templates/output/problem.html and
 * freppledb/output/templates/output/constraint*.html). The route that
 * declares one of these reports passes createProblemFormatters as its
 * formatterFactory; the generic <FreppleGrid> installs the globals before
 * the colmodel is evaluated (the colmodel references them by identifier,
 * e.g. "formatter":probfmt).
 */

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

export function createProblemFormatters() {
  return { globals: { probfmt } }
}
