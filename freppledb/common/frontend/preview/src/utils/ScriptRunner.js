/**
 * Executes <script> tags found in an HTML container, in document order.
 *
 * Backend-rendered fragments rely on global scope (`var currency = ...`
 * in one script, used by later scripts), so inline code is injected via
 * real <script> elements instead of `new Function` (whose `var`
 * declarations would stay function-local and break follow-up scripts).
 * External classic scripts load sequentially (async=false + onload
 * chaining) to preserve the original execution order.
 *
 * Two fragment-specific concerns:
 * - document.addEventListener('DOMContentLoaded', ...) never refires
 *   in-shell (the document is long loaded), so such listeners are queued
 *   during injection and run once afterwards.
 * - Production app entries (main.js bundles) are deferred until every
 *   other fragment script ran. On original pages the bundle evaluates
 *   at parse time but only touches page globals at mount
 *   (DOMContentLoaded, after the whole document parsed); in-shell parse
 *   and mount would otherwise collapse into one moment before body
 *   inline scripts (window.preferences, setHeights, ...) executed,
 *   breaking the mount. Deferred modules additionally load via dynamic
 *   import(), which guarantees the module finished evaluating before
 *   we continue (script onload only guarantees the fetch).
 *   Production app entries get a cache-busting query so revisiting a
 *   page re-evaluates the bundle and remounts the app on the fresh
 *   container (ES modules otherwise evaluate once per URL and a revisit
 *   would stay empty).
 * - Production app entries are exempt from the already-loaded dedupe:
 *   each navigation needs a fresh evaluation mounting on the new
 *   container (the shell unmounts the previous app before wiping).
 */
let appEntryCounter = 0;

// Fragment timer tracking: intervals/timeouts created by fragment scripts
// must be torn down when the shell navigates away, otherwise the
// dashboard's 5s widget refresh (and similar page timers) leak onto the
// next page (global jQuery selectors + global #grid id).
const trackedIntervalIds = new Set();
const trackedTimeoutIds = new Set();

export function consumeTrackedTimers() {
  const intervals = [...trackedIntervalIds];
  const timeouts = [...trackedTimeoutIds];
  trackedIntervalIds.clear();
  trackedTimeoutIds.clear();
  return { intervals, timeouts };
}

