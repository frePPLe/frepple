/*
 * Copyright (C) 2026 by frePPLe bv
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
 */

/*
 * Thin fetch wrapper for the frePPLe backend.
 *
 * Handles the scenario URL prefix, CSRF headers, the X-Requested-With
 * marker, JSON/text content negotiation and session-expiry redirects.
 */

export function getCsrfToken() {
  const name = 'csrftoken=';
  const decoded = decodeURIComponent(document.cookie);
  for (let part of decoded.split(';')) {
    part = part.trim();
    if (part.indexOf(name) === 0) return part.substring(name.length);
  }
  return '';
}

/**
 * Handlers invoked with every parsed JSON payload, e.g. to keep shell-level
 * caches (navigation menu) in sync with data the backend already computed.
 * Handlers must be best-effort: exceptions are swallowed by the caller.
 */
const jsonResponseHandlers = [];

export function onJsonResponse(handler) {
  if (typeof handler === 'function') jsonResponseHandlers.push(handler);
  return () => {
    const i = jsonResponseHandlers.indexOf(handler);
    if (i !== -1) jsonResponseHandlers.splice(i, 1);
  };
}

function notifyJsonResponse(payload, store) {
  if (!payload || typeof payload !== 'object') return;
  for (const handler of jsonResponseHandlers.slice()) {
    try {
      handler(payload, store);
    } catch {
      /* best-effort only */
    }
  }
}

/**
 * Fetch a backend path (absolute, starting with "/") honoring the current
 * scenario prefix held by the bootstrap store.
 *
 * The prefix is applied idempotently: route paths are registered with the
 * scenario prefix baked in, so callers may pass either a scenario-agnostic
 * path ("/data/...") or an already-prefixed one ("/scenario1/data/...").
 *
 * @param {string} path e.g. "/spa/api/bootstrap/" or "/data/input/item/?format=meta"
 * @param {RequestInit} options
 * @param {{prefix?: string}|null} store
 */
export async function apiFetch(path, options = {}, store = null) {
  const prefix = (store && store.prefix) || '';
  const url =
    prefix && !(path === prefix || path.startsWith(prefix + '/'))
      ? prefix + (path.startsWith('/') ? path : '/' + path)
      : path;
  const method = (options.method || 'GET').toUpperCase();
  const headers = {
    'X-Requested-With': 'XMLHttpRequest',
    ...(options.headers || {}),
  };

  // Tell the backend which menu version we have, so it can push a fresh
  // menu together with the data when we are stale (no polling needed).
  if (store && store.menuVersion != null && !headers['X-Menu-Version']) {
    headers['X-Menu-Version'] = String(store.menuVersion);
  }

  if (
    options.body &&
    !headers['Content-Type'] &&
    typeof options.body === 'string'
  ) {
    headers['Content-Type'] = 'application/json';
  }
  if (method !== 'GET' && method !== 'HEAD' && method !== 'OPTIONS') {
    headers['X-CSRFToken'] = getCsrfToken();
  }

  const response = await fetch(url, {
    credentials: 'same-origin',
    ...options,
    method,
    headers,
  });

  if (response.status === 401) {
    // Session expired. The backend owns the login URL: prefer the
    // X-Login-URL header when present, else reload so a full navigation
    // lets the server 302 to login with the correct ?next=<page>.
    const target = response.headers.get('X-Login-URL');
    const current = window.location.pathname + window.location.search;
    const isLoginPath = (p) => (p || '').startsWith('/data/login/');
    const targetUrl = target ? new URL(target, window.location.origin) : null;
    const targetPath = targetUrl ? targetUrl.pathname + targetUrl.search : null;
    if (
      isLoginPath(window.location.pathname) &&
      (!targetPath || isLoginPath(targetUrl.pathname))
    ) {
      throw new Error('Session expired');
    }
    if (targetPath && targetPath === current) {
      throw new Error('Session expired');
    }
    if (target) window.location.href = target;
    else window.location.reload();
    throw new Error('Session expired');
  }
  if (response.redirected) {
    // A login redirect fetch silently followed (HTML login page instead
    // of the expected payload): reload so the server redirect wins.
    const ct = (response.headers.get('content-type') || '').toLowerCase();
    if (ct.includes('text/html')) {
      window.location.reload();
      throw new Error('Session expired');
    }
  }
  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    const error = new Error(`Request failed (${response.status})`);
    error.status = response.status;
    error.detail = detail;
    try {
      error.data = JSON.parse(detail);
    } catch {
      /* not JSON */
    }
    throw error;
  }

  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    const payload = await response.json();
    notifyJsonResponse(payload, store);
    return payload;
  }
  return response.text();
}

/** GET JSON helper. */
export function apiGet(path, store = null, options = {}) {
  return apiFetch(path, { ...options, method: 'GET' }, store);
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
  );
}
