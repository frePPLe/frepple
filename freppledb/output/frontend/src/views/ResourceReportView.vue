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
    Resource pivot screens: /resource/, /resource/:name/.
    Owned by the output app: the D3 renderer is imported here, so the
    route table only names this view.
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
defineProps({
  title: { type: String, default: null },
  postTitle: { type: String, default: null },
  helpUrl: { type: String, default: null },
});
import {
  resolveSingleElement,
  resolveTargets,
  measureSingle,
  measureWidth,
} from '@spa/d3/scoped.js';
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
import { standardSingleSize } from '../charts/pivot/helpers.js';

function createResourceRenderer({
  prefix = '',
  dateStyleWithHours = false,
  mode = 'table',
  d3: injectedD3 = null,
  graph: injectedGraph = null,
} = {}) {
  let timebuckets = [];
  let crossIdx = [];
  let fields = {};
  const pivot = createPivotState(mode);

  function init(cross, crossIdxArg, buckets) {
    crossIdx = crossIdxArg || [];
    timebuckets = buckets || [];
    fields = {};
    for (const i of crossIdx) fields[i] = 0;
  }

  const hours = () => dateStyleWithHours;

  function crosses(cellvalue, options, rowdata) {
    let result = '';
    for (const i in crossIdx) {
      const idx = crossIdx[i];
      switch (idx) {
        case 3:
          if (cellvalue[3] != 0.0) {
            const type = rowdata.type;
            const isBucket =
              typeof type !== 'undefined' && String(type).includes('bucket');
            const startFilter = isBucket
              ? '&operationplan__startdate__gte='
              : hours()
                ? '&operationplan__enddate__gt='
                : '&operationplan__enddate__gte=';
            result +=
              fmt(cellvalue[3]) +
              '<a href="' +
              `${prefix}/data/input/operationplanresource/resource/${esc(rowdata.resource)}/` +
              '?noautofilter&operationplan__startdate__lt=' +
              options.colModel.enddate +
              startFilter +
              options.colModel.startdate +
              '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
          } else result += '0<br>';
          break;
        case 4:
          if (cellvalue[4] > 95)
            result +=
              '<span style="color:red; font-weight:bold">' +
              cellvalue[4] +
              '%</span><br>';
          else result += cellvalue[4] + '%<br>';
          break;
        default:
          result += fmt(cellvalue[crossIdx[i]]) + '<br>';
      }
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
    const singleEl = resolveSingleElement(root);
    const single = !!singleEl;
    const margin = single
      ? { top: 0, right: 100, bottom: 30, left: 50 }
      : { top: 0, right: 0, bottom: 0, left: 50 };
    const measured = single
      ? measureSingle(singleEl, '#graph', '#graph')
      : { width: measureWidth(root, '#grid_graph'), height: 80 };
    const width = Math.max(measured.width - margin.left - margin.right, 0);
    const height = measured.height - margin.top - margin.bottom;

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
    // Mirrors {% if mode == "graph" and not args.0 %}: header only in
    // list+graph mode, never on a detail (single) page.
    if (!single && pivot.currentMode === 'graph' && graph && graph.header)
      graph.header(margin.left, x);

    const y = d3.scale.linear().rangeRound([height, 0]);
    const targets = resolveTargets({ hostEl: root, singleEl, single });

    targets.forEach((target, index) => {
      $(target).html('');
      const svg = d3
        .select(target)
        .append('svg')
        .attr('class', 'graphcell')
        .attr('width', width + margin.left + margin.right)
        .attr('height', height + margin.top + margin.bottom)
        .append('g')
        .attr('transform', 'translate(' + margin.left + ',' + margin.top + ')');

      let max_y = 0;
      const data = [];
      const linedata = [];
      for (const bckt in timebuckets) {
        const tmp = jsondata.rows[index][timebuckets[bckt].name];
        data.push({
          resource: jsondata.rows[index].resource,
          type: jsondata.rows[index].type,
          bucket: bckt,
          available: tmp[0],
          unavailable: tmp[1],
          setup: tmp[2],
          load: tmp[3],
          perc: tmp[4],
          load_confirmed: tmp[5],
        });
        if (1 in fields) {
          if (tmp[0] + tmp[1] > max_y) max_y = tmp[0] + tmp[1];
          if (tmp[1] + tmp[2] + tmp[3] > max_y)
            max_y = tmp[1] + tmp[2] + tmp[3];
        } else {
          if (tmp[0] > max_y) max_y = tmp[0];
          if (tmp[2] + tmp[3] > max_y) max_y = tmp[2] + tmp[3];
        }
      }
      y.domain([0, max_y]);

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
          let newtop = 0;
          let top = 0;
          let load = d.load;
          let free = d.available - d.setup - load;
          let overload = 0;
          if (free < 0) {
            overload = -free;
            free = 0;
            load = d.available - d.setup;
          }
          if (d.unavailable > 0 && 1 in fields) {
            newtop = top + d.unavailable;
            bucket
              .append('rect')
              .attr('width', x_width)
              .attr('y', y(newtop))
              .attr('height', y(top) - y(newtop))
              .style(
                'fill',
                'var(--frepple-color-capacity-unavailable, #F6BD0F)',
              );
            top = newtop;
          }
          if (d.setup > 0 && 2 in fields) {
            newtop = top + d.setup;
            bucket
              .append('rect')
              .attr('width', x_width)
              .attr('y', y(newtop))
              .attr('height', y(top) - y(newtop))
              .style('fill', 'var(--frepple-color-capacity-setup, #2B95EC)');
            top = newtop;
          }
          if (d.load_confirmed > 0 && 5 in fields) {
            newtop = top + d.load_confirmed;
            bucket
              .append('rect')
              .attr('width', x_width)
              .attr('y', y(newtop))
              .attr('height', y(top) - y(newtop))
              .style(
                'fill',
                'var(--frepple-color-capacity-confirmed, #113C5E)',
              );
            top = newtop;
          }
          if (load > 0 && 3 in fields) {
            newtop = top + load;
            if (5 in fields) newtop -= d.load_confirmed;
            bucket
              .append('rect')
              .attr('width', x_width)
              .attr('y', y(newtop))
              .attr('height', y(top) - y(newtop))
              .style('fill', 'var(--frepple-color-capacity-load, #AFD8F8)');
            top = newtop;
          }
          if (overload > 0) {
            newtop = top + overload;
            bucket
              .append('rect')
              .attr('width', x_width)
              .attr('y', y(newtop))
              .attr('height', y(top) - y(newtop))
              .style('fill', 'var(--frepple-color-capacity-overload, #FF0000)');
          }
          if (0 in fields) {
            const avail =
              1 in fields ? d.available + d.unavailable : d.available;
            linedata.push([x(timebuckets[d.bucket].name), y(avail)]);
            linedata.push([x(timebuckets[d.bucket].name) + x_width, y(avail)]);
          }
          bucket
            .append('rect')
            .attr('height', height)
            .attr('width', x_width)
            .attr('fill-opacity', 0)
            .on('click', function (dd) {
              if (d3.event.defaultPrevented || dd.load + dd.setup == 0) return;
              d3.select('#tooltip').style('display', 'none');
              const type = dd.type;
              const isBucket =
                typeof type !== 'undefined' && String(type).includes('bucket');
              window.location =
                `${prefix}/data/input/operationplanresource/resource/${esc(dd.resource)}/` +
                `?noautofilter&operationplan__startdate__lt=${timebuckets[dd.bucket].enddate}` +
                (isBucket
                  ? '&operationplan__startdate__gte='
                  : hours()
                    ? '&operationplan__enddate__gt='
                    : '&operationplan__enddate__gte=') +
                timebuckets[dd.bucket].startdate;
              d3.event.stopPropagation();
            })
            .on('mouseenter', function (dd) {
              if (graph && graph.showTooltip)
                graph.showTooltip(
                  '<div style="text-align:center; font-weight:bold">' +
                    timebuckets[dd.bucket].name +
                    '&nbsp;' +
                    dd.perc +
                    '%</div>' +
                    '<table><tr><td>' +
                    cap(ttt('available')) +
                    '</td><td style="text-align:center">' +
                    fmt(dd.available) +
                    '</td></tr><tr><td>' +
                    cap(ttt('unavailable')) +
                    '</td><td style="text-align:center">' +
                    fmt(dd.unavailable) +
                    '</td></tr><tr><td>' +
                    cap(ttt('setup')) +
                    '</td><td style="text-align:center">' +
                    fmt(dd.setup) +
                    '</td></tr><tr><td>' +
                    cap(ttt('load')) +
                    '</td><td style="text-align:center">' +
                    fmt(dd.load) +
                    '</td></tr><tr><td>' +
                    cap(ttt('load confirmed')) +
                    '</td><td style="text-align:center">' +
                    fmt(dd.load_confirmed) +
                    '</td></tr></table>',
                  d3.event,
                );
            })
            .on('mouseleave', () => graph && graph.hideTooltip(d3.event))
            .on('mousemove', () => graph && graph.moveTooltip(d3.event));
        });

      if (0 in fields) {
        const line = d3.svg
          .line()
          .x((dd) => dd[0])
          .y((dd) => dd[1]);
        svg
          .append('svg:path')
          .attr('class', 'graphline')
          .attr('stroke', 'var(--frepple-color-capacity-available, #8BBA00)')
          .attr('d', line(linedata));
      }

      const yAxis = d3.svg
        .axis()
        .scale(y)
        .orient('left')
        .tickFormat(d3.format('s'));
      if (!single) {
        if (graph && graph.miniAxis)
          svg
            .append('g')
            .attr('class', 'miniaxis')
            .call(graph.miniAxis.bind(yAxis));
      } else {
        svg.append('g').attr('class', 'y axis').call(yAxis);
        const nth =
          Math.ceil((timebuckets.length / width) * bucketnamelength * 10) || 1;
        const myticks = [];
        for (const i in timebuckets)
          if (i % nth === 0) myticks.push(timebuckets[i].name);
        const xAxis = d3.svg
          .axis()
          .scale(x)
          .tickValues(myticks)
          .orient('bottom');
        svg
          .append('g')
          .attr('class', 'x axis')
          .attr('transform', 'translate(0,' + height + ')')
          .call(xAxis);

        const legend = svg.append('g');
        // Mirrors legacy resource.html: free (-1) is never shown, overload (-2)
        // is always shown, the rest only when the cross is displayed.
        const codes = [
          [
            cap(ttt('available')),
            'var(--frepple-color-capacity-available, #8BBA00)',
            0,
          ],
          [
            cap(ttt('unavailable')),
            'var(--frepple-color-capacity-unavailable, #F6BD0F)',
            1,
          ],
          [cap(ttt('setup')), 'var(--frepple-color-capacity-setup, #2B95EC)', 2],
          [cap(ttt('load')), 'var(--frepple-color-capacity-load, #AFD8F8)', 3],
          [
            cap(ttt('load confirmed')),
            'var(--frepple-color-capacity-confirmed, #113C5E)',
            4,
          ],
          [
            cap(ttt('overload')),
            'var(--frepple-color-capacity-overload, #FF0000)',
            -2,
          ],
        ];
        let visible = 0;
        for (const c of codes) {
          if (c[2] === -1) continue;
          else if (c[2] >= 0 && !(c[2] in fields)) continue;
          legend
            .append('rect')
            .attr('x', width + 82)
            .attr('width', 18)
            .attr('height', 18)
            .style('fill', c[1])
            .attr('transform', 'translate(0,' + (visible * 20 + 10) + ')');
          legend
            .append('text')
            .attr('x', width + 76)
            .attr('y', 9)
            .attr('dy', '.35em')
            .style('text-anchor', 'end')
            .text(c[0])
            .attr('transform', 'translate(0,' + (visible * 20 + 10) + ')');
          visible += 1;
        }
      }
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

  // Mirrors legacy resource.html resize (shared preset).
  const singleSize = standardSingleSize();

  return { init, setMode, crosses, mount, update, destroy, singleSize };
}

provide(PivotRendererKey, createResourceRenderer);
</script>
