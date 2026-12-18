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
 * Route-level report titles.
 *
 * A report route declares its title alongside `reportKey`, as a function
 * whose first argument is a static string literal declared in the route
 * itself:
 *
 *   meta: {
 *     app: 'forecast',
 *     reportKey: 'freppledb.forecast.views.OverviewReport',
 *     title: defineRouteTitle('Forecast', (s, { params }) =>
 *       params.name ? `${s} ${params.name}` : s,
 *     ),
 *   }
 *
 * The resolved value drives the report header, the breadcrumb and the
 * browser tab title (see useReportScreen). Routes without `meta.title`
 * keep the legacy behavior: the backend `?format=meta` title.
 *
 * The second argument carries everything the legacy Django titles needed:
 * `{ params, query, route, store }` — URL path parameters (e.g. `:name`),
 * query parameters (e.g. ?forecast=), the vue-router route and the shell
 * store. Titles that need loaded records (SQLReport.name, Buffer lookups,
 * detail tabs) stay on backend meta: the function receives the backend
 * title as its static fallback and returns it unchanged.
 */

/** Attach a static literal to a route title function. */
export function defineRouteTitle(staticPart, fn) {
  if (typeof staticPart === 'function' && fn === undefined) {
    return staticPart;
  }
  if (typeof fn !== 'function') {
    const literal = typeof staticPart === 'string' ? staticPart : '';
    const identity = () => literal;
    identity.staticPart = literal;
    return identity;
  }
  const wrapped = (s, ctx) => fn(s, ctx);
  wrapped.staticPart = typeof staticPart === 'string' ? staticPart : '';
  return wrapped;
}

/** Route title function declared on the route, if any. */
export function getRouteTitleFn(route) {
  try {
    const m = route && route.meta;
    if (m && typeof m.title === 'function') return m.title;
    const matched = route && route.matched;
    if (Array.isArray(matched)) {
      for (let i = matched.length - 1; i >= 0; i--) {
        const mt = matched[i] && matched[i].meta;
        if (mt && typeof mt.title === 'function') return mt.title;
      }
    }
  } catch {
    /* ignore */
  }
  return null;
}

/*
 * Scenario-prefixed routing helper. The router history base is always
 * '/', and every route is registered with the current scenario prefix
 * baked into its path — so all programmatic navigation must go through
 * routeUrl(path, prefix), passing store.prefix. Kept here (zero
 * dependencies) so every app bundle can deep-import it without pulling
 * the router or the store.
 */

/** Prefix a scenario-agnostic app path with the scenario prefix. */
export function routeUrl(path, prefix = '') {
  const p = prefix || '';
  if (!path) return p || '/';
  return p + (path.startsWith('/') ? path : '/' + path) || '/';
}

/*
 * Greedy route parameters (`:name(.+)`) keep the trailing slash of the URL:
 * /supplypath/resource/Antonio/ matches with { name: 'Antonio/' }. The slash
 * is a URL delimiter, not part of the entity name, and interpolating it
 * produces titles such as "Resource Antonio/: Supply path". Strip it before
 * title functions see the parameters. Only the trailing delimiter goes:
 * inner slashes of names like "A/B" or "item @ location" stay untouched.
 */
export function cleanRouteParam(value) {
  if (typeof value === 'string') return value.replace(/\/+$/, '');
  if (Array.isArray(value)) return value.map(cleanRouteParam);
  return value;
}

export function cleanRouteParams(params) {
  const out = {};
  for (const key of Object.keys(params || {})) {
    out[key] = cleanRouteParam(params[key]);
  }
  return out;
}

/**
 * Resolve the display title for a report route.
 * Returns null when the route declares no title (caller falls back to
 * backend meta / component props).
 */
export function resolveRouteTitle(route, backendTitle, store) {
  let raw = null;
  try {
    raw = route && route.meta ? route.meta.title : null;
    if (typeof raw !== 'function') {
      const matched = route && route.matched;
      if (Array.isArray(matched)) {
        for (let i = matched.length - 1; i >= 0; i--) {
          const mt = matched[i] && matched[i].meta;
          if (mt && typeof mt.title === 'function') {
            raw = mt.title;
            break;
          }
        }
      }
    }
  } catch {
    raw = null;
  }
  if (typeof raw === 'string' && raw) return raw;
  if (typeof raw !== 'function') return null;
  let staticPart = '';
  try {
    if (typeof raw.staticPart === 'string' && raw.staticPart) {
      staticPart = raw.staticPart;
    } else if (
      route &&
      route.meta &&
      typeof route.meta.staticTitle === 'string' &&
      route.meta.staticTitle
    ) {
      staticPart = route.meta.staticTitle;
    } else if (typeof backendTitle === 'string') {
      staticPart = backendTitle;
    }
  } catch {
    staticPart = typeof backendTitle === 'string' ? backendTitle : '';
  }
  let params = {};
  let query = {};
  try {
    if (route && route.params && typeof route.params === 'object')
      params = cleanRouteParams(route.params);
    if (route && route.query && typeof route.query === 'object')
      query = route.query;
  } catch {
    /* ignore */
  }
  try {
    const out = raw(staticPart, { params, query, route, store: store || null });
    if (typeof out === 'string' && out.trim()) return out;
  } catch {
    /* a throwing title fn never breaks the screen */
  }
  if (staticPart) return staticPart;
  if (typeof backendTitle === 'string' && backendTitle) return backendTitle;
  return null;
}
