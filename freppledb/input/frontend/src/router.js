import ResourceListView from './views/ResourceListView.vue'

export const routes = [
  {
    path: '/data/input/resource/',
    name: 'input-resource-list',
    component: ResourceListView,
    meta: { app: 'input', reportKey: 'freppledb.input.views.capacity.ResourceList' },
  },
]

export const contextPath = '/spa/api/input/context/'
export default { app: 'input', routes, contextPath }
