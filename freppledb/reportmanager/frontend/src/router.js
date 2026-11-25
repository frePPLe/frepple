import ReportManagerView from './views/ReportManagerView.vue'
import ReportListView from './views/ReportListView.vue'
import { createReportFormatters } from './charts/grid/formatters.js'
const editor = (path, name, reportKey) => ({
  path,
  name,
  component: ReportManagerView,
  meta: { app: 'reportmanager', reportKey },
})

export const routes = [
  // The SQL editor: a new report, an existing report, and the classic
  // "add report" url (which opens the same editor on a blank report).
  editor('/reportmanager/', 'reportmanager', 'freppledb.reportmanager.views.ReportManager'),
  editor('/reportmanager/:id(.+)/', 'reportmanager-detail', 'freppledb.reportmanager.views.ReportManager'),
  editor('/data/reportmanager/sqlreport/add/', 'reportmanager-add', 'freppledb.reportmanager.views.ReportManager'),
  // The list of saved SQL reports.
  { path: '/data/reportmanager/sqlreport/', name: 'reportmanager-sqlreport-list', component: ReportListView, props: { formatterFactory: () => createReportFormatters() }, meta: { app: 'reportmanager', reportKey: 'freppledb.reportmanager.views.ReportList' } },
]
export const contextPath = '/spa/api/reportmanager/context/'
export default { app: 'reportmanager', routes, contextPath }
