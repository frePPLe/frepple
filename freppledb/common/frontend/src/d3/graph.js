/*
 * Chart header and tooltip helpers.
 *
 * Faithful port of the `graph` object that used to live in
 * freppledb/common/static/js/frepple.js (classic script, global d3). The
 * charts now receive this instance through provide/inject, so the SPA does
 * not need the global d3 or the global graph any more.
 *
 * The time buckets and the number formatter are configured by the screen
 * that owns the chart (configureGraph), instead of being read from the
 * window globals that the classic pages publish. jQuery is still used for
 * measuring and positioning, as on every frepple page.
 */
import d3 from './client.js'

let context = { timebuckets: [], formatNumber: (value) => value }

/** Configure the data-dependent helpers of the charts. */
export function configureGraph({ timebuckets = [], formatNumber = null } = {}) {
  context = {
    timebuckets,
    formatNumber: typeof formatNumber === 'function' ? formatNumber : (value) => value,
  }
}

function jq() {
  return typeof window !== 'undefined' ? window.jQuery : null
}

export const graph = {
  header(margin, scale) {
    const $ = jq()
    if (!$) return
    const el = $('#grid_graph')
    el.html('')
    const scaleStops = scale.range()
    const scaleWidth = scale.rangeBand()
    const svg = d3.select(el.get(0)).append('svg')
    svg.attr('height', '15px')
    svg.attr('width', Math.max(el.width(), 0))
    const timebuckets = context.timebuckets
    let wt = 0
    for (const i in timebuckets) {
      const w = margin + scaleStops[i] + scaleWidth / 2
      if (wt <= w) {
        const t = svg
          .append('text')
          .attr('class', timebuckets[i].history ? 'svgheaderhistory' : 'svgheadertext')
          .attr('x', w)
          .attr('y', '12')
          .attr('data-bucket', i)
          .text(timebuckets[i].name)
          .on('mouseenter', function () {
            const bucket = parseInt($(this).attr('data-bucket'))
            const tiptext =
              '&nbsp;' +
              timebuckets[bucket].startdate +
              ' - ' +
              timebuckets[bucket].enddate +
              '&nbsp;'
            graph.showTooltip(tiptext.replaceAll(' 00:00:00', ''))
          })
          .on('mouseleave', graph.hideTooltip)
          .on('mousemove', graph.moveTooltip)
        wt = w + t.node().getComputedTextLength() + 12
      }
    }
  },

  showTooltip(txt) {
    let tt = d3.select('#tooltip')
    if (tt.empty())
      tt = d3
        .select('body')
        .append('div')
        .attr('id', 'tooltip')
        .attr('role', 'tooltip')
        .attr('class', 'card p-2')
        .style('position', 'absolute')
    tt.html('' + txt).style('display', 'block')
    graph.moveTooltip()
  },

  hideTooltip() {
    d3.select('#tooltip').style('display', 'none')
    if (d3.event) d3.event.stopPropagation()
  },

  moveTooltip() {
    const $ = jq()
    if (!$) return
    let xpos = d3.event.pageX + 5
    let ypos = d3.event.pageY - 28
    const xlimit = $(window).width() - $('#tooltip').width() - 20
    const ylimit = $(window).height() - $('#tooltip').height() - 20
    if (xpos > xlimit) {
      xpos = xlimit
      ypos = d3.event.pageY + 5
    }
    if (ypos > ylimit) ypos = d3.event.pageY - $('#tooltip').height() - 25
    d3.select('#tooltip').style({ left: xpos + 'px', top: ypos + 'px' })
    if (d3.event) d3.event.stopPropagation()
  },

  miniAxis(s) {
    const sc = this.scale().range()
    const dm = this.scale().domain()
    s.append('path')
      .attr('class', 'domain')
      .attr('d', 'M-10 0 H0 V' + (sc[0] - 2) + ' H-10')
    s.append('text')
      .attr('x', -2)
      .attr('y', 13)
      .attr('text-anchor', 'end')
      .text(formatNumber(Math.round(dm[1])))
    s.append('text')
      .attr('x', -2)
      .attr('y', sc[0] - 5)
      .attr('text-anchor', 'end')
      .text(Math.round(dm[0], 0))
  },
}

function formatNumber(value) {
  return context.formatNumber(value)
}

export default graph
