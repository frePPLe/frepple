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

/*
 * The visible heading of an embedded classic page, e.g.
 * "Resource Antonio: Edit" from admin/base.html's content title. The tools
 * column renders a second <h1> (help link), so take the first one and drop
 * its <small> block (filter form, #curerror). Falls back to the document
 * <title> with the trailing " - <branding>" suffix removed.
 */
export function getEmbeddedHeading(doc, branding = '') {
  try {
    let text = '';
    const h1 = doc.querySelector('#workarea h1');
    if (h1) {
      const clone = h1.cloneNode(true);
      clone.querySelectorAll('small, #curerror').forEach((el) => el.remove());
      text = (clone.textContent || '').replace(/\s+/g, ' ').trim();
    }
    if (!text) {
      text = (doc.title || '').trim();
      const brand = typeof branding === 'string' ? branding.trim() : '';
      if (brand && text.endsWith(' - ' + brand)) {
        text = text.slice(0, -(' - ' + brand).length).trim();
      }
    }
    return text;
  } catch {
    return '';
  }
}

/*
 * Title inputs of an embedded classic page, matching the native meta shape:
 * { title, postTitle }. The document <title> (admin/base_site.html renders
 * "{{title}} - BRANDING" without post_title) yields the main title; the
 * visible heading ("Resource Antonio: Edit") yields the post_title suffix.
 */
export function getEmbeddedTitleParts(doc, branding = '') {
  try {
    const brand = typeof branding === 'string' ? branding.trim() : '';
    const heading = getEmbeddedHeading(doc, brand);
    let title = (doc.title || '').trim();
    if (brand && title.endsWith(' - ' + brand)) {
      title = title.slice(0, -(' - ' + brand).length).trim();
    } else if (brand && title === brand) {
      title = '';
    }
    let postTitle = '';
    if (heading) {
      if (title) {
        const prefix = `${title}: `;
        if (heading.startsWith(prefix))
          postTitle = heading.slice(prefix.length).trim();
      } else {
        const idx = heading.lastIndexOf(': ');
        if (idx > 0) {
          title = heading.slice(0, idx).trim();
          postTitle = heading.slice(idx + 2).trim();
        } else {
          title = heading;
        }
      }
    }
    if (!title || title === brand) return { title: '', postTitle: '' };
    return { title, postTitle };
  } catch {
    return { title: '', postTitle: '' };
  }
}

/*
 * Resolve a tab URL to an in-shell SPA route target (path + query + hash),
 * or null when it must fall back to a full-page load (unknown route,
 * other-scenario URL, legacy route when allowLegacy is false).
 * `prefix` is the scenario prefix the routes are registered with.
 */
export function resolveEmbeddedTabTarget(
  url,
  { router, prefix = '', allowLegacy = true } = {},
) {
  if (!url || !router) return null;
  try {
    let path = String(url);
    const q = path.indexOf('?');
    const h = path.indexOf('#');
    const cut = [q, h].filter((i) => i >= 0);
    const query = q >= 0 ? path.slice(q, h > q ? h : undefined) : '';
    const hash = h >= 0 ? path.slice(h) : '';
    if (cut.length) path = path.slice(0, Math.min(...cut));
    if (prefix && !(path === prefix || path.startsWith(prefix + '/')))
      return null;
    if (!path.startsWith('/')) path = '/' + path;
    const resolved = router.resolve(path);
    if (!resolved || !resolved.matched || !resolved.matched.length) return null;
    if (resolved.name === 'not-found') return null;
    if (!allowLegacy) {
      if (resolved.matched.some((m) => m.meta && m.meta.legacy)) return null;
    }
    return path + query + hash;
  } catch {
    return null;
  }
}

/*
 * Intercept clicks on the embedded page's tab bar (#tabs links) so tab
 * switches navigate the outer SPA router instead of reloading the whole
 * document. Unresolvable targets keep the rewritten target="_top" href and
 * fall back to a normal full-page load. Modified clicks (new tab/window)
 * are left alone.
 */
export function bindEmbeddedTabNavigation(
  doc,
  { router, prefix = '', allowLegacy = true } = {},
) {
  if (!doc || !router) return;
  try {
    if (typeof window === 'undefined') return;
    doc.querySelectorAll('#tabs a[href]').forEach((a) => {
      if (a.dataset && a.dataset.spaTabBound === '1') return;
      if (a.dataset) a.dataset.spaTabBound = '1';
      a.addEventListener('click', (event) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        const href = a.getAttribute('href');
        if (!href) return;
        let target = null;
        try {
          const url = new URL(href, doc.baseURI);
          if (url.origin !== window.location.origin) return;
          target = resolveEmbeddedTabTarget(
            url.pathname + url.search + url.hash,
            {
              router,
              prefix,
              allowLegacy,
            },
          );
        } catch {
          return;
        }
        if (!target) return;
        event.preventDefault();
        const current = router.currentRoute && router.currentRoute.value;
        const targetPath = target.split('?')[0].split('#')[0];
        // Active tab: no navigation, preserve any unsaved form edits.
        if (
          a.classList.contains('active') ||
          (current &&
            current.path === targetPath &&
            current.fullPath === target)
        )
          return;
        router.push(target);
      });
    });
  } catch {
    /* ignore */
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
