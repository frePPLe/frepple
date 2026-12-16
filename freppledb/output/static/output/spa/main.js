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
const q = (i) => i && i.charAt(0).toUpperCase() + i.slice(1), F = (i, l) => window.grid.formatNumber(i, l), W = (i) => window.admin_escape(i);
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
      const c = {}, n = {};
      let g = [];
      const m = kt($);
      let R = [], Q = [];
      function G(o, r, h) {
        R = o || [], Q = r || [], g = h || [];
        for (const a in c) delete c[a];
        for (const a in n) delete n[a];
        for (let a = 0; a < R.length; a++)
          c[a] = R[a].key, n[R[a].key] = a;
      }
      function L(o, r, h) {
        return `${_}/data/input/operationplanmaterial/buffer/${W(o.buffer)}/?flowdate__gte=${r.colModel.startdate}&flowdate__lt=${r.colModel.enddate}` + (h ? `&${h}` : "") + "&noautofilter";
      }
      function rt(o) {
        return o.batch === void 0 || o.batch === "" ? "" : "&batch=" + W(o.batch);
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
      function J(o, r, h) {
        if (o === "consumedSO" || o === "consumedFcst") {
          const a = o === "consumedSO";
          return `${_}/data/input/deliveryorder/consumed/${W(r.item)}/${W(r.location)}/${h.colModel.startdate}/${h.colModel.enddate}/?noautofilter${rt(r)}&orders=${a ? "True" : "False"}`;
        }
        if (o.startsWith("work_in_progress_mo")) {
          let a = "";
          return o === "work_in_progress_mo_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed&noautofilter" : o === "work_in_progress_mo_proposed" && (a = "&operationplan__status=proposed&noautofilter"), `${_}/data/input/manufacturingorder/operationplanmaterial/${W(r.item)}/${W(r.location)}/${h.colModel.enddate}/?noautofilter${rt(r)}${a}`;
        }
        if (o.startsWith("on_order_po") || o === "proposed_ordering") {
          if (o === "proposed_ordering")
            return `${_}/data/input/purchaseorder/?noautofilter&item=${W(r.item)}&location=${W(r.location)}&startdate__lt=${h.colModel.enddate}&startdate__gte=${h.colModel.startdate}&status=proposed${rt(r)}`;
          let a = "";
          return o === "on_order_po_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed" : o === "on_order_po_proposed" && (a = "&operationplan__status=proposed"), `${_}/data/input/purchaseorder/operationplanmaterial/${W(r.item)}/${W(r.location)}/${h.colModel.enddate}/?noautofilter${rt(r)}${a}`;
        }
        if (o.startsWith("in_transit_do")) {
          let a = "";
          return o === "in_transit_do_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed" : o === "in_transit_do_proposed" && (a = "&operationplan__status=proposed"), `${_}/data/input/distributionorder/operationplanmaterial/${W(r.item)}/${W(r.location)}/${h.colModel.enddate}/?noautofilter${rt(r)}${a}`;
        }
        if (o === "open_orders" || o === "total_demand") {
          const a = o === "open_orders" ? "due__" : "demand__due__", B = h.colModel.startdate;
          return `${_}/data/input/demand/?noautofilter&item=${W(r.item)}&location=${W(r.location)}&${a}gte=${B}&${a}${h.colModel.enddate ? "lt" : "lte"}=${h.colModel.enddate}${rt(r)}`;
        }
        if (o === "net_forecast")
          return `${_}/forecast/?noautofilter&item=${W(r.item)}&location=${W(r.location)}`;
        if (o === "order_backlog" || o === "forecast_backlog" || o === "total_backlog") {
          const a = o === "forecast_backlog" ? "orders=False&" : "";
          return `${_}/data/input/deliveryorder/?noautofilter&item=${W(r.item)}&location=${W(r.location)}&${a}duedate__lt=${h.colModel.enddate}&enddate__gte=${h.colModel.enddate}${rt(r)}`;
        }
        return ut[o] ? L(r, h, ut[o]) : null;
      }
      function Z(o, r, h) {
        const a = o[n.startoh], B = o[n.safetystock];
        let T;
        a < 0 && !r.colModel.history ? T = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">' : a >= B || B === 0 || r.colModel.history ? T = "<div>" : T = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' + Math.round(a / B * 165) + ",0,0.2) 40%, rgba(255," + Math.round(a / B * 165) + ',0,0.2) 60%, white 100%)">';
        for (const z in Q) {
          const D = c[Q[z]];
          switch (D) {
            case "startohdoc":
              r.colModel.history || (T += o[Q[z]]), T += "<br>";
              break;
            case "startoh":
              o[Q[z]] !== null && (a < 0 || !(a >= B || B === 0) ? T += '<span style="color: red; font-weight: bold">' + F(o[Q[z]]) + "</span>" : T += F(o[Q[z]])), T += "<br>";
              break;
            case "safetystock":
              o[Q[z]] !== null && (T += F(o[Q[z]])), T += "<br>";
              break;
            case "color":
              r.colModel.history ? T += "<br>" : o[n.color] !== 0 ? T += F(
                h.is_ip_buffer === "True" ? o[n.color] : Math.abs(o[n.color])
              ) + (h.is_ip_buffer === "True" ? " %" : " days " + (o[n.color] < 0 ? "early" : "late")) + "<br>" : T += "0" + (h.is_ip_buffer === "True" ? " %" : "") + "<br>";
              break;
            default: {
              const j = R[Q[z]];
              if (r.colModel.history) {
                T += "<br>";
                break;
              }
              if (j && j.hidden) {
                T += "<br>";
                break;
              }
              const b = o[n[D]];
              if (b !== 0 && b !== null && b !== void 0) {
                const at = J(D, h, r);
                T += F(b) + (at ? ht(at) : "") + "<br>";
              } else T += "0<br>";
            }
          }
        }
        return T += "</div>", T;
      }
      function dt(o, r = null) {
        r && (m.mountRoot = r);
        const h = r || m.mountRoot, a = H;
        if (!a) return;
        const B = N;
        window.jQuery("#curerror").html("");
        const T = Dt(h), z = !!T, D = z ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, j = z ? T : null, b = z ? Ft(T, "#graph", "#graph") : { width: xt(h, "#grid_graph"), height: 80 }, at = Math.max(b.width - D.left - D.right, 0), C = b.height - D.top - D.bottom, tt = /* @__PURE__ */ new Set();
        for (const e of Q) tt.add(R[e].key);
        const K = [];
        let S = 0;
        for (const e in g)
          K.push(g[e].name), S = Math.max(g[e].name.length, S);
        const et = a.scale.ordinal().domain(K).rangeRoundBands([0, at], 0), k = et.rangeBand();
        !z && m.currentMode === "graph" && B && B.header && B.header(D.left, et);
        const O = a.scale.linear().rangeRound([C, 0]);
        (z ? [j] : Pt({ hostEl: h, singleEl: T, single: z })).forEach((e, s) => {
          window.jQuery(e).html("");
          const y = a.select(e).append("svg").attr("class", "graphcell").attr("width", at + D.left + D.right).attr("height", C + D.top + D.bottom).append("g").attr("transform", "translate(" + D.left + "," + D.top + ")");
          let M = 0, E = 0;
          const U = [];
          for (const nt in g) {
            const I = o.rows[s][g[nt].name];
            U.push({
              buffer: o.rows[s].buffer,
              bucket: nt,
              startinv: I[n.startoh],
              startohdoc: I[n.startohdoc],
              safetystock: I[n.safetystock],
              consumed: I[n.consumed],
              consumed_proposed: I[n.consumed_proposed],
              consumed_confirmed: I[n.consumed_confirmed],
              consumedMO: I[n.consumedMO],
              consumedDO: I[n.consumedDO],
              consumedMO_confirmed: I[n.consumedMO_confirmed],
              consumedMO_proposed: I[n.consumedMO_proposed],
              consumedDO_confirmed: I[n.consumedDO_confirmed],
              consumedDO_proposed: I[n.consumedDO_proposed],
              consumedSO: I[n.consumedSO],
              consumedFcst: I[n.consumedFcst],
              produced: I[n.produced],
              produced_confirmed: I[n.produced_confirmed],
              produced_proposed: I[n.produced_proposed],
              producedMO: I[n.producedMO],
              producedDO: I[n.producedDO],
              producedPO: I[n.producedPO],
              producedMO_proposed: I[n.producedMO_proposed],
              producedDO_proposed: I[n.producedDO_proposed],
              producedPO_proposed: I[n.producedPO_proposed],
              producedMO_confirmed: I[n.producedMO_confirmed],
              producedDO_confirmed: I[n.producedDO_confirmed],
              producedPO_confirmed: I[n.producedPO_confirmed],
              endinv: I[n.endoh],
              total_in_progress: I[n.total_in_progress],
              work_in_progress_mo: I[n.work_in_progress_mo],
              on_order_po: I[n.on_order_po],
              in_transit_do: I[n.in_transit_do],
              total_demand: I[n.total_demand],
              total_backlog: I[n.total_backlog],
              reasons: I[n.reasons]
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
              B && B.showTooltip && B.showTooltip(pt, a.event);
            }).on("mouseleave", () => B && B.hideTooltip(a.event)).on("mousemove", () => B && B.moveTooltip(a.event));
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
            Q.includes(parseInt(n.startoh)) ? pt.push([p("start inventory"), l.inventory]) : Q.includes(parseInt(n.endoh)) && pt.push([p("end inventory"), l.inventory]), Q.includes(parseInt(n.safetystock)) && pt.push([p("safety stock"), l.safetystock]), pt.push([p("consumed"), l.consumed]), pt.push([p("consumed confirmed"), l.consumedConfirmed]), pt.push([p("produced"), l.produced]), pt.push([p("produced confirmed"), l.producedConfirmed]), Q.includes(parseInt(n.total_backlog)) && pt.push([p("total backlog"), l.backlog]);
            const gt = y.append("g");
            let Ct = 0;
            for (const St of pt)
              gt.append("rect").attr("x", at + 82).attr("width", 18).attr("height", 18).style("fill", St[1]).attr("transform", "translate(0," + (Ct * 20 + 10) + ")"), gt.append("text").attr("x", at + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(St[0]).attr("transform", "translate(0," + (Ct * 20 + 10) + ")"), ++Ct;
          }
        });
      }
      function d(o, r, h, a, B, T, z, D, j) {
        if (!h.has(a)) return;
        const b = H;
        if (!b) return;
        const at = b.svg.line().x((C) => z(g[C.bucket].name) + j / 2).y((C) => D(C[B]));
        o.append("svg:path").attr("class", "graphline").attr("stroke", T).attr("d", at(r));
      }
      function v(o, r) {
        const h = F;
        if (r.history)
          return '<div style="text-align:center; font-style:italic">' + p("Archived") + " " + r.name + "</div><table><tr><td>" + p("start inventory") + '</td><td class="text-end">' + h(o.startinv) + "</td></tr><tr><td>" + p("safety stock") + '</td><td class="text-end">' + h(o.safetystock) + "</td></tr></table>";
        let a = '<div style="text-align:center; font-weight:bold">' + r.name + "</div><table><tr><td>" + p("start inventory days of cover") + '</td><td class="text-end">' + o.startohdoc + " " + p("days") + "</td></tr><tr><td>" + p("start inventory") + '</td><td class="text-end">' + h(o.startinv);
        const B = [
          ["produced by PO confirmed", o.producedPO_confirmed, "+"],
          ["produced by PO proposed", o.producedPO_proposed, "+"],
          ["produced by MO confirmed", o.producedMO_confirmed, "+"],
          ["produced by MO proposed", o.producedMO_proposed, "+"],
          ["produced by DO confirmed", o.producedDO_confirmed, "+"],
          ["produced by DO proposed", o.producedDO_proposed, "+"],
          ["consumed by MO confirmed", o.consumedMO_confirmed, "-"],
          ["consumed by MO proposed", o.consumedMO_proposed, "-"],
          ["consumed by SO", o.consumedSO, "-"],
          ["consumed by Fcst", o.consumedFcst, "-"],
          ["consumed by DO confirmed", o.consumedDO_confirmed, "-"],
          ["consumed by DO proposed", o.consumedDO_proposed, "-"]
        ];
        for (const [T, z, D] of B)
          z && (a += `</td></tr><tr><td>${p(T)}</td><td class="text-end">${D} ${h(z)}`);
        if (a += "</td></tr><tr><td>" + p("end inventory") + '</td><td class="text-end">= ' + h(o.startinv + o.produced - o.consumed), o.safetystock && (a += "</td></tr><tr><td>" + p("safety stock") + '</td><td class="text-end">' + h(o.safetystock)), o.total_in_progress && (a += "</td></tr><tr><td>" + p("total in progress") + '</td><td class="text-end">' + h(o.total_in_progress)), o.work_in_progress_mo && (a += "</td></tr><tr><td>" + p("work in progress MO") + '</td><td class="text-end">' + h(o.work_in_progress_mo)), o.on_order_po && (a += "</td></tr><tr><td>" + p("on order PO") + '</td><td class="text-end">' + h(o.on_order_po)), o.in_transit_do && (a += "</td></tr><tr><td>" + p("in transit DO") + '</td><td class="text-end">' + h(o.in_transit_do)), o.total_demand && (a += "</td></tr><tr><td>" + p("total demand") + '</td><td class="text-end">' + h(o.total_demand)), o.total_backlog && (a += "</td></tr><tr><td>" + p("total backlog") + '</td><td class="text-end">' + h(o.total_backlog)), a += "</td></tr></table>", o.reasons) {
          a += '<div style="text-align:center; font-weight:bold">' + p("constraints") + '</div><table style="white-space:nowrap">';
          for (const T of o.reasons)
            a += "<tr><td>" + T[0] + "</td><td>" + T[1] + "</td></tr>";
          a += "</table>";
        }
        return a;
      }
      function x(o, r) {
        Ot(m, o, r, dt);
      }
      function t(o) {
        Mt(m, o, dt);
      }
      function u(o) {
        Rt(m, o);
      }
      function P(o) {
        Bt(m, o);
      }
      function A(o) {
        if (typeof window > "u" || !window.jQuery) return null;
        const r = window.jQuery;
        let a = r(window).height() - r(o).offset().top - Q.length * 21 - 145;
        return a > 350 ? a = 350 : a < 200 && (a = 200), { width: r(window).width() - 60, height: a };
      }
      return {
        init: G,
        setMode: P,
        crosses: Z,
        mount: x,
        update: t,
        destroy: u,
        singleSize: A,
        id_by_field: n,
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
      t: $ = (n) => n,
      mode: H = "table",
      d3: N = null,
      graph: c = null
    } = {}) {
      let n = [];
      const g = kt(H);
      let m = [], R = {};
      function Q(d, v, x) {
        m = v || [], n = x || [], R = {};
        for (const t of m) R[t] = 0;
      }
      function G(d, v, x) {
        let t = "";
        for (const u in m)
          switch (m[u]) {
            case 0:
              d[m[u]] != 0 ? t += F(d[m[u]]) + `<a href="${p}/data/input/demand/?noautofilter&due__gte=` + v.colModel.startdate + "&due__lt=" + v.colModel.enddate + "&item__name__ico=" + W(x.item) + "&status__in=" + W("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : t += "0<br>";
              break;
            case 2:
              d[m[u]] != 0 ? t += F(d[m[u]]) + `<a href="${p}/data/input/demand/?noautofilter&deliverydate__gte=` + v.colModel.enddate + "&due__lt=" + v.colModel.enddate + "&item__name__ico=" + W(x.item) + "&status__in=" + W("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : t += "0<br>";
              break;
            default:
              t += F(d[m[u]]) + "<br>";
          }
        return t;
      }
      function L(d, v = null) {
        v && (g.mountRoot = v);
        const x = v || g.mountRoot, t = N;
        if (!t) return;
        const u = c, P = window.jQuery;
        P("#curerror").html("");
        const A = Dt(x), o = !!A, r = o ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, h = o ? Ft(A, "#graph", "#graph") : { width: xt(x, "#grid_graph"), height: 80 }, a = Math.max(h.width - r.left - r.right, 0), B = h.height - r.top - r.bottom, T = [];
        let z = 0;
        for (const C in n)
          T.push(n[C].name), z = Math.max(n[C].name.length, z);
        const D = t.scale.ordinal().domain(T).rangeRoundBands([0, a], 0), j = D.rangeBand();
        !o && g.currentMode === "graph" && u && u.header && u.header(r.left, D);
        const b = t.scale.linear().rangeRound([B, 0]);
        Pt({ hostEl: x, singleEl: A, single: o }).forEach((C, tt) => {
          P(C).html("");
          const K = t.select(C).append("svg").attr("class", "graphcell").attr("width", a + r.left + r.right).attr("height", B + r.top + r.bottom).append("g").attr("transform", "translate(" + r.left + "," + r.top + ")");
          let S = 0, et = 0;
          const k = [];
          for (const e in n) {
            const s = d.rows[tt][n[e].name];
            k.push({
              item: d.rows[tt].item,
              bucket: e,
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
            (e) => "translate(" + D(n[e.bucket].name) + ",0)"
          ).each(function(e) {
            const s = t.select(this);
            e.demand > 0 && 0 in R && s.append("rect").attr("width", j / 2).attr("height", O - b(e.demand)).attr("x", j / 2).attr("y", b(e.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), e.supply > 0 && 1 in R && s.append("rect").attr("width", j / 2).attr("height", O - b(e.supply)).attr("y", b(e.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), s.append("rect").attr("height", B).attr("width", j).attr("fill-opacity", 0).on("click", function(y) {
              t.event.defaultPrevented || y.demand == 0 && y.backlog == 0 || (t.select("#tooltip").style("display", "none"), window.location = `${p}/data/input/demand/?noautofilter&deliverydate__gte=${n[y.bucket].startdate}&due__lt=${n[y.bucket].enddate}&item__name=${W(y.item)}&status__in=open,quote`, t.event.stopPropagation());
            }).on("mouseenter", function(y) {
              let M = '<div style="text-align:center; font-weight:bold">' + n[y.bucket].name + "</div><table><tr><td>" + q($("sales orders")) + '</td><td style="text-align:center">' + F(y.demand) + "</td></tr><tr><td>" + q($("supply")) + '</td><td style="text-align:center">' + F(y.supply) + "</td></tr><tr><td>" + q($("backlog")) + '</td><td style="text-align:center">' + F(y.backlog) + "</td></tr></table>";
              if (y.reasons) {
                M += '<div style="text-align:center; font-weight:bold">' + q($("constraints")) + '</div><table style="white-space:nowrap">';
                for (const E of y.reasons)
                  M += "<tr><td>" + E[0] + "</td><td>" + E[1] + "</td></tr>";
                M += "</table>";
              }
              u && u.showTooltip(M, t.event);
            }).on("mouseleave", () => u && u.hideTooltip(t.event)).on("mousemove", () => u && u.moveTooltip(t.event));
          }), 2 in R) {
            const e = t.svg.line().x((s) => D(n[s.bucket].name) + j / 2).y((s) => b(s.backlog));
            K.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", e(k));
          }
          const V = t.svg.axis().scale(b).orient("left").tickFormat(t.format("s"));
          if (!o && u && u.miniAxis)
            K.append("g").attr("class", "miniaxis").call(u.miniAxis.bind(V));
          else {
            K.append("g").attr("class", "y axis").call(V);
            const e = Math.ceil(n.length / a * z * 10) || 1, s = [];
            for (const w in n)
              w % e === 0 && s.push(n[w].name);
            const y = t.svg.axis().scale(D).tickValues(s).orient("bottom");
            K.append("g").attr("class", "x axis").attr("transform", "translate(0," + B + ")").call(y);
            const M = K.append("g"), E = [
              [1, q($("sales orders")), "var(--frepple-color-consumed, #F6BD0F)"],
              [2, q($("supply")), "var(--frepple-color-produced, #2B95EC)"],
              [3, q($("backlog")), "var(--frepple-color-backlog, #000000)"]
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
      t: $ = (n) => n,
      mode: H = "table",
      d3: N = null,
      graph: c = null
    } = {}) {
      let n = [];
      const g = kt(H);
      let m = [], R = {};
      function Q(d, v, x) {
        m = v || [], n = x || [], R = {};
        for (const t of m) R[t] = 0;
      }
      function G(d, v, x) {
        let t = "";
        for (const u in m)
          switch (m[u]) {
            case 1:
              d[m[u]] != 0 ? t += F(d[m[u]]) + `<a href="${p}/data/input/demand/?noautofilter&due__gte=` + v.colModel.startdate + "&due__lt=" + v.colModel.enddate + "&item__name=" + W(x.item) + "&status_in=" + W("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : t += "0<br>";
              break;
            case 4:
              d[m[u]] != 0 ? t += F(d[m[u]]) + `<a href="${p}/data/input/demand/?noautofilter&item__name=` + W(x.item) + "&deliverydate__gte=" + v.colModel.enddate + "&due__lt=" + v.colModel.enddate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : t += "0<br>";
              break;
            default:
              t += F(d[m[u]]) + "<br>";
          }
        return t;
      }
      function L(d, v = null) {
        v && (g.mountRoot = v);
        const x = v || g.mountRoot, t = N;
        if (!t) return;
        const u = c, P = window.jQuery;
        P("#curerror").html("");
        const A = Dt(x), o = !!A, r = o ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, h = o ? Ft(A, "#graph", "#graph") : { width: xt(x, "#grid_graph"), height: 80 }, a = Math.max(h.width - r.left - r.right, 0), B = h.height - r.top - r.bottom, T = [];
        let z = 0;
        for (const C in n)
          T.push(n[C].name), z = Math.max(n[C].name.length, z);
        const D = t.scale.ordinal().domain(T).rangeRoundBands([0, a], 0), j = D.rangeBand();
        !o && g.currentMode === "graph" && u && u.header && u.header(r.left, D);
        const b = t.scale.linear().rangeRound([B, 0]);
        Pt({ hostEl: x, singleEl: A, single: o }).forEach((C, tt) => {
          P(C).html("");
          const K = t.select(C).append("svg").attr("class", "graphcell").attr("width", a + r.left + r.right).attr("height", B + r.top + r.bottom).append("g").attr("transform", "translate(" + r.left + "," + r.top + ")");
          let S = 0, et = 0;
          const k = [];
          for (const e in n) {
            const s = d.rows[tt][n[e].name];
            k.push({
              item: d.rows[tt].item,
              bucket: e,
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
            (e) => "translate(" + D(n[e.bucket].name) + ",0)"
          ).on("click", function(e) {
            t.event.defaultPrevented || e.orders == 0 && e.backlog_o == 0 || (t.select("#tooltip").style("display", "none"), window.location = `${p}/data/input/demand/?noautofilter&item__name=${W(e.item)}&deliverydate__gte=${n[e.bucket].startdate}&due__lt=${n[e.bucket].enddate}&status__in=open,quote`, t.event.stopPropagation());
          }).each(function(e) {
            const s = t.select(this);
            e.demand > 0 && 2 in R && s.append("rect").attr("width", j / 2).attr("height", O - b(e.demand)).attr("x", j / 2).attr("y", b(e.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), e.supply > 0 && 3 in R && s.append("rect").attr("width", j / 2).attr("height", O - b(e.supply)).attr("y", b(e.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), s.append("rect").attr("height", B).attr("width", j).attr("fill-opacity", 0).on("mouseenter", function() {
              let y = '<div style="text-align:center; font-weight:bold">' + n[e.bucket].name + "</div><table>";
              if (e.forecast != 0 && (y += "<tr><td>" + q($("net forecast")) + '</td><td style="text-align:center">' + F(e.forecast) + "</td></tr>"), e.orders != 0 && (y += "<tr><td>" + q($("sales orders")) + '</td><td style="text-align:center">' + F(e.orders) + "</td></tr>"), e.demand == 0 && (y += "<tr><td>" + q($("demand")) + '</td><td style="text-align:center">0</td></tr>'), y += "</td></tr><tr><td>" + q($("supply")) + '</td><td style="text-align:center">' + F(e.supply) + "</td></tr>", e.backlog_o != 0 && (y += "<tr><td>" + q($("sales order backlog")) + '</td><td style="text-align:center">' + F(e.backlog_o) + "</td></tr>"), e.backlog_f != 0 && (y += "<tr><td>" + q($("forecast backlog")) + '</td><td style="text-align:center">' + F(e.backlog_f) + "</td></tr>"), e.backlog == 0 && (y += "<tr><td>" + q($("backlog")) + '</td><td style="text-align:center">0</td></tr>'), y += "</table>", e.reasons) {
                y += '<div style="text-align:center; font-weight:bold">' + q($("constraints")) + '</div><table style="white-space:nowrap">';
                for (const M of e.reasons)
                  y += "<tr><td>" + M[0] + "</td><td>" + M[1] + "</td></tr>";
                y += "</table>";
              }
              u && u.showTooltip(y, t.event);
            }).on("mouseleave", () => u && u.hideTooltip(t.event)).on("mousemove", () => u && u.moveTooltip(t.event));
          }), 6 in R || 4 in R || 5 in R) {
            const e = t.svg.line().x((s) => D(n[s.bucket].name) + j / 2).y((s) => b(s.backlog));
            K.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", e(k));
          }
          const V = t.svg.axis().scale(b).orient("left").tickFormat(t.format("s"));
          if (!o && u && u.miniAxis)
            K.append("g").attr("class", "miniaxis").call(u.miniAxis.bind(V));
          else {
            K.append("g").attr("class", "y axis").call(V);
            const e = Math.ceil(n.length / a * z * 10) || 1, s = [];
            for (const w in n)
              w % e === 0 && s.push(n[w].name);
            const y = t.svg.axis().scale(D).tickValues(s).orient("bottom");
            K.append("g").attr("class", "x axis").attr("transform", "translate(0," + B + ")").call(y);
            const M = K.append("g"), E = [
              [2, q($("demand")), "var(--frepple-color-consumed, #F6BD0F)"],
              [3, q($("supply")), "var(--frepple-color-produced, #2B95EC)"],
              [6, q($("backlog")), "var(--frepple-color-backlog, #000000)"]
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
      const n = kt($);
      let g = [], m = {};
      function R(d, v, x) {
        g = v || [], c = x || [], m = {};
        for (const t of g) m[t] = 0;
      }
      const Q = (d, v) => `${f}/data/input/manufacturingorder/?noautofilter&operation__name=${W(d)}${v}`;
      function G(d, v, x) {
        let t = "";
        for (const u in g) {
          const P = g[u], A = x.operation, o = v.colModel.startdate, r = v.colModel.enddate, h = p ? "lte=" : "lt=", a = p ? "gt=" : "gte=";
          switch (P) {
            case 0:
              d[0] != 0 ? t += F(d[0]) + ht(
                Q(
                  A,
                  `&startdate__gte=${o}&startdate__lt=${r}&status=proposed`
                )
              ) : t += "0";
              break;
            case 1:
              d[1] != 0 ? t += F(d[1]) + ht(Q(A, `&startdate__gte=${o}&startdate__lt=${r}`)) : t += "0";
              break;
            case 2:
              d[2] != 0 ? t += F(d[2]) + ht(
                Q(
                  A,
                  `&enddate__gte=${o}&enddate__lt=${r}&status=proposed`
                )
              ) : t += "0";
              break;
            case 3:
              d[3] != 0 ? t += F(d[3]) + ht(Q(A, `&enddate__gte=${o}&enddate__lt=${r}`)) : t += "0";
              break;
            case 4:
              d[4] != 0 ? t += F(d[4]) + ht(
                Q(
                  A,
                  `&startdate__${h}${r}&enddate__${a}${o}&status=proposed`
                )
              ) : t += "0";
              break;
            case 5:
              d[5] != 0 ? t += F(d[5]) + ht(
                Q(A, `&startdate__${h}${r}&enddate__${a}${o}`)
              ) : t += "0";
              break;
            default:
              t += F(d[P]);
          }
          t += "<br>";
        }
        return t;
      }
      function L(d, v = null) {
        v && (n.mountRoot = v);
        const x = v || n.mountRoot, t = H;
        if (!t) return;
        const u = N, P = window.jQuery;
        P("#curerror").html("");
        const A = Dt(x), o = !!A, r = o ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, h = o ? Ft(A, "#graph", "#graph") : { width: xt(x, "#grid_graph"), height: 80 }, a = Math.max(h.width - r.left - r.right, 0), B = h.height - r.top - r.bottom, T = [];
        let z = 0;
        for (const C in c)
          T.push(c[C].name), z = Math.max(c[C].name.length, z);
        const D = t.scale.ordinal().domain(T).rangeRoundBands([0, a], 0), j = D.rangeBand();
        !o && n.currentMode === "graph" && u && u.header && u.header(r.left, D);
        const b = t.scale.linear().rangeRound([B, 0]);
        Pt({ hostEl: x, singleEl: A, single: o }).forEach((C, tt) => {
          P(C).html("");
          const K = t.select(C).append("svg").attr("class", "graphcell").attr("width", a + r.left + r.right).attr("height", B + r.top + r.bottom).append("g").attr("transform", "translate(" + r.left + "," + r.top + ")");
          let S = 0;
          const et = [];
          for (const e in c) {
            const s = d.rows[tt][c[e].name];
            et.push({
              operation: d.rows[tt].operation,
              bucket: e,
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
            (e) => "translate(" + D(c[e.bucket].name) + ",0)"
          ).each(function(e) {
            const s = t.select(this), y = e.operation, M = c[e.bucket];
            let E = b(0);
            const U = (w, ot, ft) => {
              const nt = s.append("rect").attr("width", j / k).attr("x", w * j / k).attr("y", E).attr("height", b(0) - E).style("fill", ot);
              return ft && nt.on("click", ft), nt;
            };
            if (e.total_start > e.proposed_start && 1 in m && (E = b(e.total_start - e.proposed_start), U(
              O[0],
              "var(--frepple-color-produced-confirmed, #113C5E)",
              function() {
                t.event.defaultPrevented || e.total_start == 0 || (t.select("#tooltip").style("display", "none"), window.location = `${f}/data/input/manufacturingorder/?noautofilter&operation__name=${W(y)}&startdate__lt=${M.enddate}&startdate__gte=${M.startdate}`, t.event.stopPropagation());
              }
            )), e.proposed_start > 0 && (0 in m || 1 in m)) {
              const w = b(e.total_start), ot = E;
              E = w, U(
                O[0],
                "var(--frepple-color-produced, #2B95EC)",
                function() {
                  t.event.defaultPrevented || e.total_start == 0 || (t.select("#tooltip").style("display", "none"), window.location = `${f}/data/input/manufacturingorder/?noautofilter&operation__name=${W(y)}&startdate__lt=${M.enddate}&startdate__gte=${M.startdate}`, t.event.stopPropagation());
                }
              ).attr("height", ot - w);
            }
            if (E = b(0), e.total_production > e.proposed_production && 5 in m && (E = b(e.total_production - e.proposed_production), U(O[1], "#0C3B00", function() {
              t.event.defaultPrevented || e.total_production == 0 || (t.select("#tooltip").style("display", "none"), window.location = `${f}/data/input/manufacturingorder/?noautofilter&operation__name=${W(y)}&startdate__${p ? "lte=" : "lt="}${M.enddate}&enddate__${p ? "gt=" : "gte="}${M.startdate}`, t.event.stopPropagation());
            })), e.proposed_production > 0 && (4 in m || 5 in m)) {
              const w = b(e.total_production), ot = E;
              E = w, U(
                O[1],
                "var(--frepple-color-inventory, #8BBA00)",
                function() {
                  t.event.defaultPrevented || e.total_production == 0 || (t.select("#tooltip").style("display", "none"), window.location = `${f}/data/input/manufacturingorder/?noautofilter&operation__name=${W(y)}&startdate__lt=${M.enddate}&enddate__gt=${M.startdate}`, t.event.stopPropagation());
                }
              ).attr("height", ot - w);
            }
            if (E = b(0), e.total_end > e.proposed_end && 3 in m && (E = b(e.total_end - e.proposed_end), U(
              O[2],
              "var(--frepple-color-consumed-confirmed, #7B5E08)",
              function() {
                t.event.defaultPrevented || e.total_end == 0 || (t.select("#tooltip").style("display", "none"), window.location = `${f}/data/input/manufacturingorder/?noautofilter&operation__name=${W(y)}&enddate__lte=${M.enddate}&enddate__gt=${M.startdate}`, t.event.stopPropagation());
              }
            )), e.proposed_end > 0 && (2 in m || 3 in m)) {
              const w = b(e.total_end), ot = E;
              E = w, U(
                O[2],
                "var(--frepple-color-consumed, #F6BD0F)",
                function() {
                  t.event.defaultPrevented || e.total_end == 0 || (t.select("#tooltip").style("display", "none"), window.location = `${f}/data/input/manufacturingorder/?noautofilter&operation__name=${W(y)}&enddate__lte=${M.enddate}&enddate__gt=${M.startdate}`, t.event.stopPropagation());
                }
              ).attr("height", ot - w);
            }
            s.append("rect").attr("height", B).attr("width", j).attr("fill-opacity", 0).on("click", function() {
              t.event.defaultPrevented || e.total_start == 0 || (t.select("#tooltip").style("display", "none"), window.location = `${f}/data/input/manufacturingorder/?noautofilter&operation__name=${W(y)}&startdate__lt=${M.enddate}&enddate__gte=${M.startdate}`, t.event.stopPropagation());
            }).on("mouseenter", function() {
              u && u.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + M.name + "</div><table><tr><td>" + q(_("proposed starts")) + '</td><td style="text-align:center">' + F(e.proposed_start) + "</td></tr><tr><td>" + q(_("total starts")) + '</td><td style="text-align:center">' + F(e.total_start) + "</td></tr><tr><td>" + q(_("proposed ends")) + '</td><td style="text-align:center">' + F(e.proposed_end) + "</td></tr><tr><td>" + q(_("total ends")) + '</td><td style="text-align:center">' + F(e.total_end) + "</td></tr><tr><td>" + q(_("proposed production")) + '</td><td style="text-align:center">' + F(e.proposed_production) + "</td></tr><tr><td>" + q(_("total production")) + '</td><td style="text-align:center">' + F(e.total_production) + "</td></tr></table>",
                t.event
              );
            }).on("mouseleave", () => u && u.hideTooltip(t.event)).on("mousemove", () => u && u.moveTooltip(t.event));
          });
          const V = t.svg.axis().scale(b).orient("left").tickFormat(t.format("s"));
          if (!o && u && u.miniAxis)
            K.append("g").attr("class", "miniaxis").call(u.miniAxis.bind(V));
          else {
            K.append("g").attr("class", "y axis").call(V);
            const e = Math.ceil(c.length / a * z * 10) || 1, s = [];
            for (const w in c)
              w % e === 0 && s.push(c[w].name);
            const y = t.svg.axis().scale(D).tickValues(s).orient("bottom");
            K.append("g").attr("class", "x axis").attr("transform", "translate(0," + B + ")").call(y);
            const M = K.append("g"), E = [
              [
                q(_("approved and confirmed starts")),
                "var(--frepple-color-produced-confirmed, #113C5E)"
              ],
              [q(_("proposed starts")), "var(--frepple-color-produced, #2B95EC)"],
              [
                q(_("approved and confirmed ends")),
                "var(--frepple-color-consumed-confirmed, #7B5E08)"
              ],
              [q(_("proposed ends")), "var(--frepple-color-consumed, #F6BD0F)"],
              [q(_("approved and confirmed production")), "#0C3B00"],
              [
                q(_("proposed production")),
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
        Ot(n, d, v, L);
      }
      function ut(d) {
        Mt(n, d, L);
      }
      function J(d) {
        Rt(n, d);
      }
      function Z(d) {
        Bt(n, d);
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
      graph: n = null
    } = {}) {
      const g = f[H] || f.purchase;
      let m = [];
      const R = kt(N);
      let Q = [], G = {};
      function L(x, t, u) {
        Q = t || [], m = u || [], G = {};
        for (const P of Q) G[P] = 0;
      }
      function rt(x) {
        let t = `${p}/data/input/${g.path}/?noautofilter`;
        return g.query.forEach((u, P) => {
          t += `&${u}=${W(x[g.idFields[P]])}`;
        }), t;
      }
      function ut(x, t, u) {
        let P = "";
        for (const A in Q) {
          const o = Q[A], r = t.colModel.startdate, h = t.colModel.enddate;
          let a = null;
          switch (o) {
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
            P += F(x[o]) + "<br>";
            continue;
          }
          x[o] != 0 ? P += F(x[o]) + `&nbsp;<a href="${rt(u)}${a}"><span class="context cross fa fa-caret-right"></span></a><br>` : P += "0<br>";
        }
        return P;
      }
      function J(x, t = null) {
        t && (R.mountRoot = t);
        const u = t || R.mountRoot, P = c;
        if (!P) return;
        const A = n, o = window.jQuery;
        o("#curerror").html("");
        const r = { top: 0, right: 0, bottom: 0, left: 50 }, h = Math.max(
          xt(u, "#grid_graph") - r.left - r.right,
          0
        ), a = 80 - r.top - r.bottom, B = [];
        let T = 0;
        for (const b in m)
          B.push(m[b].name), T = Math.max(m[b].name.length, T);
        const z = P.scale.ordinal().domain(B).rangeRoundBands([0, h], 0), D = z.rangeBand();
        R.currentMode === "graph" && A && A.header && A.header(r.left, z);
        const j = P.scale.linear().rangeRound([a, 0]);
        o(u || "#grid").find(".graph").each(function(b) {
          o(this).html("");
          const at = P.select(this).append("svg").attr("class", "graphcell").attr("width", h + r.left + r.right).attr("height", a + r.top + r.bottom).append("g").attr(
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
            const O = P.select(this), V = k._row, e = m[k.bucket], s = `${rt(V)}&startdate__lt=${e.enddate}&startdate__gte=${e.startdate}`, y = `${rt(V)}&enddate__lt=${e.enddate}&enddate__gte=${e.startdate}`;
            let M = j(0);
            const E = (w, ot, ft) => {
              const nt = O.append("rect").attr("width", D / K).attr("x", w * D / K).attr("y", M).attr("height", j(0) - M).style("fill", ot);
              return ft && nt.on("click", ft), nt;
            }, U = (w) => function() {
              P.select("#tooltip").style("display", "none"), window.location = w, P.event.stopPropagation();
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
              A && A.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + e.name + "</div><table><tr><td>" + q($(g.labels[0])) + '</td><td style="text-align:center">' + F(k.proposed_start) + "</td></tr><tr><td>" + q($(g.labels[1])) + '</td><td style="text-align:center">' + F(k.total_start) + "</td></tr><tr><td>" + q($(g.labels[2])) + '</td><td style="text-align:center">' + F(k.proposed_end) + "</td></tr><tr><td>" + q($(g.labels[3])) + '</td><td style="text-align:center">' + F(k.total_end) + "</td></tr><tr><td>" + q($(g.labels[4])) + '</td><td style="text-align:center">' + F(k.proposed_x) + "</td></tr><tr><td>" + q($(g.labels[5])) + '</td><td style="text-align:center">' + F(k.total_x) + "</td></tr></table>",
                P.event
              );
            }).on("mouseleave", () => A && A.hideTooltip(P.event)).on("mousemove", () => A && A.moveTooltip(P.event));
          }), 5 in G) {
            const k = P.svg.line().x((O) => z(m[O.bucket].name) + D / 2).y((O) => j(O.total_x));
            at.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", k(tt));
          }
          const et = P.svg.axis().scale(j).orient("left").tickFormat(P.format("s"));
          at.append("g").attr("class", "miniaxis").call(A.miniAxis.bind(et));
        });
      }
      function Z(x, t) {
        Ot(R, x, t, J);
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
      let c = [], n = [], g = {};
      const m = kt($);
      function R(d, v, x) {
        n = v || [], c = x || [], g = {};
        for (const t of n) g[t] = 0;
      }
      const Q = () => p;
      function G(d, v, x) {
        let t = "";
        for (const u in n)
          switch (n[u]) {
            case 3:
              if (d[3] != 0) {
                const A = x.type, r = typeof A < "u" && String(A).includes("bucket") ? "&operationplan__startdate__gte=" : Q() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
                t += F(d[3]) + `<a href="${f}/data/input/operationplanresource/resource/${W(x.resource)}/?noautofilter&operationplan__startdate__lt=` + v.colModel.enddate + r + v.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
              } else t += "0<br>";
              break;
            case 4:
              d[4] > 95 ? t += '<span style="color:red; font-weight:bold">' + d[4] + "%</span><br>" : t += d[4] + "%<br>";
              break;
            default:
              t += F(d[n[u]]) + "<br>";
          }
        return t;
      }
      function L(d, v = null) {
        v && (m.mountRoot = v);
        const x = v || m.mountRoot, t = H;
        if (!t) return;
        const u = N, P = window.jQuery;
        P("#curerror").html("");
        const A = Dt(x), o = !!A, r = o ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, h = o ? Ft(A, "#graph", "#graph") : { width: xt(x, "#grid_graph"), height: 80 }, a = Math.max(h.width - r.left - r.right, 0), B = h.height - r.top - r.bottom, T = [];
        let z = 0;
        for (const C in c)
          T.push(c[C].name), z = Math.max(c[C].name.length, z);
        const D = t.scale.ordinal().domain(T).rangeRoundBands([0, a], 0), j = D.rangeBand();
        !o && m.currentMode === "graph" && u && u.header && u.header(r.left, D);
        const b = t.scale.linear().rangeRound([B, 0]);
        Pt({ hostEl: x, singleEl: A, single: o }).forEach((C, tt) => {
          P(C).html("");
          const K = t.select(C).append("svg").attr("class", "graphcell").attr("width", a + r.left + r.right).attr("height", B + r.top + r.bottom).append("g").attr("transform", "translate(" + r.left + "," + r.top + ")");
          let S = 0;
          const et = [], k = [];
          for (const V in c) {
            const e = d.rows[tt][c[V].name];
            et.push({
              resource: d.rows[tt].resource,
              type: d.rows[tt].type,
              bucket: V,
              available: e[0],
              unavailable: e[1],
              setup: e[2],
              load: e[3],
              perc: e[4],
              load_confirmed: e[5]
            }), 1 in g ? (e[0] + e[1] > S && (S = e[0] + e[1]), e[1] + e[2] + e[3] > S && (S = e[1] + e[2] + e[3])) : (e[0] > S && (S = e[0]), e[2] + e[3] > S && (S = e[2] + e[3]));
          }
          if (b.domain([0, S]), K.selectAll("g").data(et).enter().append("g").attr(
            "transform",
            (V) => "translate(" + D(c[V.bucket].name) + ",0)"
          ).each(function(V) {
            const e = t.select(this);
            let s = 0, y = 0, M = V.load, E = V.available - V.setup - M, U = 0;
            if (E < 0 && (U = -E, E = 0, M = V.available - V.setup), V.unavailable > 0 && 1 in g && (s = y + V.unavailable, e.append("rect").attr("width", j).attr("y", b(s)).attr("height", b(y) - b(s)).style(
              "fill",
              "var(--frepple-color-capacity-unavailable, #F6BD0F)"
            ), y = s), V.setup > 0 && 2 in g && (s = y + V.setup, e.append("rect").attr("width", j).attr("y", b(s)).attr("height", b(y) - b(s)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), y = s), V.load_confirmed > 0 && 5 in g && (s = y + V.load_confirmed, e.append("rect").attr("width", j).attr("y", b(s)).attr("height", b(y) - b(s)).style(
              "fill",
              "var(--frepple-color-capacity-confirmed, #113C5E)"
            ), y = s), M > 0 && 3 in g && (s = y + M, 5 in g && (s -= V.load_confirmed), e.append("rect").attr("width", j).attr("y", b(s)).attr("height", b(y) - b(s)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), y = s), U > 0 && (s = y + U, e.append("rect").attr("width", j).attr("y", b(s)).attr("height", b(y) - b(s)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in g) {
              const w = 1 in g ? V.available + V.unavailable : V.available;
              k.push([D(c[V.bucket].name), b(w)]), k.push([D(c[V.bucket].name) + j, b(w)]);
            }
            e.append("rect").attr("height", B).attr("width", j).attr("fill-opacity", 0).on("click", function(w) {
              if (t.event.defaultPrevented || w.load + w.setup == 0) return;
              t.select("#tooltip").style("display", "none");
              const ot = w.type, ft = typeof ot < "u" && String(ot).includes("bucket");
              window.location = `${f}/data/input/operationplanresource/resource/${W(w.resource)}/?noautofilter&operationplan__startdate__lt=${c[w.bucket].enddate}` + (ft ? "&operationplan__startdate__gte=" : Q() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + c[w.bucket].startdate, t.event.stopPropagation();
            }).on("mouseenter", function(w) {
              u && u.showTooltip && u.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + c[w.bucket].name + "&nbsp;" + w.perc + "%</div><table><tr><td>" + q(_("available")) + '</td><td style="text-align:center">' + F(w.available) + "</td></tr><tr><td>" + q(_("unavailable")) + '</td><td style="text-align:center">' + F(w.unavailable) + "</td></tr><tr><td>" + q(_("setup")) + '</td><td style="text-align:center">' + F(w.setup) + "</td></tr><tr><td>" + q(_("load")) + '</td><td style="text-align:center">' + F(w.load) + "</td></tr><tr><td>" + q(_("load confirmed")) + '</td><td style="text-align:center">' + F(w.load_confirmed) + "</td></tr></table>",
                t.event
              );
            }).on("mouseleave", () => u && u.hideTooltip(t.event)).on("mousemove", () => u && u.moveTooltip(t.event));
          }), 0 in g) {
            const V = t.svg.line().x((e) => e[0]).y((e) => e[1]);
            K.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", V(k));
          }
          const O = t.svg.axis().scale(b).orient("left").tickFormat(t.format("s"));
          if (!o)
            u && u.miniAxis && K.append("g").attr("class", "miniaxis").call(u.miniAxis.bind(O));
          else {
            K.append("g").attr("class", "y axis").call(O);
            const V = Math.ceil(c.length / a * z * 10) || 1, e = [];
            for (const U in c)
              U % V === 0 && e.push(c[U].name);
            const s = t.svg.axis().scale(D).tickValues(e).orient("bottom");
            K.append("g").attr("class", "x axis").attr("transform", "translate(0," + B + ")").call(s);
            const y = K.append("g"), M = [
              [
                q(_("available")),
                "var(--frepple-color-capacity-available, #8BBA00)",
                0
              ],
              [
                q(_("unavailable")),
                "var(--frepple-color-capacity-unavailable, #F6BD0F)",
                1
              ],
              [q(_("setup")), "var(--frepple-color-capacity-setup, #2B95EC)", 2],
              [q(_("load")), "var(--frepple-color-capacity-load, #AFD8F8)", 3],
              [
                q(_("load confirmed")),
                "var(--frepple-color-capacity-confirmed, #113C5E)",
                4
              ],
              [
                q(_("overload")),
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
      const n = Math.round(parseInt(N.delay) / 8640) / 10;
      if (parseInt(N.criticality) === 999) return "#f00";
      if (n < 0 || n === 0) return "#008000";
      if (n > 0)
        return c > 100 || c < 0 ? "#f00" : "rgb(255," + Math.round(c / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function _(N) {
    return typeof N == "string" || N instanceof String ? N.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : N;
  }
  function p(N, c, n) {
    const g = window.gantt, m = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, R = window.jQuery("#jqgh_grid_operationplans").width() || 1, Q = R / 1e4, G = 1e4 / R * 0.5, L = [], rt = (n.operationplans || []).slice().sort((J, Z) => {
      const dt = Number(J.start_ts ?? J.startdate ?? J.x ?? 0), d = Number(Z.start_ts ?? Z.startdate ?? Z.x ?? 0);
      if (dt !== d) return dt - d;
      const v = Number(J.end_ts ?? J.enddate ?? (J.x ?? 0) + (J.w ?? 0)), x = Number(Z.end_ts ?? Z.enddate ?? (Z.x ?? 0) + (Z.w ?? 0));
      if (v !== x) return v - x;
      const t = Number(J.x) || 0, u = Number(Z.x) || 0;
      if (t !== u) return t - u;
      const P = Number(J.w) || 0, A = Number(Z.w) || 0;
      return P !== A ? P - A : String(J.reference || "").localeCompare(String(Z.reference || ""));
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
      for (const [P, A] of Object.entries(J))
        A != null && (P === "w" || P === "x" || (u += ` data-${P}="${_(String(A))}"`));
      u += "/></a>", ut.push(u);
    }
    return ut.push(
      `<line x1="${n.due}" y1="${g.rowsize}" x2="${n.due}" y2="-${L.length * g.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), ut.push(
      `<line x1="${n.current}" y1="${g.rowsize}" x2="${n.current}" y2="-${L.length * g.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${g.rowsize * L.length + 3}px"><g class="transformer" transform="scale(${Q},1) translate(0, ${(L.length - 1) * g.rowsize + 3})" title="${L.length}">` + ut.join(`
`) + "</g></svg>";
  }
  function $(N) {
    if (N === void 0 || N === "") return "";
    let c = "";
    for (const n in N)
      c += N[n] + `<a href="${i}/detail/input/resource/` + window.admin_escape(N[n]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return c;
  }
  function H() {
    const N = this, c = (L) => window.jQuery(N).attr("data-" + L), n = window.gettext || ((L) => L);
    let g = "", m = Math.round(parseFloat(parseInt(c("delay"))) / 8640) / 10;
    m < 0.1 ? m = "" + -m + " days early" : m > 0.1 ? m = "" + m + " days late" : m = "on time", c("description") && (g += n("description") + ": " + c("description") + "<br>"), c("batch") && (g += n("batch") + ": " + c("batch") + "<br>");
    const R = c("type"), Q = (L) => window.grid ? window.grid.formatNumber(L) : L, G = (L) => n(L) + "<br>" + (c("operation") ? c("operation") + "<br>" : "") + n("reference") + ": " + c("reference") + "<br>" + g + n("start") + ": " + c("startdate") + "<br>" + n("end") + ": " + c("enddate") + "<br>" + n("quantity") + ": " + Q(parseFloat(c("quantity"))) + "<br>" + (c("required_quantity") != null ? n("required quantity") + ": " + Q(parseFloat(c("required_quantity"))) + "<br>" : "") + n("criticality") + ": " + c("criticality") + "<br>" + n("delay") + ": " + m + "<br>" + n("status") + ": " + n(c("status")) + "<br>";
    return R === "MO" ? G("manufacturing order") : R === "WO" ? G("work order") : R === "PO" ? G("purchase order").replace(
      "<br>",
      " " + c("item") + " @ " + c("location") + "<br>" + (c("supplier") ? n("supplier") + ": " + c("supplier") + "<br>" : "")
    ) : R === "DO" ? G("distribution order").replace(
      "<br>",
      " " + c("item") + " @ " + c("location") + "<br>" + (c("origin") ? n("origin") + ": " + c("origin") + "<br>" : "")
    ) : R === "STCK" ? n("inventory") + "<br>" + c("item") + " @ " + c("location") + "<br>" + n("quantity") + ": " + Q(parseFloat(c("quantity"))) + "<br>" : R === "DLVR" ? n("customer delivery") + "<br>" + g + c("item") + " @ " + c("location") + "<br>" + n("demand") + ": " + c("demand") + "<br>" + n("start") + ": " + c("startdate") + "<br>" + n("end") + ": " + c("enddate") + "<br>" + n("quantity") + ": " + Q(parseFloat(c("quantity"))) + "<br>" + n("criticality") + ": " + c("criticality") + "<br>" + n("delay") + ": " + m + "<br>" + n("status") + ": " + n(c("status")) + "<br>" : "";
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
