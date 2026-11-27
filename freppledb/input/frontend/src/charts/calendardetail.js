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

import {
  clearScopedSvgs,
} from '@spa'
/*
 * Calendar detail D3 renderer.
 *
 * Port of the focus/context brush+zoom charts from
 * freppledb/input/templates/input/calendardetail.html.
 *
 * The charts visualize a calendar's value over time: a context strip with a
 * brush for the visible range, and a focus chart with the value line and
 * per-bucket hover rectangles that sync with the grid selection.
 */
export function createCalendarDetailRenderer({ t = (s) => s, onViewChange = null, d3: injectedD3 = null, graph: injectedGraph = null } = {}) {
  let events = []
  let horizonstart = new Date()
  let horizonend = new Date()
  let viewstart = new Date()
  let viewend = new Date()
  let min_y = 0
  let max_y = 0
  let min_x = null
  let max_x = null
  let brush = null
  let zoom = null
  let zoom_start = null
  let zoom_end = null
  let onResize = null

  let focusRoot = null
  let contextRoot = null


  function resolveEl(kind) {
    const root = kind === 'focus' ? focusRoot : contextRoot
    if (root) {
      // D3Chart wrapper passes the container element; PathView/CalendarDetail
      // template refs pass the exact node. Support both plus mountArgs objects.
      if (root.nodeType === 1) {
        if (root.matches?.('#focusgraph,#contextgraph,[data-d3-focus],[data-d3-context]')) return root
        const sel = kind === 'focus' ? '#focusgraph,[data-d3-focus]' : '#contextgraph,[data-d3-context]'
        const found = root.querySelector?.(sel)
        if (found) return found
        // Single wrapper element hosting both charts: use it directly.
        return root
      }
      if (typeof root === 'object' && root.el?.nodeType === 1) return root.el
    }
    if (typeof document !== 'undefined')
      return document.getElementById(kind === 'focus' ? 'focusgraph' : 'contextgraph')
    return null
  }

  const ctxEl = () => resolveEl('context')
  const focusEl = () => resolveEl('focus')
  const elWidth = (el) => (el ? el.clientWidth : 0)
  const elHeight = (el) => (el ? el.clientHeight : 0)
  const clearEl = (el) => {
    if (el) el.innerHTML = ''
  }

  function parseEvents() {
    for (const e of events) {
      e[0] = new Date(e[0])
      e[1] = new Date(e[1])
      if (!min_x) min_x = e[0]
      max_x = e[1]
      if (e[3] < min_y) min_y = e[3]
      if (e[3] > max_y) max_y = e[3]
      if (e[5] < min_y) min_y = e[5]
      if (e[5] > max_y) max_y = e[5]
    }
  }

  function notifyView() {
    if (onViewChange) onViewChange(viewstart, viewend)
  }

  function drawContextGraph() {
    const d = injectedD3
    if (!d || !d.scale || typeof d.scale.linear !== 'function') return
    const el = ctxEl()
    const width = elWidth(el)
    const height = elHeight(el)
    clearEl(el)
    const svg = d.select(el).append('svg').attr('width', width).attr('height', height)

    const x = d.scale.linear().rangeRound([50, width]).domain([min_x, max_x])
    const y = d.scale.linear().rangeRound([0, height]).domain([max_y, min_y])

    const linedata = []
    let last_y = null
    let last_x = 0
    for (const ev of events) {
      if (last_y === null) {
        linedata.push([x(viewstart), y(0)])
        last_y = y(ev[5])
        linedata.push([x(viewstart), last_y])
      }
      const tmp_x = x(ev[1])
      linedata.push([tmp_x, last_y !== null ? last_y : y(min_y)])
      last_y = y(ev[3])
      linedata.push([tmp_x, last_y])
      last_x = tmp_x
    }
    linedata.push([last_x, y(0)])
    linedata.push([x(horizonstart), y(0)])

    const line = d.svg
      .line()
      .x((p) => p[0])
      .y((p) => p[1])
    svg
      .append('svg:path')
      .attr('stroke', 'var(--frepple-color-inventory, #8BBA00)')
      .attr('fill', 'var(--frepple-color-inventory, #8BBA00)')
      .attr('stroke-width', 0)
      .attr('d', line(linedata))

    brush = d.svg
      .brush()
      .x(x)
      .extent([viewstart, viewend])
      .on('brush', function () {
        if (brush.empty()) {
          viewstart = new Date(horizonstart.getTime())
          viewend = new Date(horizonend.getTime())
        } else {
          const tmp = brush.extent()
          viewstart = new Date(tmp[0])
          viewend = new Date(tmp[1])
        }
        notifyView()
        drawFocusGraph()
      })
    const brushg = svg.append('g').call(brush)
    brushg
      .selectAll('.extent')
      .attr('x', x(viewstart))
      .attr('width', x(viewend) - x(viewstart))
      .attr('y', height / 4)
      .attr('fill', 'gray')
      .attr('opacity', 0.4)
      .attr('height', height / 2)
    brushg
      .selectAll('.resize')
      .append('rect')
      .attr('width', 4)
      .attr('fill', 'gray')
      .attr('transform', 'translate(-2,' + height / 4 + ')')
      .attr('rx', 2)
      .attr('ry', 2)
      .attr('height', height / 2)
  }

  function drawFocusGraph(selectedRowsOverride = null) {
    const d = injectedD3
    if (!d || !d.scale || typeof d.scale.linear !== 'function') return
    const el = focusEl()
    const width = elWidth(el)
    const height = elHeight(el)
    const graph = injectedGraph
    let selectedRows = selectedRowsOverride
    if (!selectedRows && typeof window !== 'undefined' && window.jQuery) {
      try {
        selectedRows = window.jQuery('#grid').jqGrid('getGridParam', 'selarrrow') || []
      } catch (e) {
        selectedRows = []
      }
    }
    selectedRows = selectedRows || []

    clearEl(el)
    const svg = d
      .select(el)
      .append('svg')
      .attr('width', width)
      .attr('height', height)
      .append('g')
      .attr('transform', 'translate(50,10)')

    svg
      .append('defs')
      .append('clipPath')
      .attr('id', 'clip')
      .append('rect')
      .attr('width', width - 50)
      .attr('height', height)

    const x = d.scale.linear().rangeRound([0, width - 50]).domain([viewstart, viewend])
    const y = d.scale.linear().rangeRound([0, height - 30]).domain([max_y, min_y])

    const linedata = []
    let last_y = null
    let last_x = 0
    for (const ev of events) {
      const tmp_x = x(ev[1])
      if (last_y === null) {
        linedata.push([x(viewstart), y(0)])
        last_y = y(ev[5])
        linedata.push([x(viewstart), last_y])
      }
      linedata.push([tmp_x, last_y !== null ? last_y : y(min_y)])
      last_y = y(ev[3])
      linedata.push([tmp_x, last_y])
      last_x = tmp_x
    }
    linedata.push([last_x, y(0)])
    linedata.push([x(viewstart), y(0)])
    const line = d.svg
      .line()
      .x((p) => p[0])
      .y((p) => p[1])
    svg
      .append('svg:path')
      .attr('stroke', '#E68BBA00')
      .attr('stroke-width', 0)
      .attr('fill', 'var(--frepple-color-inventory, #8BBA00)')
      .attr('clip-path', 'url(#clip)')
      .attr('d', line(linedata))

    svg
      .selectAll('g')
      .data(events)
      .enter()
      .append('rect')
      .filter((ev) => ev[1] >= viewstart && ev[0] <= viewend)
      .attr('x', (ev) => x(ev[0]))
      .attr('width', (ev) => x(ev[1]) - x(ev[0]))
      .attr('y', 0)
      .attr('fill', 'black')
      .attr('height', height - 20)
      .attr('opacity', (ev) => (selectedRows.includes('' + ev[4]) ? 0.2 : 0))
      .attr('clip-path', 'url(#clip)')
      .on('mouseenter', function (ev) {
        if (typeof window !== 'undefined' && window.jQuery) {
          try {
            window.jQuery('#grid').jqGrid('resetSelection')
            if (ev[4]) window.jQuery('#grid').jqGrid('setSelection', ev[4], false)
          } catch (e) {
            /* grid not mounted (D3Chart-only usage) */
          }
        }
        const gettext = (typeof window !== 'undefined' && window.gettext) || ((s) => s)
        const datetimeformat = typeof window !== 'undefined' ? window.datetimeformat : undefined
        const moment = typeof window !== 'undefined' ? window.moment : null
        const fmtDate = (v) => (moment ? moment(v).format(datetimeformat) : String(v))
        const interpolate =
          (typeof window !== 'undefined' && window.interpolate) ||
          ((s, args) => args.reduce((acc, a) => acc.replace('%s', a), s))
        if (ev[4])
          graph &&
            graph.showTooltip(
              interpolate(gettext('Between %s<br>and %s<br>the entry %s<br>sets value %s'), [
                fmtDate(ev[0]),
                fmtDate(ev[1]),
                ev[4],
                ev[5],
              ])
            )
        else
          graph &&
            graph.showTooltip(
              interpolate(gettext('Between %s<br>and %s<br>the default value %s is set'), [
                fmtDate(ev[0]),
                fmtDate(ev[1]),
                ev[5],
              ])
            )
      })
      .on('mouseleave', () => graph && graph.hideTooltip())
      .on('mousemove', () => graph && graph.moveTooltip())

    const yAxis = d.svg.axis().scale(y).orient('left').ticks(4).tickFormat(d.format('s'))
    svg.append('g').attr('class', 'y axis').call(yAxis)

    const ticks = []
    const tickinterval = Math.max((viewend - viewstart) / 10, 86400000)
    let tick = new Date(viewstart.getTime() + 86400000)
    while (tick < viewend) {
      tick = new Date(tick.getFullYear(), tick.getMonth(), tick.getDate())
      ticks.push(tick)
      tick = new Date(tick.getTime() + tickinterval)
    }
    const xAxis = d.svg
      .axis()
      .scale(x)
      .orient('bottom')
      .tickValues(ticks)
      .tickFormat((val) => {
        const m = typeof window !== 'undefined' ? window.moment : null
        if (m) return m(new Date(val)).format(typeof window !== 'undefined' ? window.dateformat : undefined)
        return new Date(val).toLocaleDateString()
      })
    svg.append('g').attr('class', 'x axis').attr('transform', 'translate(0,' + (height - 30) + ')').call(xAxis)

    zoom = d.behavior
      .zoom()
      .x(x)
      .on('zoom', function () {
        const initial_range = zoom_end.getTime() - zoom_start.getTime()
        const delta_range = initial_range / d.event.scale - initial_range
        const translate_range = 0
        viewstart = new Date(zoom_start.getTime() - delta_range / 2 + translate_range)
        viewend = new Date(zoom_end.getTime() + delta_range / 2 + translate_range)
        if (viewstart < horizonstart) viewstart = new Date(horizonstart.getTime())
        if (viewend > horizonend) viewend = new Date(horizonend.getTime())
        brush.extent([viewstart, viewend])
        notifyView()
        drawContextGraph()
        drawFocusGraph()
      })
      .on('zoomstart', function () {
        zoom_start = new Date(viewstart.getTime())
        zoom_end = new Date(viewend.getTime())
      })
    svg.call(zoom)
  }

  function redraw() {
    drawContextGraph()
    drawFocusGraph()
  }

  return {
    // Vue-idiomatic mount: D3Chart passes the container element (or an object
    // { focus, context }). Classic pages keep calling init() with globals.
    mount(rootEl, data = null, mountArgs = null) {
      const roots = mountArgs || data
      if (rootEl) {
        if (rootEl.nodeType === 1) {
          // Single wrapper: host both charts inside it if it has no children ids.
          focusRoot = rootEl.querySelector?.('[data-d3-focus],#focusgraph') || rootEl
          contextRoot = rootEl.querySelector?.('[data-d3-context],#contextgraph') || rootEl
          if (focusRoot === contextRoot && rootEl.childElementCount > 1) {
            focusRoot = rootEl.children[0]
            contextRoot = rootEl.children[1] || rootEl
          }
        } else if (typeof rootEl === 'object') {
          if (rootEl.focus) focusRoot = rootEl.focus
          if (rootEl.context) contextRoot = rootEl.context
          if (rootEl.focusEl) focusRoot = rootEl.focusEl
          if (rootEl.contextEl) contextRoot = rootEl.contextEl
        }
      }
      if (roots && typeof roots === 'object') {
        if (roots.focus) focusRoot = roots.focus
        if (roots.context) contextRoot = roots.context
        if (roots.events) {
          this.setEvents(roots.events)
          return
        }
      }
      if (data && data.events) {
        this.setEvents(data.events)
        return
      }
      redraw()
    },
    update(data) {
      if (data && data.events) this.setEvents(data.events)
      else redraw()
    },
    init(eventsIn, horizonStart, horizonEnd) {
      events = eventsIn || []
      horizonstart = horizonStart
      horizonend = horizonEnd
      viewstart = new Date(horizonstart.getTime())
      viewend = new Date((horizonstart.getTime() + horizonend.getTime()) / 2)
      min_y = 0
      max_y = 0
      min_x = null
      max_x = null
      parseEvents()
      redraw()
      notifyView()
      onResize = () => redraw()
      try {
        if (typeof window !== 'undefined' && window.jQuery) window.jQuery(window).resize(onResize)
        else if (typeof window !== 'undefined') window.addEventListener('resize', onResize)
      } catch (e) {
        /* ignore */
      }
      void t
    },
    drawFocus: drawFocusGraph,
    /** Replace the timeline after the data changed, keeping the view range. */
    setEvents(eventsIn) {
      events = eventsIn || []
      min_y = 0
      max_y = 0
      min_x = null
      max_x = null
      parseEvents()
      redraw()
    },
    destroy(rootEl = null) {
      if (onResize) {
        try {
          if (typeof window !== 'undefined' && window.jQuery) window.jQuery(window).off('resize', onResize)
          else window.removeEventListener('resize', onResize)
        } catch (e) {
          /* ignore */
        }
        onResize = null
      }
      try {
        clearScopedSvgs(rootEl || focusRoot)
        clearScopedSvgs(rootEl || contextRoot)
        if (!rootEl) {
          clearScopedSvgs(typeof document !== 'undefined' ? document.getElementById('focusgraph') : null)
          clearScopedSvgs(typeof document !== 'undefined' ? document.getElementById('contextgraph') : null)
        }
      } catch (e) {
        /* ignore */
      }
      focusRoot = null
      contextRoot = null
    },
  }
}

