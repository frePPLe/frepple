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
function Ft(i, l, _) {
  const m = It();
  let p = 0, $ = 0;
  if (i && (p = i.clientWidth || 0, $ = i.clientHeight || 0), (!p || !$) && m)
    try {
      !p && l && (p = m(l).width() || 0), !$ && _ && ($ = m(_).height() || 0);
    } catch {
    }
  return { width: p, height: $ };
}
function $t(i, l) {
  if (i && typeof i.querySelector == "function") {
    const m = i.querySelector(l);
    if (m && m.clientWidth) return m.clientWidth;
    if (i.clientWidth) return i.clientWidth;
  }
  const _ = It();
  if (_)
    try {
      const m = _(l).width();
      if (m) return m;
    } catch {
    }
  return 0;
}
function Pt({ hostEl: i, singleEl: l, single: _ }) {
  if (_) return l ? [l] : [];
  const m = It(), p = i || (typeof document < "u" ? document : null);
  if (m && p)
    try {
      if (p === document) return m("#grid").find(".graph").toArray();
      const $ = m(p).find(".graph").toArray();
      if ($.length) return $;
    } catch {
    }
  return p && typeof p.querySelectorAll == "function" ? Array.from(p.querySelectorAll(".graph")) : [];
}
function Lt(i) {
  const l = i || (typeof document < "u" ? document : null);
  if (!(!l || typeof l.querySelectorAll != "function"))
    try {
      l.querySelectorAll("svg").forEach((_) => _.remove());
    } catch {
    }
}
const A = (i) => i && i.charAt(0).toUpperCase() + i.slice(1), P = (i, l) => window.grid.formatNumber(i, l), H = (i) => window.admin_escape(i);
function kt(i = "table") {
  return { mountRoot: null, currentMode: i || "table" };
}
function Ot(i, l, _, m) {
  i.mountRoot = l || null, _ && m(_, l);
}
function Mt(i, l, _) {
  l && _(l, i.mountRoot);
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
  tall: _ = 360,
  short: m = 450
} = {}) {
  return function() {
    if (typeof window > "u" || !window.jQuery) return null;
    const $ = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 60,
      height: $ > i || $ < l ? _ : $ - m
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
    function _({
      prefix: m = "",
      t: p = (c) => c,
      mode: $ = "table",
      d3: K = null,
      graph: N = null
    } = {}) {
      const c = {}, n = {};
      let g = [];
      const f = kt($);
      let R = [], B = [];
      function W(o, r, h) {
        R = o || [], B = r || [], g = h || [];
        for (const a in c) delete c[a];
        for (const a in n) delete n[a];
        for (let a = 0; a < R.length; a++)
          c[a] = R[a].key, n[R[a].key] = a;
      }
      function G(o, r, h) {
        return `${m}/data/input/operationplanmaterial/buffer/${H(o.buffer)}/?flowdate__gte=${r.colModel.startdate}&flowdate__lt=${r.colModel.enddate}` + (h ? `&${h}` : "") + "&noautofilter";
      }
      function rt(o) {
        return o.batch === void 0 || o.batch === "" ? "" : "&batch=" + H(o.batch);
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
          return `${m}/data/input/deliveryorder/consumed/${H(r.item)}/${H(r.location)}/${h.colModel.startdate}/${h.colModel.enddate}/?noautofilter${rt(r)}&orders=${a ? "True" : "False"}`;
        }
        if (o.startsWith("work_in_progress_mo")) {
          let a = "";
          return o === "work_in_progress_mo_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed&noautofilter" : o === "work_in_progress_mo_proposed" && (a = "&operationplan__status=proposed&noautofilter"), `${m}/data/input/manufacturingorder/operationplanmaterial/${H(r.item)}/${H(r.location)}/${h.colModel.enddate}/?noautofilter${rt(r)}${a}`;
        }
        if (o.startsWith("on_order_po") || o === "proposed_ordering") {
          if (o === "proposed_ordering")
            return `${m}/data/input/purchaseorder/?noautofilter&item=${H(r.item)}&location=${H(r.location)}&startdate__lt=${h.colModel.enddate}&startdate__gte=${h.colModel.startdate}&status=proposed${rt(r)}`;
          let a = "";
          return o === "on_order_po_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed" : o === "on_order_po_proposed" && (a = "&operationplan__status=proposed"), `${m}/data/input/purchaseorder/operationplanmaterial/${H(r.item)}/${H(r.location)}/${h.colModel.enddate}/?noautofilter${rt(r)}${a}`;
        }
        if (o.startsWith("in_transit_do")) {
          let a = "";
          return o === "in_transit_do_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed" : o === "in_transit_do_proposed" && (a = "&operationplan__status=proposed"), `${m}/data/input/distributionorder/operationplanmaterial/${H(r.item)}/${H(r.location)}/${h.colModel.enddate}/?noautofilter${rt(r)}${a}`;
        }
        if (o === "open_orders" || o === "total_demand") {
          const a = o === "open_orders" ? "due__" : "demand__due__", S = h.colModel.startdate;
          return `${m}/data/input/demand/?noautofilter&item=${H(r.item)}&location=${H(r.location)}&${a}gte=${S}&${a}${h.colModel.enddate ? "lt" : "lte"}=${h.colModel.enddate}${rt(r)}`;
        }
        if (o === "net_forecast")
          return `${m}/forecast/?noautofilter&item=${H(r.item)}&location=${H(r.location)}`;
        if (o === "order_backlog" || o === "forecast_backlog" || o === "total_backlog") {
          const a = o === "forecast_backlog" ? "orders=False&" : "";
          return `${m}/data/input/deliveryorder/?noautofilter&item=${H(r.item)}&location=${H(r.location)}&${a}duedate__lt=${h.colModel.enddate}&enddate__gte=${h.colModel.enddate}${rt(r)}`;
        }
        return ut[o] ? G(r, h, ut[o]) : null;
      }
      function tt(o, r, h) {
        const a = o[n.startoh], S = o[n.safetystock];
        let C;
        a < 0 && !r.colModel.history ? C = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">' : a >= S || S === 0 || r.colModel.history ? C = "<div>" : C = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' + Math.round(a / S * 165) + ",0,0.2) 40%, rgba(255," + Math.round(a / S * 165) + ',0,0.2) 60%, white 100%)">';
        for (const z in B) {
          const F = c[B[z]];
          switch (F) {
            case "startohdoc":
              r.colModel.history || (C += o[B[z]]), C += "<br>";
              break;
            case "startoh":
              o[B[z]] !== null && (a < 0 || !(a >= S || S === 0) ? C += '<span style="color: red; font-weight: bold">' + P(o[B[z]]) + "</span>" : C += P(o[B[z]])), C += "<br>";
              break;
            case "safetystock":
              o[B[z]] !== null && (C += P(o[B[z]])), C += "<br>";
              break;
            case "color":
              r.colModel.history ? C += "<br>" : o[n.color] !== 0 ? C += P(
                h.is_ip_buffer === "True" ? o[n.color] : Math.abs(o[n.color])
              ) + (h.is_ip_buffer === "True" ? " %" : " days " + (o[n.color] < 0 ? "early" : "late")) + "<br>" : C += "0" + (h.is_ip_buffer === "True" ? " %" : "") + "<br>";
              break;
            default: {
              const E = R[B[z]];
              if (r.colModel.history) {
                C += "<br>";
                break;
              }
              if (E && E.hidden) {
                C += "<br>";
                break;
              }
              const v = o[n[F]];
              if (v !== 0 && v !== null && v !== void 0) {
                const at = J(F, h, r);
                C += P(v) + (at ? ht(at) : "") + "<br>";
              } else C += "0<br>";
            }
          }
        }
        return C += "</div>", C;
      }
      function dt(o, r = null) {
        r && (f.mountRoot = r);
        const h = r || f.mountRoot, a = K;
        if (!a) return;
        const S = N;
        window.jQuery("#curerror").html("");
        const C = Dt(h), z = !!C, F = z ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, E = z ? C : null, v = z ? Ft(C, "#graph", "#graph") : { width: $t(h, "#grid_graph"), height: 80 }, at = Math.max(v.width - F.left - F.right, 0), U = v.height - F.top - F.bottom, Z = /* @__PURE__ */ new Set();
        for (const t of B) Z.add(R[t].key);
        const L = [];
        let D = 0;
        for (const t in g)
          L.push(g[t].name), D = Math.max(g[t].name.length, D);
        const et = a.scale.ordinal().domain(L).rangeRoundBands([0, at], 0), k = et.rangeBand();
        !z && f.currentMode === "graph" && S && S.header && S.header(F.left, et);
        const O = a.scale.linear().rangeRound([U, 0]);
        (z ? [E] : Pt({ hostEl: h, singleEl: C, single: z })).forEach((t, s) => {
          window.jQuery(t).html("");
          const y = a.select(t).append("svg").attr("class", "graphcell").attr("width", at + F.left + F.right).attr("height", U + F.top + F.bottom).append("g").attr("transform", "translate(" + F.left + "," + F.top + ")");
          let M = 0, j = 0;
          const I = [];
          for (const nt in g) {
            const Q = o.rows[s][g[nt].name];
            I.push({
              buffer: o.rows[s].buffer,
              bucket: nt,
              startinv: Q[n.startoh],
              startohdoc: Q[n.startohdoc],
              safetystock: Q[n.safetystock],
              consumed: Q[n.consumed],
              consumed_proposed: Q[n.consumed_proposed],
              consumed_confirmed: Q[n.consumed_confirmed],
              consumedMO: Q[n.consumedMO],
              consumedDO: Q[n.consumedDO],
              consumedMO_confirmed: Q[n.consumedMO_confirmed],
              consumedMO_proposed: Q[n.consumedMO_proposed],
              consumedDO_confirmed: Q[n.consumedDO_confirmed],
              consumedDO_proposed: Q[n.consumedDO_proposed],
              consumedSO: Q[n.consumedSO],
              consumedFcst: Q[n.consumedFcst],
              produced: Q[n.produced],
              produced_confirmed: Q[n.produced_confirmed],
              produced_proposed: Q[n.produced_proposed],
              producedMO: Q[n.producedMO],
              producedDO: Q[n.producedDO],
              producedPO: Q[n.producedPO],
              producedMO_proposed: Q[n.producedMO_proposed],
              producedDO_proposed: Q[n.producedDO_proposed],
              producedPO_proposed: Q[n.producedPO_proposed],
              producedMO_confirmed: Q[n.producedMO_confirmed],
              producedDO_confirmed: Q[n.producedDO_confirmed],
              producedPO_confirmed: Q[n.producedPO_confirmed],
              endinv: Q[n.endoh],
              total_in_progress: Q[n.total_in_progress],
              work_in_progress_mo: Q[n.work_in_progress_mo],
              on_order_po: Q[n.on_order_po],
              in_transit_do: Q[n.in_transit_do],
              total_demand: Q[n.total_demand],
              total_backlog: Q[n.total_backlog],
              reasons: Q[n.reasons]
            });
            for (const X of B) {
              const pt = c[X];
              if (pt === "startoh" || pt === "safetystock" || pt === "consumed" || pt === "produced" || pt === "endoh" || pt === "total_backlog") {
                const gt = Q[X];
                gt < j && (j = gt), gt > M && (M = gt);
              }
            }
          }
          O.domain([j, M]);
          const x = O(0);
          let ot;
          y.selectAll("g").data(I).enter().append("g").attr(
            "transform",
            (nt) => "translate(" + et(g[nt.bucket].name) + ",0)"
          ).each(function(nt) {
            const Q = a.select(this);
            if (nt.produced > 0 && Z.has("produced")) {
              ot = O(nt.produced);
              const X = O(nt.produced_confirmed);
              nt.produced_confirmed > 0 && Q.append("rect").attr("width", k / 2).attr("height", x - X).attr("x", k / 2).attr("y", X).style("fill", l.producedConfirmed), nt.produced_proposed > 0 && Q.append("rect").attr("width", k / 2).attr("height", X - ot).attr("x", k / 2).attr("y", ot).style("fill", l.produced);
            }
            if (nt.consumed > 0 && Z.has("consumed")) {
              ot = O(nt.consumed);
              const X = O(nt.consumed_confirmed);
              nt.consumed_confirmed > 0 && Q.append("rect").attr("width", k / 2).attr("height", x - X).attr("y", X).style("fill", l.consumedConfirmed), nt.consumed_proposed > 0 && Q.append("rect").attr("width", k / 2).attr("height", X - ot).attr("y", ot).style("fill", l.consumed);
            }
            Q.append("rect").attr("height", U).attr("width", k).attr(
              "fill-opacity",
              (X) => X.startinv >= 0 && (X.startinv >= X.safetystock || X.safetystock === 0) ? 0 : 0.2
            ).attr("fill", (X) => X.startinv < 0 ? "url(#gradient_0)" : X.startinv >= X.safetystock || X.safetystock === 0 ? null : "url(#gradient_undefined)").on("click", function(X) {
              a.event.defaultPrevented || X.produced === 0 && X.consumed === 0 || (window.location = `${m}/data/input/operationplanmaterial/buffer/${H(X.buffer)}/?noautofilter&flowdate__gte=${g[X.bucket].startdate}&flowdate__lt=${g[X.bucket].enddate}`, a.event.stopPropagation());
            }).on("mouseenter", function(X) {
              const pt = w(X, g[X.bucket]);
              S && S.showTooltip && S.showTooltip(pt, a.event);
            }).on("mouseleave", () => S && S.hideTooltip(a.event)).on("mousemove", () => S && S.moveTooltip(a.event));
          }), d(
            y,
            I,
            Z,
            "total_backlog",
            "total_backlog",
            l.backlog,
            et,
            O,
            k
          ), d(
            y,
            I,
            Z,
            "safetystock",
            "safetystock",
            l.safetystock,
            et,
            O,
            k
          ), Z.has("startoh") ? d(
            y,
            I,
            Z,
            "startoh",
            "startinv",
            l.inventory,
            et,
            O,
            k
          ) : Z.has("endoh") && d(
            y,
            I,
            Z,
            "endoh",
            "endinv",
            l.inventory,
            et,
            O,
            k
          );
          const ft = a.svg.axis().scale(O).orient("left").tickFormat(a.format("s"));
          if (!z && S && S.miniAxis)
            y.append("g").attr("class", "miniaxis").call(S.miniAxis.bind(ft));
          else {
            y.append("g").attr("class", "y axis").call(ft), j < 0 && M > 0 && y.append("line").attr("x1", 0).attr("x2", at).attr("y1", O(0)).attr("y2", O(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
            const nt = Math.ceil(g.length / at * D * 10) || 1, Q = [];
            for (const St in g)
              St % nt === 0 && Q.push(g[St].name);
            const X = a.svg.axis().scale(et).tickValues(Q).orient("bottom");
            y.append("g").attr("class", "x axis").attr("transform", "translate(0," + U + ")").call(X);
            const pt = [];
            B.includes(parseInt(n.startoh)) ? pt.push([p("start inventory"), l.inventory]) : B.includes(parseInt(n.endoh)) && pt.push([p("end inventory"), l.inventory]), B.includes(parseInt(n.safetystock)) && pt.push([p("safety stock"), l.safetystock]), pt.push([p("consumed"), l.consumed]), pt.push([p("consumed confirmed"), l.consumedConfirmed]), pt.push([p("produced"), l.produced]), pt.push([p("produced confirmed"), l.producedConfirmed]), B.includes(parseInt(n.total_backlog)) && pt.push([p("total backlog"), l.backlog]);
            const gt = y.append("g");
            let Ct = 0;
            for (const St of pt)
              gt.append("rect").attr("x", at + 82).attr("width", 18).attr("height", 18).style("fill", St[1]).attr("transform", "translate(0," + (Ct * 20 + 10) + ")"), gt.append("text").attr("x", at + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(St[0]).attr("transform", "translate(0," + (Ct * 20 + 10) + ")"), ++Ct;
          }
        });
      }
      function d(o, r, h, a, S, C, z, F, E) {
        if (!h.has(a)) return;
        const v = K;
        if (!v) return;
        const at = v.svg.line().x((U) => z(g[U.bucket].name) + E / 2).y((U) => F(U[S]));
        o.append("svg:path").attr("class", "graphline").attr("stroke", C).attr("d", at(r));
      }
      function w(o, r) {
        const h = P;
        if (r.history)
          return '<div style="text-align:center; font-style:italic">' + p("Archived") + " " + r.name + "</div><table><tr><td>" + p("start inventory") + '</td><td class="text-end">' + h(o.startinv) + "</td></tr><tr><td>" + p("safety stock") + '</td><td class="text-end">' + h(o.safetystock) + "</td></tr></table>";
        let a = '<div style="text-align:center; font-weight:bold">' + r.name + "</div><table><tr><td>" + p("start inventory days of cover") + '</td><td class="text-end">' + o.startohdoc + " " + p("days") + "</td></tr><tr><td>" + p("start inventory") + '</td><td class="text-end">' + h(o.startinv);
        const S = [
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
        for (const [C, z, F] of S)
          z && (a += `</td></tr><tr><td>${p(C)}</td><td class="text-end">${F} ${h(z)}`);
        if (a += "</td></tr><tr><td>" + p("end inventory") + '</td><td class="text-end">= ' + h(o.startinv + o.produced - o.consumed), o.safetystock && (a += "</td></tr><tr><td>" + p("safety stock") + '</td><td class="text-end">' + h(o.safetystock)), o.total_in_progress && (a += "</td></tr><tr><td>" + p("total in progress") + '</td><td class="text-end">' + h(o.total_in_progress)), o.work_in_progress_mo && (a += "</td></tr><tr><td>" + p("work in progress MO") + '</td><td class="text-end">' + h(o.work_in_progress_mo)), o.on_order_po && (a += "</td></tr><tr><td>" + p("on order PO") + '</td><td class="text-end">' + h(o.on_order_po)), o.in_transit_do && (a += "</td></tr><tr><td>" + p("in transit DO") + '</td><td class="text-end">' + h(o.in_transit_do)), o.total_demand && (a += "</td></tr><tr><td>" + p("total demand") + '</td><td class="text-end">' + h(o.total_demand)), o.total_backlog && (a += "</td></tr><tr><td>" + p("total backlog") + '</td><td class="text-end">' + h(o.total_backlog)), a += "</td></tr></table>", o.reasons) {
          a += '<div style="text-align:center; font-weight:bold">' + p("constraints") + '</div><table style="white-space:nowrap">';
          for (const C of o.reasons)
            a += "<tr><td>" + C[0] + "</td><td>" + C[1] + "</td></tr>";
          a += "</table>";
        }
        return a;
      }
      function b(o, r) {
        Ot(f, o, r, dt);
      }
      function e(o) {
        Mt(f, o, dt);
      }
      function u(o) {
        Rt(f, o);
      }
      function q(o) {
        Bt(f, o);
      }
      function T(o) {
        if (typeof window > "u" || !window.jQuery) return null;
        const r = window.jQuery;
        let a = r(window).height() - r(o).offset().top - B.length * 21 - 145;
        return a > 350 ? a = 350 : a < 200 && (a = 200), { width: r(window).width() - 60, height: a };
      }
      return {
        init: W,
        setMode: q,
        crosses: tt,
        mount: b,
        update: e,
        destroy: u,
        singleSize: T,
        id_by_field: n,
        field_by_id: c
      };
    }
    return yt(qt, _), (m, p) => (bt(), vt(_t(At), {
      title: i.title,
      "post-title": i.postTitle,
      "help-url": i.helpUrl
    }, {
      toolicons: it(($) => [
        st(m.$slots, "toolicons", lt(ct($)))
      ]),
      "toolicons-extra": it(($) => [
        st(m.$slots, "toolicons-extra", lt(ct($)))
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
      mode: K = "table",
      d3: N = null,
      graph: c = null
    } = {}) {
      let n = [];
      const g = kt(K);
      let f = [], R = {};
      function B(d, w, b) {
        f = w || [], n = b || [], R = {};
        for (const e of f) R[e] = 0;
      }
      function W(d, w, b) {
        let e = "";
        for (const u in f)
          switch (f[u]) {
            case 0:
              d[f[u]] != 0 ? e += P(d[f[u]]) + `<a href="${p}/data/input/demand/?noautofilter&due__gte=` + w.colModel.startdate + "&due__lt=" + w.colModel.enddate + "&item__name__ico=" + H(b.item) + "&status__in=" + H("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : e += "0<br>";
              break;
            case 2:
              d[f[u]] != 0 ? e += P(d[f[u]]) + `<a href="${p}/data/input/demand/?noautofilter&deliverydate__gte=` + w.colModel.enddate + "&due__lt=" + w.colModel.enddate + "&item__name__ico=" + H(b.item) + "&status__in=" + H("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : e += "0<br>";
              break;
            default:
              e += P(d[f[u]]) + "<br>";
          }
        return e;
      }
      function G(d, w = null) {
        w && (g.mountRoot = w);
        const b = w || g.mountRoot, e = N;
        if (!e) return;
        const u = c, q = window.jQuery;
        q("#curerror").html("");
        const T = Dt(b), o = !!T, r = o ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, h = o ? Ft(T, "#graph", "#graph") : { width: $t(b, "#grid_graph"), height: 80 }, a = Math.max(h.width - r.left - r.right, 0), S = h.height - r.top - r.bottom, C = [];
        let z = 0;
        for (const U in n)
          C.push(n[U].name), z = Math.max(n[U].name.length, z);
        const F = e.scale.ordinal().domain(C).rangeRoundBands([0, a], 0), E = F.rangeBand();
        !o && g.currentMode === "graph" && u && u.header && u.header(r.left, F);
        const v = e.scale.linear().rangeRound([S, 0]);
        Pt({ hostEl: b, singleEl: T, single: o }).forEach((U, Z) => {
          q(U).html("");
          const L = e.select(U).append("svg").attr("class", "graphcell").attr("width", a + r.left + r.right).attr("height", S + r.top + r.bottom).append("g").attr("transform", "translate(" + r.left + "," + r.top + ")");
          let D = 0, et = 0;
          const k = [];
          for (const t in n) {
            const s = d.rows[Z][n[t].name];
            k.push({
              item: d.rows[Z].item,
              bucket: t,
              demand: s[0],
              supply: s[1],
              backlog: s[2],
              reasons: s[3]
            }), s[2] < et && 2 in R && (et = s[2]), s[0] > D && 0 in R && (D = s[0]), s[1] > D && 1 in R && (D = s[1]), s[2] > D && 2 in R && (D = s[2]);
          }
          v.domain([et, D]);
          const O = v(0);
          if (L.selectAll("g").data(k).enter().append("g").attr(
            "transform",
            (t) => "translate(" + F(n[t.bucket].name) + ",0)"
          ).each(function(t) {
            const s = e.select(this);
            t.demand > 0 && 0 in R && s.append("rect").attr("width", E / 2).attr("height", O - v(t.demand)).attr("x", E / 2).attr("y", v(t.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), t.supply > 0 && 1 in R && s.append("rect").attr("width", E / 2).attr("height", O - v(t.supply)).attr("y", v(t.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), s.append("rect").attr("height", S).attr("width", E).attr("fill-opacity", 0).on("click", function(y) {
              e.event.defaultPrevented || y.demand == 0 && y.backlog == 0 || (e.select("#tooltip").style("display", "none"), window.location = `${p}/data/input/demand/?noautofilter&deliverydate__gte=${n[y.bucket].startdate}&due__lt=${n[y.bucket].enddate}&item__name=${H(y.item)}&status__in=open,quote`, e.event.stopPropagation());
            }).on("mouseenter", function(y) {
              let M = '<div style="text-align:center; font-weight:bold">' + n[y.bucket].name + "</div><table><tr><td>" + A($("sales orders")) + '</td><td style="text-align:center">' + P(y.demand) + "</td></tr><tr><td>" + A($("supply")) + '</td><td style="text-align:center">' + P(y.supply) + "</td></tr><tr><td>" + A($("backlog")) + '</td><td style="text-align:center">' + P(y.backlog) + "</td></tr></table>";
              if (y.reasons) {
                M += '<div style="text-align:center; font-weight:bold">' + A($("constraints")) + '</div><table style="white-space:nowrap">';
                for (const j of y.reasons)
                  M += "<tr><td>" + j[0] + "</td><td>" + j[1] + "</td></tr>";
                M += "</table>";
              }
              u && u.showTooltip(M, e.event);
            }).on("mouseleave", () => u && u.hideTooltip(e.event)).on("mousemove", () => u && u.moveTooltip(e.event));
          }), 2 in R) {
            const t = e.svg.line().x((s) => F(n[s.bucket].name) + E / 2).y((s) => v(s.backlog));
            L.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", t(k));
          }
          const V = e.svg.axis().scale(v).orient("left").tickFormat(e.format("s"));
          if (!o && u && u.miniAxis)
            L.append("g").attr("class", "miniaxis").call(u.miniAxis.bind(V));
          else {
            L.append("g").attr("class", "y axis").call(V);
            const t = Math.ceil(n.length / a * z * 10) || 1, s = [];
            for (const x in n)
              x % t === 0 && s.push(n[x].name);
            const y = e.svg.axis().scale(F).tickValues(s).orient("bottom");
            L.append("g").attr("class", "x axis").attr("transform", "translate(0," + S + ")").call(y);
            const M = L.append("g"), j = [
              [1, A($("sales orders")), "var(--frepple-color-consumed, #F6BD0F)"],
              [2, A($("supply")), "var(--frepple-color-produced, #2B95EC)"],
              [3, A($("backlog")), "var(--frepple-color-backlog, #000000)"]
            ];
            let I = 0;
            for (const x of j)
              x[0] in R && (M.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", x[2]).attr("transform", "translate(0," + (I * 20 + 10) + ")"), M.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(x[1]).attr("transform", "translate(0," + (I * 20 + 10) + ")"), I += 1);
          }
        });
      }
      function rt(d, w) {
        Ot(g, d, w, G);
      }
      function ut(d) {
        Mt(g, d, G);
      }
      function J(d) {
        Rt(g, d);
      }
      function tt(d) {
        Bt(g, d);
      }
      const dt = Tt();
      return { init: B, setMode: tt, crosses: W, mount: rt, update: ut, destroy: J, singleSize: dt };
    }
    function _({
      prefix: p = "",
      t: $ = (n) => n,
      mode: K = "table",
      d3: N = null,
      graph: c = null
    } = {}) {
      let n = [];
      const g = kt(K);
      let f = [], R = {};
      function B(d, w, b) {
        f = w || [], n = b || [], R = {};
        for (const e of f) R[e] = 0;
      }
      function W(d, w, b) {
        let e = "";
        for (const u in f)
          switch (f[u]) {
            case 1:
              d[f[u]] != 0 ? e += P(d[f[u]]) + `<a href="${p}/data/input/demand/?noautofilter&due__gte=` + w.colModel.startdate + "&due__lt=" + w.colModel.enddate + "&item__name=" + H(b.item) + "&status_in=" + H("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : e += "0<br>";
              break;
            case 4:
              d[f[u]] != 0 ? e += P(d[f[u]]) + `<a href="${p}/data/input/demand/?noautofilter&item__name=` + H(b.item) + "&deliverydate__gte=" + w.colModel.enddate + "&due__lt=" + w.colModel.enddate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : e += "0<br>";
              break;
            default:
              e += P(d[f[u]]) + "<br>";
          }
        return e;
      }
      function G(d, w = null) {
        w && (g.mountRoot = w);
        const b = w || g.mountRoot, e = N;
        if (!e) return;
        const u = c, q = window.jQuery;
        q("#curerror").html("");
        const T = Dt(b), o = !!T, r = o ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, h = o ? Ft(T, "#graph", "#graph") : { width: $t(b, "#grid_graph"), height: 80 }, a = Math.max(h.width - r.left - r.right, 0), S = h.height - r.top - r.bottom, C = [];
        let z = 0;
        for (const U in n)
          C.push(n[U].name), z = Math.max(n[U].name.length, z);
        const F = e.scale.ordinal().domain(C).rangeRoundBands([0, a], 0), E = F.rangeBand();
        !o && g.currentMode === "graph" && u && u.header && u.header(r.left, F);
        const v = e.scale.linear().rangeRound([S, 0]);
        Pt({ hostEl: b, singleEl: T, single: o }).forEach((U, Z) => {
          q(U).html("");
          const L = e.select(U).append("svg").attr("class", "graphcell").attr("width", a + r.left + r.right).attr("height", S + r.top + r.bottom).append("g").attr("transform", "translate(" + r.left + "," + r.top + ")");
          let D = 0, et = 0;
          const k = [];
          for (const t in n) {
            const s = d.rows[Z][n[t].name];
            k.push({
              item: d.rows[Z].item,
              bucket: t,
              forecast: s[0],
              orders: s[1],
              demand: s[2],
              supply: s[3],
              backlog_o: s[4],
              backlog_f: s[5],
              backlog: s[6],
              reasons: s[7]
            }), s[6] < et && 6 in R && (et = s[6]), s[2] > D && 2 in R && (D = s[2]), s[3] > D && 3 in R && (D = s[3]), s[6] > D && 6 in R && (D = s[6]);
          }
          v.domain([et, D]);
          const O = v(0);
          if (L.selectAll("g").data(k).enter().append("g").attr(
            "transform",
            (t) => "translate(" + F(n[t.bucket].name) + ",0)"
          ).on("click", function(t) {
            e.event.defaultPrevented || t.orders == 0 && t.backlog_o == 0 || (e.select("#tooltip").style("display", "none"), window.location = `${p}/data/input/demand/?noautofilter&item__name=${H(t.item)}&deliverydate__gte=${n[t.bucket].startdate}&due__lt=${n[t.bucket].enddate}&status__in=open,quote`, e.event.stopPropagation());
          }).each(function(t) {
            const s = e.select(this);
            t.demand > 0 && 2 in R && s.append("rect").attr("width", E / 2).attr("height", O - v(t.demand)).attr("x", E / 2).attr("y", v(t.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), t.supply > 0 && 3 in R && s.append("rect").attr("width", E / 2).attr("height", O - v(t.supply)).attr("y", v(t.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), s.append("rect").attr("height", S).attr("width", E).attr("fill-opacity", 0).on("mouseenter", function() {
              let y = '<div style="text-align:center; font-weight:bold">' + n[t.bucket].name + "</div><table>";
              if (t.forecast != 0 && (y += "<tr><td>" + A($("net forecast")) + '</td><td style="text-align:center">' + P(t.forecast) + "</td></tr>"), t.orders != 0 && (y += "<tr><td>" + A($("sales orders")) + '</td><td style="text-align:center">' + P(t.orders) + "</td></tr>"), t.demand == 0 && (y += "<tr><td>" + A($("demand")) + '</td><td style="text-align:center">0</td></tr>'), y += "</td></tr><tr><td>" + A($("supply")) + '</td><td style="text-align:center">' + P(t.supply) + "</td></tr>", t.backlog_o != 0 && (y += "<tr><td>" + A($("sales order backlog")) + '</td><td style="text-align:center">' + P(t.backlog_o) + "</td></tr>"), t.backlog_f != 0 && (y += "<tr><td>" + A($("forecast backlog")) + '</td><td style="text-align:center">' + P(t.backlog_f) + "</td></tr>"), t.backlog == 0 && (y += "<tr><td>" + A($("backlog")) + '</td><td style="text-align:center">0</td></tr>'), y += "</table>", t.reasons) {
                y += '<div style="text-align:center; font-weight:bold">' + A($("constraints")) + '</div><table style="white-space:nowrap">';
                for (const M of t.reasons)
                  y += "<tr><td>" + M[0] + "</td><td>" + M[1] + "</td></tr>";
                y += "</table>";
              }
              u && u.showTooltip(y, e.event);
            }).on("mouseleave", () => u && u.hideTooltip(e.event)).on("mousemove", () => u && u.moveTooltip(e.event));
          }), 6 in R || 4 in R || 5 in R) {
            const t = e.svg.line().x((s) => F(n[s.bucket].name) + E / 2).y((s) => v(s.backlog));
            L.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", t(k));
          }
          const V = e.svg.axis().scale(v).orient("left").tickFormat(e.format("s"));
          if (!o && u && u.miniAxis)
            L.append("g").attr("class", "miniaxis").call(u.miniAxis.bind(V));
          else {
            L.append("g").attr("class", "y axis").call(V);
            const t = Math.ceil(n.length / a * z * 10) || 1, s = [];
            for (const x in n)
              x % t === 0 && s.push(n[x].name);
            const y = e.svg.axis().scale(F).tickValues(s).orient("bottom");
            L.append("g").attr("class", "x axis").attr("transform", "translate(0," + S + ")").call(y);
            const M = L.append("g"), j = [
              [2, A($("demand")), "var(--frepple-color-consumed, #F6BD0F)"],
              [3, A($("supply")), "var(--frepple-color-produced, #2B95EC)"],
              [6, A($("backlog")), "var(--frepple-color-backlog, #000000)"]
            ];
            let I = 0;
            for (const x of j)
              x[0] in R && (M.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", x[2]).attr("transform", "translate(0," + (I * 20 + 10) + ")"), M.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(x[1]).attr("transform", "translate(0," + (I * 20 + 10) + ")"), I += 1);
          }
        });
      }
      function rt(d, w) {
        Ot(g, d, w, G);
      }
      function ut(d) {
        Mt(g, d, G);
      }
      function J(d) {
        Rt(g, d);
      }
      function tt(d) {
        Bt(g, d);
      }
      const dt = Tt({ low: 480, tall: 400, short: 420 });
      return { init: B, setMode: tt, crosses: W, mount: rt, update: ut, destroy: J, singleSize: dt };
    }
    function m(p, $) {
      return $ && $.renderer === "demand_forecast" ? _(p) : l(p);
    }
    return yt(qt, m), (p, $) => (bt(), vt(_t(At), {
      title: i.title,
      "post-title": i.postTitle,
      "help-url": i.helpUrl
    }, {
      toolicons: it((K) => [
        st(p.$slots, "toolicons", lt(ct(K)))
      ]),
      "toolicons-extra": it((K) => [
        st(p.$slots, "toolicons-extra", lt(ct(K)))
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
      prefix: _ = "",
      t: m = (c) => c,
      dateStyleWithHours: p = !1,
      mode: $ = "table",
      d3: K = null,
      graph: N = null
    } = {}) {
      let c = [];
      const n = kt($);
      let g = [], f = {};
      function R(d, w, b) {
        g = w || [], c = b || [], f = {};
        for (const e of g) f[e] = 0;
      }
      const B = (d, w, b) => `${_}/data/input/${w ? "workorder" : "manufacturingorder"}/?noautofilter&operation__name=${H(d)}${b}`;
      function W(d, w, b) {
        let e = "";
        for (const u in g) {
          const q = g[u], T = b.operation, o = w.colModel.startdate, r = w.colModel.enddate, h = p ? "lte=" : "lt=", a = p ? "gt=" : "gte=";
          switch (q) {
            case 0:
              d[0] != 0 ? e += P(d[0]) + ht(
                B(
                  T,
                  b.owner,
                  `&startdate__gte=${o}&startdate__lt=${r}&status=proposed`
                )
              ) : e += "0";
              break;
            case 1:
              d[1] != 0 ? e += P(d[1]) + ht(
                B(
                  T,
                  b.owner,
                  `&startdate__gte=${o}&startdate__lt=${r}`
                )
              ) : e += "0";
              break;
            case 2:
              d[2] != 0 ? e += P(d[2]) + ht(
                B(
                  T,
                  b.owner,
                  `&enddate__gte=${o}&enddate__lt=${r}&status=proposed`
                )
              ) : e += "0";
              break;
            case 3:
              d[3] != 0 ? e += P(d[3]) + ht(
                B(
                  T,
                  b.owner,
                  `&enddate__gte=${o}&enddate__lt=${r}`
                )
              ) : e += "0";
              break;
            case 4:
              d[4] != 0 ? e += P(d[4]) + ht(
                B(
                  T,
                  b.owner,
                  `&startdate__${h}${r}&enddate__${a}${o}&status=proposed`
                )
              ) : e += "0";
              break;
            case 5:
              d[5] != 0 ? e += P(d[5]) + ht(
                B(
                  T,
                  b.owner,
                  `&startdate__${h}${r}&enddate__${a}${o}`
                )
              ) : e += "0";
              break;
            default:
              e += P(d[q]);
          }
          e += "<br>";
        }
        return e;
      }
      function G(d, w = null) {
        w && (n.mountRoot = w);
        const b = w || n.mountRoot, e = K;
        if (!e) return;
        const u = N, q = window.jQuery;
        q("#curerror").html("");
        const T = Dt(b), o = !!T, r = o ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, h = o ? Ft(T, "#graph", "#graph") : { width: $t(b, "#grid_graph"), height: 80 }, a = Math.max(h.width - r.left - r.right, 0), S = h.height - r.top - r.bottom, C = [];
        let z = 0;
        for (const U in c)
          C.push(c[U].name), z = Math.max(c[U].name.length, z);
        const F = e.scale.ordinal().domain(C).rangeRoundBands([0, a], 0), E = F.rangeBand();
        !o && n.currentMode === "graph" && u && u.header && u.header(r.left, F);
        const v = e.scale.linear().rangeRound([S, 0]);
        Pt({ hostEl: b, singleEl: T, single: o }).forEach((U, Z) => {
          q(U).html("");
          const L = e.select(U).append("svg").attr("class", "graphcell").attr("width", a + r.left + r.right).attr("height", S + r.top + r.bottom).append("g").attr("transform", "translate(" + r.left + "," + r.top + ")");
          let D = 0;
          const et = [];
          for (const t in c) {
            const s = d.rows[Z][c[t].name];
            et.push({
              operation: d.rows[Z].operation,
              owner: d.rows[Z].owner,
              bucket: t,
              proposed_start: s[0],
              total_start: s[1],
              proposed_end: s[2],
              total_end: s[3],
              proposed_production: s[4],
              total_production: s[5]
            }), s[1] > D && 1 in f ? D = s[1] : s[0] > D && 0 in f && (D = s[0]), s[3] > D && 3 in f ? D = s[3] : s[2] > D && 2 in f && (D = s[2]), s[5] > D && 5 in f ? D = s[5] : s[4] > D && 4 in f && (D = s[4]);
          }
          v.domain([0, D]);
          let k = 0;
          const O = [0, 1, 2];
          0 in f || 1 in f ? k++ : (O[1]--, O[2]--), 2 in f || 3 in f ? k++ : O[2]--, (4 in f || 5 in f) && k++, L.selectAll("g").data(et).enter().append("g").attr(
            "transform",
            (t) => "translate(" + F(c[t.bucket].name) + ",0)"
          ).each(function(t) {
            const s = e.select(this), y = t.operation, M = c[t.bucket];
            let j = v(0);
            const I = (x, ot, ft) => {
              const nt = s.append("rect").attr("width", E / k).attr("x", x * E / k).attr("y", j).attr("height", v(0) - j).style("fill", ot);
              return ft && nt.on("click", ft), nt;
            };
            if (t.total_start > t.proposed_start && 1 in f && (j = v(t.total_start - t.proposed_start), I(
              O[0],
              "var(--frepple-color-produced-confirmed, #113C5E)",
              function() {
                e.event.defaultPrevented || t.total_start == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                  y,
                  t.owner,
                  `&startdate__lt=${M.enddate}&startdate__gte=${M.startdate}`
                ), e.event.stopPropagation());
              }
            )), t.proposed_start > 0 && (0 in f || 1 in f)) {
              const x = v(t.total_start), ot = j;
              j = x, I(
                O[0],
                "var(--frepple-color-produced, #2B95EC)",
                function() {
                  e.event.defaultPrevented || t.total_start == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                    y,
                    t.owner,
                    `&startdate__lt=${M.enddate}&startdate__gte=${M.startdate}`
                  ), e.event.stopPropagation());
                }
              ).attr("height", ot - x);
            }
            if (j = v(0), t.total_production > t.proposed_production && 5 in f && (j = v(t.total_production - t.proposed_production), I(O[1], "#0C3B00", function() {
              e.event.defaultPrevented || t.total_production == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                y,
                t.owner,
                `&startdate__${p ? "lte=" : "lt="}${M.enddate}&enddate__${p ? "gt=" : "gte="}${M.startdate}`
              ), e.event.stopPropagation());
            })), t.proposed_production > 0 && (4 in f || 5 in f)) {
              const x = v(t.total_production), ot = j;
              j = x, I(
                O[1],
                "var(--frepple-color-inventory, #8BBA00)",
                function() {
                  e.event.defaultPrevented || t.total_production == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                    y,
                    t.owner,
                    `&startdate__lt=${M.enddate}&enddate__gt=${M.startdate}`
                  ), e.event.stopPropagation());
                }
              ).attr("height", ot - x);
            }
            if (j = v(0), t.total_end > t.proposed_end && 3 in f && (j = v(t.total_end - t.proposed_end), I(
              O[2],
              "var(--frepple-color-consumed-confirmed, #7B5E08)",
              function() {
                e.event.defaultPrevented || t.total_end == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                  y,
                  t.owner,
                  `&enddate__lte=${M.enddate}&enddate__gt=${M.startdate}`
                ), e.event.stopPropagation());
              }
            )), t.proposed_end > 0 && (2 in f || 3 in f)) {
              const x = v(t.total_end), ot = j;
              j = x, I(
                O[2],
                "var(--frepple-color-consumed, #F6BD0F)",
                function() {
                  e.event.defaultPrevented || t.total_end == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                    y,
                    t.owner,
                    `&enddate__lte=${M.enddate}&enddate__gt=${M.startdate}`
                  ), e.event.stopPropagation());
                }
              ).attr("height", ot - x);
            }
            s.append("rect").attr("height", S).attr("width", E).attr("fill-opacity", 0).on("click", function() {
              e.event.defaultPrevented || t.total_start == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                y,
                t.owner,
                `&startdate__lt=${M.enddate}&enddate__gte=${M.startdate}`
              ), e.event.stopPropagation());
            }).on("mouseenter", function() {
              u && u.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + M.name + "</div><table><tr><td>" + A(m("proposed starts")) + '</td><td style="text-align:center">' + P(t.proposed_start) + "</td></tr><tr><td>" + A(m("total starts")) + '</td><td style="text-align:center">' + P(t.total_start) + "</td></tr><tr><td>" + A(m("proposed ends")) + '</td><td style="text-align:center">' + P(t.proposed_end) + "</td></tr><tr><td>" + A(m("total ends")) + '</td><td style="text-align:center">' + P(t.total_end) + "</td></tr><tr><td>" + A(m("proposed production")) + '</td><td style="text-align:center">' + P(t.proposed_production) + "</td></tr><tr><td>" + A(m("total production")) + '</td><td style="text-align:center">' + P(t.total_production) + "</td></tr></table>",
                e.event
              );
            }).on("mouseleave", () => u && u.hideTooltip(e.event)).on("mousemove", () => u && u.moveTooltip(e.event));
          });
          const V = e.svg.axis().scale(v).orient("left").tickFormat(e.format("s"));
          if (!o && u && u.miniAxis)
            L.append("g").attr("class", "miniaxis").call(u.miniAxis.bind(V));
          else {
            L.append("g").attr("class", "y axis").call(V);
            const t = Math.ceil(c.length / a * z * 10) || 1, s = [];
            for (const x in c)
              x % t === 0 && s.push(c[x].name);
            const y = e.svg.axis().scale(F).tickValues(s).orient("bottom");
            L.append("g").attr("class", "x axis").attr("transform", "translate(0," + S + ")").call(y);
            const M = L.append("g"), j = [
              [
                A(m("approved and confirmed starts")),
                "var(--frepple-color-produced-confirmed, #113C5E)"
              ],
              [A(m("proposed starts")), "var(--frepple-color-produced, #2B95EC)"],
              [
                A(m("approved and confirmed ends")),
                "var(--frepple-color-consumed-confirmed, #7B5E08)"
              ],
              [A(m("proposed ends")), "var(--frepple-color-consumed, #F6BD0F)"],
              [A(m("approved and confirmed production")), "#0C3B00"],
              [
                A(m("proposed production")),
                "var(--frepple-color-inventory, #8BBA00)"
              ]
            ];
            let I = 0;
            for (const x of g)
              M.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", j[x][1]).attr("transform", "translate(0," + (I * 20 + 10) + ")"), M.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(j[x][0]).attr("transform", "translate(0," + (I * 20 + 10) + ")"), I++;
          }
        });
      }
      function rt(d, w) {
        Ot(n, d, w, G);
      }
      function ut(d) {
        Mt(n, d, G);
      }
      function J(d) {
        Rt(n, d);
      }
      function tt(d) {
        Bt(n, d);
      }
      const dt = Tt();
      return { init: R, setMode: tt, crosses: W, mount: rt, update: ut, destroy: J, singleSize: dt };
    }
    return yt(qt, l), (_, m) => (bt(), vt(_t(At), {
      title: i.title,
      "post-title": i.postTitle,
      "help-url": i.helpUrl
    }, {
      toolicons: it((p) => [
        st(_.$slots, "toolicons", lt(ct(p)))
      ]),
      "toolicons-extra": it((p) => [
        st(_.$slots, "toolicons-extra", lt(ct(p)))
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
    const l = i, _ = {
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
    function m({
      prefix: p = "",
      t: $ = (g) => g,
      kind: K = "purchase",
      mode: N = "table",
      d3: c = null,
      graph: n = null
    } = {}) {
      const g = _[K] || _.purchase;
      let f = [];
      const R = kt(N);
      let B = [], W = {};
      function G(b, e, u) {
        B = e || [], f = u || [], W = {};
        for (const q of B) W[q] = 0;
      }
      function rt(b) {
        let e = `${p}/data/input/${g.path}/?noautofilter`;
        return g.query.forEach((u, q) => {
          e += `&${u}=${H(b[g.idFields[q]])}`;
        }), e;
      }
      function ut(b, e, u) {
        let q = "";
        for (const T in B) {
          const o = B[T], r = e.colModel.startdate, h = e.colModel.enddate;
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
            q += P(b[o]) + "<br>";
            continue;
          }
          b[o] != 0 ? q += P(b[o]) + `&nbsp;<a href="${rt(u)}${a}"><span class="context cross fa fa-caret-right"></span></a><br>` : q += "0<br>";
        }
        return q;
      }
      function J(b, e = null) {
        e && (R.mountRoot = e);
        const u = e || R.mountRoot, q = c;
        if (!q) return;
        const T = n, o = window.jQuery;
        o("#curerror").html("");
        const r = { top: 0, right: 0, bottom: 0, left: 50 }, h = Math.max(
          $t(u, "#grid_graph") - r.left - r.right,
          0
        ), a = 80 - r.top - r.bottom, S = [];
        let C = 0;
        for (const v in f)
          S.push(f[v].name), C = Math.max(f[v].name.length, C);
        const z = q.scale.ordinal().domain(S).rangeRoundBands([0, h], 0), F = z.rangeBand();
        R.currentMode === "graph" && T && T.header && T.header(r.left, z);
        const E = q.scale.linear().rangeRound([a, 0]);
        o(u || "#grid").find(".graph").each(function(v) {
          o(this).html("");
          const at = q.select(this).append("svg").attr("class", "graphcell").attr("width", h + r.left + r.right).attr("height", a + r.top + r.bottom).append("g").attr(
            "transform",
            "translate(" + r.left + "," + r.top + ")"
          );
          let U = 0;
          const Z = [];
          for (const k in f) {
            const O = b.rows[v][f[k].name];
            Z.push({
              _row: b.rows[v],
              bucket: k,
              proposed_start: O[0],
              total_start: O[1],
              proposed_end: O[2],
              total_end: O[3],
              proposed_x: O[4],
              total_x: O[5]
            }), O[1] > U && 1 in W ? U = O[1] : O[0] > U && 0 in W && (U = O[0]), O[3] > U && 3 in W ? U = O[3] : O[2] > U && 2 in W && (U = O[2]), O[5] > U && 5 in W && (U = O[5]);
          }
          E.domain([0, U]);
          let L = 0;
          const D = [0, 1];
          if (0 in W || 1 in W ? L++ : D[1]--, (2 in W || 3 in W) && L++, at.selectAll("g").data(Z).enter().append("g").attr(
            "transform",
            (k) => "translate(" + z(f[k.bucket].name) + ",0)"
          ).each(function(k) {
            const O = q.select(this), V = k._row, t = f[k.bucket], s = `${rt(V)}&startdate__lt=${t.enddate}&startdate__gte=${t.startdate}`, y = `${rt(V)}&enddate__lt=${t.enddate}&enddate__gte=${t.startdate}`;
            let M = E(0);
            const j = (x, ot, ft) => {
              const nt = O.append("rect").attr("width", F / L).attr("x", x * F / L).attr("y", M).attr("height", E(0) - M).style("fill", ot);
              return ft && nt.on("click", ft), nt;
            }, I = (x) => function() {
              q.select("#tooltip").style("display", "none"), window.location = x, q.event.stopPropagation();
            };
            if (k.total_start > k.proposed_start && 1 in W && (M = E(k.total_start - k.proposed_start), j(
              D[0],
              "var(--frepple-color-produced-confirmed, #113C5E)",
              I(s)
            )), k.proposed_start > 0 && (0 in W || 1 in W)) {
              const x = E(k.total_start), ot = M;
              M = x, j(
                D[0],
                "var(--frepple-color-produced, #2B95EC)",
                I(s)
              ).attr("height", ot - x);
            }
            if (M = E(0), k.total_end > k.proposed_end && 3 in W && (M = E(k.total_end - k.proposed_end), j(
              D[1],
              "var(--frepple-color-consumed-confirmed, #7B5E08)",
              I(y)
            )), k.proposed_end > 0 && (2 in W || 3 in W)) {
              const x = E(k.total_end), ot = M;
              M = x, j(
                D[1],
                "var(--frepple-color-consumed, #F6BD0F)",
                I(y)
              ).attr("height", ot - x);
            }
            O.append("rect").attr("height", a).attr("width", F).attr("fill-opacity", 0).on("click", I(s)).on("mouseenter", function() {
              T && T.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + t.name + "</div><table><tr><td>" + A($(g.labels[0])) + '</td><td style="text-align:center">' + P(k.proposed_start) + "</td></tr><tr><td>" + A($(g.labels[1])) + '</td><td style="text-align:center">' + P(k.total_start) + "</td></tr><tr><td>" + A($(g.labels[2])) + '</td><td style="text-align:center">' + P(k.proposed_end) + "</td></tr><tr><td>" + A($(g.labels[3])) + '</td><td style="text-align:center">' + P(k.total_end) + "</td></tr><tr><td>" + A($(g.labels[4])) + '</td><td style="text-align:center">' + P(k.proposed_x) + "</td></tr><tr><td>" + A($(g.labels[5])) + '</td><td style="text-align:center">' + P(k.total_x) + "</td></tr></table>",
                q.event
              );
            }).on("mouseleave", () => T && T.hideTooltip(q.event)).on("mousemove", () => T && T.moveTooltip(q.event));
          }), 5 in W) {
            const k = q.svg.line().x((O) => z(f[O.bucket].name) + F / 2).y((O) => E(O.total_x));
            at.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", k(Z));
          }
          const et = q.svg.axis().scale(E).orient("left").tickFormat(q.format("s"));
          at.append("g").attr("class", "miniaxis").call(T.miniAxis.bind(et));
        });
      }
      function tt(b, e) {
        Ot(R, b, e, J);
      }
      function dt(b) {
        Mt(R, b, J);
      }
      function d(b) {
        Rt(R, b);
      }
      function w(b) {
        Bt(R, b);
      }
      return { init: G, setMode: w, crosses: ut, mount: tt, update: dt, destroy: d };
    }
    return yt(
      qt,
      (p) => m({ ...p, kind: l.kind })
    ), (p, $) => (bt(), vt(_t(At), {
      title: i.title,
      "post-title": i.postTitle,
      "help-url": i.helpUrl
    }, {
      toolicons: it((K) => [
        st(p.$slots, "toolicons", lt(ct(K)))
      ]),
      "toolicons-extra": it((K) => [
        st(p.$slots, "toolicons-extra", lt(ct(K)))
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
      prefix: _ = "",
      t: m = (c) => c,
      dateStyleWithHours: p = !1,
      mode: $ = "table",
      d3: K = null,
      graph: N = null
    } = {}) {
      let c = [], n = [], g = {};
      const f = kt($);
      function R(d, w, b) {
        n = w || [], c = b || [], g = {};
        for (const e of n) g[e] = 0;
      }
      const B = () => p;
      function W(d, w, b) {
        let e = "";
        for (const u in n)
          switch (n[u]) {
            case 3:
              if (d[3] != 0) {
                const T = b.type, r = typeof T < "u" && String(T).includes("bucket") ? "&operationplan__startdate__gte=" : B() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
                e += P(d[3]) + `<a href="${_}/data/input/operationplanresource/resource/${H(b.resource)}/?noautofilter&operationplan__startdate__lt=` + w.colModel.enddate + r + w.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
              } else e += "0<br>";
              break;
            case 4:
              d[4] > 95 ? e += '<span style="color:red; font-weight:bold">' + d[4] + "%</span><br>" : e += d[4] + "%<br>";
              break;
            default:
              e += P(d[n[u]]) + "<br>";
          }
        return e;
      }
      function G(d, w = null) {
        w && (f.mountRoot = w);
        const b = w || f.mountRoot, e = K;
        if (!e) return;
        const u = N, q = window.jQuery;
        q("#curerror").html("");
        const T = Dt(b), o = !!T, r = o ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, h = o ? Ft(T, "#graph", "#graph") : { width: $t(b, "#grid_graph"), height: 80 }, a = Math.max(h.width - r.left - r.right, 0), S = h.height - r.top - r.bottom, C = [];
        let z = 0;
        for (const U in c)
          C.push(c[U].name), z = Math.max(c[U].name.length, z);
        const F = e.scale.ordinal().domain(C).rangeRoundBands([0, a], 0), E = F.rangeBand();
        !o && f.currentMode === "graph" && u && u.header && u.header(r.left, F);
        const v = e.scale.linear().rangeRound([S, 0]);
        Pt({ hostEl: b, singleEl: T, single: o }).forEach((U, Z) => {
          q(U).html("");
          const L = e.select(U).append("svg").attr("class", "graphcell").attr("width", a + r.left + r.right).attr("height", S + r.top + r.bottom).append("g").attr("transform", "translate(" + r.left + "," + r.top + ")");
          let D = 0;
          const et = [], k = [];
          for (const V in c) {
            const t = d.rows[Z][c[V].name];
            et.push({
              resource: d.rows[Z].resource,
              type: d.rows[Z].type,
              bucket: V,
              available: t[0],
              unavailable: t[1],
              setup: t[2],
              load: t[3],
              perc: t[4],
              load_confirmed: t[5]
            }), 1 in g ? (t[0] + t[1] > D && (D = t[0] + t[1]), t[1] + t[2] + t[3] > D && (D = t[1] + t[2] + t[3])) : (t[0] > D && (D = t[0]), t[2] + t[3] > D && (D = t[2] + t[3]));
          }
          if (v.domain([0, D]), L.selectAll("g").data(et).enter().append("g").attr(
            "transform",
            (V) => "translate(" + F(c[V.bucket].name) + ",0)"
          ).each(function(V) {
            const t = e.select(this);
            let s = 0, y = 0, M = V.load, j = V.available - V.setup - M, I = 0;
            if (j < 0 && (I = -j, j = 0, M = V.available - V.setup), V.unavailable > 0 && 1 in g && (s = y + V.unavailable, t.append("rect").attr("width", E).attr("y", v(s)).attr("height", v(y) - v(s)).style(
              "fill",
              "var(--frepple-color-capacity-unavailable, #F6BD0F)"
            ), y = s), V.setup > 0 && 2 in g && (s = y + V.setup, t.append("rect").attr("width", E).attr("y", v(s)).attr("height", v(y) - v(s)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), y = s), V.load_confirmed > 0 && 5 in g && (s = y + V.load_confirmed, t.append("rect").attr("width", E).attr("y", v(s)).attr("height", v(y) - v(s)).style(
              "fill",
              "var(--frepple-color-capacity-confirmed, #113C5E)"
            ), y = s), M > 0 && 3 in g && (s = y + M, 5 in g && (s -= V.load_confirmed), t.append("rect").attr("width", E).attr("y", v(s)).attr("height", v(y) - v(s)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), y = s), I > 0 && (s = y + I, t.append("rect").attr("width", E).attr("y", v(s)).attr("height", v(y) - v(s)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in g) {
              const x = 1 in g ? V.available + V.unavailable : V.available;
              k.push([F(c[V.bucket].name), v(x)]), k.push([F(c[V.bucket].name) + E, v(x)]);
            }
            t.append("rect").attr("height", S).attr("width", E).attr("fill-opacity", 0).on("click", function(x) {
              if (e.event.defaultPrevented || x.load + x.setup == 0) return;
              e.select("#tooltip").style("display", "none");
              const ot = x.type, ft = typeof ot < "u" && String(ot).includes("bucket");
              window.location = `${_}/data/input/operationplanresource/resource/${H(x.resource)}/?noautofilter&operationplan__startdate__lt=${c[x.bucket].enddate}` + (ft ? "&operationplan__startdate__gte=" : B() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + c[x.bucket].startdate, e.event.stopPropagation();
            }).on("mouseenter", function(x) {
              u && u.showTooltip && u.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + c[x.bucket].name + "&nbsp;" + x.perc + "%</div><table><tr><td>" + A(m("available")) + '</td><td style="text-align:center">' + P(x.available) + "</td></tr><tr><td>" + A(m("unavailable")) + '</td><td style="text-align:center">' + P(x.unavailable) + "</td></tr><tr><td>" + A(m("setup")) + '</td><td style="text-align:center">' + P(x.setup) + "</td></tr><tr><td>" + A(m("load")) + '</td><td style="text-align:center">' + P(x.load) + "</td></tr><tr><td>" + A(m("load confirmed")) + '</td><td style="text-align:center">' + P(x.load_confirmed) + "</td></tr></table>",
                e.event
              );
            }).on("mouseleave", () => u && u.hideTooltip(e.event)).on("mousemove", () => u && u.moveTooltip(e.event));
          }), 0 in g) {
            const V = e.svg.line().x((t) => t[0]).y((t) => t[1]);
            L.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", V(k));
          }
          const O = e.svg.axis().scale(v).orient("left").tickFormat(e.format("s"));
          if (!o)
            u && u.miniAxis && L.append("g").attr("class", "miniaxis").call(u.miniAxis.bind(O));
          else {
            L.append("g").attr("class", "y axis").call(O);
            const V = Math.ceil(c.length / a * z * 10) || 1, t = [];
            for (const I in c)
              I % V === 0 && t.push(c[I].name);
            const s = e.svg.axis().scale(F).tickValues(t).orient("bottom");
            L.append("g").attr("class", "x axis").attr("transform", "translate(0," + S + ")").call(s);
            const y = L.append("g"), M = [
              [
                A(m("available")),
                "var(--frepple-color-capacity-available, #8BBA00)",
                0
              ],
              [
                A(m("unavailable")),
                "var(--frepple-color-capacity-unavailable, #F6BD0F)",
                1
              ],
              [A(m("setup")), "var(--frepple-color-capacity-setup, #2B95EC)", 2],
              [A(m("load")), "var(--frepple-color-capacity-load, #AFD8F8)", 3],
              [
                A(m("load confirmed")),
                "var(--frepple-color-capacity-confirmed, #113C5E)",
                4
              ],
              [
                A(m("overload")),
                "var(--frepple-color-capacity-overload, #FF0000)",
                -2
              ]
            ];
            let j = 0;
            for (const I of M)
              I[2] !== -1 && (I[2] >= 0 && !(I[2] in g) || (y.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", I[1]).attr("transform", "translate(0," + (j * 20 + 10) + ")"), y.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(I[0]).attr("transform", "translate(0," + (j * 20 + 10) + ")"), j += 1));
          }
        });
      }
      function rt(d, w) {
        Ot(f, d, w, G);
      }
      function ut(d) {
        Mt(f, d, G);
      }
      function J(d) {
        Rt(f, d);
      }
      function tt(d) {
        Bt(f, d);
      }
      const dt = Tt();
      return { init: R, setMode: tt, crosses: W, mount: rt, update: ut, destroy: J, singleSize: dt };
    }
    return yt(qt, l), (_, m) => (bt(), vt(_t(At), {
      title: i.title,
      "post-title": i.postTitle,
      "help-url": i.helpUrl
    }, {
      toolicons: it((p) => [
        st(_.$slots, "toolicons", lt(ct(p)))
      ]),
      "toolicons-extra": it((p) => [
        st(_.$slots, "toolicons-extra", lt(ct(p)))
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
    function l({ prefix: _ = "" } = {}) {
      function m(p, $, K) {
        let N;
        if (K.entity === "material") N = "input/buffer";
        else if (K.entity === "capacity") N = "input/resource";
        else if (K.entity === "forecast") {
          const c = K.owner.substring(0, K.owner.lastIndexOf(" - "));
          return zt(p) + '<a href="' + _ + "/detail/forecast/forecast/" + Qt(c) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
        } else K.entity === "demand" ? N = "input/demand" : N = "input/operation";
        return zt(p) + '<a href="' + _ + "/detail/" + N + "/" + Qt(p) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
      }
      return { globals: { probfmt: m } };
    }
    return yt(Wt, l), (_, m) => (bt(), vt(_t(Vt), {
      title: i.title,
      "post-title": i.postTitle,
      "help-url": i.helpUrl
    }, {
      save_undo_buttons: it((p) => [
        st(_.$slots, "save_undo_buttons", lt(ct(p)))
      ]),
      toolicons: it((p) => [
        st(_.$slots, "toolicons", lt(ct(p)))
      ]),
      "toolicons-extra": it((p) => [
        st(_.$slots, "toolicons-extra", lt(ct(p)))
      ]),
      after_table: it((p) => [
        st(_.$slots, "after_table", lt(ct(p)))
      ]),
      "empty-message": it((p) => [
        st(_.$slots, "empty-message", lt(ct(p)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
};
function te({ prefix: i = "", t: l = (_) => _ } = {}) {
  function _(N) {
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
  function m(N) {
    return typeof N == "string" || N instanceof String ? N.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : N;
  }
  function p(N, c, n) {
    const g = window.gantt, f = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, R = window.jQuery("#jqgh_grid_operationplans").width() || 1, B = R / 1e4, W = 1e4 / R * 0.5, G = [], rt = (n.operationplans || []).slice().sort((J, tt) => {
      const dt = Number(J.start_ts ?? J.startdate ?? J.x ?? 0), d = Number(tt.start_ts ?? tt.startdate ?? tt.x ?? 0);
      if (dt !== d) return dt - d;
      const w = Number(J.end_ts ?? J.enddate ?? (J.x ?? 0) + (J.w ?? 0)), b = Number(tt.end_ts ?? tt.enddate ?? (tt.x ?? 0) + (tt.w ?? 0));
      if (w !== b) return w - b;
      const e = Number(J.x) || 0, u = Number(tt.x) || 0;
      if (e !== u) return e - u;
      const q = Number(J.w) || 0, T = Number(tt.w) || 0;
      return q !== T ? q - T : String(J.reference || "").localeCompare(String(tt.reference || ""));
    }), ut = [];
    for (const J of rt) {
      const tt = Number(J.x) || 0, dt = Math.max(Number(J.w) || 0, 1), d = tt + dt;
      let w = 0;
      for (; w < G.length; ++w)
        if (tt >= G[w] - W) {
          G[w] = d;
          break;
        }
      w >= G.length && G.push(d);
      const b = f[J.type] || "";
      let u = `<a href="${b ? `${i}/data/input/${b}/?reference=${encodeURIComponent(String(J.reference || ""))}` : "#"}"><rect class="opplan" x="${tt}" y="${-w * g.rowsize}" fill="${_(J)}" width="${dt}" height="${g.rowsize - 3}"`;
      J.status === "proposed" && (u += ' fill-opacity="0.5"');
      for (const [q, T] of Object.entries(J))
        T != null && (q === "w" || q === "x" || (u += ` data-${q}="${m(String(T))}"`));
      u += "/></a>", ut.push(u);
    }
    return ut.push(
      `<line x1="${n.due}" y1="${g.rowsize}" x2="${n.due}" y2="-${G.length * g.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), ut.push(
      `<line x1="${n.current}" y1="${g.rowsize}" x2="${n.current}" y2="-${G.length * g.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${g.rowsize * G.length + 3}px"><g class="transformer" transform="scale(${B},1) translate(0, ${(G.length - 1) * g.rowsize + 3})" title="${G.length}">` + ut.join(`
`) + "</g></svg>";
  }
  function $(N) {
    if (N === void 0 || N === "") return "";
    let c = "";
    for (const n in N)
      c += N[n] + `<a href="${i}/detail/input/resource/` + window.admin_escape(N[n]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return c;
  }
  function K() {
    const N = this, c = (G) => window.jQuery(N).attr("data-" + G), n = window.gettext || ((G) => G);
    let g = "", f = Math.round(parseFloat(parseInt(c("delay"))) / 8640) / 10;
    f < 0.1 ? f = "" + -f + " days early" : f > 0.1 ? f = "" + f + " days late" : f = "on time", c("description") && (g += n("description") + ": " + c("description") + "<br>"), c("batch") && (g += n("batch") + ": " + c("batch") + "<br>");
    const R = c("type"), B = (G) => window.grid ? window.grid.formatNumber(G) : G, W = (G) => n(G) + "<br>" + (c("operation") ? c("operation") + "<br>" : "") + n("reference") + ": " + c("reference") + "<br>" + g + n("start") + ": " + c("startdate") + "<br>" + n("end") + ": " + c("enddate") + "<br>" + n("quantity") + ": " + B(parseFloat(c("quantity"))) + "<br>" + (c("required_quantity") != null ? n("required quantity") + ": " + B(parseFloat(c("required_quantity"))) + "<br>" : "") + n("criticality") + ": " + c("criticality") + "<br>" + n("delay") + ": " + f + "<br>" + n("status") + ": " + n(c("status")) + "<br>";
    return R === "MO" ? W("manufacturing order") : R === "WO" ? W("work order") : R === "PO" ? W("purchase order").replace(
      "<br>",
      " " + c("item") + " @ " + c("location") + "<br>" + (c("supplier") ? n("supplier") + ": " + c("supplier") + "<br>" : "")
    ) : R === "DO" ? W("distribution order").replace(
      "<br>",
      " " + c("item") + " @ " + c("location") + "<br>" + (c("origin") ? n("origin") + ": " + c("origin") + "<br>" : "")
    ) : R === "STCK" ? n("inventory") + "<br>" + c("item") + " @ " + c("location") + "<br>" + n("quantity") + ": " + B(parseFloat(c("quantity"))) + "<br>" : R === "DLVR" ? n("customer delivery") + "<br>" + g + c("item") + " @ " + c("location") + "<br>" + n("demand") + ": " + c("demand") + "<br>" + n("start") + ": " + c("startdate") + "<br>" + n("end") + ": " + c("enddate") + "<br>" + n("quantity") + ": " + B(parseFloat(c("quantity"))) + "<br>" + n("criticality") + ": " + c("criticality") + "<br>" + n("delay") + ": " + f + "<br>" + n("status") + ": " + n(c("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: {
      ganttcell: p,
      reslistfmt: $,
      buildcolor: _,
      escapeAttribute: m,
      buildtooltip: K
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
          title: K,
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
    return yt(Gt, te), (l, _) => (bt(), vt(_t(Vt), {
      "post-title": _t(Y)("plan"),
      "help-url": "user-interface/plan-analysis/demand-gantt-report.html"
    }, {
      save_undo_buttons: it((m) => [
        st(l.$slots, "save_undo_buttons", lt(ct(m)))
      ]),
      toolicons: it((m) => [
        st(l.$slots, "toolicons", lt(ct(m)))
      ]),
      "toolicons-extra": it((m) => [
        st(l.$slots, "toolicons-extra", lt(ct(m)))
      ]),
      after_table: it((m) => [
        st(l.$slots, "after_table", lt(ct(m)))
      ]),
      _: 3
    }, 8, ["post-title"]));
  }
}, wt = (i, l = "output") => (_, m, p, $, K) => ({
  path: _,
  name: m,
  component: i,
  ...$ !== void 0 ? { props: $ } : {},
  meta: { app: l, reportKey: p, ...K || {} }
}), Ut = wt(Kt), oe = wt(Ht), Et = wt(Jt), jt = wt(Xt), Nt = wt(Yt), xt = wt(Zt), ne = wt(ee), re = [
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
        const _ = l && l.name ? String(l.name) : "";
        return _ ? `${Y(i)} for ${_}` : Y(i);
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
        const _ = l && l.name ? String(l.name) : "";
        return _ ? `${Y(i)} for ${_}` : Y(i);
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
  jt(
    "/distribution/",
    "output-distribution-list",
    "freppledb.output.views.operation.DistributionReport",
    {
      kind: "distribution",
      title: Y("Distribution order summary"),
      helpUrl: "user-interface/plan-analysis/distribution-order-summary.html"
    }
  ),
  Et(
    "/operation/",
    "output-operation-list",
    "freppledb.output.views.operation.OverviewReport",
    {
      title: Y("Manufacturing order summary"),
      helpUrl: "user-interface/plan-analysis/manufacturing-order-summary.html"
    }
  ),
  Et(
    "/operation/:name(.+)/",
    "output-operation-detail",
    "freppledb.output.views.operation.OverviewReport",
    void 0,
    {
      title: mt(
        "Manufacturing order summary",
        (i, { params: l }) => {
          const _ = l && l.name ? String(l.name) : "";
          return _ ? `${Y(i)} for ${_}` : Y(i);
        }
      )
    }
  ),
  jt(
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
        const _ = l && l.name ? String(l.name) : "";
        return _ ? `${Y(i)} for ${_}` : Y(i);
      })
    }
  ),
  // Problem and constraint reports. ProblemReportView imports the cell
  // formatters shared by all of them.
  xt(
    "/problem/",
    "output-problem-list",
    "freppledb.output.views.problem.Report",
    {
      title: Y("Problem report"),
      helpUrl: "user-interface/plan-analysis/problem-report.html"
    }
  ),
  xt(
    "/constraint/",
    "output-constraint-list",
    "freppledb.output.views.constraint.BaseReport",
    {
      title: Y("Constraint report"),
      helpUrl: "user-interface/plan-analysis/constraint-report.html"
    }
  ),
  xt(
    "/constraintbuffer/:name(.+)/",
    "output-constraint-buffer",
    "freppledb.output.views.constraint.ReportByBuffer",
    void 0,
    {
      // Legacy: "<verbose_name> <name>" (buffer resolves to "item @ location").
      title: mt("buffer", (i, { params: l }) => {
        const _ = l && l.name ? String(l.name) : "";
        return _ ? `${Y(i)} ${_}` : Y(i);
      })
    }
  ),
  xt(
    "/constraintdemand/:name(.+)/",
    "output-constraint-demand",
    "freppledb.output.views.constraint.ReportByDemand",
    void 0,
    {
      title: mt("demand", (i, { params: l }) => {
        const _ = l && l.name ? String(l.name) : "";
        return _ ? `${Y(i)} ${_}` : Y(i);
      })
    }
  ),
  xt(
    "/constraintoperation/:name(.+)/",
    "output-constraint-operation",
    "freppledb.output.views.constraint.ReportByOperation",
    void 0,
    {
      title: mt("operation", (i, { params: l }) => {
        const _ = l && l.name ? String(l.name) : "";
        return _ ? `${Y(i)} ${_}` : Y(i);
      })
    }
  ),
  xt(
    "/constraintresource/:name(.+)/",
    "output-constraint-resource",
    "freppledb.output.views.constraint.ReportByResource",
    void 0,
    {
      title: mt("resource", (i, { params: l }) => {
        const _ = l && l.name ? String(l.name) : "";
        return _ ? `${Y(i)} ${_}` : Y(i);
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
        const _ = l && l.name ? String(l.name) : "";
        return _ ? `${Y(i)} ${_}` : Y(i);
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
