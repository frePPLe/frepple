import ExecuteSqlView from './views/ExecuteSqlView.vue'
export const routes = [
  { path: '/executesql/', name: 'executesql', component: ExecuteSqlView, meta: { app: 'executesql' } },
]
export const contextPath = '/spa/api/executesql/context/'
export default { app: 'executesql', routes, contextPath }
