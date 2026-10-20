import { createPeggingRenderer } from '../../../../../output/frontend/src/charts/tree/pegging.js'
import { createPathRenderer } from '../../../../../input/frontend/src/charts/tree/path.js'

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
