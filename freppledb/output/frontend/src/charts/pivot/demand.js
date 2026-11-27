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
  resolveSingleElement,
  resolveTargets,
  measureSingle,
  measureWidth,
} from "@spa/d3/scoped.js";
import {
  cap,
  fmt,
  esc,
  createPivotState,
  pivotMount,
  pivotUpdate,
  pivotDestroy,
  pivotSetMode,
} from "@spa/charts/pivot/shared.js";
import { standardSingleSize } from "./helpers.js";
/*
 * Demand pivot renderer (no forecast).
 * Port of freppledb/output/templates/output/demand.html.
 * Cross index order: 0 demand, 1 supply, 2 backlog, 3 reasons.
 */
export function createDemandRenderer({
  prefix = "",
  t = (s) => s,
  mode = "table",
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
    let result = "";
    for (const i in crossIdx) {
      switch (crossIdx[i]) {
        case 0:
          if (cellvalue[crossIdx[i]] != 0.0) {
            result +=
              fmt(cellvalue[crossIdx[i]]) +
              '<a href="' +
              `${prefix}/data/input/demand/?noautofilter` +
              "&due__gte=" +
              options.colModel.startdate +
              "&due__lt=" +
              options.colModel.enddate +
              "&item__name__ico=" +
              esc(rowdata.item) +
              "&status__in=" +
              esc("quote,open") +
              '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
          } else result += "0<br>";
          break;
        case 2:
          if (cellvalue[crossIdx[i]] != 0.0) {
            result +=
              fmt(cellvalue[crossIdx[i]]) +
              '<a href="' +
              `${prefix}/data/input/demand/?noautofilter` +
              "&deliverydate__gte=" +
              options.colModel.enddate +
              "&due__lt=" +
              options.colModel.enddate +
              "&item__name__ico=" +
              esc(rowdata.item) +
              "&status__in=" +
              esc("quote,open") +
              '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
          } else result += "0<br>";
          break;
        default:
          result += fmt(cellvalue[crossIdx[i]]) + "<br>";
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
    $("#curerror").html("");
    const singleEl = resolveSingleElement(root);
    const single = !!singleEl;
    const margin = single
      ? { top: 0, right: 100, bottom: 30, left: 50 }
      : { top: 0, right: 0, bottom: 0, left: 50 };
    const measured = single
      ? measureSingle(singleEl, "#graph", "#graph")
      : { width: measureWidth(root, "#grid_graph"), height: 80 };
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
    if (!single && pivot.currentMode === "graph" && graph && graph.header)
      graph.header(margin.left, x);
    const y = d3.scale.linear().rangeRound([height, 0]);

    const targets = resolveTargets({ hostEl: root, singleEl, single });
    targets.forEach((target, index) => {
      $(target).html("");
      const svg = d3
        .select(target)
        .append("svg")
        .attr("class", "graphcell")
        .attr("width", width + margin.left + margin.right)
        .attr("height", height + margin.top + margin.bottom)
        .append("g")
        .attr("transform", "translate(" + margin.left + "," + margin.top + ")");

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
        .selectAll("g")
        .data(data)
        .enter()
        .append("g")
        .attr(
          "transform",
          (d) => "translate(" + x(timebuckets[d.bucket].name) + ",0)",
        )
        .each(function (d) {
          const bucket = d3.select(this);
          if (d.demand > 0 && 0 in fields)
            bucket
              .append("rect")
              .attr("width", x_width / 2)
              .attr("height", y_zero - y(d.demand))
              .attr("x", x_width / 2)
              .attr("y", y(d.demand))
              .style("fill", "var(--frepple-color-consumed, #F6BD0F)");
          if (d.supply > 0 && 1 in fields)
            bucket
              .append("rect")
              .attr("width", x_width / 2)
              .attr("height", y_zero - y(d.supply))
              .attr("y", y(d.supply))
              .style("fill", "var(--frepple-color-produced, #2B95EC)");
          bucket
            .append("rect")
            .attr("height", height)
            .attr("width", x_width)
            .attr("fill-opacity", 0)
            .on("click", function (dd) {
              if (
                d3.event.defaultPrevented ||
                (dd.demand == 0 && dd.backlog == 0)
              )
                return;
              d3.select("#tooltip").style("display", "none");
              window.location =
                `${prefix}/data/input/demand/?noautofilter&deliverydate__gte=${timebuckets[dd.bucket].startdate}` +
                `&due__lt=${timebuckets[dd.bucket].enddate}&item__name=${esc(dd.item)}&status__in=open,quote`;
              d3.event.stopPropagation();
            })
            .on("mouseenter", function (dd) {
              let txt =
                '<div style="text-align:center; font-weight:bold">' +
                timebuckets[dd.bucket].name +
                "</div>" +
                "<table><tr><td>" +
                cap(t("sales orders")) +
                '</td><td style="text-align:center">' +
                fmt(dd.demand) +
                "</td></tr><tr><td>" +
                cap(t("supply")) +
                '</td><td style="text-align:center">' +
                fmt(dd.supply) +
                "</td></tr><tr><td>" +
                cap(t("backlog")) +
                '</td><td style="text-align:center">' +
                fmt(dd.backlog) +
                "</td></tr></table>";
              if (dd.reasons) {
                txt +=
                  '<div style="text-align:center; font-weight:bold">' +
                  cap(t("constraints")) +
                  '</div><table style="white-space:nowrap">';
                for (const r of dd.reasons)
                  txt += "<tr><td>" + r[0] + "</td><td>" + r[1] + "</td></tr>";
                txt += "</table>";
              }
              graph && graph.showTooltip(txt);
            })
            .on("mouseleave", () => graph && graph.hideTooltip())
            .on("mousemove", () => graph && graph.moveTooltip());
        });

      if (2 in fields) {
        const line = d3.svg
          .line()
          .x((dd) => x(timebuckets[dd.bucket].name) + x_width / 2)
          .y((dd) => y(dd.backlog));
        svg
          .append("svg:path")
          .attr("class", "graphline")
          .attr("stroke", "var(--frepple-color-backlog, #000000)")
          .attr("d", line(data));
      }

      const yAxis = d3.svg
        .axis()
        .scale(y)
        .orient("left")
        .tickFormat(d3.format("s"));
      if (!single && graph && graph.miniAxis) {
        svg
          .append("g")
          .attr("class", "miniaxis")
          .call(graph.miniAxis.bind(yAxis));
      } else {
        svg.append("g").attr("class", "y axis").call(yAxis);
        const nth =
          Math.ceil((timebuckets.length / width) * bucketnamelength * 10) || 1;
        const myticks = [];
        for (const i in timebuckets)
          if (i % nth === 0) myticks.push(timebuckets[i].name);
        const xAxis = d3.svg
          .axis()
          .scale(x)
          .tickValues(myticks)
          .orient("bottom");
        svg
          .append("g")
          .attr("class", "x axis")
          .attr("transform", "translate(0," + height + ")")
          .call(xAxis);

        const legend = svg.append("g");
        const codes = [
          [1, cap(t("sales orders")), "var(--frepple-color-consumed, #F6BD0F)"],
          [2, cap(t("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [3, cap(t("backlog")), "var(--frepple-color-backlog, #000000)"],
        ];
        let visible = 0;
        for (const c of codes) {
          if (!(c[0] in fields)) continue;
          legend
            .append("rect")
            .attr("x", width + 82)
            .attr("width", 18)
            .attr("height", 18)
            .style("fill", c[2])
            .attr("transform", "translate(0," + (visible * 20 + 10) + ")");
          legend
            .append("text")
            .attr("x", width + 76)
            .attr("y", 9)
            .attr("dy", ".35em")
            .style("text-anchor", "end")
            .text(c[1])
            .attr("transform", "translate(0," + (visible * 20 + 10) + ")");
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
