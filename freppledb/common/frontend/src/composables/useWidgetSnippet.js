import { nextTick, onBeforeUnmount } from 'vue'
import { apiGet } from '../api/client.js'
import { useSpaStore } from '../stores/spaStore.js'
import { t, capfirst } from '../i18n.js'
import d3 from '../d3/client.js'
import graph from '../d3/graph.js'

/*
 * Host for the legacy dashboard widget snippets.
 *
 * The snippets are plain scripts written for inline <script> tags: they
 * expect the widget body to be in the DOM and used to rely on the global
 * `d3`/`graph`. Running them through new Function gives each its own scope
 * (they declare top-level consts) while d3 and graph are passed as
 * parameters, so the page needs no global.
 *
 * The composable also owns the repetition timers and the "still mounted"
 * guard: a widget body can arrive after navigation and must not touch the
 * DOM then.
 */
export function useWidgetSnippet() {
  const store = useSpaStore()
  const timers = []
  let alive = true

  function runScript(code) {
    if (!code) return
    new Function('d3', 'graph', code)(d3, graph)
  }

  async function loadWidget(widget) {
    if (!alive) return
    if (widget.asynchronous) {
      try {
        widget.html = await apiGet(`/widget/${widget.name}/${widget.args || ''}`, store)
      } catch (e) {
        widget.html = capfirst(t('failed'))
      }
    }
    if (!alive) return
    await nextTick()
    if (!alive) return
    try {
      runScript(widget.javascript)
    } catch (e) {
      console.error(`widget ${widget.name} script failed`, e)
    }
    if (widget.asynchronous && widget.repeat) {
      const timer = setInterval(async () => {
        if (!alive) return
        try {
          const data = await apiGet(`/widget/${widget.name}/${widget.args || ''}`, store)
          if (!alive) return
          runScript(widget.javascript_before_repeat)
          widget.html = data
          await nextTick()
          if (!alive) return
          runScript(widget.javascript_after_repeat)
        } catch (e) {
          /* keep the previous body on a transient failure */
        }
      }, 5000)
      timers.push(timer)
    }
  }

  async function loadWidgets(widgets) {
    await Promise.all(widgets.map((widget) => loadWidget(widget)))
  }

  onBeforeUnmount(() => {
    alive = false
    while (timers.length) clearInterval(timers.pop())
  })

  return { runScript, loadWidget, loadWidgets }
}
