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
    Demand pivot screen: /demand/.
    Owned by the output app: both demand renderers are imported here and
    the backend's choice (meta.renderer) is honored by a named function,
    so the route table only names this view.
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

function createDemandRenderer({
  prefix = '',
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

  function crosses(cellvalue, options, rowdata) {
    let result = '';
    for (const i in crossIdx) {
      switch (crossIdx[i]) {
        case 0:
          if (cellvalue[crossIdx[i]] != 0.0) {
            result +=
              fmt(cellvalue[crossIdx[i]]) +
              '<a href="' +
              `${prefix}/data/input/demand/?noautofilter` +
              '&due__gte=' +
              options.colModel.startdate +
              '&due__lt=' +
              options.colModel.enddate +
              '&item__name__ico=' +
              esc(rowdata.item) +
              '&status__in=' +
              esc('quote,open') +
              '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
          } else result += '0<br>';
          break;
        case 2:
          if (cellvalue[crossIdx[i]] != 0.0) {
            result +=
              fmt(cellvalue[crossIdx[i]]) +
              '<a href="' +
              `${prefix}/data/input/demand/?noautofilter` +
              '&deliverydate__gte=' +
              options.colModel.enddate +
              '&due__lt=' +
              options.colModel.enddate +
              '&item__name__ico=' +
              esc(rowdata.item) +
              '&status__in=' +
              esc('quote,open') +
              '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
          } else result += '0<br>';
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
      let min_y = 0;
      const data = [];
      for (const bckt in timebuckets) {
        const tmp = jsondata.rows[index][timebuckets[bckt].name];
        data.push({
          item: jsondata.rows[index].item,
          bucket: bckt,
          demand: tmp[0],
          supply: tmp[1],
          backlog: tmp[2],
          reasons: tmp[3],
        });
        if (tmp[2] < min_y && 2 in fields) min_y = tmp[2];
        if (tmp[0] > max_y && 0 in fields) max_y = tmp[0];
        if (tmp[1] > max_y && 1 in fields) max_y = tmp[1];
        if (tmp[2] > max_y && 2 in fields) max_y = tmp[2];
      }
      y.domain([min_y, max_y]);
      const y_zero = y(0);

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
          if (d.demand > 0 && 0 in fields)
            bucket
              .append('rect')
              .attr('width', x_width / 2)
              .attr('height', y_zero - y(d.demand))
              .attr('x', x_width / 2)
              .attr('y', y(d.demand))
              .style('fill', 'var(--frepple-color-consumed, #F6BD0F)');
          if (d.supply > 0 && 1 in fields)
            bucket
              .append('rect')
              .attr('width', x_width / 2)
              .attr('height', y_zero - y(d.supply))
              .attr('y', y(d.supply))
              .style('fill', 'var(--frepple-color-produced, #2B95EC)');
          bucket
            .append('rect')
            .attr('height', height)
            .attr('width', x_width)
            .attr('fill-opacity', 0)
            .on('click', function (dd) {
              if (
                d3.event.defaultPrevented ||
                (dd.demand == 0 && dd.backlog == 0)
              )
                return;
              d3.select('#tooltip').style('display', 'none');
              window.location =
                `${prefix}/data/input/demand/?noautofilter&deliverydate__gte=${timebuckets[dd.bucket].startdate}` +
                `&due__lt=${timebuckets[dd.bucket].enddate}&item__name=${esc(dd.item)}&status__in=open,quote`;
              d3.event.stopPropagation();
            })
            .on('mouseenter', function (dd) {
              let txt =
                '<div style="text-align:center; font-weight:bold">' +
                timebuckets[dd.bucket].name +
                '</div>' +
                '<table><tr><td>' +
                cap(ttt('sales orders')) +
                '</td><td style="text-align:center">' +
                fmt(dd.demand) +
                '</td></tr><tr><td>' +
                cap(ttt('supply')) +
                '</td><td style="text-align:center">' +
                fmt(dd.supply) +
                '</td></tr><tr><td>' +
                cap(ttt('backlog')) +
                '</td><td style="text-align:center">' +
                fmt(dd.backlog) +
                '</td></tr></table>';
              if (dd.reasons) {
                txt +=
                  '<div style="text-align:center; font-weight:bold">' +
                  cap(ttt('constraints')) +
                  '</div><table style="white-space:nowrap">';
                for (const r of dd.reasons)
                  txt += '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>';
                txt += '</table>';
              }
              graph && graph.showTooltip(txt, d3.event);
            })
            .on('mouseleave', () => graph && graph.hideTooltip(d3.event))
            .on('mousemove', () => graph && graph.moveTooltip(d3.event));
        });

      if (2 in fields) {
        const line = d3.svg
          .line()
          .x((dd) => x(timebuckets[dd.bucket].name) + x_width / 2)
          .y((dd) => y(dd.backlog));
        svg
          .append('svg:path')
          .attr('class', 'graphline')
          .attr('stroke', 'var(--frepple-color-backlog, #000000)')
          .attr('d', line(data));
      }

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
          [1, cap(ttt('sales orders')), 'var(--frepple-color-consumed, #F6BD0F)'],
          [2, cap(ttt('supply')), 'var(--frepple-color-produced, #2B95EC)'],
          [3, cap(ttt('backlog')), 'var(--frepple-color-backlog, #000000)'],
        ];
        let visible = 0;
        for (const c of codes) {
          if (!(c[0] in fields)) continue;
          legend
            .append('rect')
            .attr('x', width + 82)
            .attr('width', 18)
            .attr('height', 18)
            .style('fill', c[2])
            .attr('transform', 'translate(0,' + (visible * 20 + 10) + ')');
          legend
            .append('text')
            .attr('x', width + 76)
            .attr('y', 9)
            .attr('dy', '.35em')
            .style('text-anchor', 'end')
            .text(c[1])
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

  // Mirrors demand.html detail resize (shared preset).
  const singleSize = standardSingleSize();

  return { init, setMode, crosses, mount, update, destroy, singleSize };
}

function createDemandForecastRenderer({
  prefix = '',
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

  function crosses(cellvalue, options, rowdata) {
    let result = '';
    for (const i in crossIdx) {
      switch (crossIdx[i]) {
        case 1:
          if (cellvalue[crossIdx[i]] != 0.0)
            result +=
              fmt(cellvalue[crossIdx[i]]) +
              '<a href="' +
              `${prefix}/data/input/demand/?noautofilter` +
              '&due__gte=' +
              options.colModel.startdate +
              '&due__lt=' +
              options.colModel.enddate +
              '&item__name=' +
              esc(rowdata.item) +
              '&status_in=' +
              esc('quote,open') +
              '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
          else result += '0<br>';
          break;
        case 4:
          if (cellvalue[crossIdx[i]] != 0.0)
            result +=
              fmt(cellvalue[crossIdx[i]]) +
              '<a href="' +
              `${prefix}/data/input/demand/?noautofilter` +
              '&item__name=' +
              esc(rowdata.item) +
              '&deliverydate__gte=' +
              options.colModel.enddate +
              '&due__lt=' +
              options.colModel.enddate +
              '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
          else result += '0<br>';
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
      let min_y = 0;
      const data = [];
      for (const bckt in timebuckets) {
        const tmp = jsondata.rows[index][timebuckets[bckt].name];
        data.push({
          item: jsondata.rows[index].item,
          bucket: bckt,
          forecast: tmp[0],
          orders: tmp[1],
          demand: tmp[2],
          supply: tmp[3],
          backlog_o: tmp[4],
          backlog_f: tmp[5],
          backlog: tmp[6],
          reasons: tmp[7],
        });
        if (tmp[6] < min_y && 6 in fields) min_y = tmp[6];
        if (tmp[2] > max_y && 2 in fields) max_y = tmp[2];
        if (tmp[3] > max_y && 3 in fields) max_y = tmp[3];
        if (tmp[6] > max_y && 6 in fields) max_y = tmp[6];
      }
      y.domain([min_y, max_y]);
      const y_zero = y(0);

      svg
        .selectAll('g')
        .data(data)
        .enter()
        .append('g')
        .attr(
          'transform',
          (d) => 'translate(' + x(timebuckets[d.bucket].name) + ',0)',
        )
        .on('click', function (d) {
          if (d3.event.defaultPrevented || (d.orders == 0 && d.backlog_o == 0))
            return;
          d3.select('#tooltip').style('display', 'none');
          window.location =
            `${prefix}/data/input/demand/?noautofilter&item__name=${esc(d.item)}` +
            `&deliverydate__gte=${timebuckets[d.bucket].startdate}&due__lt=${timebuckets[d.bucket].enddate}&status__in=open,quote`;
          d3.event.stopPropagation();
        })
        .each(function (d) {
          const bucket = d3.select(this);
          if (d.demand > 0 && 2 in fields)
            bucket
              .append('rect')
              .attr('width', x_width / 2)
              .attr('height', y_zero - y(d.demand))
              .attr('x', x_width / 2)
              .attr('y', y(d.demand))
              .style('fill', 'var(--frepple-color-consumed, #F6BD0F)');
          if (d.supply > 0 && 3 in fields)
            bucket
              .append('rect')
              .attr('width', x_width / 2)
              .attr('height', y_zero - y(d.supply))
              .attr('y', y(d.supply))
              .style('fill', 'var(--frepple-color-produced, #2B95EC)');
          bucket
            .append('rect')
            .attr('height', height)
            .attr('width', x_width)
            .attr('fill-opacity', 0)
            .on('mouseenter', function () {
              let txt =
                '<div style="text-align:center; font-weight:bold">' +
                timebuckets[d.bucket].name +
                '</div><table>';
              if (d.forecast != 0)
                txt +=
                  '<tr><td>' +
                  cap(ttt('net forecast')) +
                  '</td><td style="text-align:center">' +
                  fmt(d.forecast) +
                  '</td></tr>';
              if (d.orders != 0)
                txt +=
                  '<tr><td>' +
                  cap(ttt('sales orders')) +
                  '</td><td style="text-align:center">' +
                  fmt(d.orders) +
                  '</td></tr>';
              if (d.demand == 0)
                txt +=
                  '<tr><td>' +
                  cap(ttt('demand')) +
                  '</td><td style="text-align:center">0</td></tr>';
              txt +=
                '</td></tr><tr><td>' +
                cap(ttt('supply')) +
                '</td><td style="text-align:center">' +
                fmt(d.supply) +
                '</td></tr>';
              if (d.backlog_o != 0)
                txt +=
                  '<tr><td>' +
                  cap(ttt('sales order backlog')) +
                  '</td><td style="text-align:center">' +
                  fmt(d.backlog_o) +
                  '</td></tr>';
              if (d.backlog_f != 0)
                txt +=
                  '<tr><td>' +
                  cap(ttt('forecast backlog')) +
                  '</td><td style="text-align:center">' +
                  fmt(d.backlog_f) +
                  '</td></tr>';
              if (d.backlog == 0)
                txt +=
                  '<tr><td>' +
                  cap(ttt('backlog')) +
                  '</td><td style="text-align:center">0</td></tr>';
              txt += '</table>';
              if (d.reasons) {
                txt +=
                  '<div style="text-align:center; font-weight:bold">' +
                  cap(ttt('constraints')) +
                  '</div><table style="white-space:nowrap">';
                for (const r of d.reasons)
                  txt += '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>';
                txt += '</table>';
              }
              graph && graph.showTooltip(txt, d3.event);
            })
            .on('mouseleave', () => graph && graph.hideTooltip(d3.event))
            .on('mousemove', () => graph && graph.moveTooltip(d3.event));
        });

      if (6 in fields || 4 in fields || 5 in fields) {
        const line = d3.svg
          .line()
          .x((dd) => x(timebuckets[dd.bucket].name) + x_width / 2)
          .y((dd) => y(dd.backlog));
        svg
          .append('svg:path')
          .attr('class', 'graphline')
          .attr('stroke', 'var(--frepple-color-backlog, #000000)')
          .attr('d', line(data));
      }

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
          [2, cap(ttt('demand')), 'var(--frepple-color-consumed, #F6BD0F)'],
          [3, cap(ttt('supply')), 'var(--frepple-color-produced, #2B95EC)'],
          [6, cap(ttt('backlog')), 'var(--frepple-color-backlog, #000000)'],
        ];
        let visible = 0;
        for (const c of codes) {
          if (!(c[0] in fields)) continue;
          legend
            .append('rect')
            .attr('x', width + 82)
            .attr('width', 18)
            .attr('height', 18)
            .style('fill', c[2])
            .attr('transform', 'translate(0,' + (visible * 20 + 10) + ')');
          legend
            .append('text')
            .attr('x', width + 76)
            .attr('y', 9)
            .attr('dy', '.35em')
            .style('text-anchor', 'end')
            .text(c[1])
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

  // Mirrors demand_forecast.html detail resize (shared preset).
  const singleSize = standardSingleSize({ low: 480, tall: 400, short: 420 });

  return { init, setMode, crosses, mount, update, destroy, singleSize };
}

// The demand report serves two Django renderers (with/without forecast);
// the server picks via meta.renderer.
function createDemandPivotRenderer(options, meta) {
  if (meta && meta.renderer === 'demand_forecast') {
    return createDemandForecastRenderer(options);
  }
  return createDemandRenderer(options);
}

provide(PivotRendererKey, createDemandPivotRenderer);
</script>
