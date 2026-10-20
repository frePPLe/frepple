/*
 * Rewrite shell-scoped data requests back to the backend origin.
 *
 * Legacy report bundles (e.g. the operationplan detail app) build their data
 * URLs from `location.pathname`, which inside the SPA is the shell route
 * ("/spa/<backend path>") instead of the canonical backend path. Such XHR /
 * fetch requests would hit the SPA shell and receive HTML instead of JSON.
 *
 * This interceptor maps same-origin XHR/fetch requests whose path is under
 * the shell base back to the backend path (stripping the base and keeping the
 * query string). Browser navigations are unaffected.
 */

const BASE = (window.__SPA__ && window.__SPA__.base) || '/spa'
// Scenario prefix ("" or "/<db>") so the rewritten URL stays in-scenario.
const PREFIX = BASE.endsWith('/spa') ? BASE.slice(0, -'/spa'.length) : ''

function backendUrlFor(url) {
  try {
    const u = new URL(url, window.location.href)
    if (u.origin !== window.location.origin) return null
    if (u.pathname === BASE) return PREFIX + '/' + u.search + u.hash
    if (u.pathname.startsWith(BASE + '/')) {
      const sub = u.pathname.slice(BASE.length) || '/'
      // Never rewrite the SPA's own API namespace (bootstrap, ...).
      if (sub === '/api/' || sub.startsWith('/api/')) return null
      return PREFIX + sub + u.search + u.hash
    }
  } catch (e) {
    /* leave untouched */
  }
  return null
}

export function installRequestRewriter() {
  if (window.__spaRequestRewritten) return
  window.__spaRequestRewritten = true

  try {
    const origOpen = XMLHttpRequest.prototype.open
    XMLHttpRequest.prototype.open = function (method, url, ...rest) {
      const to = backendUrlFor(url)
      if (to) url = to
      return origOpen.call(this, method, url, ...rest)
    }
  } catch (e) {
    /* leave original */
  }

  try {
    const origFetch = window.fetch.bind(window)
    window.fetch = function (input, init) {
      const url = typeof input === 'string' ? input : input && input.url
      const to = url && backendUrlFor(url)
      if (to) {
        input = typeof input === 'string' ? to : new Request(to, input)
      }
      return origFetch(input, init)
    }
  } catch (e) {
    /* leave original */
  }
}
