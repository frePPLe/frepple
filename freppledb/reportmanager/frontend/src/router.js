import ReportManagerView from './views/ReportManagerView.vue'
export const routes = [
  { path: '/reportmanager/:id?', name: 'reportmanager', component: ReportManagerView, meta: { app: 'reportmanager' } },
]
export const contextPath = '/spa/api/reportmanager/context/'
export default { app: 'reportmanager', routes, contextPath }
