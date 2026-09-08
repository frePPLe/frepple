import { ref } from 'vue'
import { PREFIX } from './shellNet'

/** Shared navigation menu (seeded from the shell, refreshed via menu-data). */
export const menu = ref(window.__NAV_DATA__ || [])

export function setMenu(data) {
  menu.value = data
}

/** Localized label of the menu item with backend origin `origin`, or null. */
export function labelForOrigin(origin) {
  for (const [, items] of menu.value) {
    for (const item of items) {
      if (item[1] && item[1].url === origin) return item[0]
    }
  }
  return null
}

/** Max trail length, matching MAX_CRUMBS in common/templatetags.py. */
const MAX_CRUMBS = 10

// Per-database trail: the original keeps a session stack per DB prefix.
const crumbsKey = () => `${PREFIX || 'root'}-breadcrumbs`

function initialCrumbs() {
  try {
    const raw = sessionStorage.getItem(crumbsKey())
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch (e) { /* corrupted storage: fall through to the seed */ }
  const seeded = window.__PREVIEW_DATA__ && window.__PREVIEW_DATA__.breadcrumbs
  return Array.isArray(seeded) ? seeded : []
}

/** Breadcrumb trail (traversal stack, mirrors the Django {% crumbs %} tag). */
export const breadcrumbs = ref(initialCrumbs())

export function setBreadcrumbs(crumbs) {
  breadcrumbs.value = crumbs
  try {
    sessionStorage.setItem(crumbsKey(), JSON.stringify(crumbs))
  } catch (e) { /* storage unavailable: keep in-memory trail */ }
}

/**
 * Record a visited page. Revisiting a title bumps it to the end (and
 * refreshes its link); new pages are appended and the oldest dropped once
 * the stack exceeds MAX_CRUMBS - same semantics as CrumbsNode.render.
 */
export function pushCrumb(title, url) {
  const cur = breadcrumbs.value.slice()
  const idx = cur.findIndex((c) => c.title === title)
  if (idx !== -1) {
    const [node] = cur.splice(idx, 1)
    cur.push({ title: node.title, url })
  } else {
    cur.push({ title, url })
    while (cur.length > MAX_CRUMBS) cur.shift()
  }
  setBreadcrumbs(cur)
}