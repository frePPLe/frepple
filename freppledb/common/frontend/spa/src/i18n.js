/*
 * Translation helpers.
 *
 * The Django JavaScriptCatalog is loaded by the SPA shell at /data/jsi18n/,
 * exposing global gettext()/ngettext()/interpolate(). We wrap them so
 * components never crash when the catalog is unavailable (e.g. unit tests).
 */

export function t(text) {
  if (!text) return ''
  if (typeof window !== 'undefined' && typeof window.gettext === 'function') {
    return window.gettext(text)
  }
  return text
}

export function interpolate(text, args) {
  if (typeof window !== 'undefined' && typeof window.interpolate === 'function') {
    return window.interpolate(text, args)
  }
  return text
}

export function capfirst(text) {
  if (!text) return ''
  return text.charAt(0).toUpperCase() + text.slice(1)
}
