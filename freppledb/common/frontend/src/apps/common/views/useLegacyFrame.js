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
 * Shared helpers for the iframe-embedded Django admin pages.
 *
 * LegacyPageView.vue (explicit /data/.../add|change|delete|history routes
 * plus the /data/ and /detail/ fallbacks) and DetailView.vue (admin tabs
 * embedded in the detail page) implement the same contract:
 * - the iframe URL always carries ?_server=1&_embedded=1 so Django renders
 *   the menuless embedded page instead of the SPA shell (see
 *   freppleAdminSite.admin_view in freppledb/admin.py);
 * - links/forms that lose the flags are rewritten back inside onLoad;
 * - '#tabs' links escape to the outer shell (target _top);
 * - login / permission-denied / shell-in-shell states escape to an outer
 *   SPA route instead of staying boxed in the frame.
 */

export function isShellDocument(doc) {
  try {
    return !!doc.getElementById('spa-app');
  } catch {
    return false;
  }
}

export function isLoginDocument(doc) {
  try {
    const path = (doc.location && doc.location.pathname) || '';
    if (path.includes('/data/login/') || path.includes('/accounts/')) {
      // The SPA shell also boots at /data/login/, so only treat it as a
      // classic login when the shell marker is absent and the classic
      // login form (body.login, #login-form posting to the admin) is there.
      if (doc.getElementById('spa-app')) return false;
      return true;
    }
    if (
      doc.body &&
      doc.body.classList &&
      doc.body.classList.contains('login')
    ) {
      if (!doc.getElementById('spa-app')) return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function isPermissionDeniedDocument(doc) {
  try {
    const title = (doc.title || '').toLowerCase();
    if (title.includes('permission denied') || title.includes('403'))
      return true;
    const h2 = doc.querySelector('h2');
    if (h2 && /permission denied/i.test(h2.textContent || '')) return true;
    return false;
  } catch {
    return false;
  }
}

export function rewriteEmbeddedLinks(doc) {
  doc.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href');
    if (
      !href ||
      href.startsWith('#') ||
      href.startsWith('javascript:') ||
      href.startsWith('mailto:')
    )
      return;
    try {
      const url = new URL(href, doc.baseURI);
      if (url.origin !== window.location.origin) return;
      if (a.closest('#tabs')) {
        url.searchParams.delete('_server');
        url.searchParams.delete('_embedded');
        a.setAttribute('href', url.pathname + url.search + url.hash);
        a.setAttribute('target', '_top');
        return;
      }
      if (!url.searchParams.has('_embedded'))
        url.searchParams.set('_embedded', '1');
      if (!url.searchParams.has('_server'))
        url.searchParams.set('_server', '1');
      a.setAttribute('href', url.pathname + url.search + url.hash);
    } catch {
      /* ignore */
    }
  });
  doc.querySelectorAll('form').forEach((form) => {
    try {
      const action = form.getAttribute('action') || doc.location.pathname;
      const url = new URL(action, doc.baseURI);
      if (url.origin !== window.location.origin) return;
      if (!url.searchParams.has('_embedded'))
        url.searchParams.set('_embedded', '1');
      if (!url.searchParams.has('_server'))
        url.searchParams.set('_server', '1');
      form.setAttribute('action', url.pathname + url.search + url.hash);
    } catch {
      /* ignore */
    }
  });
}

/*
 * Handle one iframe load. Returns 'outer-login' | 'outer-denied' |
 * 'reloaded' | 'shell-loop' | 'embedded' | 'ignored' so callers stay
 * testable without a DOM.
 * Callers pass a reloadIframe callback (usually resetting frame.src to the
 * flagged URL) for the shell-in-shell recovery path. Pass
 * canReload=false once the retry budget is spent; the shell response then
 * reports 'shell-loop' so the caller shows an error instead of reloading
 * without bound.
 */
export function handleLegacyFrameLoad(
  doc,
  { reloadIframe, canReload = true } = {},
) {
  if (!doc) return 'ignored';
  if (isShellDocument(doc)) {
    // Flags were lost and Django served the shell inside the frame.
    // Reload the frame with flags instead of nesting shells.
    if (canReload && typeof reloadIframe === 'function') reloadIframe();
    return canReload ? 'reloaded' : 'shell-loop';
  }
  if (isLoginDocument(doc)) return 'outer-login';
  if (isPermissionDeniedDocument(doc)) return 'outer-denied';
  rewriteEmbeddedLinks(doc);
  return 'embedded';
}
