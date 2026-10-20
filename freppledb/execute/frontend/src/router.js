import ExecuteView from './views/ExecuteView.vue'
export const routes = [
  { path: '/execute/', name: 'execute', component: ExecuteView, meta: { app: 'execute', reportKey: 'freppledb.execute.views.TaskReport' } },
]
export const contextPath = '/spa/api/execute/context/'
export default { app: 'execute', routes, contextPath }