export function isAppEntry(src) {
  return /(^|\/)main\.js($|[?#])/.test(src);
}

export async function executeScripts(container) {
  const deferredReady = []
  const origAddEventListener = document.addEventListener.bind(document)
  function patchedAddEventListener(type, listener, options) {
    if (type === 'DOMContentLoaded' && typeof listener === 'function') {
      deferredReady.push({ listener, options })
      return
    }
    return origAddEventListener(type, listener, options)
  }

  const deferredModules = []
  const deferredEntries = []

  // Patch global timers so fragment-owned setInterval/setTimeout are
  // tracked and can be cleared on the next navigation. Keep the
  // patch active until all deferred fragment work finished (jQuery
  // ready callbacks and deferred app entries may create timers too).
  const origSetInterval = window.setInterval.bind(window)
  const origSetTimeout = window.setTimeout.bind(window)
  const origClearInterval = window.clearInterval.bind(window)
  const origClearTimeout = window.clearTimeout.bind(window)

  function patchedSetInterval(handler, timeout, ...args) {
    const id = origSetInterval(handler, timeout, ...args)
    trackedIntervalIds.add(id)
    return id
  }
  function patchedSetTimeout(handler, timeout, ...args) {
    // Wrap callback so the id auto-removes after firing (otherwise
    // expired timeouts would accumulate and be pointlessly cleared).
    let id
    const wrapped = (...cbArgs) => {
      trackedTimeoutIds.delete(id)
      if (typeof handler === 'function') return handler(...cbArgs)
      // string handler (rare, eval-style)
      return Function(handler)(...cbArgs)
    }
    id = origSetTimeout(wrapped, timeout, ...args)
    trackedTimeoutIds.add(id)
    return id
  }
  function patchedClearInterval(id) {
    trackedIntervalIds.delete(id)
    return origClearInterval(id)
  }
  function patchedClearTimeout(id) {
    trackedTimeoutIds.delete(id)
    return origClearTimeout(id)
  }

  document.addEventListener = patchedAddEventListener
  window.setInterval = patchedSetInterval
  window.setTimeout = patchedSetTimeout
  window.clearInterval = patchedClearInterval
  window.clearTimeout = patchedClearTimeout
  // also patch globalThis for completeness (same object in browsers)
  try {
    if (globalThis !== window) {
      globalThis.setInterval = patchedSetInterval
      globalThis.setTimeout = patchedSetTimeout
      globalThis.clearInterval = patchedClearInterval
      globalThis.clearTimeout = patchedClearTimeout
    }
  } catch (e) { /* ignore */ }

  try {
    const scripts = Array.from(container.querySelectorAll('script'))
    for (const script of scripts) {
      if (script.dataset.vueInjected === 'true') continue
      script.dataset.vueInjected = 'true'

      const src = script.getAttribute('src')
      if (src) {
        // Dev-tooling URLs (vite HMR, gated behind debug_js upstream)
        // never belong in the shell: skip them silently.
        if (/:\/\/localhost[:/]|:\/\/127\.0\.0\.1[:/]/.test(src)) {
          script.remove()
          continue
        }
        // App entries run after every other fragment script (see above).
        if (isAppEntry(src)) {
          deferredEntries.push({ src, type: script.getAttribute('type') })
          script.remove()
          continue
        }
        const type = (script.getAttribute('type') || '').toLowerCase()
        if (type === 'module') {
          // Deferred: runs after every other fragment script, like
          // parser-inserted modules run after document parsing.
          deferredModules.push(src)
          script.remove()
          continue
        }
        try {
          await loadExternalScript(src, script)
        } catch (error) {
          console.error('Script load error:', src, error)
        }
        script.remove()
        continue
      }

      const code = script.textContent || ''
      if (!code.trim()) continue
      try {
        const el = document.createElement('script')
        if (script.type) el.type = script.type
        el.textContent = code
        el.dataset.vueInjected = 'true'
        script.replaceWith(el) // executes immediately, in global scope
      } catch (error) {
        console.error('Script execution error:', error)
      }
    }
  } finally {
    // Keep timer patches alive until deferred work below finished;
    // document listener restored now (deferredReady already queued).
    document.addEventListener = origAddEventListener
  }

  for (const { listener } of deferredReady) {
    try {
      listener.call(document, { type: 'DOMContentLoaded', target: document })
    } catch (error) {
      console.error('Deferred DOMContentLoaded listener failed:', error)
    }
  }

  // App entries first (classic and module, document order), then other
  // deferred modules: mirrors original parse-then-mount sequencing.
  for (const entry of deferredEntries) {
    try {
      if ((entry.type || '').toLowerCase() === 'module') {
        await loadModule(entry.src)
      } else {
        await loadClassicEntry(entry.src)
      }
    } catch (error) {
      console.error('App entry load error:', entry.src, error)
    }
  }

  for (const src of deferredModules) {
    try {
      await loadModule(src)
    } catch (error) {
      console.error('Module load error:', src, error)
    }
  }

  // Restore global timer functions after all fragment work finished.
  window.setInterval = origSetInterval
  window.setTimeout = origSetTimeout
  window.clearInterval = origClearInterval
  window.clearTimeout = origClearTimeout
  try {
    if (globalThis !== window) {
      globalThis.setInterval = origSetInterval
      globalThis.setTimeout = origSetTimeout
      globalThis.clearInterval = origClearInterval
      globalThis.clearTimeout = origClearTimeout
    }
  } catch (e) { /* ignore */ }
}

/** Load a deferred classic app entry (re-evaluated per navigation). */
function loadClassicEntry(src) {
  return new Promise((resolve, reject) => {
    const el = document.createElement('script')
    el.src = src
    el.async = false
    el.dataset.vueInjected = 'true'
    el.onload = () => { el.remove(); resolve() }
    el.onerror = (e) => { el.remove(); reject(e) }
    document.head.appendChild(el)
  })
}

/** Load a deferred module bundle, guaranteeing evaluation completes. */
function loadModule(src) {
  let url = new URL(src, document.baseURI).href
  if (isAppEntry(url)) {
    // Fresh evaluation per navigation so the app remounts on revisit.
    appEntryCounter += 1
    url += (url.includes('?') ? '&' : '?') + 'shell=' + appEntryCounter
  }
  return import(/* @vite-ignore */ url)
}

function loadExternalScript(src, currentNode) {
  return new Promise((resolve, reject) => {
    // Skip reload when another copy already exists: a shell library, or
    // a copy a previous fragment loaded (modules persist globally).
    // NB: the fragment's own tag must NOT match itself here, or nothing
    // would ever load.
    // Production app entries are exempt: each navigation re-evaluates
    // the bundle so the app mounts on the fresh container.
    if (!isAppEntry(src)) {
      const others = Array.from(
        document.querySelectorAll(`script[src="${CSS.escape(src)}"]`)
      ).filter((el) => el !== currentNode)
      if (others.length) {
        resolve()
        return
      }
    }
    const el = document.createElement('script')
    el.src = src
    // Preserve module/classic semantics (forecast bundle is type=module).
    if (currentNode.getAttribute('type')) {
      el.type = currentNode.getAttribute('type')
    }
    for (const attr of ['async', 'defer', 'crossorigin', 'integrity', 'referrerpolicy', 'nomodule']) {
      if (currentNode.hasAttribute(attr)) {
        if (attr === 'async' || attr === 'defer' || attr === 'nomodule') {
          el.setAttribute(attr, '')
        } else {
          el.setAttribute(attr, currentNode.getAttribute(attr))
        }
      }
    }
    if (!el.type || el.type === 'text/javascript') {
      el.async = false
    }
    el.dataset.vueInjected = 'true'
    el.onload = () => resolve()
    el.onerror = (e) => reject(e)
    document.head.appendChild(el)
  })
}
