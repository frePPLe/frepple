import { provide as yt, openBlock as bt, createBlock as vt, unref as _t, withCtx as it, renderSlot as st, normalizeProps as lt, guardReactiveProps as ct } from "vue";
import { PivotRendererKey as qt, PivotReportView as At, FormatterCreatorKey as Wt, GridReportView as Vt, TreeCreatorKey as Gt, t as Y, defineRouteTitle as mt } from "@spa";
function Dt(i) {
  if (i)
    try {
      if (typeof i.matches == "function" && i.matches("#graph,[data-d3-single]"))
        return i;
      if (typeof i.querySelector == "function") {
        const l = i.querySelector("#graph,[data-d3-single]");
        if (l) return l;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function It() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function Ft(i, l, f) {
  const _ = It();
  let p = 0, $ = 0;
  if (i && (p = i.clientWidth || 0, $ = i.clientHeight || 0), (!p || !$) && _)
    try {
      !p && l && (p = _(l).width() || 0), !$ && f && ($ = _(f).height() || 0);
    } catch {
    }
  return { width: p, height: $ };
}
function xt(i, l) {
  if (i && typeof i.querySelector == "function") {
    const _ = i.querySelector(l);
    if (_ && _.clientWidth) return _.clientWidth;
    if (i.clientWidth) return i.clientWidth;
  }
  const f = It();
  if (f)
    try {
      const _ = f(l).width();
      if (_) return _;
    } catch {
    }
  return 0;
}
function Pt({ hostEl: i, singleEl: l, single: f }) {
  if (f) return l ? [l] : [];
  const _ = It(), p = i || (typeof document < "u" ? document : null);
  if (_ && p)
    try {
      if (p === document) return _("#grid").find(".graph").toArray();
      const $ = _(p).find(".graph").toArray();
      if ($.length) return $;
    } catch {
    }
  return p && typeof p.querySelectorAll == "function" ? Array.from(p.querySelectorAll(".graph")) : [];
}
function Lt(i) {
  const l = i || (typeof document < "u" ? document : null);
  if (!(!l || typeof l.querySelectorAll != "function"))
    try {
      l.querySelectorAll("svg").forEach((f) => f.remove());
    } catch {
    }
}
const P = (i) => i && i.charAt(0).toUpperCase() + i.slice(1), F = (i, l) => window.grid.formatNumber(i, l), W = (i) => window.admin_escape(i);
function kt(i = "table") {
  return { mountRoot: null, currentMode: i || "table" };
}
function Ot(i, l, f, _) {
  i.mountRoot = l || null, f && _(f, l);
}
function Mt(i, l, f) {
  l && f(l, i.mountRoot);
}
function Rt(i, l) {
  try {
    Lt(l || i.mountRoot);
  } catch {
  }
  i.mountRoot = null;
}
function Bt(i, l) {
  i.currentMode = l || "table";
}
function ht(i) {
  return `&nbsp;<a href="${i}"><span class="context cross fa fa-caret-right"></span></a>`;
}
function Tt({
  high: i = 800,
  low: l = 550,
  tall: f = 360,
  short: _ = 450
} = {}) {
  return function() {
    if (typeof window > "u" || !window.jQuery) return null;
    const $ = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 60,
      height: $ > i || $ < l ? f : $ - _
    };
  };
}
const Kt = {
  __name: "BufferReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(i) {
    const l = {
      inventory: "var(--frepple-color-inventory, #8BBA00)",
      safetystock: "var(--frepple-color-safetystock, #FF0000)",
      consumed: "var(--frepple-color-consumed, #F6BD0F)",
      consumedConfirmed: "var(--frepple-color-consumed-confirmed, #7B5E08)",
      produced: "var(--frepple-color-produced, #2B95EC)",
      producedConfirmed: "var(--frepple-color-produced-confirmed, #113C5E)",
      backlog: "var(--frepple-color-backlog, #000000)"
    };
    function f({
      prefix: _ = "",
      t: p = (c) => c,
      mode: $ = "table",
      d3: H = null,
      graph: N = null
    } = {}) {
      const c = {}, o = {};
      let g = [];
      const m = kt($);
      let R = [], Q = [];
      function G(e, r, h) {
        R = e || [], Q = r || [], g = h || [];
        for (const a in c) delete c[a];
        for (const a in o) delete o[a];
        for (let a = 0; a < R.length; a++)
          c[a] = R[a].key, o[R[a].key] = a;
      }
      function L(e, r, h) {
        return `${_}/data/input/operationplanmaterial/buffer/${W(e.buffer)}/?flowdate__gte=${r.colModel.startdate}&flowdate__lt=${r.colModel.enddate}` + (h ? `&${h}` : "") + "&noautofilter";
      }
      function rt(e) {
        return e.batch === void 0 || e.batch === "" ? "" : "&batch=" + W(e.batch);
      }
      const ut = {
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
      function J(e, r, h) {
        if (e === "consumedSO" || e === "consumedFcst") {
          const a = e === "consumedSO";
          return `${_}/data/input/deliveryorder/consumed/${W(r.item)}/${W(r.location)}/${h.colModel.startdate}/${h.colModel.enddate}/?noautofilter${rt(r)}&orders=${a ? "True" : "False"}`;
        }
        if (e.startsWith("work_in_progress_mo")) {
          let a = "";
          return e === "work_in_progress_mo_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed&noautofilter" : e === "work_in_progress_mo_proposed" && (a = "&operationplan__status=proposed&noautofilter"), `${_}/data/input/manufacturingorder/operationplanmaterial/${W(r.item)}/${W(r.location)}/${h.colModel.enddate}/?noautofilter${rt(r)}${a}`;
        }
        if (e.startsWith("on_order_po") || e === "proposed_ordering") {
          if (e === "proposed_ordering")
            return `${_}/data/input/purchaseorder/?noautofilter&item=${W(r.item)}&location=${W(r.location)}&startdate__lt=${h.colModel.enddate}&startdate__gte=${h.colModel.startdate}&status=proposed${rt(r)}`;
          let a = "";
          return e === "on_order_po_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed" : e === "on_order_po_proposed" && (a = "&operationplan__status=proposed"), `${_}/data/input/purchaseorder/operationplanmaterial/${W(r.item)}/${W(r.location)}/${h.colModel.enddate}/?noautofilter${rt(r)}${a}`;
        }
        if (e.startsWith("in_transit_do")) {
          let a = "";
          return e === "in_transit_do_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed" : e === "in_transit_do_proposed" && (a = "&operationplan__status=proposed"), `${_}/data/input/distributionorder/operationplanmaterial/${W(r.item)}/${W(r.location)}/${h.colModel.enddate}/?noautofilter${rt(r)}${a}`;
        }
        if (e === "open_orders" || e === "total_demand") {
          const a = e === "open_orders" ? "due__" : "demand__due__", B = h.colModel.startdate;
          return `${_}/data/input/demand/?noautofilter&item=${W(r.item)}&location=${W(r.location)}&${a}gte=${B}&${a}${h.colModel.enddate ? "lt" : "lte"}=${h.colModel.enddate}${rt(r)}`;
        }
        if (e === "net_forecast")
          return `${_}/forecast/?noautofilter&item=${W(r.item)}&location=${W(r.location)}`;
        if (e === "order_backlog" || e === "forecast_backlog" || e === "total_backlog") {
          const a = e === "forecast_backlog" ? "orders=False&" : "";
          return `${_}/data/input/deliveryorder/?noautofilter&item=${W(r.item)}&location=${W(r.location)}&${a}duedate__lt=${h.colModel.enddate}&enddate__gte=${h.colModel.enddate}${rt(r)}`;
        }
        return ut[e] ? L(r, h, ut[e]) : null;
      }
      function Z(e, r, h) {
        const a = e[o.startoh], B = e[o.safetystock];
        let A;
        a < 0 && !r.colModel.history ? A = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">' : a >= B || B === 0 || r.colModel.history ? A = "<div>" : A = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' + Math.round(a / B * 165) + ",0,0.2) 40%, rgba(255," + Math.round(a / B * 165) + ',0,0.2) 60%, white 100%)">';
        for (const z in Q) {
          const D = c[Q[z]];
          switch (D) {
            case "startohdoc":
              r.colModel.history || (A += e[Q[z]]), A += "<br>";
              break;
            case "startoh":
              e[Q[z]] !== null && (a < 0 || !(a >= B || B === 0) ? A += '<span style="color: red; font-weight: bold">' + F(e[Q[z]]) + "</span>" : A += F(e[Q[z]])), A += "<br>";
              break;
            case "safetystock":
              e[Q[z]] !== null && (A += F(e[Q[z]])), A += "<br>";
              break;
            case "color":
              r.colModel.history ? A += "<br>" : e[o.color] !== 0 ? A += F(
                h.is_ip_buffer === "True" ? e[o.color] : Math.abs(e[o.color])
              ) + (h.is_ip_buffer === "True" ? " %" : " days " + (e[o.color] < 0 ? "early" : "late")) + "<br>" : A += "0" + (h.is_ip_buffer === "True" ? " %" : "") + "<br>";
              break;
            default: {
              const j = R[Q[z]];
              if (r.colModel.history) {
                A += "<br>";
                break;
              }
              if (j && j.hidden) {
                A += "<br>";
                break;
              }
              const b = e[o[D]];
              if (b !== 0 && b !== null && b !== void 0) {
                const at = J(D, h, r);
                A += F(b) + (at ? ht(at) : "") + "<br>";
              } else A += "0<br>";
            }
          }
        }
        return A += "</div>", A;
      }
      function dt(e, r = null) {
        r && (m.mountRoot = r);
        const h = r || m.mountRoot, a = H;
        if (!a) return;
        const B = N;
        window.jQuery("#curerror").html("");
        const A = Dt(h), z = !!A, D = z ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, j = z ? A : null, b = z ? Ft(A, "#graph", "#graph") : { width: xt(h, "#grid_graph"), height: 80 }, at = Math.max(b.width - D.left - D.right, 0), C = b.height - D.top - D.bottom, tt = /* @__PURE__ */ new Set();
        for (const t of Q) tt.add(R[t].key);
        const K = [];
        let S = 0;
        for (const t in g)
          K.push(g[t].name), S = Math.max(g[t].name.length, S);
        const et = a.scale.ordinal().domain(K).rangeRoundBands([0, at], 0), k = et.rangeBand();
        !z && m.currentMode === "graph" && B && B.header && B.header(D.left, et);
        const O = a.scale.linear().rangeRound([C, 0]);
        (z ? [j] : Pt({ hostEl: h, singleEl: A, single: z })).forEach((t, s) => {
          window.jQuery(t).html("");
          const y = a.select(t).append("svg").attr("class", "graphcell").attr("width", at + D.left + D.right).attr("height", C + D.top + D.bottom).append("g").attr("transform", "translate(" + D.left + "," + D.top + ")");
          let M = 0, E = 0;
          const U = [];
          for (const nt in g) {
            const I = e.rows[s][g[nt].name];
            U.push({
              buffer: e.rows[s].buffer,
              bucket: nt,
              startinv: I[o.startoh],
              startohdoc: I[o.startohdoc],
              safetystock: I[o.safetystock],
              consumed: I[o.consumed],
              consumed_proposed: I[o.consumed_proposed],
              consumed_confirmed: I[o.consumed_confirmed],
              consumedMO: I[o.consumedMO],
              consumedDO: I[o.consumedDO],
              consumedMO_confirmed: I[o.consumedMO_confirmed],
              consumedMO_proposed: I[o.consumedMO_proposed],
              consumedDO_confirmed: I[o.consumedDO_confirmed],
              consumedDO_proposed: I[o.consumedDO_proposed],
              consumedSO: I[o.consumedSO],
              consumedFcst: I[o.consumedFcst],
              produced: I[o.produced],
              produced_confirmed: I[o.produced_confirmed],
              produced_proposed: I[o.produced_proposed],
              producedMO: I[o.producedMO],
              producedDO: I[o.producedDO],
              producedPO: I[o.producedPO],
              producedMO_proposed: I[o.producedMO_proposed],
              producedDO_proposed: I[o.producedDO_proposed],
              producedPO_proposed: I[o.producedPO_proposed],
              producedMO_confirmed: I[o.producedMO_confirmed],
              producedDO_confirmed: I[o.producedDO_confirmed],
              producedPO_confirmed: I[o.producedPO_confirmed],
              endinv: I[o.endoh],
              total_in_progress: I[o.total_in_progress],
              work_in_progress_mo: I[o.work_in_progress_mo],
              on_order_po: I[o.on_order_po],
              in_transit_do: I[o.in_transit_do],
              total_demand: I[o.total_demand],
              total_backlog: I[o.total_backlog],
              reasons: I[o.reasons]
            });
            for (const X of Q) {
              const pt = c[X];
              if (pt === "startoh" || pt === "safetystock" || pt === "consumed" || pt === "produced" || pt === "endoh" || pt === "total_backlog") {
                const gt = I[X];
                gt < E && (E = gt), gt > M && (M = gt);
              }
            }
          }
          O.domain([E, M]);
          const w = O(0);
          let ot;
          y.selectAll("g").data(U).enter().append("g").attr(
            "transform",
            (nt) => "translate(" + et(g[nt.bucket].name) + ",0)"
          ).each(function(nt) {
            const I = a.select(this);
            if (nt.produced > 0 && tt.has("produced")) {
              ot = O(nt.produced);
              const X = O(nt.produced_confirmed);
              nt.produced_confirmed > 0 && I.append("rect").attr("width", k / 2).attr("height", w - X).attr("x", k / 2).attr("y", X).style("fill", l.producedConfirmed), nt.produced_proposed > 0 && I.append("rect").attr("width", k / 2).attr("height", X - ot).attr("x", k / 2).attr("y", ot).style("fill", l.produced);
            }
            if (nt.consumed > 0 && tt.has("consumed")) {
              ot = O(nt.consumed);
              const X = O(nt.consumed_confirmed);
              nt.consumed_confirmed > 0 && I.append("rect").attr("width", k / 2).attr("height", w - X).attr("y", X).style("fill", l.consumedConfirmed), nt.consumed_proposed > 0 && I.append("rect").attr("width", k / 2).attr("height", X - ot).attr("y", ot).style("fill", l.consumed);
            }
            I.append("rect").attr("height", C).attr("width", k).attr(
              "fill-opacity",
              (X) => X.startinv >= 0 && (X.startinv >= X.safetystock || X.safetystock === 0) ? 0 : 0.2
            ).attr("fill", (X) => X.startinv < 0 ? "url(#gradient_0)" : X.startinv >= X.safetystock || X.safetystock === 0 ? null : "url(#gradient_undefined)").on("click", function(X) {
              a.event.defaultPrevented || X.produced === 0 && X.consumed === 0 || (window.location = `${_}/data/input/operationplanmaterial/buffer/${W(X.buffer)}/?noautofilter&flowdate__gte=${g[X.bucket].startdate}&flowdate__lt=${g[X.bucket].enddate}`, a.event.stopPropagation());
            }).on("mouseenter", function(X) {
              const pt = v(X, g[X.bucket]);
              B && B.showTooltip && B.showTooltip(pt);
            }).on("mouseleave", () => B && B.hideTooltip()).on("mousemove", () => B && B.moveTooltip());
          }), d(
            y,
            U,
            tt,
            "total_backlog",
            "total_backlog",
            l.backlog,
            et,
            O,
            k
          ), d(
            y,
            U,
            tt,
            "safetystock",
            "safetystock",
            l.safetystock,
            et,
            O,
            k
          ), tt.has("startoh") ? d(
            y,
            U,
            tt,
            "startoh",
            "startinv",
            l.inventory,
            et,
            O,
            k
          ) : tt.has("endoh") && d(
            y,
            U,
            tt,
            "endoh",
            "endinv",
            l.inventory,
            et,
            O,
            k
          );
          const ft = a.svg.axis().scale(O).orient("left").tickFormat(a.format("s"));
          if (!z && B && B.miniAxis)
            y.append("g").attr("class", "miniaxis").call(B.miniAxis.bind(ft));
          else {
            y.append("g").attr("class", "y axis").call(ft), E < 0 && M > 0 && y.append("line").attr("x1", 0).attr("x2", at).attr("y1", O(0)).attr("y2", O(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
            const nt = Math.ceil(g.length / at * S * 10) || 1, I = [];
            for (const St in g)
              St % nt === 0 && I.push(g[St].name);
            const X = a.svg.axis().scale(et).tickValues(I).orient("bottom");
            y.append("g").attr("class", "x axis").attr("transform", "translate(0," + C + ")").call(X);
            const pt = [];
            Q.includes(parseInt(o.startoh)) ? pt.push([p("start inventory"), l.inventory]) : Q.includes(parseInt(o.endoh)) && pt.push([p("end inventory"), l.inventory]), Q.includes(parseInt(o.safetystock)) && pt.push([p("safety stock"), l.safetystock]), pt.push([p("consumed"), l.consumed]), pt.push([p("consumed confirmed"), l.consumedConfirmed]), pt.push([p("produced"), l.produced]), pt.push([p("produced confirmed"), l.producedConfirmed]), Q.includes(parseInt(o.total_backlog)) && pt.push([p("total backlog"), l.backlog]);
            const gt = y.append("g");
            let Ct = 0;
            for (const St of pt)
              gt.append("rect").attr("x", at + 82).attr("width", 18).attr("height", 18).style("fill", St[1]).attr("transform", "translate(0," + (Ct * 20 + 10) + ")"), gt.append("text").attr("x", at + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(St[0]).attr("transform", "translate(0," + (Ct * 20 + 10) + ")"), ++Ct;
          }
        });
      }
      function d(e, r, h, a, B, A, z, D, j) {
        if (!h.has(a)) return;
        const b = H;
        if (!b) return;
        const at = b.svg.line().x((C) => z(g[C.bucket].name) + j / 2).y((C) => D(C[B]));
        e.append("svg:path").attr("class", "graphline").attr("stroke", A).attr("d", at(r));
      }
      function v(e, r) {
        const h = F;
        if (r.history)
          return '<div style="text-align:center; font-style:italic">' + p("Archived") + " " + r.name + "</div><table><tr><td>" + p("start inventory") + '</td><td class="text-end">' + h(e.startinv) + "</td></tr><tr><td>" + p("safety stock") + '</td><td class="text-end">' + h(e.safetystock) + "</td></tr></table>";
        let a = '<div style="text-align:center; font-weight:bold">' + r.name + "</div><table><tr><td>" + p("start inventory days of cover") + '</td><td class="text-end">' + e.startohdoc + " " + p("days") + "</td></tr><tr><td>" + p("start inventory") + '</td><td class="text-end">' + h(e.startinv);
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
        for (const [A, z, D] of B)
          z && (a += `</td></tr><tr><td>${p(A)}</td><td class="text-end">${D} ${h(z)}`);
        if (a += "</td></tr><tr><td>" + p("end inventory") + '</td><td class="text-end">= ' + h(e.startinv + e.produced - e.consumed), e.safetystock && (a += "</td></tr><tr><td>" + p("safety stock") + '</td><td class="text-end">' + h(e.safetystock)), e.total_in_progress && (a += "</td></tr><tr><td>" + p("total in progress") + '</td><td class="text-end">' + h(e.total_in_progress)), e.work_in_progress_mo && (a += "</td></tr><tr><td>" + p("work in progress MO") + '</td><td class="text-end">' + h(e.work_in_progress_mo)), e.on_order_po && (a += "</td></tr><tr><td>" + p("on order PO") + '</td><td class="text-end">' + h(e.on_order_po)), e.in_transit_do && (a += "</td></tr><tr><td>" + p("in transit DO") + '</td><td class="text-end">' + h(e.in_transit_do)), e.total_demand && (a += "</td></tr><tr><td>" + p("total demand") + '</td><td class="text-end">' + h(e.total_demand)), e.total_backlog && (a += "</td></tr><tr><td>" + p("total backlog") + '</td><td class="text-end">' + h(e.total_backlog)), a += "</td></tr></table>", e.reasons) {
          a += '<div style="text-align:center; font-weight:bold">' + p("constraints") + '</div><table style="white-space:nowrap">';
          for (const A of e.reasons)
            a += "<tr><td>" + A[0] + "</td><td>" + A[1] + "</td></tr>";
          a += "</table>";
        }
        return a;
      }
      function x(e, r) {
        Ot(m, e, r, dt);
      }
      function n(e) {
        Mt(m, e, dt);
      }
      function u(e) {
        Rt(m, e);
      }
      function T(e) {
        Bt(m, e);
      }
      function q(e) {
        if (typeof window > "u" || !window.jQuery) return null;
        const r = window.jQuery;
        let a = r(window).height() - r(e).offset().top - Q.length * 21 - 145;
        return a > 350 ? a = 350 : a < 200 && (a = 200), { width: r(window).width() - 60, height: a };
      }
      return {
        init: G,
        setMode: T,
        crosses: Z,
        mount: x,
        update: n,
        destroy: u,
        singleSize: q,
        id_by_field: o,
        field_by_id: c
      };
    }
    return yt(qt, f), (_, p) => (bt(), vt(_t(At), {
      title: i.title,
      "post-title": i.postTitle,
      "help-url": i.helpUrl
    }, {
      toolicons: it(($) => [
        st(_.$slots, "toolicons", lt(ct($)))
      ]),
      "toolicons-extra": it(($) => [
        st(_.$slots, "toolicons-extra", lt(ct($)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
}, Ht = {
  __name: "DemandReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(i) {
    function l({
      prefix: p = "",
      t: $ = (o) => o,
      mode: H = "table",
      d3: N = null,
      graph: c = null
    } = {}) {
      let o = [];
      const g = kt(H);
      let m = [], R = {};
      function Q(d, v, x) {
        m = v || [], o = x || [], R = {};
        for (const n of m) R[n] = 0;
      }
      function G(d, v, x) {
        let n = "";
        for (const u in m)
          switch (m[u]) {
            case 0:
              d[m[u]] != 0 ? n += F(d[m[u]]) + `<a href="${p}/data/input/demand/?noautofilter&due__gte=` + v.colModel.startdate + "&due__lt=" + v.colModel.enddate + "&item__name__ico=" + W(x.item) + "&status__in=" + W("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : n += "0<br>";
              break;
            case 2:
              d[m[u]] != 0 ? n += F(d[m[u]]) + `<a href="${p}/data/input/demand/?noautofilter&deliverydate__gte=` + v.colModel.enddate + "&due__lt=" + v.colModel.enddate + "&item__name__ico=" + W(x.item) + "&status__in=" + W("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : n += "0<br>";
              break;
            default:
              n += F(d[m[u]]) + "<br>";
          }
        return n;
      }
      function L(d, v = null) {
        v && (g.mountRoot = v);
        const x = v || g.mountRoot, n = N;
        if (!n) return;
        const u = c, T = window.jQuery;
        T("#curerror").html("");
        const q = Dt(x), e = !!q, r = e ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, h = e ? Ft(q, "#graph", "#graph") : { width: xt(x, "#grid_graph"), height: 80 }, a = Math.max(h.width - r.left - r.right, 0), B = h.height - r.top - r.bottom, A = [];
        let z = 0;
        for (const C in o)
          A.push(o[C].name), z = Math.max(o[C].name.length, z);
        const D = n.scale.ordinal().domain(A).rangeRoundBands([0, a], 0), j = D.rangeBand();
        !e && g.currentMode === "graph" && u && u.header && u.header(r.left, D);
        const b = n.scale.linear().rangeRound([B, 0]);
        Pt({ hostEl: x, singleEl: q, single: e }).forEach((C, tt) => {
          T(C).html("");
          const K = n.select(C).append("svg").attr("class", "graphcell").attr("width", a + r.left + r.right).attr("height", B + r.top + r.bottom).append("g").attr("transform", "translate(" + r.left + "," + r.top + ")");
          let S = 0, et = 0;
          const k = [];
          for (const t in o) {
            const s = d.rows[tt][o[t].name];
            k.push({
              item: d.rows[tt].item,
              bucket: t,
              demand: s[0],
              supply: s[1],
              backlog: s[2],
              reasons: s[3]
            }), s[2] < et && 2 in R && (et = s[2]), s[0] > S && 0 in R && (S = s[0]), s[1] > S && 1 in R && (S = s[1]), s[2] > S && 2 in R && (S = s[2]);
          }
          b.domain([et, S]);
          const O = b(0);
          if (K.selectAll("g").data(k).enter().append("g").attr(
            "transform",
            (t) => "translate(" + D(o[t.bucket].name) + ",0)"
          ).each(function(t) {
            const s = n.select(this);
            t.demand > 0 && 0 in R && s.append("rect").attr("width", j / 2).attr("height", O - b(t.demand)).attr("x", j / 2).attr("y", b(t.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), t.supply > 0 && 1 in R && s.append("rect").attr("width", j / 2).attr("height", O - b(t.supply)).attr("y", b(t.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), s.append("rect").attr("height", B).attr("width", j).attr("fill-opacity", 0).on("click", function(y) {
              n.event.defaultPrevented || y.demand == 0 && y.backlog == 0 || (n.select("#tooltip").style("display", "none"), window.location = `${p}/data/input/demand/?noautofilter&deliverydate__gte=${o[y.bucket].startdate}&due__lt=${o[y.bucket].enddate}&item__name=${W(y.item)}&status__in=open,quote`, n.event.stopPropagation());
            }).on("mouseenter", function(y) {
              let M = '<div style="text-align:center; font-weight:bold">' + o[y.bucket].name + "</div><table><tr><td>" + P($("sales orders")) + '</td><td style="text-align:center">' + F(y.demand) + "</td></tr><tr><td>" + P($("supply")) + '</td><td style="text-align:center">' + F(y.supply) + "</td></tr><tr><td>" + P($("backlog")) + '</td><td style="text-align:center">' + F(y.backlog) + "</td></tr></table>";
              if (y.reasons) {
                M += '<div style="text-align:center; font-weight:bold">' + P($("constraints")) + '</div><table style="white-space:nowrap">';
                for (const E of y.reasons)
                  M += "<tr><td>" + E[0] + "</td><td>" + E[1] + "</td></tr>";
                M += "</table>";
              }
              u && u.showTooltip(M);
            }).on("mouseleave", () => u && u.hideTooltip()).on("mousemove", () => u && u.moveTooltip());
          }), 2 in R) {
            const t = n.svg.line().x((s) => D(o[s.bucket].name) + j / 2).y((s) => b(s.backlog));
            K.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", t(k));
          }
          const V = n.svg.axis().scale(b).orient("left").tickFormat(n.format("s"));
          if (!e && u && u.miniAxis)
            K.append("g").attr("class", "miniaxis").call(u.miniAxis.bind(V));
          else {
            K.append("g").attr("class", "y axis").call(V);
            const t = Math.ceil(o.length / a * z * 10) || 1, s = [];
            for (const w in o)
              w % t === 0 && s.push(o[w].name);
            const y = n.svg.axis().scale(D).tickValues(s).orient("bottom");
            K.append("g").attr("class", "x axis").attr("transform", "translate(0," + B + ")").call(y);
            const M = K.append("g"), E = [
              [1, P($("sales orders")), "var(--frepple-color-consumed, #F6BD0F)"],
              [2, P($("supply")), "var(--frepple-color-produced, #2B95EC)"],
              [3, P($("backlog")), "var(--frepple-color-backlog, #000000)"]
            ];
            let U = 0;
            for (const w of E)
              w[0] in R && (M.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", w[2]).attr("transform", "translate(0," + (U * 20 + 10) + ")"), M.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(w[1]).attr("transform", "translate(0," + (U * 20 + 10) + ")"), U += 1);
          }
        });
      }
      function rt(d, v) {
        Ot(g, d, v, L);
      }
      function ut(d) {
        Mt(g, d, L);
      }
      function J(d) {
        Rt(g, d);
      }
      function Z(d) {
        Bt(g, d);
      }
      const dt = Tt();
      return { init: Q, setMode: Z, crosses: G, mount: rt, update: ut, destroy: J, singleSize: dt };
    }
    function f({
      prefix: p = "",
      t: $ = (o) => o,
      mode: H = "table",
      d3: N = null,
      graph: c = null
    } = {}) {
      let o = [];
      const g = kt(H);
      let m = [], R = {};
      function Q(d, v, x) {
        m = v || [], o = x || [], R = {};
        for (const n of m) R[n] = 0;
      }
      function G(d, v, x) {
        let n = "";
        for (const u in m)
          switch (m[u]) {
            case 1:
              d[m[u]] != 0 ? n += F(d[m[u]]) + `<a href="${p}/data/input/demand/?noautofilter&due__gte=` + v.colModel.startdate + "&due__lt=" + v.colModel.enddate + "&item__name=" + W(x.item) + "&status_in=" + W("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : n += "0<br>";
              break;
            case 4:
              d[m[u]] != 0 ? n += F(d[m[u]]) + `<a href="${p}/data/input/demand/?noautofilter&item__name=` + W(x.item) + "&deliverydate__gte=" + v.colModel.enddate + "&due__lt=" + v.colModel.enddate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : n += "0<br>";
              break;
            default:
              n += F(d[m[u]]) + "<br>";
          }
        return n;
      }
      function L(d, v = null) {
        v && (g.mountRoot = v);
        const x = v || g.mountRoot, n = N;
        if (!n) return;
        const u = c, T = window.jQuery;
        T("#curerror").html("");
        const q = Dt(x), e = !!q, r = e ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, h = e ? Ft(q, "#graph", "#graph") : { width: xt(x, "#grid_graph"), height: 80 }, a = Math.max(h.width - r.left - r.right, 0), B = h.height - r.top - r.bottom, A = [];
        let z = 0;
        for (const C in o)
          A.push(o[C].name), z = Math.max(o[C].name.length, z);
        const D = n.scale.ordinal().domain(A).rangeRoundBands([0, a], 0), j = D.rangeBand();
        !e && g.currentMode === "graph" && u && u.header && u.header(r.left, D);
        const b = n.scale.linear().rangeRound([B, 0]);
        Pt({ hostEl: x, singleEl: q, single: e }).forEach((C, tt) => {
          T(C).html("");
          const K = n.select(C).append("svg").attr("class", "graphcell").attr("width", a + r.left + r.right).attr("height", B + r.top + r.bottom).append("g").attr("transform", "translate(" + r.left + "," + r.top + ")");
          let S = 0, et = 0;
          const k = [];
          for (const t in o) {
            const s = d.rows[tt][o[t].name];
            k.push({
              item: d.rows[tt].item,
              bucket: t,
              forecast: s[0],
              orders: s[1],
              demand: s[2],
              supply: s[3],
              backlog_o: s[4],
              backlog_f: s[5],
              backlog: s[6],
              reasons: s[7]
            }), s[6] < et && 6 in R && (et = s[6]), s[2] > S && 2 in R && (S = s[2]), s[3] > S && 3 in R && (S = s[3]), s[6] > S && 6 in R && (S = s[6]);
          }
          b.domain([et, S]);
          const O = b(0);
          if (K.selectAll("g").data(k).enter().append("g").attr(
            "transform",
            (t) => "translate(" + D(o[t.bucket].name) + ",0)"
          ).on("click", function(t) {
            n.event.defaultPrevented || t.orders == 0 && t.backlog_o == 0 || (n.select("#tooltip").style("display", "none"), window.location = `${p}/data/input/demand/?noautofilter&item__name=${W(t.item)}&deliverydate__gte=${o[t.bucket].startdate}&due__lt=${o[t.bucket].enddate}&status__in=open,quote`, n.event.stopPropagation());
          }).each(function(t) {
            const s = n.select(this);
            t.demand > 0 && 2 in R && s.append("rect").attr("width", j / 2).attr("height", O - b(t.demand)).attr("x", j / 2).attr("y", b(t.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), t.supply > 0 && 3 in R && s.append("rect").attr("width", j / 2).attr("height", O - b(t.supply)).attr("y", b(t.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), s.append("rect").attr("height", B).attr("width", j).attr("fill-opacity", 0).on("mouseenter", function() {
              let y = '<div style="text-align:center; font-weight:bold">' + o[t.bucket].name + "</div><table>";
              if (t.forecast != 0 && (y += "<tr><td>" + P($("net forecast")) + '</td><td style="text-align:center">' + F(t.forecast) + "</td></tr>"), t.orders != 0 && (y += "<tr><td>" + P($("sales orders")) + '</td><td style="text-align:center">' + F(t.orders) + "</td></tr>"), t.demand == 0 && (y += "<tr><td>" + P($("demand")) + '</td><td style="text-align:center">0</td></tr>'), y += "</td></tr><tr><td>" + P($("supply")) + '</td><td style="text-align:center">' + F(t.supply) + "</td></tr>", t.backlog_o != 0 && (y += "<tr><td>" + P($("sales order backlog")) + '</td><td style="text-align:center">' + F(t.backlog_o) + "</td></tr>"), t.backlog_f != 0 && (y += "<tr><td>" + P($("forecast backlog")) + '</td><td style="text-align:center">' + F(t.backlog_f) + "</td></tr>"), t.backlog == 0 && (y += "<tr><td>" + P($("backlog")) + '</td><td style="text-align:center">0</td></tr>'), y += "</table>", t.reasons) {
                y += '<div style="text-align:center; font-weight:bold">' + P($("constraints")) + '</div><table style="white-space:nowrap">';
                for (const M of t.reasons)
                  y += "<tr><td>" + M[0] + "</td><td>" + M[1] + "</td></tr>";
                y += "</table>";
              }
              u && u.showTooltip(y);
            }).on("mouseleave", () => u && u.hideTooltip()).on("mousemove", () => u && u.moveTooltip());
          }), 6 in R || 4 in R || 5 in R) {
            const t = n.svg.line().x((s) => D(o[s.bucket].name) + j / 2).y((s) => b(s.backlog));
            K.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", t(k));
          }
          const V = n.svg.axis().scale(b).orient("left").tickFormat(n.format("s"));
          if (!e && u && u.miniAxis)
            K.append("g").attr("class", "miniaxis").call(u.miniAxis.bind(V));
          else {
            K.append("g").attr("class", "y axis").call(V);
            const t = Math.ceil(o.length / a * z * 10) || 1, s = [];
            for (const w in o)
              w % t === 0 && s.push(o[w].name);
            const y = n.svg.axis().scale(D).tickValues(s).orient("bottom");
            K.append("g").attr("class", "x axis").attr("transform", "translate(0," + B + ")").call(y);
            const M = K.append("g"), E = [
              [2, P($("demand")), "var(--frepple-color-consumed, #F6BD0F)"],
              [3, P($("supply")), "var(--frepple-color-produced, #2B95EC)"],
              [6, P($("backlog")), "var(--frepple-color-backlog, #000000)"]
            ];
            let U = 0;
            for (const w of E)
              w[0] in R && (M.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", w[2]).attr("transform", "translate(0," + (U * 20 + 10) + ")"), M.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(w[1]).attr("transform", "translate(0," + (U * 20 + 10) + ")"), U += 1);
          }
        });
      }
      function rt(d, v) {
        Ot(g, d, v, L);
      }
      function ut(d) {
        Mt(g, d, L);
      }
      function J(d) {
        Rt(g, d);
      }
      function Z(d) {
        Bt(g, d);
      }
      const dt = Tt({ low: 480, tall: 400, short: 420 });
      return { init: Q, setMode: Z, crosses: G, mount: rt, update: ut, destroy: J, singleSize: dt };
    }
    function _(p, $) {
      return $ && $.renderer === "demand_forecast" ? f(p) : l(p);
    }
    return yt(qt, _), (p, $) => (bt(), vt(_t(At), {
      title: i.title,
      "post-title": i.postTitle,
      "help-url": i.helpUrl
    }, {
      toolicons: it((H) => [
        st(p.$slots, "toolicons", lt(ct(H)))
      ]),
      "toolicons-extra": it((H) => [
        st(p.$slots, "toolicons-extra", lt(ct(H)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
}, Jt = {
  __name: "OperationReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(i) {
    function l({
      prefix: f = "",
      t: _ = (c) => c,
      dateStyleWithHours: p = !1,
      mode: $ = "table",
      d3: H = null,
      graph: N = null
    } = {}) {
      let c = [];
      const o = kt($);
      let g = [], m = {};
      function R(d, v, x) {
        g = v || [], c = x || [], m = {};
        for (const n of g) m[n] = 0;
      }
      const Q = (d, v) => `${f}/data/input/manufacturingorder/?noautofilter&operation__name=${W(d)}${v}`;
      function G(d, v, x) {
        let n = "";
        for (const u in g) {
          const T = g[u], q = x.operation, e = v.colModel.startdate, r = v.colModel.enddate, h = p ? "lte=" : "lt=", a = p ? "gt=" : "gte=";
          switch (T) {
            case 0:
              d[0] != 0 ? n += F(d[0]) + ht(
                Q(
                  q,
                  `&startdate__gte=${e}&startdate__lt=${r}&status=proposed`
                )
              ) : n += "0";
              break;
            case 1:
              d[1] != 0 ? n += F(d[1]) + ht(Q(q, `&startdate__gte=${e}&startdate__lt=${r}`)) : n += "0";
              break;
            case 2:
              d[2] != 0 ? n += F(d[2]) + ht(
                Q(
                  q,
                  `&enddate__gte=${e}&enddate__lt=${r}&status=proposed`
                )
              ) : n += "0";
              break;
            case 3:
              d[3] != 0 ? n += F(d[3]) + ht(Q(q, `&enddate__gte=${e}&enddate__lt=${r}`)) : n += "0";
              break;
            case 4:
              d[4] != 0 ? n += F(d[4]) + ht(
                Q(
                  q,
                  `&startdate__${h}${r}&enddate__${a}${e}&status=proposed`
                )
              ) : n += "0";
              break;
            case 5:
              d[5] != 0 ? n += F(d[5]) + ht(
                Q(q, `&startdate__${h}${r}&enddate__${a}${e}`)
              ) : n += "0";
              break;
            default:
              n += F(d[T]);
          }
          n += "<br>";
        }
        return n;
      }
      function L(d, v = null) {
        v && (o.mountRoot = v);
        const x = v || o.mountRoot, n = H;
        if (!n) return;
        const u = N, T = window.jQuery;
        T("#curerror").html("");
        const q = Dt(x), e = !!q, r = e ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, h = e ? Ft(q, "#graph", "#graph") : { width: xt(x, "#grid_graph"), height: 80 }, a = Math.max(h.width - r.left - r.right, 0), B = h.height - r.top - r.bottom, A = [];
        let z = 0;
        for (const C in c)
          A.push(c[C].name), z = Math.max(c[C].name.length, z);
        const D = n.scale.ordinal().domain(A).rangeRoundBands([0, a], 0), j = D.rangeBand();
        !e && o.currentMode === "graph" && u && u.header && u.header(r.left, D);
        const b = n.scale.linear().rangeRound([B, 0]);
        Pt({ hostEl: x, singleEl: q, single: e }).forEach((C, tt) => {
          T(C).html("");
          const K = n.select(C).append("svg").attr("class", "graphcell").attr("width", a + r.left + r.right).attr("height", B + r.top + r.bottom).append("g").attr("transform", "translate(" + r.left + "," + r.top + ")");
          let S = 0;
          const et = [];
          for (const t in c) {
            const s = d.rows[tt][c[t].name];
            et.push({
              operation: d.rows[tt].operation,
              bucket: t,
              proposed_start: s[0],
              total_start: s[1],
              proposed_end: s[2],
              total_end: s[3],
              proposed_production: s[4],
              total_production: s[5]
            }), s[1] > S && 1 in m ? S = s[1] : s[0] > S && 0 in m && (S = s[0]), s[3] > S && 3 in m ? S = s[3] : s[2] > S && 2 in m && (S = s[2]), s[5] > S && 5 in m ? S = s[5] : s[4] > S && 4 in m && (S = s[4]);
          }
          b.domain([0, S]);
          let k = 0;
          const O = [0, 1, 2];
          0 in m || 1 in m ? k++ : (O[1]--, O[2]--), 2 in m || 3 in m ? k++ : O[2]--, (4 in m || 5 in m) && k++, K.selectAll("g").data(et).enter().append("g").attr(
            "transform",
            (t) => "translate(" + D(c[t.bucket].name) + ",0)"
          ).each(function(t) {
            const s = n.select(this), y = t.operation, M = c[t.bucket];
            let E = b(0);
            const U = (w, ot, ft) => {
              const nt = s.append("rect").attr("width", j / k).attr("x", w * j / k).attr("y", E).attr("height", b(0) - E).style("fill", ot);
              return ft && nt.on("click", ft), nt;
            };
            if (t.total_start > t.proposed_start && 1 in m && (E = b(t.total_start - t.proposed_start), U(
              O[0],
              "var(--frepple-color-produced-confirmed, #113C5E)",
              function() {
                n.event.defaultPrevented || t.total_start == 0 || (n.select("#tooltip").style("display", "none"), window.location = `${f}/data/input/manufacturingorder/?noautofilter&operation__name=${W(y)}&startdate__lt=${M.enddate}&startdate__gte=${M.startdate}`, n.event.stopPropagation());
              }
            )), t.proposed_start > 0 && (0 in m || 1 in m)) {
              const w = b(t.total_start), ot = E;
              E = w, U(
                O[0],
                "var(--frepple-color-produced, #2B95EC)",
                function() {
                  n.event.defaultPrevented || t.total_start == 0 || (n.select("#tooltip").style("display", "none"), window.location = `${f}/data/input/manufacturingorder/?noautofilter&operation__name=${W(y)}&startdate__lt=${M.enddate}&startdate__gte=${M.startdate}`, n.event.stopPropagation());
                }
              ).attr("height", ot - w);
            }
            if (E = b(0), t.total_production > t.proposed_production && 5 in m && (E = b(t.total_production - t.proposed_production), U(O[1], "#0C3B00", function() {
              n.event.defaultPrevented || t.total_production == 0 || (n.select("#tooltip").style("display", "none"), window.location = `${f}/data/input/manufacturingorder/?noautofilter&operation__name=${W(y)}&startdate__${p ? "lte=" : "lt="}${M.enddate}&enddate__${p ? "gt=" : "gte="}${M.startdate}`, n.event.stopPropagation());
            })), t.proposed_production > 0 && (4 in m || 5 in m)) {
              const w = b(t.total_production), ot = E;
              E = w, U(
                O[1],
                "var(--frepple-color-inventory, #8BBA00)",
                function() {
                  n.event.defaultPrevented || t.total_production == 0 || (n.select("#tooltip").style("display", "none"), window.location = `${f}/data/input/manufacturingorder/?noautofilter&operation__name=${W(y)}&startdate__lt=${M.enddate}&enddate__gt=${M.startdate}`, n.event.stopPropagation());
                }
              ).attr("height", ot - w);
            }
            if (E = b(0), t.total_end > t.proposed_end && 3 in m && (E = b(t.total_end - t.proposed_end), U(
              O[2],
              "var(--frepple-color-consumed-confirmed, #7B5E08)",
              function() {
                n.event.defaultPrevented || t.total_end == 0 || (n.select("#tooltip").style("display", "none"), window.location = `${f}/data/input/manufacturingorder/?noautofilter&operation__name=${W(y)}&enddate__lte=${M.enddate}&enddate__gt=${M.startdate}`, n.event.stopPropagation());
              }
            )), t.proposed_end > 0 && (2 in m || 3 in m)) {
              const w = b(t.total_end), ot = E;
              E = w, U(
                O[2],
                "var(--frepple-color-consumed, #F6BD0F)",
                function() {
                  n.event.defaultPrevented || t.total_end == 0 || (n.select("#tooltip").style("display", "none"), window.location = `${f}/data/input/manufacturingorder/?noautofilter&operation__name=${W(y)}&enddate__lte=${M.enddate}&enddate__gt=${M.startdate}`, n.event.stopPropagation());
                }
              ).attr("height", ot - w);
            }
            s.append("rect").attr("height", B).attr("width", j).attr("fill-opacity", 0).on("click", function() {
              n.event.defaultPrevented || t.total_start == 0 || (n.select("#tooltip").style("display", "none"), window.location = `${f}/data/input/manufacturingorder/?noautofilter&operation__name=${W(y)}&startdate__lt=${M.enddate}&enddate__gte=${M.startdate}`, n.event.stopPropagation());
            }).on("mouseenter", function() {
              u && u.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + M.name + "</div><table><tr><td>" + P(_("proposed starts")) + '</td><td style="text-align:center">' + F(t.proposed_start) + "</td></tr><tr><td>" + P(_("total starts")) + '</td><td style="text-align:center">' + F(t.total_start) + "</td></tr><tr><td>" + P(_("proposed ends")) + '</td><td style="text-align:center">' + F(t.proposed_end) + "</td></tr><tr><td>" + P(_("total ends")) + '</td><td style="text-align:center">' + F(t.total_end) + "</td></tr><tr><td>" + P(_("proposed production")) + '</td><td style="text-align:center">' + F(t.proposed_production) + "</td></tr><tr><td>" + P(_("total production")) + '</td><td style="text-align:center">' + F(t.total_production) + "</td></tr></table>"
              );
            }).on("mouseleave", () => u && u.hideTooltip()).on("mousemove", () => u && u.moveTooltip());
          });
          const V = n.svg.axis().scale(b).orient("left").tickFormat(n.format("s"));
          if (!e && u && u.miniAxis)
            K.append("g").attr("class", "miniaxis").call(u.miniAxis.bind(V));
          else {
            K.append("g").attr("class", "y axis").call(V);
            const t = Math.ceil(c.length / a * z * 10) || 1, s = [];
            for (const w in c)
              w % t === 0 && s.push(c[w].name);
            const y = n.svg.axis().scale(D).tickValues(s).orient("bottom");
            K.append("g").attr("class", "x axis").attr("transform", "translate(0," + B + ")").call(y);
            const M = K.append("g"), E = [
              [
                P(_("approved and confirmed starts")),
                "var(--frepple-color-produced-confirmed, #113C5E)"
              ],
              [P(_("proposed starts")), "var(--frepple-color-produced, #2B95EC)"],
              [
                P(_("approved and confirmed ends")),
                "var(--frepple-color-consumed-confirmed, #7B5E08)"
              ],
              [P(_("proposed ends")), "var(--frepple-color-consumed, #F6BD0F)"],
              [P(_("approved and confirmed production")), "#0C3B00"],
              [
                P(_("proposed production")),
                "var(--frepple-color-inventory, #8BBA00)"
              ]
            ];
            let U = 0;
            for (const w of g)
              M.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", E[w][1]).attr("transform", "translate(0," + (U * 20 + 10) + ")"), M.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(E[w][0]).attr("transform", "translate(0," + (U * 20 + 10) + ")"), U++;
          }
        });
      }
      function rt(d, v) {
        Ot(o, d, v, L);
      }
      function ut(d) {
        Mt(o, d, L);
      }
      function J(d) {
        Rt(o, d);
      }
      function Z(d) {
        Bt(o, d);
      }
      const dt = Tt();
      return { init: R, setMode: Z, crosses: G, mount: rt, update: ut, destroy: J, singleSize: dt };
    }
    return yt(qt, l), (f, _) => (bt(), vt(_t(At), {
      title: i.title,
      "post-title": i.postTitle,
      "help-url": i.helpUrl
    }, {
      toolicons: it((p) => [
        st(f.$slots, "toolicons", lt(ct(p)))
      ]),
      "toolicons-extra": it((p) => [
        st(f.$slots, "toolicons-extra", lt(ct(p)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
}, Xt = {
  __name: "OrderSummaryReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null },
    kind: { type: String, default: "purchase" }
  },
  setup(i) {
    const l = i, f = {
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
    function _({
      prefix: p = "",
      t: $ = (g) => g,
      kind: H = "purchase",
      mode: N = "table",
      d3: c = null,
      graph: o = null
    } = {}) {
      const g = f[H] || f.purchase;
      let m = [];
      const R = kt(N);
      let Q = [], G = {};
      function L(x, n, u) {
        Q = n || [], m = u || [], G = {};
        for (const T of Q) G[T] = 0;
      }
      function rt(x) {
        let n = `${p}/data/input/${g.path}/?noautofilter`;
        return g.query.forEach((u, T) => {
          n += `&${u}=${W(x[g.idFields[T]])}`;
        }), n;
      }
      function ut(x, n, u) {
        let T = "";
        for (const q in Q) {
          const e = Q[q], r = n.colModel.startdate, h = n.colModel.enddate;
          let a = null;
          switch (e) {
            case 0:
              a = `&startdate__gte=${r}&startdate__lt=${h}&status=proposed`;
              break;
            case 1:
              a = `&startdate__gte=${r}&startdate__lt=${h}`;
              break;
            case 2:
              a = `&enddate__gte=${r}&enddate__lt=${h}&status=proposed`;
              break;
            case 3:
              a = `&enddate__gte=${r}&enddate__lt=${h}`;
              break;
            case 4:
              a = `&startdate__lt=${h}&enddate__gte=${h}&status=proposed`;
              break;
            case 5:
              a = `&startdate__lt=${h}&enddate__gte=${h}`;
              break;
            default:
              a = null;
          }
          if (a === null) {
            T += F(x[e]) + "<br>";
            continue;
          }
          x[e] != 0 ? T += F(x[e]) + `&nbsp;<a href="${rt(u)}${a}"><span class="context cross fa fa-caret-right"></span></a><br>` : T += "0<br>";
        }
        return T;
      }
      function J(x, n = null) {
        n && (R.mountRoot = n);
        const u = n || R.mountRoot, T = c;
        if (!T) return;
        const q = o, e = window.jQuery;
        e("#curerror").html("");
        const r = { top: 0, right: 0, bottom: 0, left: 50 }, h = Math.max(
          xt(u, "#grid_graph") - r.left - r.right,
          0
        ), a = 80 - r.top - r.bottom, B = [];
        let A = 0;
        for (const b in m)
          B.push(m[b].name), A = Math.max(m[b].name.length, A);
        const z = T.scale.ordinal().domain(B).rangeRoundBands([0, h], 0), D = z.rangeBand();
        R.currentMode === "graph" && q && q.header && q.header(r.left, z);
        const j = T.scale.linear().rangeRound([a, 0]);
        e(u || "#grid").find(".graph").each(function(b) {
          e(this).html("");
          const at = T.select(this).append("svg").attr("class", "graphcell").attr("width", h + r.left + r.right).attr("height", a + r.top + r.bottom).append("g").attr(
            "transform",
            "translate(" + r.left + "," + r.top + ")"
          );
          let C = 0;
          const tt = [];
          for (const k in m) {
            const O = x.rows[b][m[k].name];
            tt.push({
              _row: x.rows[b],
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
          const S = [0, 1];
          if (0 in G || 1 in G ? K++ : S[1]--, (2 in G || 3 in G) && K++, at.selectAll("g").data(tt).enter().append("g").attr(
            "transform",
            (k) => "translate(" + z(m[k.bucket].name) + ",0)"
          ).each(function(k) {
            const O = T.select(this), V = k._row, t = m[k.bucket], s = `${rt(V)}&startdate__lt=${t.enddate}&startdate__gte=${t.startdate}`, y = `${rt(V)}&enddate__lt=${t.enddate}&enddate__gte=${t.startdate}`;
            let M = j(0);
            const E = (w, ot, ft) => {
              const nt = O.append("rect").attr("width", D / K).attr("x", w * D / K).attr("y", M).attr("height", j(0) - M).style("fill", ot);
              return ft && nt.on("click", ft), nt;
            }, U = (w) => function() {
              T.select("#tooltip").style("display", "none"), window.location = w, T.event.stopPropagation();
            };
            if (k.total_start > k.proposed_start && 1 in G && (M = j(k.total_start - k.proposed_start), E(
              S[0],
              "var(--frepple-color-produced-confirmed, #113C5E)",
              U(s)
            )), k.proposed_start > 0 && (0 in G || 1 in G)) {
              const w = j(k.total_start), ot = M;
              M = w, E(
                S[0],
                "var(--frepple-color-produced, #2B95EC)",
                U(s)
              ).attr("height", ot - w);
            }
            if (M = j(0), k.total_end > k.proposed_end && 3 in G && (M = j(k.total_end - k.proposed_end), E(
              S[1],
              "var(--frepple-color-consumed-confirmed, #7B5E08)",
              U(y)
            )), k.proposed_end > 0 && (2 in G || 3 in G)) {
              const w = j(k.total_end), ot = M;
              M = w, E(
                S[1],
                "var(--frepple-color-consumed, #F6BD0F)",
                U(y)
              ).attr("height", ot - w);
            }
            O.append("rect").attr("height", a).attr("width", D).attr("fill-opacity", 0).on("click", U(s)).on("mouseenter", function() {
              q && q.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + t.name + "</div><table><tr><td>" + P($(g.labels[0])) + '</td><td style="text-align:center">' + F(k.proposed_start) + "</td></tr><tr><td>" + P($(g.labels[1])) + '</td><td style="text-align:center">' + F(k.total_start) + "</td></tr><tr><td>" + P($(g.labels[2])) + '</td><td style="text-align:center">' + F(k.proposed_end) + "</td></tr><tr><td>" + P($(g.labels[3])) + '</td><td style="text-align:center">' + F(k.total_end) + "</td></tr><tr><td>" + P($(g.labels[4])) + '</td><td style="text-align:center">' + F(k.proposed_x) + "</td></tr><tr><td>" + P($(g.labels[5])) + '</td><td style="text-align:center">' + F(k.total_x) + "</td></tr></table>"
              );
            }).on("mouseleave", () => q && q.hideTooltip()).on("mousemove", () => q && q.moveTooltip());
          }), 5 in G) {
            const k = T.svg.line().x((O) => z(m[O.bucket].name) + D / 2).y((O) => j(O.total_x));
            at.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", k(tt));
          }
          const et = T.svg.axis().scale(j).orient("left").tickFormat(T.format("s"));
          at.append("g").attr("class", "miniaxis").call(q.miniAxis.bind(et));
        });
      }
      function Z(x, n) {
        Ot(R, x, n, J);
      }
      function dt(x) {
        Mt(R, x, J);
      }
      function d(x) {
        Rt(R, x);
      }
      function v(x) {
        Bt(R, x);
      }
      return { init: L, setMode: v, crosses: ut, mount: Z, update: dt, destroy: d };
    }
    return yt(
      qt,
      (p) => _({ ...p, kind: l.kind })
    ), (p, $) => (bt(), vt(_t(At), {
      title: i.title,
      "post-title": i.postTitle,
      "help-url": i.helpUrl
    }, {
      toolicons: it((H) => [
        st(p.$slots, "toolicons", lt(ct(H)))
      ]),
      "toolicons-extra": it((H) => [
        st(p.$slots, "toolicons-extra", lt(ct(H)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
}, Yt = {
  __name: "ResourceReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(i) {
    function l({
      prefix: f = "",
      t: _ = (c) => c,
      dateStyleWithHours: p = !1,
      mode: $ = "table",
      d3: H = null,
      graph: N = null
    } = {}) {
      let c = [], o = [], g = {};
      const m = kt($);
      function R(d, v, x) {
        o = v || [], c = x || [], g = {};
        for (const n of o) g[n] = 0;
      }
      const Q = () => p;
      function G(d, v, x) {
        let n = "";
        for (const u in o)
          switch (o[u]) {
            case 3:
              if (d[3] != 0) {
                const q = x.type, r = typeof q < "u" && String(q).includes("bucket") ? "&operationplan__startdate__gte=" : Q() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
                n += F(d[3]) + `<a href="${f}/data/input/operationplanresource/resource/${W(x.resource)}/?noautofilter&operationplan__startdate__lt=` + v.colModel.enddate + r + v.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
              } else n += "0<br>";
              break;
            case 4:
              d[4] > 95 ? n += '<span style="color:red; font-weight:bold">' + d[4] + "%</span><br>" : n += d[4] + "%<br>";
              break;
            default:
              n += F(d[o[u]]) + "<br>";
          }
        return n;
      }
      function L(d, v = null) {
        v && (m.mountRoot = v);
        const x = v || m.mountRoot, n = H;
        if (!n) return;
        const u = N, T = window.jQuery;
        T("#curerror").html("");
        const q = Dt(x), e = !!q, r = e ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, h = e ? Ft(q, "#graph", "#graph") : { width: xt(x, "#grid_graph"), height: 80 }, a = Math.max(h.width - r.left - r.right, 0), B = h.height - r.top - r.bottom, A = [];
        let z = 0;
        for (const C in c)
          A.push(c[C].name), z = Math.max(c[C].name.length, z);
        const D = n.scale.ordinal().domain(A).rangeRoundBands([0, a], 0), j = D.rangeBand();
        !e && m.currentMode === "graph" && u && u.header && u.header(r.left, D);
        const b = n.scale.linear().rangeRound([B, 0]);
        Pt({ hostEl: x, singleEl: q, single: e }).forEach((C, tt) => {
          T(C).html("");
          const K = n.select(C).append("svg").attr("class", "graphcell").attr("width", a + r.left + r.right).attr("height", B + r.top + r.bottom).append("g").attr("transform", "translate(" + r.left + "," + r.top + ")");
          let S = 0;
          const et = [], k = [];
          for (const V in c) {
            const t = d.rows[tt][c[V].name];
            et.push({
              resource: d.rows[tt].resource,
              type: d.rows[tt].type,
              bucket: V,
              available: t[0],
              unavailable: t[1],
              setup: t[2],
              load: t[3],
              perc: t[4],
              load_confirmed: t[5]
            }), 1 in g ? (t[0] + t[1] > S && (S = t[0] + t[1]), t[1] + t[2] + t[3] > S && (S = t[1] + t[2] + t[3])) : (t[0] > S && (S = t[0]), t[2] + t[3] > S && (S = t[2] + t[3]));
          }
          if (b.domain([0, S]), K.selectAll("g").data(et).enter().append("g").attr(
            "transform",
            (V) => "translate(" + D(c[V.bucket].name) + ",0)"
          ).each(function(V) {
            const t = n.select(this);
            let s = 0, y = 0, M = V.load, E = V.available - V.setup - M, U = 0;
            if (E < 0 && (U = -E, E = 0, M = V.available - V.setup), V.unavailable > 0 && 1 in g && (s = y + V.unavailable, t.append("rect").attr("width", j).attr("y", b(s)).attr("height", b(y) - b(s)).style(
              "fill",
              "var(--frepple-color-capacity-unavailable, #F6BD0F)"
            ), y = s), V.setup > 0 && 2 in g && (s = y + V.setup, t.append("rect").attr("width", j).attr("y", b(s)).attr("height", b(y) - b(s)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), y = s), V.load_confirmed > 0 && 5 in g && (s = y + V.load_confirmed, t.append("rect").attr("width", j).attr("y", b(s)).attr("height", b(y) - b(s)).style(
              "fill",
              "var(--frepple-color-capacity-confirmed, #113C5E)"
            ), y = s), M > 0 && 3 in g && (s = y + M, 5 in g && (s -= V.load_confirmed), t.append("rect").attr("width", j).attr("y", b(s)).attr("height", b(y) - b(s)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), y = s), U > 0 && (s = y + U, t.append("rect").attr("width", j).attr("y", b(s)).attr("height", b(y) - b(s)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in g) {
              const w = 1 in g ? V.available + V.unavailable : V.available;
              k.push([D(c[V.bucket].name), b(w)]), k.push([D(c[V.bucket].name) + j, b(w)]);
            }
            t.append("rect").attr("height", B).attr("width", j).attr("fill-opacity", 0).on("click", function(w) {
              if (n.event.defaultPrevented || w.load + w.setup == 0) return;
              n.select("#tooltip").style("display", "none");
              const ot = w.type, ft = typeof ot < "u" && String(ot).includes("bucket");
              window.location = `${f}/data/input/operationplanresource/resource/${W(w.resource)}/?noautofilter&operationplan__startdate__lt=${c[w.bucket].enddate}` + (ft ? "&operationplan__startdate__gte=" : Q() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + c[w.bucket].startdate, n.event.stopPropagation();
            }).on("mouseenter", function(w) {
              u && u.showTooltip && u.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + c[w.bucket].name + "&nbsp;" + w.perc + "%</div><table><tr><td>" + P(_("available")) + '</td><td style="text-align:center">' + F(w.available) + "</td></tr><tr><td>" + P(_("unavailable")) + '</td><td style="text-align:center">' + F(w.unavailable) + "</td></tr><tr><td>" + P(_("setup")) + '</td><td style="text-align:center">' + F(w.setup) + "</td></tr><tr><td>" + P(_("load")) + '</td><td style="text-align:center">' + F(w.load) + "</td></tr><tr><td>" + P(_("load confirmed")) + '</td><td style="text-align:center">' + F(w.load_confirmed) + "</td></tr></table>"
              );
            }).on("mouseleave", () => u && u.hideTooltip()).on("mousemove", () => u && u.moveTooltip());
          }), 0 in g) {
            const V = n.svg.line().x((t) => t[0]).y((t) => t[1]);
            K.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", V(k));
          }
          const O = n.svg.axis().scale(b).orient("left").tickFormat(n.format("s"));
          if (!e)
            u && u.miniAxis && K.append("g").attr("class", "miniaxis").call(u.miniAxis.bind(O));
          else {
            K.append("g").attr("class", "y axis").call(O);
            const V = Math.ceil(c.length / a * z * 10) || 1, t = [];
            for (const U in c)
              U % V === 0 && t.push(c[U].name);
            const s = n.svg.axis().scale(D).tickValues(t).orient("bottom");
            K.append("g").attr("class", "x axis").attr("transform", "translate(0," + B + ")").call(s);
            const y = K.append("g"), M = [
              [
                P(_("available")),
                "var(--frepple-color-capacity-available, #8BBA00)",
                0
              ],
              [
                P(_("unavailable")),
                "var(--frepple-color-capacity-unavailable, #F6BD0F)",
                1
              ],
              [P(_("setup")), "var(--frepple-color-capacity-setup, #2B95EC)", 2],
              [P(_("load")), "var(--frepple-color-capacity-load, #AFD8F8)", 3],
              [
                P(_("load confirmed")),
                "var(--frepple-color-capacity-confirmed, #113C5E)",
                4
              ],
              [
                P(_("overload")),
                "var(--frepple-color-capacity-overload, #FF0000)",
                -2
              ]
            ];
            let E = 0;
            for (const U of M)
              U[2] !== -1 && (U[2] >= 0 && !(U[2] in g) || (y.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", U[1]).attr("transform", "translate(0," + (E * 20 + 10) + ")"), y.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(U[0]).attr("transform", "translate(0," + (E * 20 + 10) + ")"), E += 1));
          }
        });
      }
      function rt(d, v) {
        Ot(m, d, v, L);
      }
      function ut(d) {
        Mt(m, d, L);
      }
      function J(d) {
        Rt(m, d);
      }
      function Z(d) {
        Bt(m, d);
      }
      const dt = Tt();
      return { init: R, setMode: Z, crosses: G, mount: rt, update: ut, destroy: J, singleSize: dt };
    }
    return yt(qt, l), (f, _) => (bt(), vt(_t(At), {
      title: i.title,
      "post-title": i.postTitle,
      "help-url": i.helpUrl
    }, {
      toolicons: it((p) => [
        st(f.$slots, "toolicons", lt(ct(p)))
      ]),
      "toolicons-extra": it((p) => [
        st(f.$slots, "toolicons-extra", lt(ct(p)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
};
function Qt(i) {
  return i ? String(i).replace(/_/g, "_5F").replace(/:/g, "_3A").replace(/\//g, "_2F").replace(/#/g, "_23").replace(/\?/g, "_3F").replace(/;/g, "_3B").replace(/@/g, "_40").replace(/&/g, "_26").replace(/=/g, "_3D").replace(/\+/g, "_2B").replace(/\$/g, "_24").replace(/,/g, "_2C").replace(/"/g, "_22").replace(/</g, "_3C").replace(/>/g, "_3E").replace(/%/g, "_25").replace(/\\/g, "_5C").replace(/\t/g, "%09") : "";
}
function zt(i) {
  return String(i ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
const Zt = {
  __name: "ProblemReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(i) {
    function l({ prefix: f = "" } = {}) {
      function _(p, $, H) {
        let N;
        if (H.entity === "material") N = "input/buffer";
        else if (H.entity === "capacity") N = "input/resource";
        else if (H.entity === "forecast") {
          const c = H.owner.substring(0, H.owner.lastIndexOf(" - "));
          return zt(p) + '<a href="' + f + "/detail/forecast/forecast/" + Qt(c) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
        } else H.entity === "demand" ? N = "input/demand" : N = "input/operation";
        return zt(p) + '<a href="' + f + "/detail/" + N + "/" + Qt(p) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
      }
      return { globals: { probfmt: _ } };
    }
    return yt(Wt, l), (f, _) => (bt(), vt(_t(Vt), {
      title: i.title,
      "post-title": i.postTitle,
      "help-url": i.helpUrl
    }, {
      save_undo_buttons: it((p) => [
        st(f.$slots, "save_undo_buttons", lt(ct(p)))
      ]),
      toolicons: it((p) => [
        st(f.$slots, "toolicons", lt(ct(p)))
      ]),
      "toolicons-extra": it((p) => [
        st(f.$slots, "toolicons-extra", lt(ct(p)))
      ]),
      after_table: it((p) => [
        st(f.$slots, "after_table", lt(ct(p)))
      ]),
      "empty-message": it((p) => [
        st(f.$slots, "empty-message", lt(ct(p)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
};
function te({ prefix: i = "", t: l = (f) => f } = {}) {
  function f(N) {
    let c = parseInt(N.color);
    if (N.inventory_item || N.leadtime) {
      if (!isNaN(c))
        return c >= 100 && c < 999999 ? "#008000" : c === 0 ? "#f00" : c === 999999 ? "white" : (c = Math.round(c / 100 * 255), "rgb(255," + c + ",0)");
    } else {
      const o = Math.round(parseInt(N.delay) / 8640) / 10;
      if (parseInt(N.criticality) === 999) return "#f00";
      if (o < 0 || o === 0) return "#008000";
      if (o > 0)
        return c > 100 || c < 0 ? "#f00" : "rgb(255," + Math.round(c / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function _(N) {
    return typeof N == "string" || N instanceof String ? N.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : N;
  }
  function p(N, c, o) {
    const g = window.gantt, m = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, R = window.jQuery("#jqgh_grid_operationplans").width() || 1, Q = R / 1e4, G = 1e4 / R * 0.5, L = [], rt = (o.operationplans || []).slice().sort((J, Z) => {
      const dt = Number(J.start_ts ?? J.startdate ?? J.x ?? 0), d = Number(Z.start_ts ?? Z.startdate ?? Z.x ?? 0);
      if (dt !== d) return dt - d;
      const v = Number(J.end_ts ?? J.enddate ?? (J.x ?? 0) + (J.w ?? 0)), x = Number(Z.end_ts ?? Z.enddate ?? (Z.x ?? 0) + (Z.w ?? 0));
      if (v !== x) return v - x;
      const n = Number(J.x) || 0, u = Number(Z.x) || 0;
      if (n !== u) return n - u;
      const T = Number(J.w) || 0, q = Number(Z.w) || 0;
      return T !== q ? T - q : String(J.reference || "").localeCompare(String(Z.reference || ""));
    }), ut = [];
    for (const J of rt) {
      const Z = Number(J.x) || 0, dt = Math.max(Number(J.w) || 0, 1), d = Z + dt;
      let v = 0;
      for (; v < L.length; ++v)
        if (Z >= L[v] - G) {
          L[v] = d;
          break;
        }
      v >= L.length && L.push(d);
      const x = m[J.type] || "";
      let u = `<a href="${x ? `${i}/data/input/${x}/?reference=${encodeURIComponent(String(J.reference || ""))}` : "#"}"><rect class="opplan" x="${Z}" y="${-v * g.rowsize}" fill="${f(J)}" width="${dt}" height="${g.rowsize - 3}"`;
      J.status === "proposed" && (u += ' fill-opacity="0.5"');
      for (const [T, q] of Object.entries(J))
        q != null && (T === "w" || T === "x" || (u += ` data-${T}="${_(String(q))}"`));
      u += "/></a>", ut.push(u);
    }
    return ut.push(
      `<line x1="${o.due}" y1="${g.rowsize}" x2="${o.due}" y2="-${L.length * g.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), ut.push(
      `<line x1="${o.current}" y1="${g.rowsize}" x2="${o.current}" y2="-${L.length * g.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${g.rowsize * L.length + 3}px"><g class="transformer" transform="scale(${Q},1) translate(0, ${(L.length - 1) * g.rowsize + 3})" title="${L.length}">` + ut.join(`
`) + "</g></svg>";
  }
  function $(N) {
    if (N === void 0 || N === "") return "";
    let c = "";
    for (const o in N)
      c += N[o] + `<a href="${i}/detail/input/resource/` + window.admin_escape(N[o]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return c;
  }
  function H() {
    const N = this, c = (L) => window.jQuery(N).attr("data-" + L), o = window.gettext || ((L) => L);
    let g = "", m = Math.round(parseFloat(parseInt(c("delay"))) / 8640) / 10;
    m < 0.1 ? m = "" + -m + " days early" : m > 0.1 ? m = "" + m + " days late" : m = "on time", c("description") && (g += o("description") + ": " + c("description") + "<br>"), c("batch") && (g += o("batch") + ": " + c("batch") + "<br>");
    const R = c("type"), Q = (L) => window.grid ? window.grid.formatNumber(L) : L, G = (L) => o(L) + "<br>" + (c("operation") ? c("operation") + "<br>" : "") + o("reference") + ": " + c("reference") + "<br>" + g + o("start") + ": " + c("startdate") + "<br>" + o("end") + ": " + c("enddate") + "<br>" + o("quantity") + ": " + Q(parseFloat(c("quantity"))) + "<br>" + (c("required_quantity") != null ? o("required quantity") + ": " + Q(parseFloat(c("required_quantity"))) + "<br>" : "") + o("criticality") + ": " + c("criticality") + "<br>" + o("delay") + ": " + m + "<br>" + o("status") + ": " + o(c("status")) + "<br>";
    return R === "MO" ? G("manufacturing order") : R === "WO" ? G("work order") : R === "PO" ? G("purchase order").replace(
      "<br>",
      " " + c("item") + " @ " + c("location") + "<br>" + (c("supplier") ? o("supplier") + ": " + c("supplier") + "<br>" : "")
    ) : R === "DO" ? G("distribution order").replace(
      "<br>",
      " " + c("item") + " @ " + c("location") + "<br>" + (c("origin") ? o("origin") + ": " + c("origin") + "<br>" : "")
    ) : R === "STCK" ? o("inventory") + "<br>" + c("item") + " @ " + c("location") + "<br>" + o("quantity") + ": " + Q(parseFloat(c("quantity"))) + "<br>" : R === "DLVR" ? o("customer delivery") + "<br>" + g + c("item") + " @ " + c("location") + "<br>" + o("demand") + ": " + c("demand") + "<br>" + o("start") + ": " + c("startdate") + "<br>" + o("end") + ": " + c("enddate") + "<br>" + o("quantity") + ": " + Q(parseFloat(c("quantity"))) + "<br>" + o("criticality") + ": " + c("criticality") + "<br>" + o("delay") + ": " + m + "<br>" + o("status") + ": " + o(c("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: {
      ganttcell: p,
      reslistfmt: $,
      buildcolor: f,
      escapeAttribute: _,
      buildtooltip: H
    },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(N) {
      if (window.jQuery("#curerror").html(""), N.rows && N.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(l("This demand has not been planned"))
        );
        return;
      }
      window.jQuery("#grid").jqGrid("gridResize", { shrinkToFit: !1 }), window.jQuery("svg rect").each(function() {
        window.bootstrap.Tooltip.getOrCreateInstance(this, {
          title: H,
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
const ee = {
  __name: "PeggingReportView",
  setup(i) {
    return yt(Gt, te), (l, f) => (bt(), vt(_t(Vt), {
      "post-title": _t(Y)("plan"),
      "help-url": "user-interface/plan-analysis/demand-gantt-report.html"
    }, {
      save_undo_buttons: it((_) => [
        st(l.$slots, "save_undo_buttons", lt(ct(_)))
      ]),
      toolicons: it((_) => [
        st(l.$slots, "toolicons", lt(ct(_)))
      ]),
      "toolicons-extra": it((_) => [
        st(l.$slots, "toolicons-extra", lt(ct(_)))
      ]),
      after_table: it((_) => [
        st(l.$slots, "after_table", lt(ct(_)))
      ]),
      _: 3
    }, 8, ["post-title"]));
  }
}, wt = (i, l = "output") => (f, _, p, $, H) => ({
  path: f,
  name: _,
  component: i,
  ...$ !== void 0 ? { props: $ } : {},
  meta: { app: l, reportKey: p, ...H || {} }
}), Ut = wt(Kt), oe = wt(Ht), jt = wt(Jt), Et = wt(Xt), Nt = wt(Yt), $t = wt(Zt), ne = wt(ee), re = [
  // Cross-tabulation reports. Each view imports its own D3 pivot renderer.
  Ut(
    "/buffer/",
    "output-buffer-list",
    "freppledb.output.views.buffer.OverviewReport",
    {
      title: Y("Inventory report"),
      helpUrl: "user-interface/plan-analysis/inventory-report.html"
    }
  ),
  Ut(
    "/buffer/:name(.+)/",
    "output-buffer-detail",
    "freppledb.output.views.buffer.OverviewReport",
    void 0,
    {
      // Legacy generic: "<title> for <entity>".
      title: mt("Inventory report", (i, { params: l }) => {
        const f = l && l.name ? String(l.name) : "";
        return f ? `${Y(i)} for ${f}` : Y(i);
      })
    }
  ),
  Ut(
    "/buffer/item/:name(.+)/",
    "output-buffer-item",
    "freppledb.output.views.buffer.OverviewReport",
    void 0,
    {
      title: mt("Inventory report", (i, { params: l }) => {
        const f = l && l.name ? String(l.name) : "";
        return f ? `${Y(i)} for ${f}` : Y(i);
      })
    }
  ),
  // The demand report serves two Django renderers (with/without forecast);
  // DemandReportView honors the server's meta.renderer choice.
  oe(
    "/demand/",
    "output-demand-list",
    "freppledb.output.views.demand.OverviewReport",
    {
      title: Y("Demand report"),
      postTitle: Y("plan"),
      helpUrl: "user-interface/plan-analysis/demand-report.html"
    }
  ),
  Et(
    "/distribution/",
    "output-distribution-list",
    "freppledb.output.views.operation.DistributionReport",
    {
      kind: "distribution",
      title: Y("Distribution order summary"),
      helpUrl: "user-interface/plan-analysis/distribution-order-summary.html"
    }
  ),
  jt(
    "/operation/",
    "output-operation-list",
    "freppledb.output.views.operation.OverviewReport",
    {
      title: Y("Manufacturing order summary"),
      helpUrl: "user-interface/plan-analysis/manufacturing-order-summary.html"
    }
  ),
  jt(
    "/operation/:name(.+)/",
    "output-operation-detail",
    "freppledb.output.views.operation.OverviewReport",
    void 0,
    {
      title: mt(
        "Manufacturing order summary",
        (i, { params: l }) => {
          const f = l && l.name ? String(l.name) : "";
          return f ? `${Y(i)} for ${f}` : Y(i);
        }
      )
    }
  ),
  Et(
    "/purchase/",
    "output-purchase-list",
    "freppledb.output.views.operation.PurchaseReport",
    {
      kind: "purchase",
      title: Y("Purchase order summary"),
      helpUrl: "user-interface/plan-analysis/purchase-order-summary.html"
    }
  ),
  // The resource report.
  Nt(
    "/resource/",
    "output-resource",
    "freppledb.output.views.resource.OverviewReport",
    {
      title: Y("Resource report"),
      helpUrl: "user-interface/plan-analysis/resource-report.html"
    }
  ),
  Nt(
    "/resource/:name(.+)/",
    "output-resource-detail",
    "freppledb.output.views.resource.OverviewReport",
    void 0,
    {
      title: mt("Resource report", (i, { params: l }) => {
        const f = l && l.name ? String(l.name) : "";
        return f ? `${Y(i)} for ${f}` : Y(i);
      })
    }
  ),
  // Problem and constraint reports. ProblemReportView imports the cell
  // formatters shared by all of them.
  $t(
    "/problem/",
    "output-problem-list",
    "freppledb.output.views.problem.Report",
    {
      title: Y("Problem report"),
      helpUrl: "user-interface/plan-analysis/problem-report.html"
    }
  ),
  $t(
    "/constraint/",
    "output-constraint-list",
    "freppledb.output.views.constraint.BaseReport",
    {
      title: Y("Constraint report"),
      helpUrl: "user-interface/plan-analysis/constraint-report.html"
    }
  ),
  $t(
    "/constraintbuffer/:name(.+)/",
    "output-constraint-buffer",
    "freppledb.output.views.constraint.ReportByBuffer",
    void 0,
    {
      // Legacy: "<verbose_name> <name>" (buffer resolves to "item @ location").
      title: mt("buffer", (i, { params: l }) => {
        const f = l && l.name ? String(l.name) : "";
        return f ? `${Y(i)} ${f}` : Y(i);
      })
    }
  ),
  $t(
    "/constraintdemand/:name(.+)/",
    "output-constraint-demand",
    "freppledb.output.views.constraint.ReportByDemand",
    void 0,
    {
      title: mt("demand", (i, { params: l }) => {
        const f = l && l.name ? String(l.name) : "";
        return f ? `${Y(i)} ${f}` : Y(i);
      })
    }
  ),
  $t(
    "/constraintoperation/:name(.+)/",
    "output-constraint-operation",
    "freppledb.output.views.constraint.ReportByOperation",
    void 0,
    {
      title: mt("operation", (i, { params: l }) => {
        const f = l && l.name ? String(l.name) : "";
        return f ? `${Y(i)} ${f}` : Y(i);
      })
    }
  ),
  $t(
    "/constraintresource/:name(.+)/",
    "output-constraint-resource",
    "freppledb.output.views.constraint.ReportByResource",
    void 0,
    {
      title: mt("resource", (i, { params: l }) => {
        const f = l && l.name ? String(l.name) : "";
        return f ? `${Y(i)} ${f}` : Y(i);
      })
    }
  ),
  // The pegging tree. PeggingReportView imports the tree renderer.
  ne(
    "/demandpegging/:name(.+)/",
    "output-demandpegging",
    "freppledb.output.views.pegging.ReportByDemand",
    void 0,
    {
      // Legacy pegging ReportByDemand.extra_context: "<verbose_name> <name>".
      title: mt("demand", (i, { params: l }) => {
        const f = l && l.name ? String(l.name) : "";
        return f ? `${Y(i)} ${f}` : Y(i);
      })
    }
  )
], ae = "output", ie = 200, ce = { app: ae, order: ie, routes: re };
export {
  ae as app,
  ce as default,
  ie as order,
  re as routes
};
