import ResourceView from './views/ResourceView.vue'

export const routes = [
  {
    path: '/resource/',
    name: 'output-resource',
    component: ResourceView,
    meta: { app: 'output', reportKey: 'freppledb.output.views.resource.OverviewReport' },
  },
  {
    path: '/resource/:name/',
    name: 'output-resource-detail',
    component: ResourceView,
    meta: { app: 'output', reportKey: 'freppledb.output.views.resource.OverviewReport' },
  },
]

export const contextPath = '/spa/api/output/context/'
export default { app: 'output', routes, contextPath }
