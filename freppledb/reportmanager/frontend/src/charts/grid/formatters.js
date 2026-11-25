/*
 * Cell formatters for the report manager SQL report list.
 *
 * Owned by the reportmanager app. The list route passes
 * createReportFormatters as its formatterFactory; the generic <FreppleGrid>
 * installs the globals before the colmodel is evaluated.
 */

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

export function createReportFormatters() {
  return { globals: { reportlink, dont_show_related_objects_for_deletion: true } }
}
