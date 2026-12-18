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
 * Browser tab / history title handling.
 *
 * The legacy Django UI rendered a distinct <title> on every full page load
 * (`admin/base_site.html`: "{{title|capfirst}} - BRANDING", home
 * overrides to just BRANDING). The SPA shell serves a single document, so
 * without updates every history entry keeps the shell title and the
 * browser's long-press Back list shows only "frePPLe".
 *
 * This module mirrors the legacy format client-side. Callers pass the same
 * raw title they push as a breadcrumb; report titles arrive translated from
 * the backend meta payload, static routes pass ttt(meta.crumb).
 */

import { capfirst } from './i18n';

const FALLBACK_BRANDING = 'frePPLe';

export function getBranding(store) {
  try {
    const fromStore =
      store && store.ui && typeof store.ui.branding === 'string'
        ? store.ui.branding.trim()
        : '';
    if (fromStore) return fromStore;
  } catch {
    /* ignore */
  }
  return FALLBACK_BRANDING;
}

/**
 * Canonical title derivation shared by every screen surface.
 *
 * Inputs are a raw main title and an optional post-title (e.g. "plan",
 * "edit", "supply path"), typically from backend report meta or an
 * embedded classic page. Returns the two forms every surface needs:
 *  - mainTitle:    breadcrumb and browser tab/history title
 *  - headingTitle: visible page <h1> ("<main>: <post>")
 * Trailing URL-delimiter slashes and extra whitespace are stripped here,
 * once, so no surface needs its own cleanup.
 */
export function resolveCanonicalTitle(title, postTitle = '') {
  const main =
    typeof title === 'string'
      ? title.replace(/\s+/g, ' ').trim().replace(/\/+$/, '').trim()
      : '';
  const post =
    typeof postTitle === 'string' ? postTitle.replace(/\s+/g, ' ').trim() : '';
  const mainTitle = main ? capfirst(main) : '';
  const postCap = post ? capfirst(post) : '';
  const headingTitle =
    mainTitle && postCap
      ? `${mainTitle}: ${postCap}`
      : mainTitle || postCap || '';
  return { mainTitle, headingTitle };
}

/**
 * Format a raw page title the legacy way: "Title - Branding", or just
 * "Branding" for the cockpit/home and public routes.
 */
export function formatTitle(raw, branding) {
  const brand =
    typeof branding === 'string' && branding.trim()
      ? branding.trim()
      : FALLBACK_BRANDING;
  const title = typeof raw === 'string' ? raw.trim() : '';
  if (!title) return brand;
  return `${capfirst(title)} - ${brand}`;
}

/**
 * Set document.title from a raw (unformatted) title. No-op outside DOM.
 * Returns the formatted title.
 */
export function setDocumentTitle(raw, store) {
  const formatted = formatTitle(raw, getBranding(store));
  try {
    if (typeof document !== 'undefined' && document.title !== formatted) {
      document.title = formatted;
    }
  } catch {
    /* ignore: title is best-effort */
  }
  return formatted;
}

/**
 * Set document.title from an already formatted title, e.g. the <title> of
 * an embedded classic page (which the server already rendered as
 * "Title - Branding"). Falls back to branding when empty.
 */
export function setExactTitle(exact, store) {
  const text = typeof exact === 'string' ? exact.trim() : '';
  const formatted = text || getBranding(store);
  try {
    if (typeof document !== 'undefined' && document.title !== formatted) {
      document.title = formatted;
    }
  } catch {
    /* ignore: title is best-effort */
  }
  return formatted;
}
