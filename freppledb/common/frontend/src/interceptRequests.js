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
 * Rewrite old shell-scoped data requests back to the backend origin.
 *
 * The shell now lives at the site root, so location.pathname is already the
 * canonical backend path and no rewrite is needed. This interceptor only
 * handles old bookmarks that still contain the "/spa" prefix
 * ("/spa/<backend path>" -> "<backend path>"), keeping the query string.
 * Browser navigations are unaffected.
 */

import { readSpaBootstrap } from './bootstrap';

// Scenario prefix ("" or "/<db>") so the rewritten URL stays in-scenario.
// The store keeps this current across in-place scenario switches.
let livePrefix = null;
let bootPrefixCache = null;
export function setLivePrefix(prefix) {
  livePrefix = prefix || '';
}

function bootPrefix() {
  if (bootPrefixCache === null) {
    const base = readSpaBootstrap().base;
    const raw = typeof base === 'string' ? base : '';
    const b = raw.endsWith('/') && raw.length > 1 ? raw.slice(0, -1) : raw;
    bootPrefixCache = b === '/' ? '' : b;
  }
  return bootPrefixCache;
}

function backendUrlFor(url) {
  try {
    const u = new URL(url, window.location.href);
    if (u.origin !== window.location.origin) return null;
    const PREFIX = livePrefix !== null ? livePrefix : bootPrefix();
    const spaBase = PREFIX + '/spa';
    if (u.pathname === spaBase) return PREFIX + '/' + u.search + u.hash;
    if (u.pathname.startsWith(spaBase + '/')) {
      const sub = u.pathname.slice(spaBase.length) || '/';
      // Never rewrite the SPA's own API namespace (bootstrap, ...).
      if (sub === '/api/' || sub.startsWith('/api/')) return null;
      return PREFIX + sub + u.search + u.hash;
    }
  } catch {
    /* leave untouched */
  }
  return null;
}

export function installRequestRewriter() {
  if (window.__spaRequestRewritten) return;
  window.__spaRequestRewritten = true;

  try {
    const origOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url, ...rest) {
      const to = backendUrlFor(url);
      if (to) url = to;
      return origOpen.call(this, method, url, ...rest);
    };
  } catch {
    /* leave original */
  }

  try {
    const origFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      const url = typeof input === 'string' ? input : input && input.url;
      const to = url && backendUrlFor(url);
      if (to) {
        input = typeof input === 'string' ? to : new Request(to, input);
      }
      return origFetch(input, init);
    };
  } catch {
    /* leave original */
  }
}
