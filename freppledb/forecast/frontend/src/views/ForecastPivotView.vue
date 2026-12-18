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
    Forecast pivot screens: /forecast/, /forecast/:name/.
    Owned by the forecast app: the D3 renderer is imported here, so the
    route table only names this view. Only the help url is static on both
    routes; the title and post title stay on backend meta because the
    detail route overrides them dynamically ("Forecast <name>", "plan").
    NOTE: pivot-report-view does not forward title/postTitle/helpUrl props
    yet (unlike grid-report-view) — the help-url below is inert until the
    wrapper gets the same defineProps + forwarding treatment.
    UI customization uses slots
    (e.g. <template #toolicons-extra>), exactly like Django blocks.
  -->
  <pivot-report-view
    help-url="user-interface/plan-analysis/forecast-report.html"
  >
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

function createForecastRenderer({
  prefix = '',
  store = null,
  extra = {},
  mode = 'table',
  d3: injectedD3 = null,
  graph: injectedGraph = null,
} = {}) {
  let timebuckets = [];
  const pivot = createPivotState(mode);
  let cross = [];
  let crossIdx = [];
  let currency = ['', ''];

  const serviceUrl =
    extra && extra.proxied
      ? `/svc/${(store && store.database) || 'default'}/`
      : `${location.protocol}//${extra.port}/`;
  const serviceToken = extra.token || '';

  function init(crossArg, crossIdxArg, buckets) {
    cross = crossArg || [];
    crossIdx = crossIdxArg || [];
    timebuckets = buckets || [];
    try {
      currency = extra.currency ? JSON.parse(extra.currency) : ['', ''];
    } catch {
      currency = ['', ''];
    }
    window.currency = currency;
  }

  /* -------- editing helpers (installed as globals) -------- */

  function assureVisible() {
    const $ = window.jQuery;
    const ev = window.event;
    if (!ev || !ev.target) return;
    const left_of_cell = $(ev.target).offset().left;
    const min_visible =
      $('#grid_frozen').offset().left + $('#grid_frozen').width();
    const max_visible = $('#gbox_grid').offset().left + $('#gbox_grid').width();
    if (
      left_of_cell < min_visible ||
      left_of_cell + $(ev.target).width() > max_visible
    ) {
      const scr = $('.ui-jqgrid-bdiv');
      scr.scrollLeft(scr.scrollLeft() + left_of_cell - min_visible - 3);
    }
  }

  function getDirtyData() {
    const $ = window.jQuery;
    const changes = [];
    $('.dirty-cell').each(function () {
      const curCol = window.jQuery.jgrid.getCellIndex($(this).closest('td,th'));
      const curRow = $(this).closest('tr').attr('id');
      const curRowData = $('#grid').jqGrid('getRowData', curRow);
      const colmodel = $('#grid').jqGrid('getGridParam', 'colModel')[curCol];
      const measure = $(this).attr('data-measure');
      const tabindex = $(this).attr('tabindex');
      changes.push({
        id: curRow,
        item: curRowData.item,
        location: curRowData.location,
        customer: curRowData.customer,
        startdate: colmodel.startdate,
        enddate: colmodel.enddate,
        [measure]: $(this).val()
          ? $(this).val()
          : cross[crossIdx[tabindex]].defaultvalue,
      });
    });
    return changes;
  }

  function onChange(event) {
    const $ = window.jQuery;
    $(event.target).addClass('dirty-cell');
    window.upload.select();
  }

  function saveData(rows, ok_callback) {
    const $ = window.jQuery;
    $.ajax({
      url: serviceUrl + 'forecast/detail/',
      data: JSON.stringify(rows),
      type: 'POST',
      headers: { Authorization: 'Bearer ' + serviceToken },
      contentType: 'application/json',
      success: function () {
        window.upload.undo();
        $('#save i').addClass('hidden');
        $('.ng-dirty').removeClass('ng-dirty');
        if (typeof ok_callback !== 'undefined') ok_callback();
      },
      error: window.ajaxerror,
    });
  }

  /* -------- cell formatter -------- */

  function crosses(cellvalue, options, rowdata) {
    let result = '';
    for (const i in crossIdx) {
      const meta = cross[crossIdx[i]];
      // Case 1: editable cell
      if (
        (cellvalue[0] == 1 && meta.mode_past == 'edit') ||
        (cellvalue[1] == 1 && meta.mode_future == 'edit')
      ) {
        result +=
          '<input type="number" class="w-100 smallpadding" data-measure="' +
          meta.key +
          '" value="' +
          (cellvalue[crossIdx[i]] === null ? '' : cellvalue[crossIdx[i]]) +
          '" tabindex="' +
          i +
          '" oninput="onChange(event)" onclick="$(this).select();" onfocus="assureVisible()"/><br>';
      }
      // Case 2: view-only cell
      else if (
        (cellvalue[0] == 1 && meta.mode_past == 'view') ||
        (cellvalue[1] == 1 && meta.mode_future == 'view')
      ) {
        const backlog =
          meta.key.includes('backlog') &&
          cellvalue[crossIdx[i]] !== null &&
          cellvalue[crossIdx[i]] > 0.0;
        if (backlog) result += "<span class='red'>";
        if (meta.formatter == 'currency')
          result += currency[0] + fmt(cellvalue[crossIdx[i]], 2) + currency[1];
        else result += fmt(cellvalue[crossIdx[i]]);
        if (backlog) result += '</span>';

        switch (meta.key) {
          case 'orderstotal':
          case 'orderstotalvalue':
            if (cellvalue[crossIdx[i]] != 0.0)
              result +=
                '<a href="' +
                `${prefix}/forecast/demand/?noautofilter` +
                '&item__name__ico=' +
                esc(rowdata.item) +
                '&location__name__ico=' +
                esc(rowdata.location) +
                '&customer__name__ico=' +
                esc(rowdata.customer) +
                '&o=5a&due__gte=' +
                options.colModel.startdate +
                '&due__lt=' +
                options.colModel.enddate +
                '">&nbsp;<span class="fa fa-caret-right"></span></a>';
            if (cellvalue[2])
              result +=
                '&nbsp;<span class="fa fa-warning text-danger" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="' +
                ttt('Demand outlier') +
                '"></span>';
            break;
          case 'ordersopen':
          case 'ordersopenvalue':
            if (cellvalue[crossIdx[i]] != 0.0)
              result +=
                '<a href="' +
                `${prefix}/forecast/demand/?noautofilter` +
                '&item__name__ico=' +
                esc(rowdata.item) +
                '&location__name__ico=' +
                esc(rowdata.location) +
                '&customer__name__ico=' +
                esc(rowdata.customer) +
                '&o=5a&due__gte=' +
                options.colModel.startdate +
                '&due__lt=' +
                options.colModel.enddate +
                '&status=open" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>';
            break;
          case 'ordersplanned':
          case 'ordersplannedvalue':
            if (cellvalue[1] === 1 && cellvalue[crossIdx[i]] != 0.0)
              result +=
                '<a href="' +
                `${prefix}/data/input/deliveryorder/?noautofilter` +
                '&item=' +
                esc(rowdata.item) +
                '&location=' +
                esc(rowdata.location) +
                '&cust=' +
                esc(rowdata.customer) +
                '&o=5a&enddate__gte=' +
                options.colModel.startdate +
                '&enddate__lt=' +
                options.colModel.enddate +
                '&orders=True" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>';
            break;
          case 'forecastplanned':
          case 'forecastplannedvalue':
            if (
              cellvalue[1] === 1 &&
              cellvalue[crossIdx[i]] != 0.0 &&
              rowdata.hasForecastRecord == 'True'
            )
              result +=
                '<a href="' +
                `${prefix}/demandpegging/forecast/` +
                esc(rowdata.forecast) +
                '/?noautofilter&startdate=' +
                options.colModel.startdate +
                '&enddate=' +
                options.colModel.enddate +
                '" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>';
            break;
        }
        if (meta.editable)
          result +=
            '<input type="number" style="width: 0; padding-left: 0 !important; padding-right: 0 !important;" class="invisible border-start-0 border-end-0 smallpadding"/>';
        result += '<br>';
      }
      // Case 3: hidden cell
      else {
        if (meta.editable)
          result +=
            '<input type="number" style="width: 0" class="invisible smallpadding"></input><br>';
        else result += '<span class="invisible">-</span><br>';
      }
    }
    return result;
  }

  /* -------- graph -------- */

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
      ? { top: 0, right: 100, bottom: 30, left: 70 }
      : { top: 0, right: 0, bottom: 0, left: 70 };
    const measured = single
      ? measureSingle(singleEl, '#graph', '#graph')
      : { width: measureWidth(root, '#grid_graph'), height: 80 };
    const width = measured.width - margin.left - margin.right;
    const height = measured.height - margin.top - margin.bottom;

    const fields = {};
    for (const i of crossIdx) fields[cross[i].key] = 0;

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
    // Mirrors forecast.html {% if mode == "graph" %}: header only in graph mode.
    if (pivot.currentMode === 'graph' && graph && graph.header)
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
      const min_y = 0;
      const data = [];
      for (const bckt in timebuckets) {
        const tmp = jsondata.rows[index][timebuckets[bckt].name];
        const tmpdict = {
          forecast: jsondata.rows[index].forecast,
          bucket: bckt,
        };
        for (const i in cross) tmpdict[cross[i].key] = tmp[i];
        data.push(tmpdict);
        if (
          tmpdict.forecastoverride > max_y &&
          ('forecastoverride' in fields || 'forecastoverridevalue' in fields)
        )
          max_y = tmpdict.forecastoverride;
        if (
          tmpdict.forecasttotal > max_y &&
          ('forecasttotal' in fields || 'forecasttotalvalue' in fields)
        )
          max_y = tmpdict.forecasttotal;
        if (
          tmpdict.orderstotal > max_y &&
          ('orderstotal' in fields || 'orderstotalvalue' in fields)
        )
          max_y = tmpdict.orderstotal;
        if (
          tmpdict.ordersplanned + tmpdict.forecastplanned > max_y &&
          ('ordersplanned' in fields || 'ordersplannedvalue' in fields) &&
          ('forecastplanned' in fields || 'forecastplannedvalue' in fields)
        )
          max_y = tmpdict.ordersplanned + tmpdict.forecastplanned;
        else if (
          tmpdict.ordersplanned > max_y &&
          ('ordersplanned' in fields || 'ordersplannedvalue' in fields)
        )
          max_y = tmpdict.ordersplanned;
        else if (
          tmpdict.forecastplanned > max_y &&
          ('forecastplanned' in fields || 'forecastplannedvalue' in fields)
        )
          max_y = tmpdict.forecastplanned;
        if (
          tmpdict.backlog > max_y &&
          ('backlog' in fields || 'backlogvalue' in fields)
        )
          max_y = tmpdict.backlog;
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
          if (
            d.ordersopen > 0 &&
            ('ordersopen' in fields || 'ordersopenvalue' in fields)
          )
            bucket
              .append('rect')
              .attr('width', x_width / 2)
              .attr('height', y_zero - y(d.ordersopen))
              .attr('x', x_width / 2)
              .attr('y', y(d.ordersopen))
              .style('fill', 'var(--frepple-color-orders-open, #2B95EC)');
          if (
            d.ordersplanned > 0 &&
            ('ordersplanned' in fields || 'ordersplannedvalue' in fields)
          )
            bucket
              .append('rect')
              .attr('width', x_width / 2)
              .attr('y', y(d.ordersplanned))
              .attr('height', y_zero - y(d.ordersplanned))
              .style('fill', 'var(--frepple-color-orders-planned, #7B5E08)');
          if (
            d.forecastplanned > 0 &&
            ('forecastplanned' in fields || 'forecastplannedvalue' in fields)
          )
            bucket
              .append('rect')
              .attr('width', x_width / 2)
              .attr('y', y(d.forecastplanned + d.ordersplanned))
              .attr(
                'height',
                y(d.ordersplanned) - y(d.forecastplanned + d.ordersplanned),
              )
              .style('fill', 'var(--frepple-color-forecast-planned, #F6BD0F)');

          bucket
            .append('rect')
            .attr('height', height)
            .attr('width', x_width)
            .attr('fill-opacity', 0)
            .on('click', function () {
              if (d3.event.defaultPrevented || d.orderstotal === 0) return;
              d3.select('#tooltip').style('display', 'none');
              window.location =
                `${prefix}/forecast/demand/?noautofilter` +
                '&item__name__ico=' +
                esc(jsondata.rows[index].item) +
                '&location__name__ico=' +
                esc(jsondata.rows[index].location) +
                '&customer__name__ico=' +
                esc(jsondata.rows[index].customer) +
                '&o=5a&due__gte=' +
                timebuckets[d.bucket].startdate +
                '&o=5a&due__lt=' +
                timebuckets[d.bucket].enddate;
              d3.event.stopPropagation();
            })
            .on('mouseenter', function () {
              let result =
                '<div style="text-align:center; font-weight:bold">' +
                timebuckets[d.bucket].name +
                '</div><table>';
              for (const c of crossIdx) {
                const meta = cross[c];
                if (
                  (d.future == 1 && meta.mode_future != 'hide') ||
                  (d.past == 1 && meta.mode_past != 'hide')
                ) {
                  if (meta.formatter == 'currency')
                    result +=
                      '<tr><td>' +
                      meta.name +
                      '</td><td style="text-align:right">' +
                      currency[0] +
                      fmt(d[meta.key], 2) +
                      currency[1] +
                      '</td></tr>';
                  else
                    result +=
                      '<tr><td>' +
                      meta.name +
                      '</td><td style="text-align:right">' +
                      fmt(d[meta.key]) +
                      '</td></tr>';
                }
              }
              result += '</table>';
              graph && graph.showTooltip(result, d3.event);
            })
            .on('mouseleave', () => graph && graph.hideTooltip(d3.event))
            .on('mousemove', () => graph && graph.moveTooltip(d3.event));
        });

      const line = (key, field, color) => {
        const l = d3.svg
          .line()
          .x((dd) => x(timebuckets[dd.bucket].name) + x_width / 2)
          .y((dd) => y(field(dd)));
        svg
          .append('svg:path')
          .attr('class', 'graphline')
          .attr('stroke', color)
          .attr('d', l(data));
      };
      if ('orderstotal' in fields || 'orderstotalvalue' in fields)
        line(
          'orderstotal',
          (dd) => dd.orderstotal,
          'var(--frepple-color-orders-total, #8BBA00)',
        );
      if (
        'forecasttotal' in fields ||
        'forecasttotalvalue' in fields ||
        'forecastoverride' in fields ||
        'forecastoverridevalue' in fields
      ) {
        line(
          'forecasttotal',
          (dd) => (dd.future == 1 ? dd.forecasttotal : 0),
          'var(--frepple-color-forecast, #FF0000)',
        );
        line(
          'forecasttotal',
          (dd) => (dd.future != 1 ? dd.forecasttotal : 0),
          'var(--frepple-color-forecast-past, #FF7B00)',
        );
      }
      if ('backlog' in fields || 'backlogvalue' in fields)
        line('backlog', (dd) => dd.backlog, '#090808');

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
            cap(ttt('open orders')),
            'var(--frepple-color-orders-open, #2B95EC)',
            'ordersopen',
          ],
          [
            cap(ttt('total orders')),
            'var(--frepple-color-orders-total, #8BBA00)',
            'orderstotal',
          ],
          [
            cap(ttt('forecast total')),
            'var(--frepple-color-forecast, #FF0000)',
            'forecasttotal',
          ],
          [
            cap(ttt('planned orders')),
            'var(--frepple-color-orders-planned, #7B5E08)',
            'ordersplanned',
          ],
          [
            cap(ttt('planned net forecast')),
            'var(--frepple-color-forecast-planned, #F6BD0F)',
            'forecastplanned',
          ],
          [
            cap(ttt('past forecast')),
            'var(--frepple-color-forecast-past, #FF7B00)',
            'forecasttotal',
          ],
          [
            cap(ttt('backlog')),
            'var(--frepple-color-backlog, #090808)',
            'backlog',
          ],
        ];
        let visible = 0;
        for (const c of codes) {
          if (!(c[2] in fields) && !(c[2] + 'value' in fields)) continue;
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

  function singleSize() {
    // Mirrors forecast.html detail resize: width-55, h>800||h<580 ? 280 : h-520.
    if (typeof window === 'undefined' || !window.jQuery) return null;
    const h = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 55,
      height: h > 800 || h < 580 ? 280 : h - 520,
    };
  }

  return {
    init,
    setMode,
    crosses,
    mount,
    update,
    destroy,
    singleSize,
    installGlobals() {
      window.assureVisible = assureVisible;
      window.getDirtyData = getDirtyData;
      window.onChange = onChange;
      window.saveData = saveData;
    },
  };
}

provide(PivotRendererKey, createForecastRenderer);
</script>
