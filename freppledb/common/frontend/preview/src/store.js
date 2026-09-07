import { ref } from 'vue'

const initial = (window.__PREVIEW_DATA__ && window.__PREVIEW_DATA__.breadcrumbs) || []

/** Breadcrumb trail owned by the shell (backend crumbs stay excluded). */
export const breadcrumbs = ref(
  Array.isArray(initial) ? initial : []
)

export function setBreadcrumbs(crumbs) {
  breadcrumbs.value = crumbs
}
