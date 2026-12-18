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
    Inventory (buffer) pivot screens: /buffer/, /buffer/:name/,
    /buffer/item/:name/.
    Owned by the output app: the D3 renderer is imported here, so the
    route table only names this view. UI customization uses slots
    (e.g. <template #filter>), exactly like Django blocks.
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
  fmt,
  esc,
  createPivotState,
  pivotMount,
  pivotUpdate,
  pivotDestroy,
  pivotSetMode,
} from '@spa/charts/pivot/shared.js';
import { caret } from '../charts/pivot/helpers.js';
const COLORS = {
  inventory: 'var(--frepple-color-inventory, #8BBA00)',
  safetystock: 'var(--frepple-color-safetystock, #FF0000)',
  consumed: 'var(--frepple-color-consumed, #F6BD0F)',
  consumedConfirmed: 'var(--frepple-color-consumed-confirmed, #7B5E08)',
  produced: 'var(--frepple-color-produced, #2B95EC)',
  producedConfirmed: 'var(--frepple-color-produced-confirmed, #113C5E)',
  backlog: 'var(--frepple-color-backlog, #000000)',
};

function createBufferRenderer({
  prefix = '',
  mode = 'table',
  d3: injectedD3 = null,
  graph: injectedGraph = null,
} = {}) {
  const field_by_id = {};
  const id_by_field = {};
  let timebuckets = [];
  const pivot = createPivotState(mode);
  let crossList = [];
  let crossIdx = [];

  function init(crossArg, crossIdxArg, buckets) {
    crossList = crossArg || [];
    crossIdx = crossIdxArg || [];
    timebuckets = buckets || [];
    for (const k in field_by_id) delete field_by_id[k];
    for (const k in id_by_field) delete id_by_field[k];
    for (let i = 0; i < crossList.length; i++) {
      field_by_id[i] = crossList[i].key;
      id_by_field[crossList[i].key] = i;
    }
  }

  function bufferHref(rowdata, options, extra) {
    return (
      `${prefix}/data/input/operationplanmaterial/buffer/${esc(rowdata.buffer)}/` +
      `?flowdate__gte=${options.colModel.startdate}&flowdate__lt=${options.colModel.enddate}` +
      (extra ? `&${extra}` : '') +
      `&noautofilter`
    );
  }

  function batchParam(rowdata) {
    return rowdata.batch === undefined || rowdata.batch === ''
      ? ''
      : '&batch=' + esc(rowdata.batch);
  }

  /* Drill target per cross key: returns { extra } appended to bufferHref. */
  const DRILL = {
    consumed: 'quantity__lt=0',
    consumed_confirmed:
      'quantity__lt=0&operationplan__status__in=confirmed,approved,completed',
    consumed_proposed: 'quantity__lt=0&operationplan__status=proposed',
    consumedMO: 'quantity__lt=0&operationplan__type__in=MO,WO',
    consumedMO_confirmed:
      'quantity__lt=0&operationplan__status__in=confirmed,approved,completed&operationplan__type__in=MO,WO',
    consumedMO_proposed:
      'quantity__lt=0&operationplan__status=proposed&operationplan__type__in=MO,WO',
    consumedDO: 'quantity__lt=0&operationplan__type=DO',
    consumedDO_confirmed:
      'quantity__lt=0&operationplan__status__in=confirmed,approved,completed&operationplan__type=DO',
    consumedDO_proposed:
      'quantity__lt=0&operationplan__status=proposed&operationplan__type=DO',
    produced: 'quantity__gte=0',
    produced_confirmed:
      'quantity__gte=0&operationplan__status__in=confirmed,approved,completed',
    produced_proposed: 'quantity__gte=0&operationplan__status=proposed',
    producedMO: 'quantity__gte=0&noautofilter&operationplan__type__in=MO,WO',
    producedMO_confirmed:
      'quantity__gte=0&operationplan__status__in=confirmed,approved,completed&noautofilter&operationplan__type__in=MO,WO',
    producedMO_proposed:
      'quantity__gte=0&operationplan__status=proposed&noautofilter&operationplan__type__in=MO,WO',
    producedDO: 'quantity__gte=0&noautofilter&operationplan__type=DO',
    producedDO_confirmed:
      'quantity__gte=0&operationplan__status__in=confirmed,approved,completed&noautofilter&operationplan__type=DO',
    producedDO_proposed:
      'quantity__gte=0&operationplan__status=proposed&noautofilter&operationplan__type=DO',
    producedPO: 'quantity__gte=0&noautofilter&operationplan__type=PO',
    producedPO_confirmed:
      'quantity__gte=0&noautofilter&operationplan__type=PO&operationplan__status__in=confirmed,approved,completed',
    producedPO_proposed:
      'quantity__gte=0&noautofilter&operationplan__type=PO&operationplan__status=proposed',
  };

  function drillFor(key, rowdata, options) {
    // Special targets that aren't the buffer flow plan
    if (key === 'consumedSO' || key === 'consumedFcst') {
      const orders = key === 'consumedSO';
      return (
        `${prefix}/data/input/deliveryorder/consumed/${esc(rowdata.item)}/${esc(rowdata.location)}/` +
        `${options.colModel.startdate}/${options.colModel.enddate}/?noautofilter${batchParam(rowdata)}` +
        `&orders=${orders ? 'True' : 'False'}`
      );
    }
    if (key.startsWith('work_in_progress_mo')) {
      let extra = '';
      if (key === 'work_in_progress_mo_confirmed')
        extra =
          '&operationplan__status__in=confirmed,approved,completed&noautofilter';
      else if (key === 'work_in_progress_mo_proposed')
        extra = '&operationplan__status=proposed&noautofilter';
      return (
        `${prefix}/data/input/manufacturingorder/operationplanmaterial/${esc(rowdata.item)}/${esc(rowdata.location)}/` +
        `${options.colModel.enddate}/?noautofilter${batchParam(rowdata)}${extra}`
      );
    }
    if (key.startsWith('on_order_po') || key === 'proposed_ordering') {
      if (key === 'proposed_ordering') {
        return (
          `${prefix}/data/input/purchaseorder/?noautofilter&item=${esc(rowdata.item)}` +
          `&location=${esc(rowdata.location)}&startdate__lt=${options.colModel.enddate}` +
          `&startdate__gte=${options.colModel.startdate}&status=proposed${batchParam(rowdata)}`
        );
      }
      let extra = '';
      if (key === 'on_order_po_confirmed')
        extra = '&operationplan__status__in=confirmed,approved,completed';
      else if (key === 'on_order_po_proposed')
        extra = '&operationplan__status=proposed';
      return (
        `${prefix}/data/input/purchaseorder/operationplanmaterial/${esc(rowdata.item)}/${esc(rowdata.location)}/` +
        `${options.colModel.enddate}/?noautofilter${batchParam(rowdata)}${extra}`
      );
    }
    if (key.startsWith('in_transit_do')) {
      let extra = '';
      if (key === 'in_transit_do_confirmed')
        extra = '&operationplan__status__in=confirmed,approved,completed';
      else if (key === 'in_transit_do_proposed')
        extra = '&operationplan__status=proposed';
      return (
        `${prefix}/data/input/distributionorder/operationplanmaterial/${esc(rowdata.item)}/${esc(rowdata.location)}/` +
        `${options.colModel.enddate}/?noautofilter${batchParam(rowdata)}${extra}`
      );
    }
    if (key === 'open_orders' || key === 'total_demand') {
      const q = key === 'open_orders' ? 'due__' : 'demand__due__';
      const dateField =
        key === 'open_orders'
          ? options.colModel.startdate
          : options.colModel.startdate;
      return (
        `${prefix}/data/input/demand/?noautofilter&item=${esc(rowdata.item)}&location=${esc(rowdata.location)}` +
        `&${q}gte=${dateField}&${q}${options.colModel.enddate ? 'lt' : 'lte'}=${options.colModel.enddate}${batchParam(rowdata)}`
      );
    }
    if (key === 'net_forecast') {
      return `${prefix}/forecast/?noautofilter&item=${esc(rowdata.item)}&location=${esc(rowdata.location)}`;
    }
    if (
      key === 'order_backlog' ||
      key === 'forecast_backlog' ||
      key === 'total_backlog'
    ) {
      const orders = key === 'forecast_backlog' ? 'orders=False&' : '';
      return (
        `${prefix}/data/input/deliveryorder/?noautofilter&item=${esc(rowdata.item)}&location=${esc(rowdata.location)}` +
        `&${orders}duedate__lt=${options.colModel.enddate}&enddate__gte=${options.colModel.enddate}${batchParam(rowdata)}`
      );
    }
    if (DRILL[key]) return bufferHref(rowdata, options, DRILL[key]);
    return null;
  }

  function crosses(cellvalue, options, rowdata) {
    const oh = cellvalue[id_by_field.startoh];
    const safety = cellvalue[id_by_field.safetystock];
    let result;
    if (oh < 0 && !options.colModel.history)
      result =
        '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">';
    else if (oh >= safety || safety === 0 || options.colModel.history)
      result = '<div>';
    else
      result =
        '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' +
        Math.round((oh / safety) * 165) +
        ',0,0.2) 40%, rgba(255,' +
        Math.round((oh / safety) * 165) +
        ',0,0.2) 60%, white 100%)">';

    for (const i in crossIdx) {
      const key = field_by_id[crossIdx[i]];
      switch (key) {
        case 'startohdoc':
          if (!options.colModel.history) result += cellvalue[crossIdx[i]];
          result += '<br>';
          break;
        case 'startoh':
          if (cellvalue[crossIdx[i]] !== null) {
            if (oh < 0 || !(oh >= safety || safety === 0))
              result +=
                '<span style="color: red; font-weight: bold">' +
                fmt(cellvalue[crossIdx[i]]) +
                '</span>';
            else result += fmt(cellvalue[crossIdx[i]]);
          }
          result += '<br>';
          break;
        case 'safetystock':
          if (cellvalue[crossIdx[i]] !== null)
            result += fmt(cellvalue[crossIdx[i]]);
          result += '<br>';
          break;
        case 'color':
          if (options.colModel.history) result += '<br>';
          else if (cellvalue[id_by_field.color] !== 0) {
            result +=
              fmt(
                rowdata.is_ip_buffer === 'True'
                  ? cellvalue[id_by_field.color]
                  : Math.abs(cellvalue[id_by_field.color]),
              ) +
              (rowdata.is_ip_buffer === 'True'
                ? ' %'
                : ' days ' +
                  (cellvalue[id_by_field.color] < 0 ? 'early' : 'late')) +
              '<br>';
          } else
            result +=
              '0' + (rowdata.is_ip_buffer === 'True' ? ' %' : '') + '<br>';
          break;
        default: {
          const crossMeta = crossList[crossIdx[i]];
          if (options.colModel.history) {
            result += '<br>';
            break;
          }
          if (crossMeta && crossMeta.hidden) {
            result += '<br>';
            break;
          }
          const value = cellvalue[id_by_field[key]];
          if (value !== 0.0 && value !== null && value !== undefined) {
            const href = drillFor(key, rowdata, options);
            result += fmt(value) + (href ? caret(href) : '') + '<br>';
          } else result += '0<br>';
        }
      }
    }
    result += '</div>';
    return result;
  }

  function drawGraph(jsondata, hostEl = null) {
    if (hostEl) pivot.mountRoot = hostEl;
    const root = hostEl || pivot.mountRoot;
    const d3 = injectedD3;
    if (!d3) return;
    const graph = injectedGraph;
    window.jQuery('#curerror').html('');
    const singleEl = resolveSingleElement(root);
    const single = !!singleEl;
    const margin = single
      ? { top: 0, right: 100, bottom: 30, left: 70 }
      : { top: 0, right: 0, bottom: 0, left: 70 };
    const container = single ? singleEl : null;
    const measured = single
      ? measureSingle(singleEl, '#graph', '#graph')
      : { width: measureWidth(root, '#grid_graph'), height: 80 };
    const width = Math.max(measured.width - margin.left - margin.right, 0);
    const height = measured.height - margin.top - margin.bottom;

    const fields = new Set();
    for (const i of crossIdx) fields.add(crossList[i].key);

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

    const targets = single
      ? [container]
      : resolveTargets({ hostEl: root, singleEl, single });
    targets.forEach((target, index) => {
      window.jQuery(target).html('');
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
          buffer: jsondata.rows[index].buffer,
          bucket: bckt,
          startinv: tmp[id_by_field.startoh],
          startohdoc: tmp[id_by_field.startohdoc],
          safetystock: tmp[id_by_field.safetystock],
          consumed: tmp[id_by_field.consumed],
          consumed_proposed: tmp[id_by_field.consumed_proposed],
          consumed_confirmed: tmp[id_by_field.consumed_confirmed],
          consumedMO: tmp[id_by_field.consumedMO],
          consumedDO: tmp[id_by_field.consumedDO],
          consumedMO_confirmed: tmp[id_by_field.consumedMO_confirmed],
          consumedMO_proposed: tmp[id_by_field.consumedMO_proposed],
          consumedDO_confirmed: tmp[id_by_field.consumedDO_confirmed],
          consumedDO_proposed: tmp[id_by_field.consumedDO_proposed],
          consumedSO: tmp[id_by_field.consumedSO],
          consumedFcst: tmp[id_by_field.consumedFcst],
          produced: tmp[id_by_field.produced],
          produced_confirmed: tmp[id_by_field.produced_confirmed],
          produced_proposed: tmp[id_by_field.produced_proposed],
          producedMO: tmp[id_by_field.producedMO],
          producedDO: tmp[id_by_field.producedDO],
          producedPO: tmp[id_by_field.producedPO],
          producedMO_proposed: tmp[id_by_field.producedMO_proposed],
          producedDO_proposed: tmp[id_by_field.producedDO_proposed],
          producedPO_proposed: tmp[id_by_field.producedPO_proposed],
          producedMO_confirmed: tmp[id_by_field.producedMO_confirmed],
          producedDO_confirmed: tmp[id_by_field.producedDO_confirmed],
          producedPO_confirmed: tmp[id_by_field.producedPO_confirmed],
          endinv: tmp[id_by_field.endoh],
          total_in_progress: tmp[id_by_field.total_in_progress],
          work_in_progress_mo: tmp[id_by_field.work_in_progress_mo],
          on_order_po: tmp[id_by_field.on_order_po],
          in_transit_do: tmp[id_by_field.in_transit_do],
          total_demand: tmp[id_by_field.total_demand],
          total_backlog: tmp[id_by_field.total_backlog],
          reasons: tmp[id_by_field.reasons],
        });
        for (const i of crossIdx) {
          const k = field_by_id[i];
          if (
            k === 'startoh' ||
            k === 'safetystock' ||
            k === 'consumed' ||
            k === 'produced' ||
            k === 'endoh' ||
            k === 'total_backlog'
          ) {
            const v = tmp[i];
            if (v < min_y) min_y = v;
            if (v > max_y) max_y = v;
          }
        }
      }

      y.domain([min_y, max_y]);
      const y_zero = y(0);
      let y_top;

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
          if (d.produced > 0 && fields.has('produced')) {
            y_top = y(d.produced);
            const y_top_low = y(d.produced_confirmed);
            if (d.produced_confirmed > 0)
              bucket
                .append('rect')
                .attr('width', x_width / 2)
                .attr('height', y_zero - y_top_low)
                .attr('x', x_width / 2)
                .attr('y', y_top_low)
                .style('fill', COLORS.producedConfirmed);
            if (d.produced_proposed > 0)
              bucket
                .append('rect')
                .attr('width', x_width / 2)
                .attr('height', y_top_low - y_top)
                .attr('x', x_width / 2)
                .attr('y', y_top)
                .style('fill', COLORS.produced);
          }
          if (d.consumed > 0 && fields.has('consumed')) {
            y_top = y(d.consumed);
            const y_top_low = y(d.consumed_confirmed);
            if (d.consumed_confirmed > 0)
              bucket
                .append('rect')
                .attr('width', x_width / 2)
                .attr('height', y_zero - y_top_low)
                .attr('y', y_top_low)
                .style('fill', COLORS.consumedConfirmed);
            if (d.consumed_proposed > 0)
              bucket
                .append('rect')
                .attr('width', x_width / 2)
                .attr('height', y_top_low - y_top)
                .attr('y', y_top)
                .style('fill', COLORS.consumed);
          }
          bucket
            .append('rect')
            .attr('height', height)
            .attr('width', x_width)
            .attr('fill-opacity', (dd) =>
              dd.startinv >= 0 &&
              (dd.startinv >= dd.safetystock || dd.safetystock === 0)
                ? 0
                : 0.2,
            )
            .attr('fill', (dd) => {
              if (dd.startinv < 0) return 'url(#gradient_0)';
              if (dd.startinv >= dd.safetystock || dd.safetystock === 0)
                return null;
              return 'url(#gradient_undefined)';
            })
            .on('click', function (dd) {
              if (
                d3.event.defaultPrevented ||
                (dd.produced === 0 && dd.consumed === 0)
              )
                return;
              window.location =
                `${prefix}/data/input/operationplanmaterial/buffer/${esc(dd.buffer)}/` +
                `?noautofilter&flowdate__gte=${timebuckets[dd.bucket].startdate}` +
                `&flowdate__lt=${timebuckets[dd.bucket].enddate}`;
              d3.event.stopPropagation();
            })
            .on('mouseenter', function (dd) {
              const tip = tooltipHtml(dd, timebuckets[dd.bucket]);
              if (graph && graph.showTooltip) graph.showTooltip(tip, d3.event);
            })
            .on('mouseleave', () => graph && graph.hideTooltip(d3.event))
            .on('mousemove', () => graph && graph.moveTooltip(d3.event));
        });

      addLine(
        svg,
        data,
        fields,
        'total_backlog',
        'total_backlog',
        COLORS.backlog,
        x,
        y,
        x_width,
      );
      addLine(
        svg,
        data,
        fields,
        'safetystock',
        'safetystock',
        COLORS.safetystock,
        x,
        y,
        x_width,
      );
      if (fields.has('startoh'))
        addLine(
          svg,
          data,
          fields,
          'startoh',
          'startinv',
          COLORS.inventory,
          x,
          y,
          x_width,
        );
      else if (fields.has('endoh'))
        addLine(
          svg,
          data,
          fields,
          'endoh',
          'endinv',
          COLORS.inventory,
          x,
          y,
          x_width,
        );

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
        if (min_y < 0 && max_y > 0)
          svg
            .append('line')
            .attr('x1', 0)
            .attr('x2', width)
            .attr('y1', y(0))
            .attr('y2', y(0))
            .attr('stroke-width', 1)
            .attr('stroke', 'black')
            .attr('shape-rendering', 'crispEdges');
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

        const legend = [];
        if (crossIdx.includes(parseInt(id_by_field.startoh)))
          legend.push([ttt('start inventory'), COLORS.inventory]);
        else if (crossIdx.includes(parseInt(id_by_field.endoh)))
          legend.push([ttt('end inventory'), COLORS.inventory]);
        if (crossIdx.includes(parseInt(id_by_field.safetystock)))
          legend.push([ttt('safety stock'), COLORS.safetystock]);
        legend.push([ttt('consumed'), COLORS.consumed]);
        legend.push([ttt('consumed confirmed'), COLORS.consumedConfirmed]);
        legend.push([ttt('produced'), COLORS.produced]);
        legend.push([ttt('produced confirmed'), COLORS.producedConfirmed]);
        if (crossIdx.includes(parseInt(id_by_field.total_backlog)))
          legend.push([ttt('total backlog'), COLORS.backlog]);

        const g = svg.append('g');
        let cnt = 0;
        for (const item of legend) {
          g.append('rect')
            .attr('x', width + 82)
            .attr('width', 18)
            .attr('height', 18)
            .style('fill', item[1])
            .attr('transform', 'translate(0,' + (cnt * 20 + 10) + ')');
          g.append('text')
            .attr('x', width + 76)
            .attr('y', 9)
            .attr('dy', '.35em')
            .style('text-anchor', 'end')
            .text(item[0])
            .attr('transform', 'translate(0,' + (cnt * 20 + 10) + ')');
          ++cnt;
        }
      }
    });
  }

  function addLine(svg, data, fields, key, field, color, x, y, x_width) {
    if (!fields.has(key)) return;
    const d3 = injectedD3;
    if (!d3) return;
    const line = d3.svg
      .line()
      .x((dd) => x(timebuckets[dd.bucket].name) + x_width / 2)
      .y((dd) => y(dd[field]));
    svg
      .append('svg:path')
      .attr('class', 'graphline')
      .attr('stroke', color)
      .attr('d', line(data));
  }

  function tooltipHtml(d, bucket) {
    const fmtN = fmt;
    if (bucket.history) {
      return (
        '<div style="text-align:center; font-style:italic">' +
        ttt('Archived') +
        ' ' +
        bucket.name +
        '</div><table><tr><td>' +
        ttt('start inventory') +
        '</td><td class="text-end">' +
        fmtN(d.startinv) +
        '</td></tr><tr><td>' +
        ttt('safety stock') +
        '</td><td class="text-end">' +
        fmtN(d.safetystock) +
        '</td></tr></table>'
      );
    }
    let tip =
      '<div style="text-align:center; font-weight:bold">' +
      bucket.name +
      '</div><table><tr><td>' +
      ttt('start inventory days of cover') +
      '</td><td class="text-end">' +
      d.startohdoc +
      ' ' +
      ttt('days') +
      '</td></tr><tr><td>' +
      ttt('start inventory') +
      '</td><td class="text-end">' +
      fmtN(d.startinv);
    const rows = [
      ['produced by PO confirmed', d.producedPO_confirmed, '+'],
      ['produced by PO proposed', d.producedPO_proposed, '+'],
      ['produced by MO confirmed', d.producedMO_confirmed, '+'],
      ['produced by MO proposed', d.producedMO_proposed, '+'],
      ['produced by DO confirmed', d.producedDO_confirmed, '+'],
      ['produced by DO proposed', d.producedDO_proposed, '+'],
      ['consumed by MO confirmed', d.consumedMO_confirmed, '-'],
      ['consumed by MO proposed', d.consumedMO_proposed, '-'],
      ['consumed by SO', d.consumedSO, '-'],
      ['consumed by Fcst', d.consumedFcst, '-'],
      ['consumed by DO confirmed', d.consumedDO_confirmed, '-'],
      ['consumed by DO proposed', d.consumedDO_proposed, '-'],
    ];
    for (const [label, value, sign] of rows) {
      if (value)
        tip += `</td></tr><tr><td>${ttt(label)}</td><td class="text-end">${sign} ${fmtN(value)}`;
    }
    tip +=
      '</td></tr><tr><td>' +
      ttt('end inventory') +
      '</td><td class="text-end">= ' +
      fmtN(d.startinv + d.produced - d.consumed);
    if (d.safetystock)
      tip +=
        '</td></tr><tr><td>' +
        ttt('safety stock') +
        '</td><td class="text-end">' +
        fmtN(d.safetystock);
    if (d.total_in_progress)
      tip +=
        '</td></tr><tr><td>' +
        ttt('total in progress') +
        '</td><td class="text-end">' +
        fmtN(d.total_in_progress);
    if (d.work_in_progress_mo)
      tip +=
        '</td></tr><tr><td>' +
        ttt('work in progress MO') +
        '</td><td class="text-end">' +
        fmtN(d.work_in_progress_mo);
    if (d.on_order_po)
      tip +=
        '</td></tr><tr><td>' +
        ttt('on order PO') +
        '</td><td class="text-end">' +
        fmtN(d.on_order_po);
    if (d.in_transit_do)
      tip +=
        '</td></tr><tr><td>' +
        ttt('in transit DO') +
        '</td><td class="text-end">' +
        fmtN(d.in_transit_do);
    if (d.total_demand)
      tip +=
        '</td></tr><tr><td>' +
        ttt('total demand') +
        '</td><td class="text-end">' +
        fmtN(d.total_demand);
    if (d.total_backlog)
      tip +=
        '</td></tr><tr><td>' +
        ttt('total backlog') +
        '</td><td class="text-end">' +
        fmtN(d.total_backlog);
    tip += '</td></tr></table>';
    if (d.reasons) {
      tip +=
        '<div style="text-align:center; font-weight:bold">' +
        ttt('constraints') +
        '</div><table style="white-space:nowrap">';
      for (const r of d.reasons)
        tip += '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>';
      tip += '</table>';
    }
    return tip;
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

  function singleSize(el) {
    // Mirrors buffer.html detail resize: available height clamped 200-350px.
    if (typeof window === 'undefined' || !window.jQuery) return null;
    const $ = window.jQuery;
    const h = $(window).height();
    let available = h - $(el).offset().top - crossIdx.length * 21 - 145;
    if (available > 350) available = 350;
    else if (available < 200) available = 200;
    return { width: $(window).width() - 60, height: available };
  }

  return {
    init,
    setMode,
    crosses,
    mount,
    update,
    destroy,
    singleSize,
    id_by_field,
    field_by_id,
  };
}

provide(PivotRendererKey, createBufferRenderer);
</script>
