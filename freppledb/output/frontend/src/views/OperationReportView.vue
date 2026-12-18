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
    Operation pivot screens: /operation/, /operation/:name/.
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
import { caret, standardSingleSize } from '../charts/pivot/helpers.js';

function createOperationRenderer({
  prefix = '',
  dateStyleWithHours = false,
  mode = 'table',
  d3: injectedD3 = null,
  graph: injectedGraph = null,
} = {}) {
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

  const moUrl = (op, owner, extra) => {
    const orderType = owner ? 'workorder' : 'manufacturingorder';
    return `${prefix}/data/input/${orderType}/?noautofilter&operation__name=${esc(op)}${extra}`;
  };

  function crosses(cellvalue, options, rowdata) {
    let result = '';
    for (const i in crossIdx) {
      const idx = crossIdx[i];
      const op = rowdata.operation;
      const sd = options.colModel.startdate;
      const ed = options.colModel.enddate;
      const dateLt = dateStyleWithHours ? 'lte=' : 'lt=';
      const dateGt = dateStyleWithHours ? 'gt=' : 'gte=';
      switch (idx) {
        case 0:
          if (cellvalue[0] != 0.0)
            result +=
              fmt(cellvalue[0]) +
              caret(
                moUrl(
                  op,
                  rowdata.owner,
                  `&startdate__gte=${sd}&startdate__lt=${ed}&status=proposed`,
                ),
              );
          else result += '0';
          break;
        case 1:
          if (cellvalue[1] != 0.0)
            result +=
              fmt(cellvalue[1]) +
              caret(
                moUrl(
                  op,
                  rowdata.owner,
                  `&startdate__gte=${sd}&startdate__lt=${ed}`,
                ),
              );
          else result += '0';
          break;
        case 2:
          if (cellvalue[2] != 0.0)
            result +=
              fmt(cellvalue[2]) +
              caret(
                moUrl(
                  op,
                  rowdata.owner,
                  `&enddate__gte=${sd}&enddate__lt=${ed}&status=proposed`,
                ),
              );
          else result += '0';
          break;
        case 3:
          if (cellvalue[3] != 0.0)
            result +=
              fmt(cellvalue[3]) +
              caret(
                moUrl(
                  op,
                  rowdata.owner,
                  `&enddate__gte=${sd}&enddate__lt=${ed}`,
                ),
              );
          else result += '0';
          break;
        case 4:
          if (cellvalue[4] != 0.0)
            result +=
              fmt(cellvalue[4]) +
              caret(
                moUrl(
                  op,
                  rowdata.owner,
                  `&startdate__${dateLt}${ed}&enddate__${dateGt}${sd}&status=proposed`,
                ),
              );
          else result += '0';
          break;
        case 5:
          if (cellvalue[5] != 0.0)
            result +=
              fmt(cellvalue[5]) +
              caret(
                moUrl(
                  op,
                  rowdata.owner,
                  `&startdate__${dateLt}${ed}&enddate__${dateGt}${sd}`,
                ),
              );
          else result += '0';
          break;
        default:
          result += fmt(cellvalue[idx]);
      }
      result += '<br>';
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
      for (const bckt in timebuckets) {
        const tmp = jsondata.rows[index][timebuckets[bckt].name];
        data.push({
          operation: jsondata.rows[index].operation,
          owner: jsondata.rows[index].owner,
          bucket: bckt,
          proposed_start: tmp[0],
          total_start: tmp[1],
          proposed_end: tmp[2],
          total_end: tmp[3],
          proposed_production: tmp[4],
          total_production: tmp[5],
        });
        if (tmp[1] > max_y && 1 in fields) max_y = tmp[1];
        else if (tmp[0] > max_y && 0 in fields) max_y = tmp[0];
        if (tmp[3] > max_y && 3 in fields) max_y = tmp[3];
        else if (tmp[2] > max_y && 2 in fields) max_y = tmp[2];
        if (tmp[5] > max_y && 5 in fields) max_y = tmp[5];
        else if (tmp[4] > max_y && 4 in fields) max_y = tmp[4];
      }
      y.domain([0, max_y]);

      let numbars = 0;
      const barnum = [0, 1, 2];
      if (0 in fields || 1 in fields) numbars++;
      else {
        barnum[1]--;
        barnum[2]--;
      }
      if (2 in fields || 3 in fields) numbars++;
      else barnum[2]--;
      if (4 in fields || 5 in fields) numbars++;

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
          const op = d.operation;
          const b = timebuckets[d.bucket];
          let top = y(0);
          const bar = (xpos, color, onClick) => {
            const rect = bucket
              .append('rect')
              .attr('width', x_width / numbars)
              .attr('x', (xpos * x_width) / numbars)
              .attr('y', top)
              .attr('height', y(0) - top)
              .style('fill', color);
            if (onClick) rect.on('click', onClick);
            return rect;
          };
          if (d.total_start > d.proposed_start && 1 in fields) {
            top = y(d.total_start - d.proposed_start);
            bar(
              barnum[0],
              'var(--frepple-color-produced-confirmed, #113C5E)',
              function () {
                if (d3.event.defaultPrevented || d.total_start == 0) return;
                d3.select('#tooltip').style('display', 'none');
                window.location = moUrl(
                  op,
                  d.owner,
                  `&startdate__lt=${b.enddate}&startdate__gte=${b.startdate}`,
                );
                d3.event.stopPropagation();
              },
            );
          }
          if (d.proposed_start > 0 && (0 in fields || 1 in fields)) {
            const newtop = y(d.total_start);
            const saved = top;
            top = newtop;
            bar(
              barnum[0],
              'var(--frepple-color-produced, #2B95EC)',
              function () {
                if (d3.event.defaultPrevented || d.total_start == 0) return;
                d3.select('#tooltip').style('display', 'none');
                window.location = moUrl(
                  op,
                  d.owner,
                  `&startdate__lt=${b.enddate}&startdate__gte=${b.startdate}`,
                );
                d3.event.stopPropagation();
              },
            ).attr('height', saved - newtop);
          }
          top = y(0);
          if (d.total_production > d.proposed_production && 5 in fields) {
            top = y(d.total_production - d.proposed_production);
            bar(barnum[1], '#0C3B00', function () {
              if (d3.event.defaultPrevented || d.total_production == 0) return;
              d3.select('#tooltip').style('display', 'none');
              window.location = moUrl(
                op,
                d.owner,
                `&startdate__${dateStyleWithHours ? 'lte=' : 'lt='}${b.enddate}&enddate__${dateStyleWithHours ? 'gt=' : 'gte='}${b.startdate}`,
              );
              d3.event.stopPropagation();
            });
          }
          if (d.proposed_production > 0 && (4 in fields || 5 in fields)) {
            const newtop = y(d.total_production);
            const saved = top;
            top = newtop;
            bar(
              barnum[1],
              'var(--frepple-color-inventory, #8BBA00)',
              function () {
                if (d3.event.defaultPrevented || d.total_production == 0)
                  return;
                d3.select('#tooltip').style('display', 'none');
                window.location = moUrl(
                  op,
                  d.owner,
                  `&startdate__lt=${b.enddate}&enddate__gt=${b.startdate}`,
                );
                d3.event.stopPropagation();
              },
            ).attr('height', saved - newtop);
          }
          top = y(0);
          if (d.total_end > d.proposed_end && 3 in fields) {
            top = y(d.total_end - d.proposed_end);
            bar(
              barnum[2],
              'var(--frepple-color-consumed-confirmed, #7B5E08)',
              function () {
                if (d3.event.defaultPrevented || d.total_end == 0) return;
                d3.select('#tooltip').style('display', 'none');
                window.location = moUrl(
                  op,
                  d.owner,
                  `&enddate__lte=${b.enddate}&enddate__gt=${b.startdate}`,
                );
                d3.event.stopPropagation();
              },
            );
          }
          if (d.proposed_end > 0 && (2 in fields || 3 in fields)) {
            const newtop = y(d.total_end);
            const saved = top;
            top = newtop;
            bar(
              barnum[2],
              'var(--frepple-color-consumed, #F6BD0F)',
              function () {
                if (d3.event.defaultPrevented || d.total_end == 0) return;
                d3.select('#tooltip').style('display', 'none');
                window.location = moUrl(
                  op,
                  d.owner,
                  `&enddate__lte=${b.enddate}&enddate__gt=${b.startdate}`,
                );
                d3.event.stopPropagation();
              },
            ).attr('height', saved - newtop);
          }

          bucket
            .append('rect')
            .attr('height', height)
            .attr('width', x_width)
            .attr('fill-opacity', 0)
            .on('click', function () {
              if (d3.event.defaultPrevented || d.total_start == 0) return;
              d3.select('#tooltip').style('display', 'none');
              window.location = moUrl(
                op,
                d.owner,
                `&startdate__lt=${b.enddate}&enddate__gte=${b.startdate}`,
              );
              d3.event.stopPropagation();
            })
            .on('mouseenter', function () {
              graph &&
                graph.showTooltip(
                  '<div style="text-align:center; font-weight:bold">' +
                    b.name +
                    '</div>' +
                    '<table><tr><td>' +
                    cap(ttt('proposed starts')) +
                    '</td><td style="text-align:center">' +
                    fmt(d.proposed_start) +
                    '</td></tr><tr><td>' +
                    cap(ttt('total starts')) +
                    '</td><td style="text-align:center">' +
                    fmt(d.total_start) +
                    '</td></tr><tr><td>' +
                    cap(ttt('proposed ends')) +
                    '</td><td style="text-align:center">' +
                    fmt(d.proposed_end) +
                    '</td></tr><tr><td>' +
                    cap(ttt('total ends')) +
                    '</td><td style="text-align:center">' +
                    fmt(d.total_end) +
                    '</td></tr><tr><td>' +
                    cap(ttt('proposed production')) +
                    '</td><td style="text-align:center">' +
                    fmt(d.proposed_production) +
                    '</td></tr><tr><td>' +
                    cap(ttt('total production')) +
                    '</td><td style="text-align:center">' +
                    fmt(d.total_production) +
                    '</td></tr></table>',
                  d3.event,
                );
            })
            .on('mouseleave', () => graph && graph.hideTooltip(d3.event))
            .on('mousemove', () => graph && graph.moveTooltip(d3.event));
        });

      const yAxis = d3.svg
        .axis()
        .scale(y)
        .orient('left')
        .tickFormat(d3.format('s'));
      if (!single && graph && graph.miniAxis) {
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
        const codes = [
          [
            cap(ttt('approved and confirmed starts')),
            'var(--frepple-color-produced-confirmed, #113C5E)',
          ],
          [cap(ttt('proposed starts')), 'var(--frepple-color-produced, #2B95EC)'],
          [
            cap(ttt('approved and confirmed ends')),
            'var(--frepple-color-consumed-confirmed, #7B5E08)',
          ],
          [cap(ttt('proposed ends')), 'var(--frepple-color-consumed, #F6BD0F)'],
          [cap(ttt('approved and confirmed production')), '#0C3B00'],
          [
            cap(ttt('proposed production')),
            'var(--frepple-color-inventory, #8BBA00)',
          ],
        ];
        let i = 0;
        for (const idx of crossIdx) {
          legend
            .append('rect')
            .attr('x', width + 82)
            .attr('width', 18)
            .attr('height', 18)
            .style('fill', codes[idx][1])
            .attr('transform', 'translate(0,' + (i * 20 + 10) + ')');
          legend
            .append('text')
            .attr('x', width + 76)
            .attr('y', 9)
            .attr('dy', '.35em')
            .style('text-anchor', 'end')
            .text(codes[idx][0])
            .attr('transform', 'translate(0,' + (i * 20 + 10) + ')');
          i++;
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

  // Mirrors operation.html detail resize (shared preset).
  const singleSize = standardSingleSize();

  return { init, setMode, crosses, mount, update, destroy, singleSize };
}

provide(PivotRendererKey, createOperationRenderer);
</script>
