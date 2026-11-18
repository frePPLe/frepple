export const FALLBACK_SPA_APPS = [
  { label: 'input', entry: '/static/input/spa/router.js', order: 100 },
  { label: 'output', entry: '/static/output/spa/router.js', order: 200 },
  { label: 'forecast', entry: '/static/forecast/spa/router.js', order: 300 },
  { label: 'execute', entry: '/static/execute/spa/router.js', order: 400 },
  { label: 'executesql', entry: '/static/executesql/spa/router.js', order: 500 },
  { label: 'reportmanager', entry: '/static/reportmanager/spa/router.js', order: 600 },
]

async function entryExists(entry) {
  try {
    const res = await fetch(entry, { method: 'HEAD', credentials: 'same-origin' })
    if (!res.ok) return false
    const contentType = (res.headers.get('content-type') || '').toLowerCase()
    // A missing static file 404s as an HTML page (shell/404 handler).
    // Importing HTML as a JS module fails with a MIME-type error, so skip it.
    if (contentType.includes('text/html')) return false
    return true
  } catch {
    // Some servers/proxies reject HEAD: fall through and try the import.
    return null
  }
}

export async function loadAppRoutes(apps, options = {}) {
  const routes = []
  const list = Array.isArray(apps) && apps.length ? apps : FALLBACK_SPA_APPS
  const debug = !!options.debug
  for (const app of [...list].sort((a, b) => (a.order || 0) - (b.order || 0))) {
    if (!app || !app.entry) continue
    try {
      const exists = await entryExists(app.entry)
      if (exists === false) {
        if (debug) console.debug('Skipping missing SPA app router', app.label, app.entry)
        continue
      }
      const mod = await import(/* @vite-ignore */ app.entry)
      const appRoutes = (mod && (mod.routes || (mod.default && mod.default.routes))) || []
      for (const r of appRoutes) {
        r.meta = { ...(r.meta || {}), app: (r.meta && r.meta.app) || app.label }
        routes.push(r)
      }
    } catch (e) {
      // Disabled/uninstalled apps, stale collectstatic output or a login
      // redirect all surface here as a failed import (MIME-type mismatch,
      // NS_ERROR_CORRUPTED_CONTENT, ...). Skip quietly; a missing optional
      // app is not an error for the shell.
      if (debug) console.debug('Skipping unloadable SPA app router', app.label, e)
    }
  }
  return routes
}
