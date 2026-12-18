<!--
  Copyright (C) 2026 by frePPLe bv

  Permission is hereby granted, free of charge, to any person obtaining
  a copy of this software and associated documentation files (the
  "Software"), to deal in the Software without restriction, including
  without limitation the rights to use, copy, modify, merge, publish,
  distribute, sublicense, and/or sell copies of the Software, and to
  permit persons to whom the Software is furnished to do so, subject to
  the following conditions:

  The above copyright notice and this permission notice shall be
  included in all copies or substantial portions of the Software.

  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
  EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
  MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
  NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
  LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
  OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
  WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
-->

<!-- Forwards PivotReportView/FrepplePivotGrid slots with scope: `toolicons`, `toolicons-extra`. Override with <template #name="scope"> in the parent. -->
<template>
  <!--
    Purchase and distribution order-summary screens: /purchase/,
    /distribution/.
    Owned by the output app: the D3 renderer is imported here. The two
    reports share the renderer with a different kind, passed as a plain
    static route prop (data, not a factory).
  -->
  <pivot-report-view :title="title" :post-title="postTitle" :help-url="helpUrl">
    <template #toolicons="scope"
      ><slot name="toolicons" v-bind="scope"
    /></template>
    <template #toolicons-extra="scope"
      ><slot name="toolicons-extra" v-bind="scope"
    /></template>
  </pivot-report-view>
</template>

<script setup>
import { provide } from 'vue';
import { PivotReportView, PivotRendererKey } from '@spa';
import { ttt } from '@spa/common/vueI18n.js';

// Frontend-owned header overrides (static per-view content); null falls
// back to backend meta. Values arrive as route props (see main.js),
// which lets one view serve multiple reports with different headers.
const props = defineProps({
  title: { type: String, default: null },
  postTitle: { type: String, default: null },
  helpUrl: { type: String, default: null },
  kind: { type: String, default: 'purchase' },
});
import { measureWidth } from '@spa/d3/scoped.js';
import {
  cap,
  fmt,
  esc,
  createPivotState,
  pivotMount,
  pivotUpdate,
  pivotDestroy,
  pivotSetMode,
} from '@spa/charts/pivot/shared.js';
const CONFIG = {
  purchase: {
    path: 'purchaseorder',
    idFields: ['item', 'location', 'supplier'],
    query: ['item__name', 'location__name', 'supplier__name'],
    labels: [
      'proposed ordering',
      'total ordering',
      'proposed receiving',
      'total receiving',
      'proposed on order',
      'total on order',
    ],
    rowLine: 'total_on_order',
  },
  distribution: {
    path: 'distributionorder',
    idFields: ['item', 'origin', 'destination'],
    query: ['item__name', 'origin__name', 'destination__name'],
    labels: [
      'proposed shipping',
      'total shipping',
      'proposed receiving',
      'total receiving',
      'proposed in transit',
      'total in transit',
    ],
    rowLine: 'total_in_transit',
  },
};

