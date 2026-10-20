/*
 * Thin fetch wrapper for the frePPLe backend.
 *
 * Handles the scenario URL prefix, CSRF headers, the X-Requested-With
 * marker, JSON/text content negotiation and session-expiry redirects.
 */

export function getCsrfToken() {
  const name = 'csrftoken='
  const decoded = decodeURIComponent(document.cookie)
  for (let part of decoded.split(';')) {
    part = part.trim()
    if (part.indexOf(name) === 0) return part.substring(name.length)
  }
  return ''
}

function loginUrl() {
  return '/data/login/?next=' + encodeURIComponent(location.pathname + location.search)
}

/**
 * Fetch a backend path (absolute, starting with "/") honoring the current
 * scenario prefix held by the bootstrap store.
 *
 * @param {string} path e.g. "/spa/api/bootstrap/" or "/data/input/item/?format=meta"
 * @param {RequestInit} options
 * @param {{prefix?: string}|null} store
 */
export async function apiFetch(path, options = {}, store = null) {
  const prefix = (store && store.prefix) || ''
  const url = prefix + path
  const method = (options.method || 'GET').toUpperCase()
  const headers = { 'X-Requested-With': 'XMLHttpRequest', ...(options.headers || {}) }

  if (options.body && !headers['Content-Type'] && typeof options.body === 'string') {
    headers['Content-Type'] = 'application/json'
  }
  if (method !== 'GET' && method !== 'HEAD' && method !== 'OPTIONS') {
    headers['X-CSRFToken'] = getCsrfToken()
  }

  const response = await fetch(url, {
    credentials: 'same-origin',
    ...options,
    method,
    headers,
  })

  if (response.status === 401) {
    window.location.href = loginUrl()
    throw new Error('Session expired')
  }
  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    const error = new Error(`Request failed (${response.status})`)
    error.status = response.status
    error.detail = detail
    throw error
  }

  const contentType = response.headers.get('content-type') || ''
  if (contentType.includes('application/json')) return response.json()
  return response.text()
}

/** GET JSON helper. */
export function apiGet(path, store = null, options = {}) {
  return apiFetch(path, { ...options, method: 'GET' }, store)
}

/** POST JSON helper. */
export function apiPost(path, body, store = null, options = {}) {
  return apiFetch(
    path,
    {
      ...options,
      method: 'POST',
      body: typeof body === 'string' ? body : JSON.stringify(body),
    },
    store,
  )
}
