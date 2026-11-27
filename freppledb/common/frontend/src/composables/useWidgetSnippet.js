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

import { nextTick, onBeforeUnmount, toRaw } from 'vue'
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
  // Keyed by the raw widget object so lookups work whether the caller holds
  // the raw object or its reactive proxy.
  const timers = new Map()
  // Widgets explicitly stopped while a load was still in flight.
  const stopped = new WeakSet()
  let alive = true

  function runScript(code) {
    if (!code) return
    new Function('d3', 'graph', code)(d3, graph)
  }

  function clearTimer(widget) {
    const key = toRaw(widget)
    const timer = timers.get(key)
    if (timer) {
      clearInterval(timer)
      timers.delete(key)
    }
  }

  function stopWidget(widget) {
    stopped.add(toRaw(widget))
    clearTimer(widget)
  }

  function stopAll() {
    for (const [key, timer] of timers) {
      stopped.add(key)
      clearInterval(timer)
    }
    timers.clear()
  }

  /*
   * Legacy repeat widgets used one inline <script> block: the state a
   * `javascript_before_repeat` snippet declared with `var` was still visible
   * in `javascript_after_repeat`. Running the two snippets through separate
   * new Function calls would lose that state (the runplan widget keeps the
   * checkbox selection this way). Build one function body around both
   * snippets so they share a scope again.
   */
  function repeatRunner(widget) {
    const url = `/widget/${widget.name}/${widget.args || ''}`
    const source =
      'return async function refreshWidget() {\n' +
      (widget.javascript_before_repeat || '') +
      '\n' +
      '  const __widgetData = await apiGet(' +
      JSON.stringify(url) +
      ', store);\n' +
      '  if (!isAlive()) return;\n' +
      '  widget.html = __widgetData;\n' +
      '  await nextTick();\n' +
      '  if (!isAlive()) return;\n' +
      (widget.javascript_after_repeat || '') +
      '\n' +
      '};\n'
    return new Function(
      'd3',
      'graph',
      'apiGet',
      'store',
      'nextTick',
      'isAlive',
      'widget',
      source
    )(d3, graph, apiGet, store, nextTick, () => alive, widget)
  }

  function scheduleRepeat(widget) {
    const key = toRaw(widget)
    if (stopped.has(key)) return
    const configured = Number(widget.repeat_interval)
    const interval =
      Number.isFinite(configured) && configured > 0
        ? Math.max(1000, configured)
        : 5000
    let refresh
    try {
      refresh = repeatRunner(widget)
    } catch (e) {
      console.error(`widget ${widget.name} repeat script failed to compile`, e)
      return
    }
    const timer = setInterval(() => {
      if (!alive) return
      refresh().catch(() => {
        /* keep the previous body on a transient failure */
      })
    }, interval)
    timers.set(key, timer)
  }

  async function loadWidget(widget) {
    if (!alive) return
    const key = toRaw(widget)
    // Loading again (retry, drag, re-add) must not leave a second poller
    // running for the same widget.
    stopped.delete(key)
    clearTimer(widget)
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
    // The widget may have been removed while its body was loading.
    if (widget.asynchronous && widget.repeat) scheduleRepeat(widget)
  }

  async function loadWidgets(widgets) {
    await Promise.all(widgets.map((widget) => loadWidget(widget)))
  }

  onBeforeUnmount(() => {
    alive = false
    stopAll()
  })

  return { runScript, loadWidget, loadWidgets, stopWidget, stopAll }
}
