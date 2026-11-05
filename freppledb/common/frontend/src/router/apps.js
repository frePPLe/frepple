export async function loadAppRoutes() {
  const routes = []
  const apps = [
    { label: 'input', entry: '/static/input/spa/router.js', order: 100 },
    { label: 'output', entry: '/static/output/spa/router.js', order: 200 },
    { label: 'forecast', entry: '/static/forecast/spa/router.js', order: 300 },
    { label: 'execute', entry: '/static/execute/spa/router.js', order: 400 },
    { label: 'executesql', entry: '/static/executesql/spa/router.js', order: 500 },
    { label: 'reportmanager', entry: '/static/reportmanager/spa/router.js', order: 600 },
  ]
  for (const app of apps.sort((a, b) => a.order - b.order)) {
    try {
      const mod = await import(/* @vite-ignore */ app.entry)
      const appRoutes = (mod && (mod.routes || (mod.default && mod.default.routes))) || []
      for (const r of appRoutes) {
        r.meta = { ...(r.meta || {}), app: (r.meta && r.meta.app) || app.label }
        routes.push(r)
      }
    } catch (e) {
      console.warn('Failed to load SPA app router', app.label, e)
    }
  }
  return routes
}
