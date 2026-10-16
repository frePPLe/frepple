import { createPeggingRenderer } from './pegging'
import { createPathRenderer } from './path'

/*
 * Registry of native SPA treeGrid renderers, keyed by the report's
 * `report_type` ("pegging", "path"). Reports without a registered
 * renderer keep using the server-rendered page.
 */
const RENDERERS = {
  pegging: (o) => createPeggingRenderer(o),
  path: (o) => createPathRenderer(o),
}

export function hasTreeRenderer(id) {
  return !!id && Object.prototype.hasOwnProperty.call(RENDERERS, id)
}

export function createTreeRenderer(id, options) {
  const factory = RENDERERS[id]
  return factory ? factory(options) : null
}
