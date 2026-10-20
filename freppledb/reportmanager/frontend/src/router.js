import ReportManagerView from './views/ReportManagerView.vue'
import { GridReportView } from '@spa'
export const routes = [
  { path: '/reportmanager/:id?', name: 'reportmanager', component: ReportManagerView, meta: { app: 'reportmanager', reportKey: 'freppledb.reportmanager.views.ReportManager' } },
  // The list of saved SQL reports.
  { path: '/data/reportmanager/sqlreport/', name: 'reportmanager-sqlreport-list', component: GridReportView, meta: { app: 'reportmanager', reportKey: 'freppledb.reportmanager.views.ReportList' } },
]
export const contextPath = '/spa/api/reportmanager/context/'
export default { app: 'reportmanager', routes, contextPath }
