import { createBufferRenderer } from './buffer'
import { createResourceRenderer } from './resource'
import { createDemandRenderer } from './demand'
import { createDemandForecastRenderer } from './demandForecast'
import { createOperationRenderer } from './operation'
import { createOrderSummaryRenderer } from './orderSummary'
import { createForecastRenderer } from './forecast'

/*
 * Registry of native SPA pivot renderers, keyed by the report's `renderer`
 * id (a stable hint set on the report class server-side). Reports without a
 * registered renderer keep using the server-rendered page until ported.
 */
const RENDERERS = {
  buffer: (o) => createBufferRenderer(o),
  resource: (o) => createResourceRenderer(o),
  demand: (o) => createDemandRenderer(o),
  demand_forecast: (o) => createDemandForecastRenderer(o),
  operation: (o) => createOperationRenderer(o),
  purchase_order_summary: (o) => createOrderSummaryRenderer({ ...o, kind: 'purchase' }),
  distribution_order_summary: (o) =>
    createOrderSummaryRenderer({ ...o, kind: 'distribution' }),
  forecast: (o) => createForecastRenderer(o),
}

export function hasPivotRenderer(renderer) {
  return !!renderer && Object.prototype.hasOwnProperty.call(RENDERERS, renderer)
}

export function createPivotRenderer(renderer, options) {
  const factory = RENDERERS[renderer]
  return factory ? factory(options) : null
}
