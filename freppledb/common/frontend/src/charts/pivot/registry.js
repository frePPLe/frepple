import { createBufferRenderer } from '../../../../../output/frontend/src/charts/pivot/buffer.js'
import { createResourceRenderer } from '../../../../../output/frontend/src/charts/pivot/resource.js'
import { createDemandRenderer } from '../../../../../output/frontend/src/charts/pivot/demand.js'
import { createDemandForecastRenderer } from '../../../../../output/frontend/src/charts/pivot/demandForecast.js'
import { createOperationRenderer } from '../../../../../output/frontend/src/charts/pivot/operation.js'
import { createOrderSummaryRenderer } from '../../../../../output/frontend/src/charts/pivot/orderSummary.js'
import { createForecastRenderer } from '../../../../../forecast/frontend/src/charts/pivot/forecast.js'

/*
 * Registry of native SPA pivot renderers, keyed by the report's `renderer`
 * id (a stable hint set on the report class server-side). Reports without a
 * registered renderer keep using the server-rendered page until ported.
 *
 * The renderers themselves are owned by the app that produces the report
 * (the output app and the forecast app).
 *
 * KEEP IN SYNC with SPA_PIVOT_RENDERERS in freppledb/common/report.py
 */
const RENDERERS = {
  buffer: (o) => createBufferRenderer(o),
  resource: (o) => createResourceRenderer(o),
  demand: (o) => createDemandRenderer(o),
  demand_forecast: (o) => createDemandForecastRenderer(o),
  operation: (o) => createOperationRenderer(o),
  purchase_order_summary: (o) => createOrderSummaryRenderer({ ...o, kind: 'purchase' }),
  distribution_order_summary: (o) => createOrderSummaryRenderer({ ...o, kind: 'distribution' }),
  forecast: (o) => createForecastRenderer(o),
}

export function hasPivotRenderer(renderer) {
  return !!renderer && Object.prototype.hasOwnProperty.call(RENDERERS, renderer)
}

export function createPivotRenderer(renderer, options) {
  const factory = RENDERERS[renderer]
  return factory ? factory(options) : null
}
