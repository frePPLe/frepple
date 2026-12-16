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
import d3 from './client.js';

let context = { timebuckets: [], formatNumber: (value) => value };

/** Configure the data-dependent helpers of the charts. */
export function configureGraph({ timebuckets = [], formatNumber = null } = {}) {
  context = {
    timebuckets,
    formatNumber:
      typeof formatNumber === 'function' ? formatNumber : (value) => value,
  };
}

function jq() {
  return typeof window !== 'undefined' ? window.jQuery : null;
}

export const graph = {
  header(margin, scale) {
    const $ = jq();
    if (!$) return;
    const el = $('#grid_graph');
    el.html('');
    const scaleStops = scale.range();
    const scaleWidth = scale.rangeBand();
    const svg = d3.select(el.get(0)).append('svg');
    svg.attr('height', '15px');
    svg.attr('width', Math.max(el.width(), 0));
    const timebuckets = context.timebuckets;
    let wt = 0;
    for (const i in timebuckets) {
      const w = margin + scaleStops[i] + scaleWidth / 2;
      if (wt <= w) {
        const t = svg
          .append('text')
          .attr(
            'class',
            timebuckets[i].history ? 'svgheaderhistory' : 'svgheadertext',
          )
          .attr('x', w)
          .attr('y', '12')
          .attr('data-bucket', i)
          .text(timebuckets[i].name)
          .on('mouseenter', function () {
            const bucket = parseInt($(this).attr('data-bucket'));
            const tiptext =
              '&nbsp;' +
              timebuckets[bucket].startdate +
              ' - ' +
              timebuckets[bucket].enddate +
              '&nbsp;';
            graph.showTooltip(
              tiptext.replaceAll(' 00:00:00', ''),
              d3.event,
            );
          })
          .on('mouseleave', function () {
            graph.hideTooltip(d3.event);
          })
          .on('mousemove', function () {
            graph.moveTooltip(d3.event);
          });
        wt = w + t.node().getComputedTextLength() + 12;
      }
    }
  },

  showTooltip(txt, ev) {
    let tt = d3.select('#tooltip');
    if (tt.empty())
      tt = d3
        .select('body')
        .append('div')
        .attr('id', 'tooltip')
        .attr('role', 'tooltip')
        .attr('class', 'card p-2')
        .style('position', 'absolute');
    tt.html('' + txt).style('display', 'block');
    graph.moveTooltip(ev);
  },

  hideTooltip(ev) {
    d3.select('#tooltip').style('display', 'none');
    const e = ev || d3.event;
    if (e && typeof e.stopPropagation === 'function') {
      try {
        e.stopPropagation();
      } catch {
        /* ignore */
      }
    }
  },

  moveTooltip(ev) {
    const $ = jq();
    if (!$) return;
    // D3 v3 keeps the current event on the dispatching copy's `d3.event`.
    // The cockpit executes widget scripts with the main-bundle d3 while this
    // helper lives in the shared bundle, so the event must be passed
    // explicitly; the global is only a fallback for single-copy pages.
    const e =
      ev || d3.event || (typeof window !== 'undefined' ? window.event : null);
    if (!e) return;
    const pageX = e.pageX != null ? e.pageX : 0;
    const pageY = e.pageY != null ? e.pageY : 0;
    let xpos = pageX + 5;
    let ypos = pageY - 28;
    const xlimit = $(window).width() - $('#tooltip').width() - 20;
    const ylimit = $(window).height() - $('#tooltip').height() - 20;
    if (xpos > xlimit) {
      xpos = xlimit;
      ypos = pageY + 5;
    }
    if (ypos > ylimit) ypos = pageY - $('#tooltip').height() - 25;
    // D3 v3: single-property style() calls (no .style(object) overload).
    d3.select('#tooltip')
      .style('left', xpos + 'px')
      .style('top', ypos + 'px');
    if (typeof e.stopPropagation === 'function') {
      try {
        e.stopPropagation();
      } catch {
        /* ignore */
      }
    }
  },

  miniAxis(s) {
    const sc = this.scale().range();
    const dm = this.scale().domain();
    s.append('path')
      .attr('class', 'domain')
      .attr('d', 'M-10 0 H0 V' + (sc[0] - 2) + ' H-10');
    s.append('text')
      .attr('x', -2)
      .attr('y', 13)
      .attr('text-anchor', 'end')
      .text(formatNumber(Math.round(dm[1])));
    s.append('text')
      .attr('x', -2)
      .attr('y', sc[0] - 5)
      .attr('text-anchor', 'end')
      .text(Math.round(dm[0], 0));
  },
};

function formatNumber(value) {
  return context.formatNumber(value);
}

export default graph;
