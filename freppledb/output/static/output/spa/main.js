import { provide as ht, openBlock as yt, createBlock as bt, unref as mt, withCtx as at, renderSlot as it, normalizeProps as st, guardReactiveProps as lt } from "vue";
import { PivotRendererKey as St, PivotReportView as qt, FormatterCreatorKey as Vt, GridReportView as Nt, TreeCreatorKey as Wt, t as ft } from "@spa";
function Dt(u) {
  if (u)
    try {
      if (typeof u.matches == "function" && u.matches("#graph,[data-d3-single]"))
        return u;
      if (typeof u.querySelector == "function") {
        const y = u.querySelector("#graph,[data-d3-single]");
        if (y) return y;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function Ut() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function Ft(u, y, $) {
  const f = Ut();
  let c = 0, w = 0;
  if (u && (c = u.clientWidth || 0, w = u.clientHeight || 0), (!c || !w) && f)
    try {
      !c && y && (c = f(y).width() || 0), !w && $ && (w = f($).height() || 0);
    } catch {
    }
  return { width: c, height: w };
}
function xt(u, y) {
  if (u && typeof u.querySelector == "function") {
    const f = u.querySelector(y);
    if (f && f.clientWidth) return f.clientWidth;
    if (u.clientWidth) return u.clientWidth;
  }
  const $ = Ut();
  if ($)
    try {
      const f = $(y).width();
      if (f) return f;
    } catch {
    }
  return 0;
}
function Pt({ hostEl: u, singleEl: y, single: $ }) {
  if ($) return y ? [y] : [];
  const f = Ut(), c = u || (typeof document < "u" ? document : null);
  if (f && c)
    try {
      if (c === document) return f("#grid").find(".graph").toArray();
      const w = f(c).find(".graph").toArray();
      if (w.length) return w;
    } catch {
    }
  return c && typeof c.querySelectorAll == "function" ? Array.from(c.querySelectorAll(".graph")) : [];
}
function Gt(u) {
  const y = u || (typeof document < "u" ? document : null);
  if (!(!y || typeof y.querySelectorAll != "function"))
    try {
      y.querySelectorAll("svg").forEach(($) => $.remove());
    } catch {
    }
}
const S = (u) => u && u.charAt(0).toUpperCase() + u.slice(1), P = (u, y) => window.grid.formatNumber(u, y), W = (u) => window.admin_escape(u);
function $t(u = "table") {
  return { mountRoot: null, currentMode: u || "table" };
}
function kt(u, y, $, f) {
  u.mountRoot = y || null, $ && f($, y);
}
function Ot(u, y, $) {
  y && $(y, u.mountRoot);
}
function Mt(u, y) {
  try {
    Gt(y || u.mountRoot);
  } catch {
  }
  u.mountRoot = null;
}
function Rt(u, y) {
  u.currentMode = y || "table";
}
function gt(u) {
  return `&nbsp;<a href="${u}"><span class="context cross fa fa-caret-right"></span></a>`;
}
function At({
  high: u = 800,
  low: y = 550,
  tall: $ = 360,
  short: f = 450
} = {}) {
  return function() {
    if (typeof window > "u" || !window.jQuery) return null;
    const w = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 60,
      height: w > u || w < y ? $ : w - f
    };
  };
}
const Lt = {
  __name: "BufferReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(u) {
    const y = {
      inventory: "var(--frepple-color-inventory, #8BBA00)",
      safetystock: "var(--frepple-color-safetystock, #FF0000)",
      consumed: "var(--frepple-color-consumed, #F6BD0F)",
      consumedConfirmed: "var(--frepple-color-consumed-confirmed, #7B5E08)",
      produced: "var(--frepple-color-produced, #2B95EC)",
      producedConfirmed: "var(--frepple-color-produced-confirmed, #113C5E)",
      backlog: "var(--frepple-color-backlog, #000000)"
    };
    function $({
      prefix: f = "",
      t: c = (s) => s,
      mode: w = "table",
      d3: X = null,
      graph: N = null
    } = {}) {
      const s = {}, o = {};
      let m = [];
      const p = $t(w);
      let R = [], z = [];
      function G(e, n, _) {
        R = e || [], z = n || [], m = _ || [];
        for (const a in s) delete s[a];
        for (const a in o) delete o[a];
        for (let a = 0; a < R.length; a++)
          s[a] = R[a].key, o[R[a].key] = a;
      }
      function L(e, n, _) {
        return `${f}/data/input/operationplanmaterial/buffer/${W(e.buffer)}/?flowdate__gte=${n.colModel.startdate}&flowdate__lt=${n.colModel.enddate}` + (_ ? `&${_}` : "") + "&noautofilter";
      }
      function rt(e) {
        return e.batch === void 0 || e.batch === "" ? "" : "&batch=" + W(e.batch);
      }
      const pt = {
        consumed: "quantity__lt=0",
        consumed_confirmed: "quantity__lt=0&operationplan__status__in=confirmed,approved,completed",
        consumed_proposed: "quantity__lt=0&operationplan__status=proposed",
        consumedMO: "quantity__lt=0&operationplan__type__in=MO,WO",
        consumedMO_confirmed: "quantity__lt=0&operationplan__status__in=confirmed,approved,completed&operationplan__type__in=MO,WO",
        consumedMO_proposed: "quantity__lt=0&operationplan__status=proposed&operationplan__type__in=MO,WO",
        consumedDO: "quantity__lt=0&operationplan__type=DO",
        consumedDO_confirmed: "quantity__lt=0&operationplan__status__in=confirmed,approved,completed&operationplan__type=DO",
        consumedDO_proposed: "quantity__lt=0&operationplan__status=proposed&operationplan__type=DO",
        produced: "quantity__gte=0",
        produced_confirmed: "quantity__gte=0&operationplan__status__in=confirmed,approved,completed",
        produced_proposed: "quantity__gte=0&operationplan__status=proposed",
        producedMO: "quantity__gte=0&noautofilter&operationplan__type__in=MO,WO",
        producedMO_confirmed: "quantity__gte=0&operationplan__status__in=confirmed,approved,completed&noautofilter&operationplan__type__in=MO,WO",
        producedMO_proposed: "quantity__gte=0&operationplan__status=proposed&noautofilter&operationplan__type__in=MO,WO",
        producedDO: "quantity__gte=0&noautofilter&operationplan__type=DO",
        producedDO_confirmed: "quantity__gte=0&operationplan__status__in=confirmed,approved,completed&noautofilter&operationplan__type=DO",
        producedDO_proposed: "quantity__gte=0&operationplan__status=proposed&noautofilter&operationplan__type=DO",
        producedPO: "quantity__gte=0&noautofilter&operationplan__type=PO",
        producedPO_confirmed: "quantity__gte=0&noautofilter&operationplan__type=PO&operationplan__status__in=confirmed,approved,completed",
        producedPO_proposed: "quantity__gte=0&noautofilter&operationplan__type=PO&operationplan__status=proposed"
      };
      function H(e, n, _) {
        if (e === "consumedSO" || e === "consumedFcst") {
          const a = e === "consumedSO";
          return `${f}/data/input/deliveryorder/consumed/${W(n.item)}/${W(n.location)}/${_.colModel.startdate}/${_.colModel.enddate}/?noautofilter${rt(n)}&orders=${a ? "True" : "False"}`;
        }
        if (e.startsWith("work_in_progress_mo")) {
          let a = "";
          return e === "work_in_progress_mo_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed&noautofilter" : e === "work_in_progress_mo_proposed" && (a = "&operationplan__status=proposed&noautofilter"), `${f}/data/input/manufacturingorder/operationplanmaterial/${W(n.item)}/${W(n.location)}/${_.colModel.enddate}/?noautofilter${rt(n)}${a}`;
        }
        if (e.startsWith("on_order_po") || e === "proposed_ordering") {
          if (e === "proposed_ordering")
            return `${f}/data/input/purchaseorder/?noautofilter&item=${W(n.item)}&location=${W(n.location)}&startdate__lt=${_.colModel.enddate}&startdate__gte=${_.colModel.startdate}&status=proposed${rt(n)}`;
          let a = "";
          return e === "on_order_po_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed" : e === "on_order_po_proposed" && (a = "&operationplan__status=proposed"), `${f}/data/input/purchaseorder/operationplanmaterial/${W(n.item)}/${W(n.location)}/${_.colModel.enddate}/?noautofilter${rt(n)}${a}`;
        }
        if (e.startsWith("in_transit_do")) {
          let a = "";
          return e === "in_transit_do_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed" : e === "in_transit_do_proposed" && (a = "&operationplan__status=proposed"), `${f}/data/input/distributionorder/operationplanmaterial/${W(n.item)}/${W(n.location)}/${_.colModel.enddate}/?noautofilter${rt(n)}${a}`;
        }
        if (e === "open_orders" || e === "total_demand") {
          const a = e === "open_orders" ? "due__" : "demand__due__", B = _.colModel.startdate;
          return `${f}/data/input/demand/?noautofilter&item=${W(n.item)}&location=${W(n.location)}&${a}gte=${B}&${a}${_.colModel.enddate ? "lt" : "lte"}=${_.colModel.enddate}${rt(n)}`;
        }
        if (e === "net_forecast")
          return `${f}/forecast/?noautofilter&item=${W(n.item)}&location=${W(n.location)}`;
        if (e === "order_backlog" || e === "forecast_backlog" || e === "total_backlog") {
          const a = e === "forecast_backlog" ? "orders=False&" : "";
          return `${f}/data/input/deliveryorder/?noautofilter&item=${W(n.item)}&location=${W(n.location)}&${a}duedate__lt=${_.colModel.enddate}&enddate__gte=${_.colModel.enddate}${rt(n)}`;
        }
        return pt[e] ? L(n, _, pt[e]) : null;
      }
      function Y(e, n, _) {
        const a = e[o.startoh], B = e[o.safetystock];
        let A;
        a < 0 && !n.colModel.history ? A = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">' : a >= B || B === 0 || n.colModel.history ? A = "<div>" : A = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' + Math.round(a / B * 165) + ",0,0.2) 40%, rgba(255," + Math.round(a / B * 165) + ',0,0.2) 60%, white 100%)">';
        for (const I in z) {
          const F = s[z[I]];
          switch (F) {
            case "startohdoc":
              n.colModel.history || (A += e[z[I]]), A += "<br>";
              break;
            case "startoh":
              e[z[I]] !== null && (a < 0 || !(a >= B || B === 0) ? A += '<span style="color: red; font-weight: bold">' + P(e[z[I]]) + "</span>" : A += P(e[z[I]])), A += "<br>";
              break;
            case "safetystock":
              e[z[I]] !== null && (A += P(e[z[I]])), A += "<br>";
              break;
            case "color":
              n.colModel.history ? A += "<br>" : e[o.color] !== 0 ? A += P(
                _.is_ip_buffer === "True" ? e[o.color] : Math.abs(e[o.color])
              ) + (_.is_ip_buffer === "True" ? " %" : " days " + (e[o.color] < 0 ? "early" : "late")) + "<br>" : A += "0" + (_.is_ip_buffer === "True" ? " %" : "") + "<br>";
              break;
            default: {
              const j = R[z[I]];
              if (n.colModel.history) {
                A += "<br>";
                break;
              }
              if (j && j.hidden) {
                A += "<br>";
                break;
              }
              const h = e[o[F]];
              if (h !== 0 && h !== null && h !== void 0) {
                const nt = H(F, _, n);
                A += P(h) + (nt ? gt(nt) : "") + "<br>";
              } else A += "0<br>";
            }
          }
        }
        return A += "</div>", A;
      }
      function ct(e, n = null) {
        n && (p.mountRoot = n);
        const _ = n || p.mountRoot, a = X;
        if (!a) return;
        const B = N;
        window.jQuery("#curerror").html("");
        const A = Dt(_), I = !!A, F = I ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, j = I ? A : null, h = I ? Ft(A, "#graph", "#graph") : { width: xt(_, "#grid_graph"), height: 80 }, nt = Math.max(h.width - F.left - F.right, 0), C = h.height - F.top - F.bottom, Z = /* @__PURE__ */ new Set();
        for (const t of z) Z.add(R[t].key);
        const K = [];
        let D = 0;
        for (const t in m)
          K.push(m[t].name), D = Math.max(m[t].name.length, D);
        const tt = a.scale.ordinal().domain(K).rangeRoundBands([0, nt], 0), k = tt.rangeBand();
        !I && p.currentMode === "graph" && B && B.header && B.header(F.left, tt);
        const O = a.scale.linear().rangeRound([C, 0]);
        (I ? [j] : Pt({ hostEl: _, singleEl: A, single: I })).forEach((t, i) => {
          window.jQuery(t).html("");
          const g = a.select(t).append("svg").attr("class", "graphcell").attr("width", nt + F.left + F.right).attr("height", C + F.top + F.bottom).append("g").attr("transform", "translate(" + F.left + "," + F.top + ")");
          let M = 0, E = 0;
          const U = [];
          for (const ot in m) {
            const Q = e.rows[i][m[ot].name];
            U.push({
              buffer: e.rows[i].buffer,
              bucket: ot,
              startinv: Q[o.startoh],
              startohdoc: Q[o.startohdoc],
              safetystock: Q[o.safetystock],
              consumed: Q[o.consumed],
              consumed_proposed: Q[o.consumed_proposed],
              consumed_confirmed: Q[o.consumed_confirmed],
              consumedMO: Q[o.consumedMO],
              consumedDO: Q[o.consumedDO],
              consumedMO_confirmed: Q[o.consumedMO_confirmed],
              consumedMO_proposed: Q[o.consumedMO_proposed],
              consumedDO_confirmed: Q[o.consumedDO_confirmed],
              consumedDO_proposed: Q[o.consumedDO_proposed],
              consumedSO: Q[o.consumedSO],
              consumedFcst: Q[o.consumedFcst],
              produced: Q[o.produced],
              produced_confirmed: Q[o.produced_confirmed],
              produced_proposed: Q[o.produced_proposed],
              producedMO: Q[o.producedMO],
              producedDO: Q[o.producedDO],
              producedPO: Q[o.producedPO],
              producedMO_proposed: Q[o.producedMO_proposed],
              producedDO_proposed: Q[o.producedDO_proposed],
              producedPO_proposed: Q[o.producedPO_proposed],
              producedMO_confirmed: Q[o.producedMO_confirmed],
              producedDO_confirmed: Q[o.producedDO_confirmed],
              producedPO_confirmed: Q[o.producedPO_confirmed],
              endinv: Q[o.endoh],
              total_in_progress: Q[o.total_in_progress],
              work_in_progress_mo: Q[o.work_in_progress_mo],
              on_order_po: Q[o.on_order_po],
              in_transit_do: Q[o.in_transit_do],
              total_demand: Q[o.total_demand],
              total_backlog: Q[o.total_backlog],
              reasons: Q[o.reasons]
            });
            for (const J of z) {
              const dt = s[J];
              if (dt === "startoh" || dt === "safetystock" || dt === "consumed" || dt === "produced" || dt === "endoh" || dt === "total_backlog") {
                const _t = Q[J];
                _t < E && (E = _t), _t > M && (M = _t);
              }
            }
          }
          O.domain([E, M]);
          const v = O(0);
          let et;
          g.selectAll("g").data(U).enter().append("g").attr(
            "transform",
            (ot) => "translate(" + tt(m[ot.bucket].name) + ",0)"
          ).each(function(ot) {
            const Q = a.select(this);
            if (ot.produced > 0 && Z.has("produced")) {
              et = O(ot.produced);
              const J = O(ot.produced_confirmed);
              ot.produced_confirmed > 0 && Q.append("rect").attr("width", k / 2).attr("height", v - J).attr("x", k / 2).attr("y", J).style("fill", y.producedConfirmed), ot.produced_proposed > 0 && Q.append("rect").attr("width", k / 2).attr("height", J - et).attr("x", k / 2).attr("y", et).style("fill", y.produced);
            }
            if (ot.consumed > 0 && Z.has("consumed")) {
              et = O(ot.consumed);
              const J = O(ot.consumed_confirmed);
              ot.consumed_confirmed > 0 && Q.append("rect").attr("width", k / 2).attr("height", v - J).attr("y", J).style("fill", y.consumedConfirmed), ot.consumed_proposed > 0 && Q.append("rect").attr("width", k / 2).attr("height", J - et).attr("y", et).style("fill", y.consumed);
            }
            Q.append("rect").attr("height", C).attr("width", k).attr(
              "fill-opacity",
              (J) => J.startinv >= 0 && (J.startinv >= J.safetystock || J.safetystock === 0) ? 0 : 0.2
            ).attr("fill", (J) => J.startinv < 0 ? "url(#gradient_0)" : J.startinv >= J.safetystock || J.safetystock === 0 ? null : "url(#gradient_undefined)").on("click", function(J) {
              a.event.defaultPrevented || J.produced === 0 && J.consumed === 0 || (window.location = `${f}/data/input/operationplanmaterial/buffer/${W(J.buffer)}/?noautofilter&flowdate__gte=${m[J.bucket].startdate}&flowdate__lt=${m[J.bucket].enddate}`, a.event.stopPropagation());
            }).on("mouseenter", function(J) {
              const dt = b(J, m[J.bucket]);
              B && B.showTooltip && B.showTooltip(dt);
            }).on("mouseleave", () => B && B.hideTooltip()).on("mousemove", () => B && B.moveTooltip());
          }), l(
            g,
            U,
            Z,
            "total_backlog",
            "total_backlog",
            y.backlog,
            tt,
            O,
            k
          ), l(
            g,
            U,
            Z,
            "safetystock",
            "safetystock",
            y.safetystock,
            tt,
            O,
            k
          ), Z.has("startoh") ? l(
            g,
            U,
            Z,
            "startoh",
            "startinv",
            y.inventory,
            tt,
            O,
            k
          ) : Z.has("endoh") && l(
            g,
            U,
            Z,
            "endoh",
            "endinv",
            y.inventory,
            tt,
            O,
            k
          );
          const ut = a.svg.axis().scale(O).orient("left").tickFormat(a.format("s"));
          if (!I && B && B.miniAxis)
            g.append("g").attr("class", "miniaxis").call(B.miniAxis.bind(ut));
          else {
            g.append("g").attr("class", "y axis").call(ut), E < 0 && M > 0 && g.append("line").attr("x1", 0).attr("x2", nt).attr("y1", O(0)).attr("y2", O(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
            const ot = Math.ceil(m.length / nt * D * 10) || 1, Q = [];
            for (const Bt in m)
              Bt % ot === 0 && Q.push(m[Bt].name);
            const J = a.svg.axis().scale(tt).tickValues(Q).orient("bottom");
            g.append("g").attr("class", "x axis").attr("transform", "translate(0," + C + ")").call(J);
            const dt = [];
            z.includes(parseInt(o.startoh)) ? dt.push([c("start inventory"), y.inventory]) : z.includes(parseInt(o.endoh)) && dt.push([c("end inventory"), y.inventory]), z.includes(parseInt(o.safetystock)) && dt.push([c("safety stock"), y.safetystock]), dt.push([c("consumed"), y.consumed]), dt.push([c("consumed confirmed"), y.consumedConfirmed]), dt.push([c("produced"), y.produced]), dt.push([c("produced confirmed"), y.producedConfirmed]), z.includes(parseInt(o.total_backlog)) && dt.push([c("total backlog"), y.backlog]);
            const _t = g.append("g");
            let Tt = 0;
            for (const Bt of dt)
              _t.append("rect").attr("x", nt + 82).attr("width", 18).attr("height", 18).style("fill", Bt[1]).attr("transform", "translate(0," + (Tt * 20 + 10) + ")"), _t.append("text").attr("x", nt + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(Bt[0]).attr("transform", "translate(0," + (Tt * 20 + 10) + ")"), ++Tt;
          }
        });
      }
      function l(e, n, _, a, B, A, I, F, j) {
        if (!_.has(a)) return;
        const h = X;
        if (!h) return;
        const nt = h.svg.line().x((C) => I(m[C.bucket].name) + j / 2).y((C) => F(C[B]));
        e.append("svg:path").attr("class", "graphline").attr("stroke", A).attr("d", nt(n));
      }
      function b(e, n) {
        const _ = P;
        if (n.history)
          return '<div style="text-align:center; font-style:italic">' + c("Archived") + " " + n.name + "</div><table><tr><td>" + c("start inventory") + '</td><td class="text-end">' + _(e.startinv) + "</td></tr><tr><td>" + c("safety stock") + '</td><td class="text-end">' + _(e.safetystock) + "</td></tr></table>";
        let a = '<div style="text-align:center; font-weight:bold">' + n.name + "</div><table><tr><td>" + c("start inventory days of cover") + '</td><td class="text-end">' + e.startohdoc + " " + c("days") + "</td></tr><tr><td>" + c("start inventory") + '</td><td class="text-end">' + _(e.startinv);
        const B = [
          ["produced by PO confirmed", e.producedPO_confirmed, "+"],
          ["produced by PO proposed", e.producedPO_proposed, "+"],
          ["produced by MO confirmed", e.producedMO_confirmed, "+"],
          ["produced by MO proposed", e.producedMO_proposed, "+"],
          ["produced by DO confirmed", e.producedDO_confirmed, "+"],
          ["produced by DO proposed", e.producedDO_proposed, "+"],
          ["consumed by MO confirmed", e.consumedMO_confirmed, "-"],
          ["consumed by MO proposed", e.consumedMO_proposed, "-"],
          ["consumed by SO", e.consumedSO, "-"],
          ["consumed by Fcst", e.consumedFcst, "-"],
          ["consumed by DO confirmed", e.consumedDO_confirmed, "-"],
          ["consumed by DO proposed", e.consumedDO_proposed, "-"]
        ];
        for (const [A, I, F] of B)
          I && (a += `</td></tr><tr><td>${c(A)}</td><td class="text-end">${F} ${_(I)}`);
        if (a += "</td></tr><tr><td>" + c("end inventory") + '</td><td class="text-end">= ' + _(e.startinv + e.produced - e.consumed), e.safetystock && (a += "</td></tr><tr><td>" + c("safety stock") + '</td><td class="text-end">' + _(e.safetystock)), e.total_in_progress && (a += "</td></tr><tr><td>" + c("total in progress") + '</td><td class="text-end">' + _(e.total_in_progress)), e.work_in_progress_mo && (a += "</td></tr><tr><td>" + c("work in progress MO") + '</td><td class="text-end">' + _(e.work_in_progress_mo)), e.on_order_po && (a += "</td></tr><tr><td>" + c("on order PO") + '</td><td class="text-end">' + _(e.on_order_po)), e.in_transit_do && (a += "</td></tr><tr><td>" + c("in transit DO") + '</td><td class="text-end">' + _(e.in_transit_do)), e.total_demand && (a += "</td></tr><tr><td>" + c("total demand") + '</td><td class="text-end">' + _(e.total_demand)), e.total_backlog && (a += "</td></tr><tr><td>" + c("total backlog") + '</td><td class="text-end">' + _(e.total_backlog)), a += "</td></tr></table>", e.reasons) {
          a += '<div style="text-align:center; font-weight:bold">' + c("constraints") + '</div><table style="white-space:nowrap">';
          for (const A of e.reasons)
            a += "<tr><td>" + A[0] + "</td><td>" + A[1] + "</td></tr>";
          a += "</table>";
        }
        return a;
      }
      function x(e, n) {
        kt(p, e, n, ct);
      }
      function r(e) {
        Ot(p, e, ct);
      }
      function d(e) {
        Mt(p, e);
      }
      function T(e) {
        Rt(p, e);
      }
      function q(e) {
        if (typeof window > "u" || !window.jQuery) return null;
        const n = window.jQuery;
        let a = n(window).height() - n(e).offset().top - z.length * 21 - 145;
        return a > 350 ? a = 350 : a < 200 && (a = 200), { width: n(window).width() - 60, height: a };
      }
      return {
        init: G,
        setMode: T,
        crosses: Y,
        mount: x,
        update: r,
        destroy: d,
        singleSize: q,
        id_by_field: o,
        field_by_id: s
      };
    }
    return ht(St, $), (f, c) => (yt(), bt(mt(qt), {
      title: u.title,
      "post-title": u.postTitle,
      "help-url": u.helpUrl
    }, {
      toolicons: at((w) => [
        it(f.$slots, "toolicons", st(lt(w)))
      ]),
      "toolicons-extra": at((w) => [
        it(f.$slots, "toolicons-extra", st(lt(w)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
}, Kt = {
  __name: "DemandReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(u) {
    function y({
      prefix: c = "",
      t: w = (o) => o,
      mode: X = "table",
      d3: N = null,
      graph: s = null
    } = {}) {
      let o = [];
      const m = $t(X);
      let p = [], R = {};
      function z(l, b, x) {
        p = b || [], o = x || [], R = {};
        for (const r of p) R[r] = 0;
      }
      function G(l, b, x) {
        let r = "";
        for (const d in p)
          switch (p[d]) {
            case 0:
              l[p[d]] != 0 ? r += P(l[p[d]]) + `<a href="${c}/data/input/demand/?noautofilter&due__gte=` + b.colModel.startdate + "&due__lt=" + b.colModel.enddate + "&item__name__ico=" + W(x.item) + "&status__in=" + W("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : r += "0<br>";
              break;
            case 2:
              l[p[d]] != 0 ? r += P(l[p[d]]) + `<a href="${c}/data/input/demand/?noautofilter&deliverydate__gte=` + b.colModel.enddate + "&due__lt=" + b.colModel.enddate + "&item__name__ico=" + W(x.item) + "&status__in=" + W("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : r += "0<br>";
              break;
            default:
              r += P(l[p[d]]) + "<br>";
          }
        return r;
      }
      function L(l, b = null) {
        b && (m.mountRoot = b);
        const x = b || m.mountRoot, r = N;
        if (!r) return;
        const d = s, T = window.jQuery;
        T("#curerror").html("");
        const q = Dt(x), e = !!q, n = e ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, _ = e ? Ft(q, "#graph", "#graph") : { width: xt(x, "#grid_graph"), height: 80 }, a = Math.max(_.width - n.left - n.right, 0), B = _.height - n.top - n.bottom, A = [];
        let I = 0;
        for (const C in o)
          A.push(o[C].name), I = Math.max(o[C].name.length, I);
        const F = r.scale.ordinal().domain(A).rangeRoundBands([0, a], 0), j = F.rangeBand();
        !e && m.currentMode === "graph" && d && d.header && d.header(n.left, F);
        const h = r.scale.linear().rangeRound([B, 0]);
        Pt({ hostEl: x, singleEl: q, single: e }).forEach((C, Z) => {
          T(C).html("");
          const K = r.select(C).append("svg").attr("class", "graphcell").attr("width", a + n.left + n.right).attr("height", B + n.top + n.bottom).append("g").attr("transform", "translate(" + n.left + "," + n.top + ")");
          let D = 0, tt = 0;
          const k = [];
          for (const t in o) {
            const i = l.rows[Z][o[t].name];
            k.push({
              item: l.rows[Z].item,
              bucket: t,
              demand: i[0],
              supply: i[1],
              backlog: i[2],
              reasons: i[3]
            }), i[2] < tt && 2 in R && (tt = i[2]), i[0] > D && 0 in R && (D = i[0]), i[1] > D && 1 in R && (D = i[1]), i[2] > D && 2 in R && (D = i[2]);
          }
          h.domain([tt, D]);
          const O = h(0);
          if (K.selectAll("g").data(k).enter().append("g").attr(
            "transform",
            (t) => "translate(" + F(o[t.bucket].name) + ",0)"
          ).each(function(t) {
            const i = r.select(this);
            t.demand > 0 && 0 in R && i.append("rect").attr("width", j / 2).attr("height", O - h(t.demand)).attr("x", j / 2).attr("y", h(t.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), t.supply > 0 && 1 in R && i.append("rect").attr("width", j / 2).attr("height", O - h(t.supply)).attr("y", h(t.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), i.append("rect").attr("height", B).attr("width", j).attr("fill-opacity", 0).on("click", function(g) {
              r.event.defaultPrevented || g.demand == 0 && g.backlog == 0 || (r.select("#tooltip").style("display", "none"), window.location = `${c}/data/input/demand/?noautofilter&deliverydate__gte=${o[g.bucket].startdate}&due__lt=${o[g.bucket].enddate}&item__name=${W(g.item)}&status__in=open,quote`, r.event.stopPropagation());
            }).on("mouseenter", function(g) {
              let M = '<div style="text-align:center; font-weight:bold">' + o[g.bucket].name + "</div><table><tr><td>" + S(w("sales orders")) + '</td><td style="text-align:center">' + P(g.demand) + "</td></tr><tr><td>" + S(w("supply")) + '</td><td style="text-align:center">' + P(g.supply) + "</td></tr><tr><td>" + S(w("backlog")) + '</td><td style="text-align:center">' + P(g.backlog) + "</td></tr></table>";
              if (g.reasons) {
                M += '<div style="text-align:center; font-weight:bold">' + S(w("constraints")) + '</div><table style="white-space:nowrap">';
                for (const E of g.reasons)
                  M += "<tr><td>" + E[0] + "</td><td>" + E[1] + "</td></tr>";
                M += "</table>";
              }
              d && d.showTooltip(M);
            }).on("mouseleave", () => d && d.hideTooltip()).on("mousemove", () => d && d.moveTooltip());
          }), 2 in R) {
            const t = r.svg.line().x((i) => F(o[i.bucket].name) + j / 2).y((i) => h(i.backlog));
            K.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", t(k));
          }
          const V = r.svg.axis().scale(h).orient("left").tickFormat(r.format("s"));
          if (!e && d && d.miniAxis)
            K.append("g").attr("class", "miniaxis").call(d.miniAxis.bind(V));
          else {
            K.append("g").attr("class", "y axis").call(V);
            const t = Math.ceil(o.length / a * I * 10) || 1, i = [];
            for (const v in o)
              v % t === 0 && i.push(o[v].name);
            const g = r.svg.axis().scale(F).tickValues(i).orient("bottom");
            K.append("g").attr("class", "x axis").attr("transform", "translate(0," + B + ")").call(g);
            const M = K.append("g"), E = [
              [1, S(w("sales orders")), "var(--frepple-color-consumed, #F6BD0F)"],
              [2, S(w("supply")), "var(--frepple-color-produced, #2B95EC)"],
              [3, S(w("backlog")), "var(--frepple-color-backlog, #000000)"]
            ];
            let U = 0;
            for (const v of E)
              v[0] in R && (M.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", v[2]).attr("transform", "translate(0," + (U * 20 + 10) + ")"), M.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(v[1]).attr("transform", "translate(0," + (U * 20 + 10) + ")"), U += 1);
          }
        });
      }
      function rt(l, b) {
        kt(m, l, b, L);
      }
      function pt(l) {
        Ot(m, l, L);
      }
      function H(l) {
        Mt(m, l);
      }
      function Y(l) {
        Rt(m, l);
      }
      const ct = At();
      return { init: z, setMode: Y, crosses: G, mount: rt, update: pt, destroy: H, singleSize: ct };
    }
    function $({
      prefix: c = "",
      t: w = (o) => o,
      mode: X = "table",
      d3: N = null,
      graph: s = null
    } = {}) {
      let o = [];
      const m = $t(X);
      let p = [], R = {};
      function z(l, b, x) {
        p = b || [], o = x || [], R = {};
        for (const r of p) R[r] = 0;
      }
      function G(l, b, x) {
        let r = "";
        for (const d in p)
          switch (p[d]) {
            case 1:
              l[p[d]] != 0 ? r += P(l[p[d]]) + `<a href="${c}/data/input/demand/?noautofilter&due__gte=` + b.colModel.startdate + "&due__lt=" + b.colModel.enddate + "&item__name=" + W(x.item) + "&status_in=" + W("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : r += "0<br>";
              break;
            case 4:
              l[p[d]] != 0 ? r += P(l[p[d]]) + `<a href="${c}/data/input/demand/?noautofilter&item__name=` + W(x.item) + "&deliverydate__gte=" + b.colModel.enddate + "&due__lt=" + b.colModel.enddate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : r += "0<br>";
              break;
            default:
              r += P(l[p[d]]) + "<br>";
          }
        return r;
      }
      function L(l, b = null) {
        b && (m.mountRoot = b);
        const x = b || m.mountRoot, r = N;
        if (!r) return;
        const d = s, T = window.jQuery;
        T("#curerror").html("");
        const q = Dt(x), e = !!q, n = e ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, _ = e ? Ft(q, "#graph", "#graph") : { width: xt(x, "#grid_graph"), height: 80 }, a = Math.max(_.width - n.left - n.right, 0), B = _.height - n.top - n.bottom, A = [];
        let I = 0;
        for (const C in o)
          A.push(o[C].name), I = Math.max(o[C].name.length, I);
        const F = r.scale.ordinal().domain(A).rangeRoundBands([0, a], 0), j = F.rangeBand();
        !e && m.currentMode === "graph" && d && d.header && d.header(n.left, F);
        const h = r.scale.linear().rangeRound([B, 0]);
        Pt({ hostEl: x, singleEl: q, single: e }).forEach((C, Z) => {
          T(C).html("");
          const K = r.select(C).append("svg").attr("class", "graphcell").attr("width", a + n.left + n.right).attr("height", B + n.top + n.bottom).append("g").attr("transform", "translate(" + n.left + "," + n.top + ")");
          let D = 0, tt = 0;
          const k = [];
          for (const t in o) {
            const i = l.rows[Z][o[t].name];
            k.push({
              item: l.rows[Z].item,
              bucket: t,
              forecast: i[0],
              orders: i[1],
              demand: i[2],
              supply: i[3],
              backlog_o: i[4],
              backlog_f: i[5],
              backlog: i[6],
              reasons: i[7]
            }), i[6] < tt && 6 in R && (tt = i[6]), i[2] > D && 2 in R && (D = i[2]), i[3] > D && 3 in R && (D = i[3]), i[6] > D && 6 in R && (D = i[6]);
          }
          h.domain([tt, D]);
          const O = h(0);
          if (K.selectAll("g").data(k).enter().append("g").attr(
            "transform",
            (t) => "translate(" + F(o[t.bucket].name) + ",0)"
          ).on("click", function(t) {
            r.event.defaultPrevented || t.orders == 0 && t.backlog_o == 0 || (r.select("#tooltip").style("display", "none"), window.location = `${c}/data/input/demand/?noautofilter&item__name=${W(t.item)}&deliverydate__gte=${o[t.bucket].startdate}&due__lt=${o[t.bucket].enddate}&status__in=open,quote`, r.event.stopPropagation());
          }).each(function(t) {
            const i = r.select(this);
            t.demand > 0 && 2 in R && i.append("rect").attr("width", j / 2).attr("height", O - h(t.demand)).attr("x", j / 2).attr("y", h(t.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), t.supply > 0 && 3 in R && i.append("rect").attr("width", j / 2).attr("height", O - h(t.supply)).attr("y", h(t.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), i.append("rect").attr("height", B).attr("width", j).attr("fill-opacity", 0).on("mouseenter", function() {
              let g = '<div style="text-align:center; font-weight:bold">' + o[t.bucket].name + "</div><table>";
              if (t.forecast != 0 && (g += "<tr><td>" + S(w("net forecast")) + '</td><td style="text-align:center">' + P(t.forecast) + "</td></tr>"), t.orders != 0 && (g += "<tr><td>" + S(w("sales orders")) + '</td><td style="text-align:center">' + P(t.orders) + "</td></tr>"), t.demand == 0 && (g += "<tr><td>" + S(w("demand")) + '</td><td style="text-align:center">0</td></tr>'), g += "</td></tr><tr><td>" + S(w("supply")) + '</td><td style="text-align:center">' + P(t.supply) + "</td></tr>", t.backlog_o != 0 && (g += "<tr><td>" + S(w("sales order backlog")) + '</td><td style="text-align:center">' + P(t.backlog_o) + "</td></tr>"), t.backlog_f != 0 && (g += "<tr><td>" + S(w("forecast backlog")) + '</td><td style="text-align:center">' + P(t.backlog_f) + "</td></tr>"), t.backlog == 0 && (g += "<tr><td>" + S(w("backlog")) + '</td><td style="text-align:center">0</td></tr>'), g += "</table>", t.reasons) {
                g += '<div style="text-align:center; font-weight:bold">' + S(w("constraints")) + '</div><table style="white-space:nowrap">';
                for (const M of t.reasons)
                  g += "<tr><td>" + M[0] + "</td><td>" + M[1] + "</td></tr>";
                g += "</table>";
              }
              d && d.showTooltip(g);
            }).on("mouseleave", () => d && d.hideTooltip()).on("mousemove", () => d && d.moveTooltip());
          }), 6 in R || 4 in R || 5 in R) {
            const t = r.svg.line().x((i) => F(o[i.bucket].name) + j / 2).y((i) => h(i.backlog));
            K.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", t(k));
          }
          const V = r.svg.axis().scale(h).orient("left").tickFormat(r.format("s"));
          if (!e && d && d.miniAxis)
            K.append("g").attr("class", "miniaxis").call(d.miniAxis.bind(V));
          else {
            K.append("g").attr("class", "y axis").call(V);
            const t = Math.ceil(o.length / a * I * 10) || 1, i = [];
            for (const v in o)
              v % t === 0 && i.push(o[v].name);
            const g = r.svg.axis().scale(F).tickValues(i).orient("bottom");
            K.append("g").attr("class", "x axis").attr("transform", "translate(0," + B + ")").call(g);
            const M = K.append("g"), E = [
              [2, S(w("demand")), "var(--frepple-color-consumed, #F6BD0F)"],
              [3, S(w("supply")), "var(--frepple-color-produced, #2B95EC)"],
              [6, S(w("backlog")), "var(--frepple-color-backlog, #000000)"]
            ];
            let U = 0;
            for (const v of E)
              v[0] in R && (M.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", v[2]).attr("transform", "translate(0," + (U * 20 + 10) + ")"), M.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(v[1]).attr("transform", "translate(0," + (U * 20 + 10) + ")"), U += 1);
          }
        });
      }
      function rt(l, b) {
        kt(m, l, b, L);
      }
      function pt(l) {
        Ot(m, l, L);
      }
      function H(l) {
        Mt(m, l);
      }
      function Y(l) {
        Rt(m, l);
      }
      const ct = At({ low: 480, tall: 400, short: 420 });
      return { init: z, setMode: Y, crosses: G, mount: rt, update: pt, destroy: H, singleSize: ct };
    }
    function f(c, w) {
      return w && w.renderer === "demand_forecast" ? $(c) : y(c);
    }
    return ht(St, f), (c, w) => (yt(), bt(mt(qt), {
      title: u.title,
      "post-title": u.postTitle,
      "help-url": u.helpUrl
    }, {
      toolicons: at((X) => [
        it(c.$slots, "toolicons", st(lt(X)))
      ]),
      "toolicons-extra": at((X) => [
        it(c.$slots, "toolicons-extra", st(lt(X)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
}, Ht = {
  __name: "OperationReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(u) {
    function y({
      prefix: $ = "",
      t: f = (s) => s,
      dateStyleWithHours: c = !1,
      mode: w = "table",
      d3: X = null,
      graph: N = null
    } = {}) {
      let s = [];
      const o = $t(w);
      let m = [], p = {};
      function R(l, b, x) {
        m = b || [], s = x || [], p = {};
        for (const r of m) p[r] = 0;
      }
      const z = (l, b) => `${$}/data/input/manufacturingorder/?noautofilter&operation__name=${W(l)}${b}`;
      function G(l, b, x) {
        let r = "";
        for (const d in m) {
          const T = m[d], q = x.operation, e = b.colModel.startdate, n = b.colModel.enddate, _ = c ? "lte=" : "lt=", a = c ? "gt=" : "gte=";
          switch (T) {
            case 0:
              l[0] != 0 ? r += P(l[0]) + gt(
                z(
                  q,
                  `&startdate__gte=${e}&startdate__lt=${n}&status=proposed`
                )
              ) : r += "0";
              break;
            case 1:
              l[1] != 0 ? r += P(l[1]) + gt(z(q, `&startdate__gte=${e}&startdate__lt=${n}`)) : r += "0";
              break;
            case 2:
              l[2] != 0 ? r += P(l[2]) + gt(
                z(
                  q,
                  `&enddate__gte=${e}&enddate__lt=${n}&status=proposed`
                )
              ) : r += "0";
              break;
            case 3:
              l[3] != 0 ? r += P(l[3]) + gt(z(q, `&enddate__gte=${e}&enddate__lt=${n}`)) : r += "0";
              break;
            case 4:
              l[4] != 0 ? r += P(l[4]) + gt(
                z(
                  q,
                  `&startdate__${_}${n}&enddate__${a}${e}&status=proposed`
                )
              ) : r += "0";
              break;
            case 5:
              l[5] != 0 ? r += P(l[5]) + gt(
                z(q, `&startdate__${_}${n}&enddate__${a}${e}`)
              ) : r += "0";
              break;
            default:
              r += P(l[T]);
          }
          r += "<br>";
        }
        return r;
      }
      function L(l, b = null) {
        b && (o.mountRoot = b);
        const x = b || o.mountRoot, r = X;
        if (!r) return;
        const d = N, T = window.jQuery;
        T("#curerror").html("");
        const q = Dt(x), e = !!q, n = e ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, _ = e ? Ft(q, "#graph", "#graph") : { width: xt(x, "#grid_graph"), height: 80 }, a = Math.max(_.width - n.left - n.right, 0), B = _.height - n.top - n.bottom, A = [];
        let I = 0;
        for (const C in s)
          A.push(s[C].name), I = Math.max(s[C].name.length, I);
        const F = r.scale.ordinal().domain(A).rangeRoundBands([0, a], 0), j = F.rangeBand();
        !e && o.currentMode === "graph" && d && d.header && d.header(n.left, F);
        const h = r.scale.linear().rangeRound([B, 0]);
        Pt({ hostEl: x, singleEl: q, single: e }).forEach((C, Z) => {
          T(C).html("");
          const K = r.select(C).append("svg").attr("class", "graphcell").attr("width", a + n.left + n.right).attr("height", B + n.top + n.bottom).append("g").attr("transform", "translate(" + n.left + "," + n.top + ")");
          let D = 0;
          const tt = [];
          for (const t in s) {
            const i = l.rows[Z][s[t].name];
            tt.push({
              operation: l.rows[Z].operation,
              bucket: t,
              proposed_start: i[0],
              total_start: i[1],
              proposed_end: i[2],
              total_end: i[3],
              proposed_production: i[4],
              total_production: i[5]
            }), i[1] > D && 1 in p ? D = i[1] : i[0] > D && 0 in p && (D = i[0]), i[3] > D && 3 in p ? D = i[3] : i[2] > D && 2 in p && (D = i[2]), i[5] > D && 5 in p ? D = i[5] : i[4] > D && 4 in p && (D = i[4]);
          }
          h.domain([0, D]);
          let k = 0;
          const O = [0, 1, 2];
          0 in p || 1 in p ? k++ : (O[1]--, O[2]--), 2 in p || 3 in p ? k++ : O[2]--, (4 in p || 5 in p) && k++, K.selectAll("g").data(tt).enter().append("g").attr(
            "transform",
            (t) => "translate(" + F(s[t.bucket].name) + ",0)"
          ).each(function(t) {
            const i = r.select(this), g = t.operation, M = s[t.bucket];
            let E = h(0);
            const U = (v, et, ut) => {
              const ot = i.append("rect").attr("width", j / k).attr("x", v * j / k).attr("y", E).attr("height", h(0) - E).style("fill", et);
              return ut && ot.on("click", ut), ot;
            };
            if (t.total_start > t.proposed_start && 1 in p && (E = h(t.total_start - t.proposed_start), U(
              O[0],
              "var(--frepple-color-produced-confirmed, #113C5E)",
              function() {
                r.event.defaultPrevented || t.total_start == 0 || (r.select("#tooltip").style("display", "none"), window.location = `${$}/data/input/manufacturingorder/?noautofilter&operation__name=${W(g)}&startdate__lt=${M.enddate}&startdate__gte=${M.startdate}`, r.event.stopPropagation());
              }
            )), t.proposed_start > 0 && (0 in p || 1 in p)) {
              const v = h(t.total_start), et = E;
              E = v, U(
                O[0],
                "var(--frepple-color-produced, #2B95EC)",
                function() {
                  r.event.defaultPrevented || t.total_start == 0 || (r.select("#tooltip").style("display", "none"), window.location = `${$}/data/input/manufacturingorder/?noautofilter&operation__name=${W(g)}&startdate__lt=${M.enddate}&startdate__gte=${M.startdate}`, r.event.stopPropagation());
                }
              ).attr("height", et - v);
            }
            if (E = h(0), t.total_production > t.proposed_production && 5 in p && (E = h(t.total_production - t.proposed_production), U(O[1], "#0C3B00", function() {
              r.event.defaultPrevented || t.total_production == 0 || (r.select("#tooltip").style("display", "none"), window.location = `${$}/data/input/manufacturingorder/?noautofilter&operation__name=${W(g)}&startdate__${c ? "lte=" : "lt="}${M.enddate}&enddate__${c ? "gt=" : "gte="}${M.startdate}`, r.event.stopPropagation());
            })), t.proposed_production > 0 && (4 in p || 5 in p)) {
              const v = h(t.total_production), et = E;
              E = v, U(
                O[1],
                "var(--frepple-color-inventory, #8BBA00)",
                function() {
                  r.event.defaultPrevented || t.total_production == 0 || (r.select("#tooltip").style("display", "none"), window.location = `${$}/data/input/manufacturingorder/?noautofilter&operation__name=${W(g)}&startdate__lt=${M.enddate}&enddate__gt=${M.startdate}`, r.event.stopPropagation());
                }
              ).attr("height", et - v);
            }
            if (E = h(0), t.total_end > t.proposed_end && 3 in p && (E = h(t.total_end - t.proposed_end), U(
              O[2],
              "var(--frepple-color-consumed-confirmed, #7B5E08)",
              function() {
                r.event.defaultPrevented || t.total_end == 0 || (r.select("#tooltip").style("display", "none"), window.location = `${$}/data/input/manufacturingorder/?noautofilter&operation__name=${W(g)}&enddate__lte=${M.enddate}&enddate__gt=${M.startdate}`, r.event.stopPropagation());
              }
            )), t.proposed_end > 0 && (2 in p || 3 in p)) {
              const v = h(t.total_end), et = E;
              E = v, U(
                O[2],
                "var(--frepple-color-consumed, #F6BD0F)",
                function() {
                  r.event.defaultPrevented || t.total_end == 0 || (r.select("#tooltip").style("display", "none"), window.location = `${$}/data/input/manufacturingorder/?noautofilter&operation__name=${W(g)}&enddate__lte=${M.enddate}&enddate__gt=${M.startdate}`, r.event.stopPropagation());
                }
              ).attr("height", et - v);
            }
            i.append("rect").attr("height", B).attr("width", j).attr("fill-opacity", 0).on("click", function() {
              r.event.defaultPrevented || t.total_start == 0 || (r.select("#tooltip").style("display", "none"), window.location = `${$}/data/input/manufacturingorder/?noautofilter&operation__name=${W(g)}&startdate__lt=${M.enddate}&enddate__gte=${M.startdate}`, r.event.stopPropagation());
            }).on("mouseenter", function() {
              d && d.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + M.name + "</div><table><tr><td>" + S(f("proposed starts")) + '</td><td style="text-align:center">' + P(t.proposed_start) + "</td></tr><tr><td>" + S(f("total starts")) + '</td><td style="text-align:center">' + P(t.total_start) + "</td></tr><tr><td>" + S(f("proposed ends")) + '</td><td style="text-align:center">' + P(t.proposed_end) + "</td></tr><tr><td>" + S(f("total ends")) + '</td><td style="text-align:center">' + P(t.total_end) + "</td></tr><tr><td>" + S(f("proposed production")) + '</td><td style="text-align:center">' + P(t.proposed_production) + "</td></tr><tr><td>" + S(f("total production")) + '</td><td style="text-align:center">' + P(t.total_production) + "</td></tr></table>"
              );
            }).on("mouseleave", () => d && d.hideTooltip()).on("mousemove", () => d && d.moveTooltip());
          });
          const V = r.svg.axis().scale(h).orient("left").tickFormat(r.format("s"));
          if (!e && d && d.miniAxis)
            K.append("g").attr("class", "miniaxis").call(d.miniAxis.bind(V));
          else {
            K.append("g").attr("class", "y axis").call(V);
            const t = Math.ceil(s.length / a * I * 10) || 1, i = [];
            for (const v in s)
              v % t === 0 && i.push(s[v].name);
            const g = r.svg.axis().scale(F).tickValues(i).orient("bottom");
            K.append("g").attr("class", "x axis").attr("transform", "translate(0," + B + ")").call(g);
            const M = K.append("g"), E = [
              [
                S(f("approved and confirmed starts")),
                "var(--frepple-color-produced-confirmed, #113C5E)"
              ],
              [S(f("proposed starts")), "var(--frepple-color-produced, #2B95EC)"],
              [
                S(f("approved and confirmed ends")),
                "var(--frepple-color-consumed-confirmed, #7B5E08)"
              ],
              [S(f("proposed ends")), "var(--frepple-color-consumed, #F6BD0F)"],
              [S(f("approved and confirmed production")), "#0C3B00"],
              [
                S(f("proposed production")),
                "var(--frepple-color-inventory, #8BBA00)"
              ]
            ];
            let U = 0;
            for (const v of m)
              M.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", E[v][1]).attr("transform", "translate(0," + (U * 20 + 10) + ")"), M.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(E[v][0]).attr("transform", "translate(0," + (U * 20 + 10) + ")"), U++;
          }
        });
      }
      function rt(l, b) {
        kt(o, l, b, L);
      }
      function pt(l) {
        Ot(o, l, L);
      }
      function H(l) {
        Mt(o, l);
      }
      function Y(l) {
        Rt(o, l);
      }
      const ct = At();
      return { init: R, setMode: Y, crosses: G, mount: rt, update: pt, destroy: H, singleSize: ct };
    }
    return ht(St, y), ($, f) => (yt(), bt(mt(qt), {
      title: u.title,
      "post-title": u.postTitle,
      "help-url": u.helpUrl
    }, {
      toolicons: at((c) => [
        it($.$slots, "toolicons", st(lt(c)))
      ]),
      "toolicons-extra": at((c) => [
        it($.$slots, "toolicons-extra", st(lt(c)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
}, Jt = {
  __name: "OrderSummaryReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null },
    kind: { type: String, default: "purchase" }
  },
  setup(u) {
    const y = u, $ = {
      purchase: {
        path: "purchaseorder",
        idFields: ["item", "location", "supplier"],
        query: ["item__name", "location__name", "supplier__name"],
        labels: [
          "proposed ordering",
          "total ordering",
          "proposed receiving",
          "total receiving",
          "proposed on order",
          "total on order"
        ],
        rowLine: "total_on_order"
      },
      distribution: {
        path: "distributionorder",
        idFields: ["item", "origin", "destination"],
        query: ["item__name", "origin__name", "destination__name"],
        labels: [
          "proposed shipping",
          "total shipping",
          "proposed receiving",
          "total receiving",
          "proposed in transit",
          "total in transit"
        ],
        rowLine: "total_in_transit"
      }
    };
    function f({
      prefix: c = "",
      t: w = (m) => m,
      kind: X = "purchase",
      mode: N = "table",
      d3: s = null,
      graph: o = null
    } = {}) {
      const m = $[X] || $.purchase;
      let p = [];
      const R = $t(N);
      let z = [], G = {};
      function L(x, r, d) {
        z = r || [], p = d || [], G = {};
        for (const T of z) G[T] = 0;
      }
      function rt(x) {
        let r = `${c}/data/input/${m.path}/?noautofilter`;
        return m.query.forEach((d, T) => {
          r += `&${d}=${W(x[m.idFields[T]])}`;
        }), r;
      }
      function pt(x, r, d) {
        let T = "";
        for (const q in z) {
          const e = z[q], n = r.colModel.startdate, _ = r.colModel.enddate;
          let a = null;
          switch (e) {
            case 0:
              a = `&startdate__gte=${n}&startdate__lt=${_}&status=proposed`;
              break;
            case 1:
              a = `&startdate__gte=${n}&startdate__lt=${_}`;
              break;
            case 2:
              a = `&enddate__gte=${n}&enddate__lt=${_}&status=proposed`;
              break;
            case 3:
              a = `&enddate__gte=${n}&enddate__lt=${_}`;
              break;
            case 4:
              a = `&startdate__lt=${_}&enddate__gte=${_}&status=proposed`;
              break;
            case 5:
              a = `&startdate__lt=${_}&enddate__gte=${_}`;
              break;
            default:
              a = null;
          }
          if (a === null) {
            T += P(x[e]) + "<br>";
            continue;
          }
          x[e] != 0 ? T += P(x[e]) + `&nbsp;<a href="${rt(d)}${a}"><span class="context cross fa fa-caret-right"></span></a><br>` : T += "0<br>";
        }
        return T;
      }
      function H(x, r = null) {
        r && (R.mountRoot = r);
        const d = r || R.mountRoot, T = s;
        if (!T) return;
        const q = o, e = window.jQuery;
        e("#curerror").html("");
        const n = { top: 0, right: 0, bottom: 0, left: 50 }, _ = Math.max(
          xt(d, "#grid_graph") - n.left - n.right,
          0
        ), a = 80 - n.top - n.bottom, B = [];
        let A = 0;
        for (const h in p)
          B.push(p[h].name), A = Math.max(p[h].name.length, A);
        const I = T.scale.ordinal().domain(B).rangeRoundBands([0, _], 0), F = I.rangeBand();
        R.currentMode === "graph" && q && q.header && q.header(n.left, I);
        const j = T.scale.linear().rangeRound([a, 0]);
        e(d || "#grid").find(".graph").each(function(h) {
          e(this).html("");
          const nt = T.select(this).append("svg").attr("class", "graphcell").attr("width", _ + n.left + n.right).attr("height", a + n.top + n.bottom).append("g").attr(
            "transform",
            "translate(" + n.left + "," + n.top + ")"
          );
          let C = 0;
          const Z = [];
          for (const k in p) {
            const O = x.rows[h][p[k].name];
            Z.push({
              _row: x.rows[h],
              bucket: k,
              proposed_start: O[0],
              total_start: O[1],
              proposed_end: O[2],
              total_end: O[3],
              proposed_x: O[4],
              total_x: O[5]
            }), O[1] > C && 1 in G ? C = O[1] : O[0] > C && 0 in G && (C = O[0]), O[3] > C && 3 in G ? C = O[3] : O[2] > C && 2 in G && (C = O[2]), O[5] > C && 5 in G && (C = O[5]);
          }
          j.domain([0, C]);
          let K = 0;
          const D = [0, 1];
          if (0 in G || 1 in G ? K++ : D[1]--, (2 in G || 3 in G) && K++, nt.selectAll("g").data(Z).enter().append("g").attr(
            "transform",
            (k) => "translate(" + I(p[k.bucket].name) + ",0)"
          ).each(function(k) {
            const O = T.select(this), V = k._row, t = p[k.bucket], i = `${rt(V)}&startdate__lt=${t.enddate}&startdate__gte=${t.startdate}`, g = `${rt(V)}&enddate__lt=${t.enddate}&enddate__gte=${t.startdate}`;
            let M = j(0);
            const E = (v, et, ut) => {
              const ot = O.append("rect").attr("width", F / K).attr("x", v * F / K).attr("y", M).attr("height", j(0) - M).style("fill", et);
              return ut && ot.on("click", ut), ot;
            }, U = (v) => function() {
              T.select("#tooltip").style("display", "none"), window.location = v, T.event.stopPropagation();
            };
            if (k.total_start > k.proposed_start && 1 in G && (M = j(k.total_start - k.proposed_start), E(
              D[0],
              "var(--frepple-color-produced-confirmed, #113C5E)",
              U(i)
            )), k.proposed_start > 0 && (0 in G || 1 in G)) {
              const v = j(k.total_start), et = M;
              M = v, E(
                D[0],
                "var(--frepple-color-produced, #2B95EC)",
                U(i)
              ).attr("height", et - v);
            }
            if (M = j(0), k.total_end > k.proposed_end && 3 in G && (M = j(k.total_end - k.proposed_end), E(
              D[1],
              "var(--frepple-color-consumed-confirmed, #7B5E08)",
              U(g)
            )), k.proposed_end > 0 && (2 in G || 3 in G)) {
              const v = j(k.total_end), et = M;
              M = v, E(
                D[1],
                "var(--frepple-color-consumed, #F6BD0F)",
                U(g)
              ).attr("height", et - v);
            }
            O.append("rect").attr("height", a).attr("width", F).attr("fill-opacity", 0).on("click", U(i)).on("mouseenter", function() {
              q && q.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + t.name + "</div><table><tr><td>" + S(w(m.labels[0])) + '</td><td style="text-align:center">' + P(k.proposed_start) + "</td></tr><tr><td>" + S(w(m.labels[1])) + '</td><td style="text-align:center">' + P(k.total_start) + "</td></tr><tr><td>" + S(w(m.labels[2])) + '</td><td style="text-align:center">' + P(k.proposed_end) + "</td></tr><tr><td>" + S(w(m.labels[3])) + '</td><td style="text-align:center">' + P(k.total_end) + "</td></tr><tr><td>" + S(w(m.labels[4])) + '</td><td style="text-align:center">' + P(k.proposed_x) + "</td></tr><tr><td>" + S(w(m.labels[5])) + '</td><td style="text-align:center">' + P(k.total_x) + "</td></tr></table>"
              );
            }).on("mouseleave", () => q && q.hideTooltip()).on("mousemove", () => q && q.moveTooltip());
          }), 5 in G) {
            const k = T.svg.line().x((O) => I(p[O.bucket].name) + F / 2).y((O) => j(O.total_x));
            nt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", k(Z));
          }
          const tt = T.svg.axis().scale(j).orient("left").tickFormat(T.format("s"));
          nt.append("g").attr("class", "miniaxis").call(q.miniAxis.bind(tt));
        });
      }
      function Y(x, r) {
        kt(R, x, r, H);
      }
      function ct(x) {
        Ot(R, x, H);
      }
      function l(x) {
        Mt(R, x);
      }
      function b(x) {
        Rt(R, x);
      }
      return { init: L, setMode: b, crosses: pt, mount: Y, update: ct, destroy: l };
    }
    return ht(
      St,
      (c) => f({ ...c, kind: y.kind })
    ), (c, w) => (yt(), bt(mt(qt), {
      title: u.title,
      "post-title": u.postTitle,
      "help-url": u.helpUrl
    }, {
      toolicons: at((X) => [
        it(c.$slots, "toolicons", st(lt(X)))
      ]),
      "toolicons-extra": at((X) => [
        it(c.$slots, "toolicons-extra", st(lt(X)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
}, Xt = {
  __name: "ResourceReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(u) {
    function y({
      prefix: $ = "",
      t: f = (s) => s,
      dateStyleWithHours: c = !1,
      mode: w = "table",
      d3: X = null,
      graph: N = null
    } = {}) {
      let s = [], o = [], m = {};
      const p = $t(w);
      function R(l, b, x) {
        o = b || [], s = x || [], m = {};
        for (const r of o) m[r] = 0;
      }
      const z = () => c;
      function G(l, b, x) {
        let r = "";
        for (const d in o)
          switch (o[d]) {
            case 3:
              if (l[3] != 0) {
                const q = x.type, n = typeof q < "u" && String(q).includes("bucket") ? "&operationplan__startdate__gte=" : z() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
                r += P(l[3]) + `<a href="${$}/data/input/operationplanresource/resource/${W(x.resource)}/?noautofilter&operationplan__startdate__lt=` + b.colModel.enddate + n + b.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
              } else r += "0<br>";
              break;
            case 4:
              l[4] > 95 ? r += '<span style="color:red; font-weight:bold">' + l[4] + "%</span><br>" : r += l[4] + "%<br>";
              break;
            default:
              r += P(l[o[d]]) + "<br>";
          }
        return r;
      }
      function L(l, b = null) {
        b && (p.mountRoot = b);
        const x = b || p.mountRoot, r = X;
        if (!r) return;
        const d = N, T = window.jQuery;
        T("#curerror").html("");
        const q = Dt(x), e = !!q, n = e ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, _ = e ? Ft(q, "#graph", "#graph") : { width: xt(x, "#grid_graph"), height: 80 }, a = Math.max(_.width - n.left - n.right, 0), B = _.height - n.top - n.bottom, A = [];
        let I = 0;
        for (const C in s)
          A.push(s[C].name), I = Math.max(s[C].name.length, I);
        const F = r.scale.ordinal().domain(A).rangeRoundBands([0, a], 0), j = F.rangeBand();
        !e && p.currentMode === "graph" && d && d.header && d.header(n.left, F);
        const h = r.scale.linear().rangeRound([B, 0]);
        Pt({ hostEl: x, singleEl: q, single: e }).forEach((C, Z) => {
          T(C).html("");
          const K = r.select(C).append("svg").attr("class", "graphcell").attr("width", a + n.left + n.right).attr("height", B + n.top + n.bottom).append("g").attr("transform", "translate(" + n.left + "," + n.top + ")");
          let D = 0;
          const tt = [], k = [];
          for (const V in s) {
            const t = l.rows[Z][s[V].name];
            tt.push({
              resource: l.rows[Z].resource,
              type: l.rows[Z].type,
              bucket: V,
              available: t[0],
              unavailable: t[1],
              setup: t[2],
              load: t[3],
              perc: t[4],
              load_confirmed: t[5]
            }), 1 in m ? (t[0] + t[1] > D && (D = t[0] + t[1]), t[1] + t[2] + t[3] > D && (D = t[1] + t[2] + t[3])) : (t[0] > D && (D = t[0]), t[2] + t[3] > D && (D = t[2] + t[3]));
          }
          if (h.domain([0, D]), K.selectAll("g").data(tt).enter().append("g").attr(
            "transform",
            (V) => "translate(" + F(s[V.bucket].name) + ",0)"
          ).each(function(V) {
            const t = r.select(this);
            let i = 0, g = 0, M = V.load, E = V.available - V.setup - M, U = 0;
            if (E < 0 && (U = -E, E = 0, M = V.available - V.setup), V.unavailable > 0 && 1 in m && (i = g + V.unavailable, t.append("rect").attr("width", j).attr("y", h(i)).attr("height", h(g) - h(i)).style(
              "fill",
              "var(--frepple-color-capacity-unavailable, #F6BD0F)"
            ), g = i), V.setup > 0 && 2 in m && (i = g + V.setup, t.append("rect").attr("width", j).attr("y", h(i)).attr("height", h(g) - h(i)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), g = i), V.load_confirmed > 0 && 5 in m && (i = g + V.load_confirmed, t.append("rect").attr("width", j).attr("y", h(i)).attr("height", h(g) - h(i)).style(
              "fill",
              "var(--frepple-color-capacity-confirmed, #113C5E)"
            ), g = i), M > 0 && 3 in m && (i = g + M, 5 in m && (i -= V.load_confirmed), t.append("rect").attr("width", j).attr("y", h(i)).attr("height", h(g) - h(i)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), g = i), U > 0 && (i = g + U, t.append("rect").attr("width", j).attr("y", h(i)).attr("height", h(g) - h(i)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in m) {
              const v = 1 in m ? V.available + V.unavailable : V.available;
              k.push([F(s[V.bucket].name), h(v)]), k.push([F(s[V.bucket].name) + j, h(v)]);
            }
            t.append("rect").attr("height", B).attr("width", j).attr("fill-opacity", 0).on("click", function(v) {
              if (r.event.defaultPrevented || v.load + v.setup == 0) return;
              r.select("#tooltip").style("display", "none");
              const et = v.type, ut = typeof et < "u" && String(et).includes("bucket");
              window.location = `${$}/data/input/operationplanresource/resource/${W(v.resource)}/?noautofilter&operationplan__startdate__lt=${s[v.bucket].enddate}` + (ut ? "&operationplan__startdate__gte=" : z() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + s[v.bucket].startdate, r.event.stopPropagation();
            }).on("mouseenter", function(v) {
              d && d.showTooltip && d.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + s[v.bucket].name + "&nbsp;" + v.perc + "%</div><table><tr><td>" + S(f("available")) + '</td><td style="text-align:center">' + P(v.available) + "</td></tr><tr><td>" + S(f("unavailable")) + '</td><td style="text-align:center">' + P(v.unavailable) + "</td></tr><tr><td>" + S(f("setup")) + '</td><td style="text-align:center">' + P(v.setup) + "</td></tr><tr><td>" + S(f("load")) + '</td><td style="text-align:center">' + P(v.load) + "</td></tr><tr><td>" + S(f("load confirmed")) + '</td><td style="text-align:center">' + P(v.load_confirmed) + "</td></tr></table>"
              );
            }).on("mouseleave", () => d && d.hideTooltip()).on("mousemove", () => d && d.moveTooltip());
          }), 0 in m) {
            const V = r.svg.line().x((t) => t[0]).y((t) => t[1]);
            K.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", V(k));
          }
          const O = r.svg.axis().scale(h).orient("left").tickFormat(r.format("s"));
          if (!e)
            d && d.miniAxis && K.append("g").attr("class", "miniaxis").call(d.miniAxis.bind(O));
          else {
            K.append("g").attr("class", "y axis").call(O);
            const V = Math.ceil(s.length / a * I * 10) || 1, t = [];
            for (const U in s)
              U % V === 0 && t.push(s[U].name);
            const i = r.svg.axis().scale(F).tickValues(t).orient("bottom");
            K.append("g").attr("class", "x axis").attr("transform", "translate(0," + B + ")").call(i);
            const g = K.append("g"), M = [
              [
                S(f("available")),
                "var(--frepple-color-capacity-available, #8BBA00)",
                0
              ],
              [
                S(f("unavailable")),
                "var(--frepple-color-capacity-unavailable, #F6BD0F)",
                1
              ],
              [S(f("setup")), "var(--frepple-color-capacity-setup, #2B95EC)", 2],
              [S(f("load")), "var(--frepple-color-capacity-load, #AFD8F8)", 3],
              [
                S(f("load confirmed")),
                "var(--frepple-color-capacity-confirmed, #113C5E)",
                4
              ],
              [
                S(f("overload")),
                "var(--frepple-color-capacity-overload, #FF0000)",
                -2
              ]
            ];
            let E = 0;
            for (const U of M)
              U[2] !== -1 && (U[2] >= 0 && !(U[2] in m) || (g.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", U[1]).attr("transform", "translate(0," + (E * 20 + 10) + ")"), g.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(U[0]).attr("transform", "translate(0," + (E * 20 + 10) + ")"), E += 1));
          }
        });
      }
      function rt(l, b) {
        kt(p, l, b, L);
      }
      function pt(l) {
        Ot(p, l, L);
      }
      function H(l) {
        Mt(p, l);
      }
      function Y(l) {
        Rt(p, l);
      }
      const ct = At();
      return { init: R, setMode: Y, crosses: G, mount: rt, update: pt, destroy: H, singleSize: ct };
    }
    return ht(St, y), ($, f) => (yt(), bt(mt(qt), {
      title: u.title,
      "post-title": u.postTitle,
      "help-url": u.helpUrl
    }, {
      toolicons: at((c) => [
        it($.$slots, "toolicons", st(lt(c)))
      ]),
      "toolicons-extra": at((c) => [
        it($.$slots, "toolicons-extra", st(lt(c)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
};
function Qt(u) {
  return u ? String(u).replace(/_/g, "_5F").replace(/:/g, "_3A").replace(/\//g, "_2F").replace(/#/g, "_23").replace(/\?/g, "_3F").replace(/;/g, "_3B").replace(/@/g, "_40").replace(/&/g, "_26").replace(/=/g, "_3D").replace(/\+/g, "_2B").replace(/\$/g, "_24").replace(/,/g, "_2C").replace(/"/g, "_22").replace(/</g, "_3C").replace(/>/g, "_3E").replace(/%/g, "_25").replace(/\\/g, "_5C").replace(/\t/g, "%09") : "";
}
function zt(u) {
  return String(u ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
const Yt = {
  __name: "ProblemReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(u) {
    function y({ prefix: $ = "" } = {}) {
      function f(c, w, X) {
        let N;
        if (X.entity === "material") N = "input/buffer";
        else if (X.entity === "capacity") N = "input/resource";
        else if (X.entity === "forecast") {
          const s = X.owner.substring(0, X.owner.lastIndexOf(" - "));
          return zt(c) + '<a href="' + $ + "/detail/forecast/forecast/" + Qt(s) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
        } else X.entity === "demand" ? N = "input/demand" : N = "input/operation";
        return zt(c) + '<a href="' + $ + "/detail/" + N + "/" + Qt(c) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
      }
      return { globals: { probfmt: f } };
    }
    return ht(Vt, y), ($, f) => (yt(), bt(mt(Nt), {
      title: u.title,
      "post-title": u.postTitle,
      "help-url": u.helpUrl
    }, {
      save_undo_buttons: at((c) => [
        it($.$slots, "save_undo_buttons", st(lt(c)))
      ]),
      toolicons: at((c) => [
        it($.$slots, "toolicons", st(lt(c)))
      ]),
      "toolicons-extra": at((c) => [
        it($.$slots, "toolicons-extra", st(lt(c)))
      ]),
      after_table: at((c) => [
        it($.$slots, "after_table", st(lt(c)))
      ]),
      "empty-message": at((c) => [
        it($.$slots, "empty-message", st(lt(c)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
};
function Zt({ prefix: u = "", t: y = ($) => $ } = {}) {
  function $(N) {
    let s = parseInt(N.color);
    if (N.inventory_item || N.leadtime) {
      if (!isNaN(s))
        return s >= 100 && s < 999999 ? "#008000" : s === 0 ? "#f00" : s === 999999 ? "white" : (s = Math.round(s / 100 * 255), "rgb(255," + s + ",0)");
    } else {
      const o = Math.round(parseInt(N.delay) / 8640) / 10;
      if (parseInt(N.criticality) === 999) return "#f00";
      if (o < 0 || o === 0) return "#008000";
      if (o > 0)
        return s > 100 || s < 0 ? "#f00" : "rgb(255," + Math.round(s / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function f(N) {
    return typeof N == "string" || N instanceof String ? N.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : N;
  }
  function c(N, s, o) {
    const m = window.gantt, p = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, R = window.jQuery("#jqgh_grid_operationplans").width() || 1, z = R / 1e4, G = 1e4 / R * 0.5, L = [], rt = (o.operationplans || []).slice().sort((H, Y) => {
      const ct = Number(H.start_ts ?? H.startdate ?? H.x ?? 0), l = Number(Y.start_ts ?? Y.startdate ?? Y.x ?? 0);
      if (ct !== l) return ct - l;
      const b = Number(H.end_ts ?? H.enddate ?? (H.x ?? 0) + (H.w ?? 0)), x = Number(Y.end_ts ?? Y.enddate ?? (Y.x ?? 0) + (Y.w ?? 0));
      if (b !== x) return b - x;
      const r = Number(H.x) || 0, d = Number(Y.x) || 0;
      if (r !== d) return r - d;
      const T = Number(H.w) || 0, q = Number(Y.w) || 0;
      return T !== q ? T - q : String(H.reference || "").localeCompare(String(Y.reference || ""));
    }), pt = [];
    for (const H of rt) {
      const Y = Number(H.x) || 0, ct = Math.max(Number(H.w) || 0, 1), l = Y + ct;
      let b = 0;
      for (; b < L.length; ++b)
        if (Y >= L[b] - G) {
          L[b] = l;
          break;
        }
      b >= L.length && L.push(l);
      const x = p[H.type] || "";
      let d = `<a href="${x ? `${u}/data/input/${x}/?reference=${encodeURIComponent(String(H.reference || ""))}` : "#"}"><rect class="opplan" x="${Y}" y="${-b * m.rowsize}" fill="${$(H)}" width="${ct}" height="${m.rowsize - 3}"`;
      H.status === "proposed" && (d += ' fill-opacity="0.5"');
      for (const [T, q] of Object.entries(H))
        q != null && (T === "w" || T === "x" || (d += ` data-${T}="${f(String(q))}"`));
      d += "/></a>", pt.push(d);
    }
    return pt.push(
      `<line x1="${o.due}" y1="${m.rowsize}" x2="${o.due}" y2="-${L.length * m.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), pt.push(
      `<line x1="${o.current}" y1="${m.rowsize}" x2="${o.current}" y2="-${L.length * m.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${m.rowsize * L.length + 3}px"><g class="transformer" transform="scale(${z},1) translate(0, ${(L.length - 1) * m.rowsize + 3})" title="${L.length}">` + pt.join(`
`) + "</g></svg>";
  }
  function w(N) {
    if (N === void 0 || N === "") return "";
    let s = "";
    for (const o in N)
      s += N[o] + `<a href="${u}/detail/input/resource/` + window.admin_escape(N[o]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return s;
  }
  function X() {
    const N = this, s = (L) => window.jQuery(N).attr("data-" + L), o = window.gettext || ((L) => L);
    let m = "", p = Math.round(parseFloat(parseInt(s("delay"))) / 8640) / 10;
    p < 0.1 ? p = "" + -p + " days early" : p > 0.1 ? p = "" + p + " days late" : p = "on time", s("description") && (m += o("description") + ": " + s("description") + "<br>"), s("batch") && (m += o("batch") + ": " + s("batch") + "<br>");
    const R = s("type"), z = (L) => window.grid ? window.grid.formatNumber(L) : L, G = (L) => o(L) + "<br>" + (s("operation") ? s("operation") + "<br>" : "") + o("reference") + ": " + s("reference") + "<br>" + m + o("start") + ": " + s("startdate") + "<br>" + o("end") + ": " + s("enddate") + "<br>" + o("quantity") + ": " + z(parseFloat(s("quantity"))) + "<br>" + (s("required_quantity") != null ? o("required quantity") + ": " + z(parseFloat(s("required_quantity"))) + "<br>" : "") + o("criticality") + ": " + s("criticality") + "<br>" + o("delay") + ": " + p + "<br>" + o("status") + ": " + o(s("status")) + "<br>";
    return R === "MO" ? G("manufacturing order") : R === "WO" ? G("work order") : R === "PO" ? G("purchase order").replace(
      "<br>",
      " " + s("item") + " @ " + s("location") + "<br>" + (s("supplier") ? o("supplier") + ": " + s("supplier") + "<br>" : "")
    ) : R === "DO" ? G("distribution order").replace(
      "<br>",
      " " + s("item") + " @ " + s("location") + "<br>" + (s("origin") ? o("origin") + ": " + s("origin") + "<br>" : "")
    ) : R === "STCK" ? o("inventory") + "<br>" + s("item") + " @ " + s("location") + "<br>" + o("quantity") + ": " + z(parseFloat(s("quantity"))) + "<br>" : R === "DLVR" ? o("customer delivery") + "<br>" + m + s("item") + " @ " + s("location") + "<br>" + o("demand") + ": " + s("demand") + "<br>" + o("start") + ": " + s("startdate") + "<br>" + o("end") + ": " + s("enddate") + "<br>" + o("quantity") + ": " + z(parseFloat(s("quantity"))) + "<br>" + o("criticality") + ": " + s("criticality") + "<br>" + o("delay") + ": " + p + "<br>" + o("status") + ": " + o(s("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: {
      ganttcell: c,
      reslistfmt: w,
      buildcolor: $,
      escapeAttribute: f,
      buildtooltip: X
    },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(N) {
      if (window.jQuery("#curerror").html(""), N.rows && N.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(y("This demand has not been planned"))
        );
        return;
      }
      window.jQuery("#grid").jqGrid("gridResize", { shrinkToFit: !1 }), window.jQuery("svg rect").each(function() {
        window.bootstrap.Tooltip.getOrCreateInstance(this, {
          title: X,
          animation: !1,
          html: !0,
          container: "body",
          offset: [0, 7],
          customClass: "opacity-100"
        });
      });
    }
  };
}
const te = {
  __name: "PeggingReportView",
  setup(u) {
    return ht(Wt, Zt), (y, $) => (yt(), bt(mt(Nt), {
      "post-title": mt(ft)("plan"),
      "help-url": "user-interface/plan-analysis/demand-gantt-report.html"
    }, {
      save_undo_buttons: at((f) => [
        it(y.$slots, "save_undo_buttons", st(lt(f)))
      ]),
      toolicons: at((f) => [
        it(y.$slots, "toolicons", st(lt(f)))
      ]),
      "toolicons-extra": at((f) => [
        it(y.$slots, "toolicons-extra", st(lt(f)))
      ]),
      after_table: at((f) => [
        it(y.$slots, "after_table", st(lt(f)))
      ]),
      _: 3
    }, 8, ["post-title"]));
  }
}, vt = (u, y = "output") => ($, f, c, w) => ({
  path: $,
  name: f,
  component: u,
  ...w !== void 0 ? { props: w } : {},
  meta: { app: y, reportKey: c }
}), Ct = vt(Lt), ee = vt(Kt), It = vt(Ht), jt = vt(Jt), Et = vt(Xt), wt = vt(Yt), oe = vt(te), re = [
  // Cross-tabulation reports. Each view imports its own D3 pivot renderer.
  Ct(
    "/buffer/",
    "output-buffer-list",
    "freppledb.output.views.buffer.OverviewReport",
    {
      title: ft("Inventory report"),
      helpUrl: "user-interface/plan-analysis/inventory-report.html"
    }
  ),
  Ct(
    "/buffer/:name(.+)/",
    "output-buffer-detail",
    "freppledb.output.views.buffer.OverviewReport"
  ),
  Ct(
    "/buffer/item/:name(.+)/",
    "output-buffer-item",
    "freppledb.output.views.buffer.OverviewReport"
  ),
  // The demand report serves two Django renderers (with/without forecast);
  // DemandReportView honors the server's meta.renderer choice.
  ee(
    "/demand/",
    "output-demand-list",
    "freppledb.output.views.demand.OverviewReport",
    {
      title: ft("Demand report"),
      postTitle: ft("plan"),
      helpUrl: "user-interface/plan-analysis/demand-report.html"
    }
  ),
  jt(
    "/distribution/",
    "output-distribution-list",
    "freppledb.output.views.operation.DistributionReport",
    {
      kind: "distribution",
      title: ft("Distribution order summary"),
      helpUrl: "user-interface/plan-analysis/distribution-order-summary.html"
    }
  ),
  It(
    "/operation/",
    "output-operation-list",
    "freppledb.output.views.operation.OverviewReport",
    {
      title: ft("Manufacturing order summary"),
      helpUrl: "user-interface/plan-analysis/manufacturing-order-summary.html"
    }
  ),
  It(
    "/operation/:name(.+)/",
    "output-operation-detail",
    "freppledb.output.views.operation.OverviewReport"
  ),
  jt(
    "/purchase/",
    "output-purchase-list",
    "freppledb.output.views.operation.PurchaseReport",
    {
      kind: "purchase",
      title: ft("Purchase order summary"),
      helpUrl: "user-interface/plan-analysis/purchase-order-summary.html"
    }
  ),
  // The resource report.
  Et(
    "/resource/",
    "output-resource",
    "freppledb.output.views.resource.OverviewReport",
    {
      title: ft("Resource report"),
      helpUrl: "user-interface/plan-analysis/resource-report.html"
    }
  ),
  Et(
    "/resource/:name(.+)/",
    "output-resource-detail",
    "freppledb.output.views.resource.OverviewReport"
  ),
  // Problem and constraint reports. ProblemReportView imports the cell
  // formatters shared by all of them.
  wt(
    "/problem/",
    "output-problem-list",
    "freppledb.output.views.problem.Report",
    {
      title: ft("Problem report"),
      helpUrl: "user-interface/plan-analysis/problem-report.html"
    }
  ),
  wt(
    "/constraint/",
    "output-constraint-list",
    "freppledb.output.views.constraint.BaseReport",
    {
      title: ft("Constraint report"),
      helpUrl: "user-interface/plan-analysis/constraint-report.html"
    }
  ),
  wt(
    "/constraintbuffer/:name(.+)/",
    "output-constraint-buffer",
    "freppledb.output.views.constraint.ReportByBuffer"
  ),
  wt(
    "/constraintdemand/:name(.+)/",
    "output-constraint-demand",
    "freppledb.output.views.constraint.ReportByDemand"
  ),
  wt(
    "/constraintoperation/:name(.+)/",
    "output-constraint-operation",
    "freppledb.output.views.constraint.ReportByOperation"
  ),
  wt(
    "/constraintresource/:name(.+)/",
    "output-constraint-resource",
    "freppledb.output.views.constraint.ReportByResource"
  ),
  // The pegging tree. PeggingReportView imports the tree renderer.
  oe(
    "/demandpegging/:name(.+)/",
    "output-demandpegging",
    "freppledb.output.views.pegging.ReportByDemand"
  )
], ne = "output", ae = 200, le = { app: ne, order: ae, routes: re };
export {
  ne as app,
  le as default,
  ae as order,
  re as routes
};
