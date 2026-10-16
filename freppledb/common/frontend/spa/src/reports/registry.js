import { defineAsyncComponent } from 'vue'
import FreppleGrid from '../components/grid/FreppleGrid.vue'
import FrepplePivotGrid from '../components/grid/FrepplePivotGrid.vue'
import CalendarDetailView from '../views/CalendarDetailView.vue'
import PathView from '../views/PathView.vue'

const factories = new Map()
const components = new Map()

export function registerReport(type, factory) {
  factories.set(type, factory)
}

export function hasReport(type) {
  return factories.has(type)
}

export function getReportComponent(type) {
  if (components.has(type)) return components.get(type)
  const factory = factories.get(type)
  if (!factory) return null
  const c = defineAsyncComponent(factory)
  components.set(type, c)
  return c
}

registerReport('grid', () => Promise.resolve(FreppleGrid))
registerReport('pegging', () => Promise.resolve(FreppleGrid))
registerReport('calendardetail', () => Promise.resolve(CalendarDetailView))
registerReport('path', () => Promise.resolve(PathView))
registerReport('pivot', () => Promise.resolve(FrepplePivotGrid))
registerReport('operationplan', () => import('@input/spa/views/OperationPlanView.vue'))