function createOrderSummaryRenderer({
  prefix = '',
  kind = 'purchase',
  mode = 'table',
  d3: injectedD3 = null,
  graph: injectedGraph = null,
} = {}) {
  const cfg = CONFIG[kind] || CONFIG.purchase;
  let timebuckets = [];
  const pivot = createPivotState(mode);
  let crossIdx = [];
  let fields = {};

  function init(cross, crossIdxArg, buckets) {
    crossIdx = crossIdxArg || [];
    timebuckets = buckets || [];
    fields = {};
    for (const i of crossIdx) fields[i] = 0;
  }

  function baseUrl(rowdata) {
    let url = `${prefix}/data/input/${cfg.path}/?noautofilter`;
    cfg.query.forEach((q, i) => {
      url += `&${q}=${esc(rowdata[cfg.idFields[i]])}`;
    });
    return url;
  }

  function crosses(cellvalue, options, rowdata) {
    let result = '';
    for (const i in crossIdx) {
      const idx = crossIdx[i];
      const sd = options.colModel.startdate;
      const ed = options.colModel.enddate;
      let filter = null;
      switch (idx) {
        case 0:
          filter = `&startdate__gte=${sd}&startdate__lt=${ed}&status=proposed`;
          break;
        case 1:
          filter = `&startdate__gte=${sd}&startdate__lt=${ed}`;
          break;
        case 2:
          filter = `&enddate__gte=${sd}&enddate__lt=${ed}&status=proposed`;
          break;
        case 3:
          filter = `&enddate__gte=${sd}&enddate__lt=${ed}`;
          break;
        case 4:
          filter = `&startdate__lt=${ed}&enddate__gte=${ed}&status=proposed`;
          break;
        case 5:
          filter = `&startdate__lt=${ed}&enddate__gte=${ed}`;
          break;
        default:
          filter = null;
      }
      if (filter === null) {
        result += fmt(cellvalue[idx]) + '<br>';
        continue;
      }
      if (cellvalue[idx] != 0.0) {
        result +=
          fmt(cellvalue[idx]) +
          `&nbsp;<a href="${baseUrl(rowdata)}${filter}"><span class="context cross fa fa-caret-right"></span></a><br>`;
      } else result += '0<br>';
    }
    return result;
  }

  function drawGraph(jsondata, hostEl = null) {
    if (hostEl) pivot.mountRoot = hostEl;
    const root = hostEl || pivot.mountRoot;
    const d3 = injectedD3;
    if (!d3) return;
    const graph = injectedGraph;
    const $ = window.jQuery;
    $('#curerror').html('');
    const margin = { top: 0, right: 0, bottom: 0, left: 50 };
    const width = Math.max(
      measureWidth(root, '#grid_graph') - margin.left - margin.right,
      0,
    );
    const height = 80 - margin.top - margin.bottom;

    const domain_x = [];
    let bucketnamelength = 0;
    for (const i in timebuckets) {
      domain_x.push(timebuckets[i].name);
      bucketnamelength = Math.max(timebuckets[i].name.length, bucketnamelength);
    }
    const x = d3.scale
      .ordinal()
      .domain(domain_x)
      .rangeRoundBands([0, width], 0);
    const x_width = x.rangeBand();
    // List-only report: drawGraphs runs only in graph mode (see template).
    if (pivot.currentMode === 'graph' && graph && graph.header)
      graph.header(margin.left, x);
    const y = d3.scale.linear().rangeRound([height, 0]);
    void bucketnamelength;

    $(root || '#grid')
      .find('.graph')
      .each(function (index) {
        $(this).html('');
        const svg = d3
          .select(this)
          .append('svg')
          .attr('class', 'graphcell')
          .attr('width', width + margin.left + margin.right)
          .attr('height', height + margin.top + margin.bottom)
          .append('g')
          .attr(
            'transform',
            'translate(' + margin.left + ',' + margin.top + ')',
          );

        let max_y = 0;
        const data = [];
        for (const bckt in timebuckets) {
          const tmp = jsondata.rows[index][timebuckets[bckt].name];
          data.push({
            _row: jsondata.rows[index],
            bucket: bckt,
            proposed_start: tmp[0],
            total_start: tmp[1],
            proposed_end: tmp[2],
            total_end: tmp[3],
            proposed_x: tmp[4],
            total_x: tmp[5],
          });
          if (tmp[1] > max_y && 1 in fields) max_y = tmp[1];
          else if (tmp[0] > max_y && 0 in fields) max_y = tmp[0];
          if (tmp[3] > max_y && 3 in fields) max_y = tmp[3];
          else if (tmp[2] > max_y && 2 in fields) max_y = tmp[2];
          if (tmp[5] > max_y && 5 in fields) max_y = tmp[5];
        }
        y.domain([0, max_y]);

        let numbars = 0;
        const barnum = [0, 1];
        if (0 in fields || 1 in fields) numbars++;
        else barnum[1]--;
        if (2 in fields || 3 in fields) numbars++;

        svg
          .selectAll('g')
          .data(data)
          .enter()
          .append('g')
          .attr(
            'transform',
            (d) => 'translate(' + x(timebuckets[d.bucket].name) + ',0)',
          )
          .each(function (d) {
            const bucket = d3.select(this);
            const row = d._row;
            const b = timebuckets[d.bucket];
            const startUrl = `${baseUrl(row)}&startdate__lt=${b.enddate}&startdate__gte=${b.startdate}`;
            const endUrl = `${baseUrl(row)}&enddate__lt=${b.enddate}&enddate__gte=${b.startdate}`;
            let top = y(0);
            const bar = (xpos, color, onClick) => {
              const r = bucket
                .append('rect')
                .attr('width', x_width / numbars)
                .attr('x', (xpos * x_width) / numbars)
                .attr('y', top)
                .attr('height', y(0) - top)
                .style('fill', color);
              if (onClick) r.on('click', onClick);
              return r;
            };
            const nav = (url) =>
              function () {
                d3.select('#tooltip').style('display', 'none');
                window.location = url;
                d3.event.stopPropagation();
              };
            if (d.total_start > d.proposed_start && 1 in fields) {
              top = y(d.total_start - d.proposed_start);
              bar(
                barnum[0],
                'var(--frepple-color-produced-confirmed, #113C5E)',
                nav(startUrl),
              );
            }
            if (d.proposed_start > 0 && (0 in fields || 1 in fields)) {
              const newtop = y(d.total_start);
              const saved = top;
              top = newtop;
              bar(
                barnum[0],
                'var(--frepple-color-produced, #2B95EC)',
                nav(startUrl),
              ).attr('height', saved - newtop);
            }
            top = y(0);
            if (d.total_end > d.proposed_end && 3 in fields) {
              top = y(d.total_end - d.proposed_end);
              bar(
                barnum[1],
                'var(--frepple-color-consumed-confirmed, #7B5E08)',
                nav(endUrl),
              );
            }
            if (d.proposed_end > 0 && (2 in fields || 3 in fields)) {
              const newtop = y(d.total_end);
              const saved = top;
              top = newtop;
              bar(
                barnum[1],
                'var(--frepple-color-consumed, #F6BD0F)',
                nav(endUrl),
              ).attr('height', saved - newtop);
            }

            bucket
              .append('rect')
              .attr('height', height)
              .attr('width', x_width)
              .attr('fill-opacity', 0)
              .on('click', nav(startUrl))
              .on('mouseenter', function () {
                graph &&
                  graph.showTooltip(
                    '<div style="text-align:center; font-weight:bold">' +
                      b.name +
                      '</div>' +
                      '<table><tr><td>' +
                      cap(ttt(cfg.labels[0])) +
                      '</td><td style="text-align:center">' +
                      fmt(d.proposed_start) +
                      '</td></tr><tr><td>' +
                      cap(ttt(cfg.labels[1])) +
                      '</td><td style="text-align:center">' +
                      fmt(d.total_start) +
                      '</td></tr><tr><td>' +
                      cap(ttt(cfg.labels[2])) +
                      '</td><td style="text-align:center">' +
                      fmt(d.proposed_end) +
                      '</td></tr><tr><td>' +
                      cap(ttt(cfg.labels[3])) +
                      '</td><td style="text-align:center">' +
                      fmt(d.total_end) +
                      '</td></tr><tr><td>' +
                      cap(ttt(cfg.labels[4])) +
                      '</td><td style="text-align:center">' +
                      fmt(d.proposed_x) +
                      '</td></tr><tr><td>' +
                      cap(ttt(cfg.labels[5])) +
                      '</td><td style="text-align:center">' +
                      fmt(d.total_x) +
                      '</td></tr></table>',
                    d3.event,
                  );
              })
              .on('mouseleave', () => graph && graph.hideTooltip(d3.event))
              .on('mousemove', () => graph && graph.moveTooltip(d3.event));
          });

        if (5 in fields) {
          const line = d3.svg
            .line()
            .x((dd) => x(timebuckets[dd.bucket].name) + x_width / 2)
            .y((dd) => y(dd.total_x));
          svg
            .append('svg:path')
            .attr('class', 'graphline')
            .attr('stroke', 'var(--frepple-color-inventory, #8BBA00)')
            .attr('d', line(data));
        }

        const yAxis = d3.svg
          .axis()
          .scale(y)
          .orient('left')
          .tickFormat(d3.format('s'));
        svg
          .append('g')
          .attr('class', 'miniaxis')
          .call(graph.miniAxis.bind(yAxis));
      });
  }

  function mount(el, data) {
    pivotMount(pivot, el, data, drawGraph);
  }

  function update(data) {
    pivotUpdate(pivot, data, drawGraph);
  }

  function destroy(el) {
    pivotDestroy(pivot, el);
  }

  function setMode(m) {
    pivotSetMode(pivot, m);
  }

  return { init, setMode, crosses, mount, update, destroy };
}

provide(PivotRendererKey, (options) =>
  createOrderSummaryRenderer({ ...options, kind: props.kind }),
);
</script>
