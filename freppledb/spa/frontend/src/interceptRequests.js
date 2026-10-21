/*
 * Rewrite old shell-scoped data requests back to the backend origin.
 *
 * The shell now lives at the site root, so location.pathname is already the
 * canonical backend path and no rewrite is needed. This interceptor only
 * handles old bookmarks that still contain the "/spa" prefix
 * ("/spa/<backend path>" -> "<backend path>"), keeping the query string.
 * Browser navigations are unaffected.
 */

const BASE = (window.__SPA__ && typeof window.__SPA__.base === 'string') ? window.__SPA__.base : ''
// Scenario prefix ("" or "/<db>") so the rewritten URL stays in-scenario.
const PREFIX = (() => {
  const b = BASE.endsWith('/') && BASE.length > 1 ? BASE.slice(0, -1) : BASE
  return b === '/' ? '' : b
})()

function backendUrlFor(url) {
  try {
    const u = new URL(url, window.location.href)
    if (u.origin !== window.location.origin) return null
    const spaBase = PREFIX + '/spa'
    if (u.pathname === spaBase) return PREFIX + '/' + u.search + u.hash
    if (u.pathname.startsWith(spaBase + '/')) {
      const sub = u.pathname.slice(spaBase.length) || '/'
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
