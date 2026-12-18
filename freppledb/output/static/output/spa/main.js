import { provide as ht, openBlock as yt, createBlock as bt, unref as mt, withCtx as it, renderSlot as st, normalizeProps as lt, guardReactiveProps as ct } from "vue";
import { PivotRendererKey as qt, PivotReportView as At, FormatterCreatorKey as Wt, GridReportView as Vt, TreeCreatorKey as Gt, t as rt, defineRouteTitle as St } from "@spa";
function Dt(c) {
  if (c)
    try {
      if (typeof c.matches == "function" && c.matches("#graph,[data-d3-single]"))
        return c;
      if (typeof c.querySelector == "function") {
        const u = c.querySelector("#graph,[data-d3-single]");
        if (u) return u;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function Qt() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function Ft(c, u, v) {
  const m = Qt();
  let d = 0, $ = 0;
  if (c && (d = c.clientWidth || 0, $ = c.clientHeight || 0), (!d || !$) && m)
    try {
      !d && u && (d = m(u).width() || 0), !$ && v && ($ = m(v).height() || 0);
    } catch {
    }
  return { width: d, height: $ };
}
function xt(c, u) {
  if (c && typeof c.querySelector == "function") {
    const m = c.querySelector(u);
    if (m && m.clientWidth) return m.clientWidth;
    if (c.clientWidth) return c.clientWidth;
  }
  const v = Qt();
  if (v)
    try {
      const m = v(u).width();
      if (m) return m;
    } catch {
    }
  return 0;
}
function Pt({ hostEl: c, singleEl: u, single: v }) {
  if (v) return u ? [u] : [];
  const m = Qt(), d = c || (typeof document < "u" ? document : null);
  if (m && d)
    try {
      if (d === document) return m("#grid").find(".graph").toArray();
      const $ = m(d).find(".graph").toArray();
      if ($.length) return $;
    } catch {
    }
  return d && typeof d.querySelectorAll == "function" ? Array.from(d.querySelectorAll(".graph")) : [];
}
function Lt(c) {
  const u = c || (typeof document < "u" ? document : null);
  if (!(!u || typeof u.querySelectorAll != "function"))
    try {
      u.querySelectorAll("svg").forEach((v) => v.remove());
    } catch {
    }
}
const A = (c) => c && c.charAt(0).toUpperCase() + c.slice(1), P = (c, u) => window.grid.formatNumber(c, u), H = (c) => window.admin_escape(c);
function $t(c = "table") {
  return { mountRoot: null, currentMode: c || "table" };
}
function kt(c, u, v, m) {
  c.mountRoot = u || null, v && m(v, u);
}
function Ot(c, u, v) {
  u && v(u, c.mountRoot);
}
function Mt(c, u) {
  try {
    Lt(u || c.mountRoot);
  } catch {
  }
  c.mountRoot = null;
}
function Rt(c, u) {
  c.currentMode = u || "table";
}
function gt(c) {
  return `&nbsp;<a href="${c}"><span class="context cross fa fa-caret-right"></span></a>`;
}
function Tt({
  high: c = 800,
  low: u = 550,
  tall: v = 360,
  short: m = 450
} = {}) {
  return function() {
    if (typeof window > "u" || !window.jQuery) return null;
    const $ = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 60,
      height: $ > c || $ < u ? v : $ - m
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
  setup(c) {
    const u = {
      inventory: "var(--frepple-color-inventory, #8BBA00)",
      safetystock: "var(--frepple-color-safetystock, #FF0000)",
      consumed: "var(--frepple-color-consumed, #F6BD0F)",
      consumedConfirmed: "var(--frepple-color-consumed-confirmed, #7B5E08)",
      produced: "var(--frepple-color-produced, #2B95EC)",
      producedConfirmed: "var(--frepple-color-produced-confirmed, #113C5E)",
      backlog: "var(--frepple-color-backlog, #000000)"
    };
    function v({
      prefix: m = "",
      t: d = (s) => s,
      mode: $ = "table",
      d3: K = null,
      graph: N = null
    } = {}) {
      const s = {}, n = {};
      let _ = [];
      const f = $t($);
      let R = [], B = [];
      function W(o, r, g) {
        R = o || [], B = r || [], _ = g || [];
        for (const a in s) delete s[a];
        for (const a in n) delete n[a];
        for (let a = 0; a < R.length; a++)
          s[a] = R[a].key, n[R[a].key] = a;
      }
      function G(o, r, g) {
        return `${m}/data/input/operationplanmaterial/buffer/${H(o.buffer)}/?flowdate__gte=${r.colModel.startdate}&flowdate__lt=${r.colModel.enddate}` + (g ? `&${g}` : "") + "&noautofilter";
      }
      function nt(o) {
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
      function J(o, r, g) {
        if (o === "consumedSO" || o === "consumedFcst") {
          const a = o === "consumedSO";
          return `${m}/data/input/deliveryorder/consumed/${H(r.item)}/${H(r.location)}/${g.colModel.startdate}/${g.colModel.enddate}/?noautofilter${nt(r)}&orders=${a ? "True" : "False"}`;
        }
        if (o.startsWith("work_in_progress_mo")) {
          let a = "";
          return o === "work_in_progress_mo_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed&noautofilter" : o === "work_in_progress_mo_proposed" && (a = "&operationplan__status=proposed&noautofilter"), `${m}/data/input/manufacturingorder/operationplanmaterial/${H(r.item)}/${H(r.location)}/${g.colModel.enddate}/?noautofilter${nt(r)}${a}`;
        }
        if (o.startsWith("on_order_po") || o === "proposed_ordering") {
          if (o === "proposed_ordering")
            return `${m}/data/input/purchaseorder/?noautofilter&item=${H(r.item)}&location=${H(r.location)}&startdate__lt=${g.colModel.enddate}&startdate__gte=${g.colModel.startdate}&status=proposed${nt(r)}`;
          let a = "";
          return o === "on_order_po_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed" : o === "on_order_po_proposed" && (a = "&operationplan__status=proposed"), `${m}/data/input/purchaseorder/operationplanmaterial/${H(r.item)}/${H(r.location)}/${g.colModel.enddate}/?noautofilter${nt(r)}${a}`;
        }
        if (o.startsWith("in_transit_do")) {
          let a = "";
          return o === "in_transit_do_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed" : o === "in_transit_do_proposed" && (a = "&operationplan__status=proposed"), `${m}/data/input/distributionorder/operationplanmaterial/${H(r.item)}/${H(r.location)}/${g.colModel.enddate}/?noautofilter${nt(r)}${a}`;
        }
        if (o === "open_orders" || o === "total_demand") {
          const a = o === "open_orders" ? "due__" : "demand__due__", S = g.colModel.startdate;
          return `${m}/data/input/demand/?noautofilter&item=${H(r.item)}&location=${H(r.location)}&${a}gte=${S}&${a}${g.colModel.enddate ? "lt" : "lte"}=${g.colModel.enddate}${nt(r)}`;
        }
        if (o === "net_forecast")
          return `${m}/forecast/?noautofilter&item=${H(r.item)}&location=${H(r.location)}`;
        if (o === "order_backlog" || o === "forecast_backlog" || o === "total_backlog") {
          const a = o === "forecast_backlog" ? "orders=False&" : "";
          return `${m}/data/input/deliveryorder/?noautofilter&item=${H(r.item)}&location=${H(r.location)}&${a}duedate__lt=${g.colModel.enddate}&enddate__gte=${g.colModel.enddate}${nt(r)}`;
        }
        return ut[o] ? G(r, g, ut[o]) : null;
      }
      function Z(o, r, g) {
        const a = o[n.startoh], S = o[n.safetystock];
        let C;
        a < 0 && !r.colModel.history ? C = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">' : a >= S || S === 0 || r.colModel.history ? C = "<div>" : C = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' + Math.round(a / S * 165) + ",0,0.2) 40%, rgba(255," + Math.round(a / S * 165) + ',0,0.2) 60%, white 100%)">';
        for (const I in B) {
          const F = s[B[I]];
          switch (F) {
            case "startohdoc":
              r.colModel.history || (C += o[B[I]]), C += "<br>";
              break;
            case "startoh":
              o[B[I]] !== null && (a < 0 || !(a >= S || S === 0) ? C += '<span style="color: red; font-weight: bold">' + P(o[B[I]]) + "</span>" : C += P(o[B[I]])), C += "<br>";
              break;
            case "safetystock":
              o[B[I]] !== null && (C += P(o[B[I]])), C += "<br>";
              break;
            case "color":
              r.colModel.history ? C += "<br>" : o[n.color] !== 0 ? C += P(
                g.is_ip_buffer === "True" ? o[n.color] : Math.abs(o[n.color])
              ) + (g.is_ip_buffer === "True" ? " %" : " days " + (o[n.color] < 0 ? "early" : "late")) + "<br>" : C += "0" + (g.is_ip_buffer === "True" ? " %" : "") + "<br>";
              break;
            default: {
              const E = R[B[I]];
              if (r.colModel.history) {
                C += "<br>";
                break;
              }
              if (E && E.hidden) {
                C += "<br>";
                break;
              }
              const b = o[n[F]];
              if (b !== 0 && b !== null && b !== void 0) {
                const at = J(F, g, r);
                C += P(b) + (at ? gt(at) : "") + "<br>";
              } else C += "0<br>";
            }
          }
        }
        return C += "</div>", C;
      }
      function dt(o, r = null) {
        r && (f.mountRoot = r);
        const g = r || f.mountRoot, a = K;
        if (!a) return;
        const S = N;
        window.jQuery("#curerror").html("");
        const C = Dt(g), I = !!C, F = I ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, E = I ? C : null, b = I ? Ft(C, "#graph", "#graph") : { width: xt(g, "#grid_graph"), height: 80 }, at = Math.max(b.width - F.left - F.right, 0), U = b.height - F.top - F.bottom, Y = /* @__PURE__ */ new Set();
        for (const t of B) Y.add(R[t].key);
        const L = [];
        let D = 0;
        for (const t in _)
          L.push(_[t].name), D = Math.max(_[t].name.length, D);
        const tt = a.scale.ordinal().domain(L).rangeRoundBands([0, at], 0), k = tt.rangeBand();
        !I && f.currentMode === "graph" && S && S.header && S.header(F.left, tt);
        const O = a.scale.linear().rangeRound([U, 0]);
        (I ? [E] : Pt({ hostEl: g, singleEl: C, single: I })).forEach((t, i) => {
          window.jQuery(t).html("");
          const h = a.select(t).append("svg").attr("class", "graphcell").attr("width", at + F.left + F.right).attr("height", U + F.top + F.bottom).append("g").attr("transform", "translate(" + F.left + "," + F.top + ")");
          let M = 0, j = 0;
          const Q = [];
          for (const ot in _) {
            const z = o.rows[i][_[ot].name];
            Q.push({
              buffer: o.rows[i].buffer,
              bucket: ot,
              startinv: z[n.startoh],
              startohdoc: z[n.startohdoc],
              safetystock: z[n.safetystock],
              consumed: z[n.consumed],
              consumed_proposed: z[n.consumed_proposed],
              consumed_confirmed: z[n.consumed_confirmed],
              consumedMO: z[n.consumedMO],
              consumedDO: z[n.consumedDO],
              consumedMO_confirmed: z[n.consumedMO_confirmed],
              consumedMO_proposed: z[n.consumedMO_proposed],
              consumedDO_confirmed: z[n.consumedDO_confirmed],
              consumedDO_proposed: z[n.consumedDO_proposed],
              consumedSO: z[n.consumedSO],
              consumedFcst: z[n.consumedFcst],
              produced: z[n.produced],
              produced_confirmed: z[n.produced_confirmed],
              produced_proposed: z[n.produced_proposed],
              producedMO: z[n.producedMO],
              producedDO: z[n.producedDO],
              producedPO: z[n.producedPO],
              producedMO_proposed: z[n.producedMO_proposed],
              producedDO_proposed: z[n.producedDO_proposed],
              producedPO_proposed: z[n.producedPO_proposed],
              producedMO_confirmed: z[n.producedMO_confirmed],
              producedDO_confirmed: z[n.producedDO_confirmed],
              producedPO_confirmed: z[n.producedPO_confirmed],
              endinv: z[n.endoh],
              total_in_progress: z[n.total_in_progress],
              work_in_progress_mo: z[n.work_in_progress_mo],
              on_order_po: z[n.on_order_po],
              in_transit_do: z[n.in_transit_do],
              total_demand: z[n.total_demand],
              total_backlog: z[n.total_backlog],
              reasons: z[n.reasons]
            });
            for (const X of B) {
              const pt = s[X];
              if (pt === "startoh" || pt === "safetystock" || pt === "consumed" || pt === "produced" || pt === "endoh" || pt === "total_backlog") {
                const _t = z[X];
                _t < j && (j = _t), _t > M && (M = _t);
              }
            }
          }
          O.domain([j, M]);
          const x = O(0);
          let et;
          h.selectAll("g").data(Q).enter().append("g").attr(
            "transform",
            (ot) => "translate(" + tt(_[ot.bucket].name) + ",0)"
          ).each(function(ot) {
            const z = a.select(this);
            if (ot.produced > 0 && Y.has("produced")) {
              et = O(ot.produced);
              const X = O(ot.produced_confirmed);
              ot.produced_confirmed > 0 && z.append("rect").attr("width", k / 2).attr("height", x - X).attr("x", k / 2).attr("y", X).style("fill", u.producedConfirmed), ot.produced_proposed > 0 && z.append("rect").attr("width", k / 2).attr("height", X - et).attr("x", k / 2).attr("y", et).style("fill", u.produced);
            }
            if (ot.consumed > 0 && Y.has("consumed")) {
              et = O(ot.consumed);
              const X = O(ot.consumed_confirmed);
              ot.consumed_confirmed > 0 && z.append("rect").attr("width", k / 2).attr("height", x - X).attr("y", X).style("fill", u.consumedConfirmed), ot.consumed_proposed > 0 && z.append("rect").attr("width", k / 2).attr("height", X - et).attr("y", et).style("fill", u.consumed);
            }
            z.append("rect").attr("height", U).attr("width", k).attr(
              "fill-opacity",
              (X) => X.startinv >= 0 && (X.startinv >= X.safetystock || X.safetystock === 0) ? 0 : 0.2
            ).attr("fill", (X) => X.startinv < 0 ? "url(#gradient_0)" : X.startinv >= X.safetystock || X.safetystock === 0 ? null : "url(#gradient_undefined)").on("click", function(X) {
              a.event.defaultPrevented || X.produced === 0 && X.consumed === 0 || (window.location = `${m}/data/input/operationplanmaterial/buffer/${H(X.buffer)}/?noautofilter&flowdate__gte=${_[X.bucket].startdate}&flowdate__lt=${_[X.bucket].enddate}`, a.event.stopPropagation());
            }).on("mouseenter", function(X) {
              const pt = w(X, _[X.bucket]);
              S && S.showTooltip && S.showTooltip(pt, a.event);
            }).on("mouseleave", () => S && S.hideTooltip(a.event)).on("mousemove", () => S && S.moveTooltip(a.event));
          }), l(
            h,
            Q,
            Y,
            "total_backlog",
            "total_backlog",
            u.backlog,
            tt,
            O,
            k
          ), l(
            h,
            Q,
            Y,
            "safetystock",
            "safetystock",
            u.safetystock,
            tt,
            O,
            k
          ), Y.has("startoh") ? l(
            h,
            Q,
            Y,
            "startoh",
            "startinv",
            u.inventory,
            tt,
            O,
            k
          ) : Y.has("endoh") && l(
            h,
            Q,
            Y,
            "endoh",
            "endinv",
            u.inventory,
            tt,
            O,
            k
          );
          const ft = a.svg.axis().scale(O).orient("left").tickFormat(a.format("s"));
          if (!I && S && S.miniAxis)
            h.append("g").attr("class", "miniaxis").call(S.miniAxis.bind(ft));
          else {
            h.append("g").attr("class", "y axis").call(ft), j < 0 && M > 0 && h.append("line").attr("x1", 0).attr("x2", at).attr("y1", O(0)).attr("y2", O(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
            const ot = Math.ceil(_.length / at * D * 10) || 1, z = [];
            for (const Bt in _)
              Bt % ot === 0 && z.push(_[Bt].name);
            const X = a.svg.axis().scale(tt).tickValues(z).orient("bottom");
            h.append("g").attr("class", "x axis").attr("transform", "translate(0," + U + ")").call(X);
            const pt = [];
            B.includes(parseInt(n.startoh)) ? pt.push([d("start inventory"), u.inventory]) : B.includes(parseInt(n.endoh)) && pt.push([d("end inventory"), u.inventory]), B.includes(parseInt(n.safetystock)) && pt.push([d("safety stock"), u.safetystock]), pt.push([d("consumed"), u.consumed]), pt.push([d("consumed confirmed"), u.consumedConfirmed]), pt.push([d("produced"), u.produced]), pt.push([d("produced confirmed"), u.producedConfirmed]), B.includes(parseInt(n.total_backlog)) && pt.push([d("total backlog"), u.backlog]);
            const _t = h.append("g");
            let Ct = 0;
            for (const Bt of pt)
              _t.append("rect").attr("x", at + 82).attr("width", 18).attr("height", 18).style("fill", Bt[1]).attr("transform", "translate(0," + (Ct * 20 + 10) + ")"), _t.append("text").attr("x", at + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(Bt[0]).attr("transform", "translate(0," + (Ct * 20 + 10) + ")"), ++Ct;
          }
        });
      }
      function l(o, r, g, a, S, C, I, F, E) {
        if (!g.has(a)) return;
        const b = K;
        if (!b) return;
        const at = b.svg.line().x((U) => I(_[U.bucket].name) + E / 2).y((U) => F(U[S]));
        o.append("svg:path").attr("class", "graphline").attr("stroke", C).attr("d", at(r));
      }
      function w(o, r) {
        const g = P;
        if (r.history)
          return '<div style="text-align:center; font-style:italic">' + d("Archived") + " " + r.name + "</div><table><tr><td>" + d("start inventory") + '</td><td class="text-end">' + g(o.startinv) + "</td></tr><tr><td>" + d("safety stock") + '</td><td class="text-end">' + g(o.safetystock) + "</td></tr></table>";
        let a = '<div style="text-align:center; font-weight:bold">' + r.name + "</div><table><tr><td>" + d("start inventory days of cover") + '</td><td class="text-end">' + o.startohdoc + " " + d("days") + "</td></tr><tr><td>" + d("start inventory") + '</td><td class="text-end">' + g(o.startinv);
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
        for (const [C, I, F] of S)
          I && (a += `</td></tr><tr><td>${d(C)}</td><td class="text-end">${F} ${g(I)}`);
        if (a += "</td></tr><tr><td>" + d("end inventory") + '</td><td class="text-end">= ' + g(o.startinv + o.produced - o.consumed), o.safetystock && (a += "</td></tr><tr><td>" + d("safety stock") + '</td><td class="text-end">' + g(o.safetystock)), o.total_in_progress && (a += "</td></tr><tr><td>" + d("total in progress") + '</td><td class="text-end">' + g(o.total_in_progress)), o.work_in_progress_mo && (a += "</td></tr><tr><td>" + d("work in progress MO") + '</td><td class="text-end">' + g(o.work_in_progress_mo)), o.on_order_po && (a += "</td></tr><tr><td>" + d("on order PO") + '</td><td class="text-end">' + g(o.on_order_po)), o.in_transit_do && (a += "</td></tr><tr><td>" + d("in transit DO") + '</td><td class="text-end">' + g(o.in_transit_do)), o.total_demand && (a += "</td></tr><tr><td>" + d("total demand") + '</td><td class="text-end">' + g(o.total_demand)), o.total_backlog && (a += "</td></tr><tr><td>" + d("total backlog") + '</td><td class="text-end">' + g(o.total_backlog)), a += "</td></tr></table>", o.reasons) {
          a += '<div style="text-align:center; font-weight:bold">' + d("constraints") + '</div><table style="white-space:nowrap">';
          for (const C of o.reasons)
            a += "<tr><td>" + C[0] + "</td><td>" + C[1] + "</td></tr>";
          a += "</table>";
        }
        return a;
      }
      function y(o, r) {
        kt(f, o, r, dt);
      }
      function e(o) {
        Ot(f, o, dt);
      }
      function p(o) {
        Mt(f, o);
      }
      function q(o) {
        Rt(f, o);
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
        crosses: Z,
        mount: y,
        update: e,
        destroy: p,
        singleSize: T,
        id_by_field: n,
        field_by_id: s
      };
    }
    return ht(qt, v), (m, d) => (yt(), bt(mt(At), {
      title: c.title,
      "post-title": c.postTitle,
      "help-url": c.helpUrl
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
  setup(c) {
    function u({
      prefix: d = "",
      t: $ = (n) => n,
      mode: K = "table",
      d3: N = null,
      graph: s = null
    } = {}) {
      let n = [];
      const _ = $t(K);
      let f = [], R = {};
      function B(l, w, y) {
        f = w || [], n = y || [], R = {};
        for (const e of f) R[e] = 0;
      }
      function W(l, w, y) {
        let e = "";
        for (const p in f)
          switch (f[p]) {
            case 0:
              l[f[p]] != 0 ? e += P(l[f[p]]) + `<a href="${d}/data/input/demand/?noautofilter&due__gte=` + w.colModel.startdate + "&due__lt=" + w.colModel.enddate + "&item__name__ico=" + H(y.item) + "&status__in=" + H("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : e += "0<br>";
              break;
            case 2:
              l[f[p]] != 0 ? e += P(l[f[p]]) + `<a href="${d}/data/input/demand/?noautofilter&deliverydate__gte=` + w.colModel.enddate + "&due__lt=" + w.colModel.enddate + "&item__name__ico=" + H(y.item) + "&status__in=" + H("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : e += "0<br>";
              break;
            default:
              e += P(l[f[p]]) + "<br>";
          }
        return e;
      }
      function G(l, w = null) {
        w && (_.mountRoot = w);
        const y = w || _.mountRoot, e = N;
        if (!e) return;
        const p = s, q = window.jQuery;
        q("#curerror").html("");
        const T = Dt(y), o = !!T, r = o ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, g = o ? Ft(T, "#graph", "#graph") : { width: xt(y, "#grid_graph"), height: 80 }, a = Math.max(g.width - r.left - r.right, 0), S = g.height - r.top - r.bottom, C = [];
        let I = 0;
        for (const U in n)
          C.push(n[U].name), I = Math.max(n[U].name.length, I);
        const F = e.scale.ordinal().domain(C).rangeRoundBands([0, a], 0), E = F.rangeBand();
        !o && _.currentMode === "graph" && p && p.header && p.header(r.left, F);
        const b = e.scale.linear().rangeRound([S, 0]);
        Pt({ hostEl: y, singleEl: T, single: o }).forEach((U, Y) => {
          q(U).html("");
          const L = e.select(U).append("svg").attr("class", "graphcell").attr("width", a + r.left + r.right).attr("height", S + r.top + r.bottom).append("g").attr("transform", "translate(" + r.left + "," + r.top + ")");
          let D = 0, tt = 0;
          const k = [];
          for (const t in n) {
            const i = l.rows[Y][n[t].name];
            k.push({
              item: l.rows[Y].item,
              bucket: t,
              demand: i[0],
              supply: i[1],
              backlog: i[2],
              reasons: i[3]
            }), i[2] < tt && 2 in R && (tt = i[2]), i[0] > D && 0 in R && (D = i[0]), i[1] > D && 1 in R && (D = i[1]), i[2] > D && 2 in R && (D = i[2]);
          }
          b.domain([tt, D]);
          const O = b(0);
          if (L.selectAll("g").data(k).enter().append("g").attr(
            "transform",
            (t) => "translate(" + F(n[t.bucket].name) + ",0)"
          ).each(function(t) {
            const i = e.select(this);
            t.demand > 0 && 0 in R && i.append("rect").attr("width", E / 2).attr("height", O - b(t.demand)).attr("x", E / 2).attr("y", b(t.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), t.supply > 0 && 1 in R && i.append("rect").attr("width", E / 2).attr("height", O - b(t.supply)).attr("y", b(t.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), i.append("rect").attr("height", S).attr("width", E).attr("fill-opacity", 0).on("click", function(h) {
              e.event.defaultPrevented || h.demand == 0 && h.backlog == 0 || (e.select("#tooltip").style("display", "none"), window.location = `${d}/data/input/demand/?noautofilter&deliverydate__gte=${n[h.bucket].startdate}&due__lt=${n[h.bucket].enddate}&item__name=${H(h.item)}&status__in=open,quote`, e.event.stopPropagation());
            }).on("mouseenter", function(h) {
              let M = '<div style="text-align:center; font-weight:bold">' + n[h.bucket].name + "</div><table><tr><td>" + A($("sales orders")) + '</td><td style="text-align:center">' + P(h.demand) + "</td></tr><tr><td>" + A($("supply")) + '</td><td style="text-align:center">' + P(h.supply) + "</td></tr><tr><td>" + A($("backlog")) + '</td><td style="text-align:center">' + P(h.backlog) + "</td></tr></table>";
              if (h.reasons) {
                M += '<div style="text-align:center; font-weight:bold">' + A($("constraints")) + '</div><table style="white-space:nowrap">';
                for (const j of h.reasons)
                  M += "<tr><td>" + j[0] + "</td><td>" + j[1] + "</td></tr>";
                M += "</table>";
              }
              p && p.showTooltip(M, e.event);
            }).on("mouseleave", () => p && p.hideTooltip(e.event)).on("mousemove", () => p && p.moveTooltip(e.event));
          }), 2 in R) {
            const t = e.svg.line().x((i) => F(n[i.bucket].name) + E / 2).y((i) => b(i.backlog));
            L.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", t(k));
          }
          const V = e.svg.axis().scale(b).orient("left").tickFormat(e.format("s"));
          if (!o && p && p.miniAxis)
            L.append("g").attr("class", "miniaxis").call(p.miniAxis.bind(V));
          else {
            L.append("g").attr("class", "y axis").call(V);
            const t = Math.ceil(n.length / a * I * 10) || 1, i = [];
            for (const x in n)
              x % t === 0 && i.push(n[x].name);
            const h = e.svg.axis().scale(F).tickValues(i).orient("bottom");
            L.append("g").attr("class", "x axis").attr("transform", "translate(0," + S + ")").call(h);
            const M = L.append("g"), j = [
              [1, A($("sales orders")), "var(--frepple-color-consumed, #F6BD0F)"],
              [2, A($("supply")), "var(--frepple-color-produced, #2B95EC)"],
              [3, A($("backlog")), "var(--frepple-color-backlog, #000000)"]
            ];
            let Q = 0;
            for (const x of j)
              x[0] in R && (M.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", x[2]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), M.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(x[1]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), Q += 1);
          }
        });
      }
      function nt(l, w) {
        kt(_, l, w, G);
      }
      function ut(l) {
        Ot(_, l, G);
      }
      function J(l) {
        Mt(_, l);
      }
      function Z(l) {
        Rt(_, l);
      }
      const dt = Tt();
      return { init: B, setMode: Z, crosses: W, mount: nt, update: ut, destroy: J, singleSize: dt };
    }
    function v({
      prefix: d = "",
      t: $ = (n) => n,
      mode: K = "table",
      d3: N = null,
      graph: s = null
    } = {}) {
      let n = [];
      const _ = $t(K);
      let f = [], R = {};
      function B(l, w, y) {
        f = w || [], n = y || [], R = {};
        for (const e of f) R[e] = 0;
      }
      function W(l, w, y) {
        let e = "";
        for (const p in f)
          switch (f[p]) {
            case 1:
              l[f[p]] != 0 ? e += P(l[f[p]]) + `<a href="${d}/data/input/demand/?noautofilter&due__gte=` + w.colModel.startdate + "&due__lt=" + w.colModel.enddate + "&item__name=" + H(y.item) + "&status_in=" + H("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : e += "0<br>";
              break;
            case 4:
              l[f[p]] != 0 ? e += P(l[f[p]]) + `<a href="${d}/data/input/demand/?noautofilter&item__name=` + H(y.item) + "&deliverydate__gte=" + w.colModel.enddate + "&due__lt=" + w.colModel.enddate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : e += "0<br>";
              break;
            default:
              e += P(l[f[p]]) + "<br>";
          }
        return e;
      }
      function G(l, w = null) {
        w && (_.mountRoot = w);
        const y = w || _.mountRoot, e = N;
        if (!e) return;
        const p = s, q = window.jQuery;
        q("#curerror").html("");
        const T = Dt(y), o = !!T, r = o ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, g = o ? Ft(T, "#graph", "#graph") : { width: xt(y, "#grid_graph"), height: 80 }, a = Math.max(g.width - r.left - r.right, 0), S = g.height - r.top - r.bottom, C = [];
        let I = 0;
        for (const U in n)
          C.push(n[U].name), I = Math.max(n[U].name.length, I);
        const F = e.scale.ordinal().domain(C).rangeRoundBands([0, a], 0), E = F.rangeBand();
        !o && _.currentMode === "graph" && p && p.header && p.header(r.left, F);
        const b = e.scale.linear().rangeRound([S, 0]);
        Pt({ hostEl: y, singleEl: T, single: o }).forEach((U, Y) => {
          q(U).html("");
          const L = e.select(U).append("svg").attr("class", "graphcell").attr("width", a + r.left + r.right).attr("height", S + r.top + r.bottom).append("g").attr("transform", "translate(" + r.left + "," + r.top + ")");
          let D = 0, tt = 0;
          const k = [];
          for (const t in n) {
            const i = l.rows[Y][n[t].name];
            k.push({
              item: l.rows[Y].item,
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
          b.domain([tt, D]);
          const O = b(0);
          if (L.selectAll("g").data(k).enter().append("g").attr(
            "transform",
            (t) => "translate(" + F(n[t.bucket].name) + ",0)"
          ).on("click", function(t) {
            e.event.defaultPrevented || t.orders == 0 && t.backlog_o == 0 || (e.select("#tooltip").style("display", "none"), window.location = `${d}/data/input/demand/?noautofilter&item__name=${H(t.item)}&deliverydate__gte=${n[t.bucket].startdate}&due__lt=${n[t.bucket].enddate}&status__in=open,quote`, e.event.stopPropagation());
          }).each(function(t) {
            const i = e.select(this);
            t.demand > 0 && 2 in R && i.append("rect").attr("width", E / 2).attr("height", O - b(t.demand)).attr("x", E / 2).attr("y", b(t.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), t.supply > 0 && 3 in R && i.append("rect").attr("width", E / 2).attr("height", O - b(t.supply)).attr("y", b(t.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), i.append("rect").attr("height", S).attr("width", E).attr("fill-opacity", 0).on("mouseenter", function() {
              let h = '<div style="text-align:center; font-weight:bold">' + n[t.bucket].name + "</div><table>";
              if (t.forecast != 0 && (h += "<tr><td>" + A($("net forecast")) + '</td><td style="text-align:center">' + P(t.forecast) + "</td></tr>"), t.orders != 0 && (h += "<tr><td>" + A($("sales orders")) + '</td><td style="text-align:center">' + P(t.orders) + "</td></tr>"), t.demand == 0 && (h += "<tr><td>" + A($("demand")) + '</td><td style="text-align:center">0</td></tr>'), h += "</td></tr><tr><td>" + A($("supply")) + '</td><td style="text-align:center">' + P(t.supply) + "</td></tr>", t.backlog_o != 0 && (h += "<tr><td>" + A($("sales order backlog")) + '</td><td style="text-align:center">' + P(t.backlog_o) + "</td></tr>"), t.backlog_f != 0 && (h += "<tr><td>" + A($("forecast backlog")) + '</td><td style="text-align:center">' + P(t.backlog_f) + "</td></tr>"), t.backlog == 0 && (h += "<tr><td>" + A($("backlog")) + '</td><td style="text-align:center">0</td></tr>'), h += "</table>", t.reasons) {
                h += '<div style="text-align:center; font-weight:bold">' + A($("constraints")) + '</div><table style="white-space:nowrap">';
                for (const M of t.reasons)
                  h += "<tr><td>" + M[0] + "</td><td>" + M[1] + "</td></tr>";
                h += "</table>";
              }
              p && p.showTooltip(h, e.event);
            }).on("mouseleave", () => p && p.hideTooltip(e.event)).on("mousemove", () => p && p.moveTooltip(e.event));
          }), 6 in R || 4 in R || 5 in R) {
            const t = e.svg.line().x((i) => F(n[i.bucket].name) + E / 2).y((i) => b(i.backlog));
            L.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", t(k));
          }
          const V = e.svg.axis().scale(b).orient("left").tickFormat(e.format("s"));
          if (!o && p && p.miniAxis)
            L.append("g").attr("class", "miniaxis").call(p.miniAxis.bind(V));
          else {
            L.append("g").attr("class", "y axis").call(V);
            const t = Math.ceil(n.length / a * I * 10) || 1, i = [];
            for (const x in n)
              x % t === 0 && i.push(n[x].name);
            const h = e.svg.axis().scale(F).tickValues(i).orient("bottom");
            L.append("g").attr("class", "x axis").attr("transform", "translate(0," + S + ")").call(h);
            const M = L.append("g"), j = [
              [2, A($("demand")), "var(--frepple-color-consumed, #F6BD0F)"],
              [3, A($("supply")), "var(--frepple-color-produced, #2B95EC)"],
              [6, A($("backlog")), "var(--frepple-color-backlog, #000000)"]
            ];
            let Q = 0;
            for (const x of j)
              x[0] in R && (M.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", x[2]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), M.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(x[1]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), Q += 1);
          }
        });
      }
      function nt(l, w) {
        kt(_, l, w, G);
      }
      function ut(l) {
        Ot(_, l, G);
      }
      function J(l) {
        Mt(_, l);
      }
      function Z(l) {
        Rt(_, l);
      }
      const dt = Tt({ low: 480, tall: 400, short: 420 });
      return { init: B, setMode: Z, crosses: W, mount: nt, update: ut, destroy: J, singleSize: dt };
    }
    function m(d, $) {
      return $ && $.renderer === "demand_forecast" ? v(d) : u(d);
    }
    return ht(qt, m), (d, $) => (yt(), bt(mt(At), {
      title: c.title,
      "post-title": c.postTitle,
      "help-url": c.helpUrl
    }, {
      toolicons: it((K) => [
        st(d.$slots, "toolicons", lt(ct(K)))
      ]),
      "toolicons-extra": it((K) => [
        st(d.$slots, "toolicons-extra", lt(ct(K)))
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
  setup(c) {
    function u({
      prefix: v = "",
      t: m = (s) => s,
      dateStyleWithHours: d = !1,
      mode: $ = "table",
      d3: K = null,
      graph: N = null
    } = {}) {
      let s = [];
      const n = $t($);
      let _ = [], f = {};
      function R(l, w, y) {
        _ = w || [], s = y || [], f = {};
        for (const e of _) f[e] = 0;
      }
      const B = (l, w, y) => `${v}/data/input/${w ? "workorder" : "manufacturingorder"}/?noautofilter&operation__name=${H(l)}${y}`;
      function W(l, w, y) {
        let e = "";
        for (const p in _) {
          const q = _[p], T = y.operation, o = w.colModel.startdate, r = w.colModel.enddate, g = d ? "lte=" : "lt=", a = d ? "gt=" : "gte=";
          switch (q) {
            case 0:
              l[0] != 0 ? e += P(l[0]) + gt(
                B(
                  T,
                  y.owner,
                  `&startdate__gte=${o}&startdate__lt=${r}&status=proposed`
                )
              ) : e += "0";
              break;
            case 1:
              l[1] != 0 ? e += P(l[1]) + gt(
                B(
                  T,
                  y.owner,
                  `&startdate__gte=${o}&startdate__lt=${r}`
                )
              ) : e += "0";
              break;
            case 2:
              l[2] != 0 ? e += P(l[2]) + gt(
                B(
                  T,
                  y.owner,
                  `&enddate__gte=${o}&enddate__lt=${r}&status=proposed`
                )
              ) : e += "0";
              break;
            case 3:
              l[3] != 0 ? e += P(l[3]) + gt(
                B(
                  T,
                  y.owner,
                  `&enddate__gte=${o}&enddate__lt=${r}`
                )
              ) : e += "0";
              break;
            case 4:
              l[4] != 0 ? e += P(l[4]) + gt(
                B(
                  T,
                  y.owner,
                  `&startdate__${g}${r}&enddate__${a}${o}&status=proposed`
                )
              ) : e += "0";
              break;
            case 5:
              l[5] != 0 ? e += P(l[5]) + gt(
                B(
                  T,
                  y.owner,
                  `&startdate__${g}${r}&enddate__${a}${o}`
                )
              ) : e += "0";
              break;
            default:
              e += P(l[q]);
          }
          e += "<br>";
        }
        return e;
      }
      function G(l, w = null) {
        w && (n.mountRoot = w);
        const y = w || n.mountRoot, e = K;
        if (!e) return;
        const p = N, q = window.jQuery;
        q("#curerror").html("");
        const T = Dt(y), o = !!T, r = o ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, g = o ? Ft(T, "#graph", "#graph") : { width: xt(y, "#grid_graph"), height: 80 }, a = Math.max(g.width - r.left - r.right, 0), S = g.height - r.top - r.bottom, C = [];
        let I = 0;
        for (const U in s)
          C.push(s[U].name), I = Math.max(s[U].name.length, I);
        const F = e.scale.ordinal().domain(C).rangeRoundBands([0, a], 0), E = F.rangeBand();
        !o && n.currentMode === "graph" && p && p.header && p.header(r.left, F);
        const b = e.scale.linear().rangeRound([S, 0]);
        Pt({ hostEl: y, singleEl: T, single: o }).forEach((U, Y) => {
          q(U).html("");
          const L = e.select(U).append("svg").attr("class", "graphcell").attr("width", a + r.left + r.right).attr("height", S + r.top + r.bottom).append("g").attr("transform", "translate(" + r.left + "," + r.top + ")");
          let D = 0;
          const tt = [];
          for (const t in s) {
            const i = l.rows[Y][s[t].name];
            tt.push({
              operation: l.rows[Y].operation,
              owner: l.rows[Y].owner,
              bucket: t,
              proposed_start: i[0],
              total_start: i[1],
              proposed_end: i[2],
              total_end: i[3],
              proposed_production: i[4],
              total_production: i[5]
            }), i[1] > D && 1 in f ? D = i[1] : i[0] > D && 0 in f && (D = i[0]), i[3] > D && 3 in f ? D = i[3] : i[2] > D && 2 in f && (D = i[2]), i[5] > D && 5 in f ? D = i[5] : i[4] > D && 4 in f && (D = i[4]);
          }
          b.domain([0, D]);
          let k = 0;
          const O = [0, 1, 2];
          0 in f || 1 in f ? k++ : (O[1]--, O[2]--), 2 in f || 3 in f ? k++ : O[2]--, (4 in f || 5 in f) && k++, L.selectAll("g").data(tt).enter().append("g").attr(
            "transform",
            (t) => "translate(" + F(s[t.bucket].name) + ",0)"
          ).each(function(t) {
            const i = e.select(this), h = t.operation, M = s[t.bucket];
            let j = b(0);
            const Q = (x, et, ft) => {
              const ot = i.append("rect").attr("width", E / k).attr("x", x * E / k).attr("y", j).attr("height", b(0) - j).style("fill", et);
              return ft && ot.on("click", ft), ot;
            };
            if (t.total_start > t.proposed_start && 1 in f && (j = b(t.total_start - t.proposed_start), Q(
              O[0],
              "var(--frepple-color-produced-confirmed, #113C5E)",
              function() {
                e.event.defaultPrevented || t.total_start == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                  h,
                  t.owner,
                  `&startdate__lt=${M.enddate}&startdate__gte=${M.startdate}`
                ), e.event.stopPropagation());
              }
            )), t.proposed_start > 0 && (0 in f || 1 in f)) {
              const x = b(t.total_start), et = j;
              j = x, Q(
                O[0],
                "var(--frepple-color-produced, #2B95EC)",
                function() {
                  e.event.defaultPrevented || t.total_start == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                    h,
                    t.owner,
                    `&startdate__lt=${M.enddate}&startdate__gte=${M.startdate}`
                  ), e.event.stopPropagation());
                }
              ).attr("height", et - x);
            }
            if (j = b(0), t.total_production > t.proposed_production && 5 in f && (j = b(t.total_production - t.proposed_production), Q(O[1], "#0C3B00", function() {
              e.event.defaultPrevented || t.total_production == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                h,
                t.owner,
                `&startdate__${d ? "lte=" : "lt="}${M.enddate}&enddate__${d ? "gt=" : "gte="}${M.startdate}`
              ), e.event.stopPropagation());
            })), t.proposed_production > 0 && (4 in f || 5 in f)) {
              const x = b(t.total_production), et = j;
              j = x, Q(
                O[1],
                "var(--frepple-color-inventory, #8BBA00)",
                function() {
                  e.event.defaultPrevented || t.total_production == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                    h,
                    t.owner,
                    `&startdate__lt=${M.enddate}&enddate__gt=${M.startdate}`
                  ), e.event.stopPropagation());
                }
              ).attr("height", et - x);
            }
            if (j = b(0), t.total_end > t.proposed_end && 3 in f && (j = b(t.total_end - t.proposed_end), Q(
              O[2],
              "var(--frepple-color-consumed-confirmed, #7B5E08)",
              function() {
                e.event.defaultPrevented || t.total_end == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                  h,
                  t.owner,
                  `&enddate__lte=${M.enddate}&enddate__gt=${M.startdate}`
                ), e.event.stopPropagation());
              }
            )), t.proposed_end > 0 && (2 in f || 3 in f)) {
              const x = b(t.total_end), et = j;
              j = x, Q(
                O[2],
                "var(--frepple-color-consumed, #F6BD0F)",
                function() {
                  e.event.defaultPrevented || t.total_end == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                    h,
                    t.owner,
                    `&enddate__lte=${M.enddate}&enddate__gt=${M.startdate}`
                  ), e.event.stopPropagation());
                }
              ).attr("height", et - x);
            }
            i.append("rect").attr("height", S).attr("width", E).attr("fill-opacity", 0).on("click", function() {
              e.event.defaultPrevented || t.total_start == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                h,
                t.owner,
                `&startdate__lt=${M.enddate}&enddate__gte=${M.startdate}`
              ), e.event.stopPropagation());
            }).on("mouseenter", function() {
              p && p.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + M.name + "</div><table><tr><td>" + A(m("proposed starts")) + '</td><td style="text-align:center">' + P(t.proposed_start) + "</td></tr><tr><td>" + A(m("total starts")) + '</td><td style="text-align:center">' + P(t.total_start) + "</td></tr><tr><td>" + A(m("proposed ends")) + '</td><td style="text-align:center">' + P(t.proposed_end) + "</td></tr><tr><td>" + A(m("total ends")) + '</td><td style="text-align:center">' + P(t.total_end) + "</td></tr><tr><td>" + A(m("proposed production")) + '</td><td style="text-align:center">' + P(t.proposed_production) + "</td></tr><tr><td>" + A(m("total production")) + '</td><td style="text-align:center">' + P(t.total_production) + "</td></tr></table>",
                e.event
              );
            }).on("mouseleave", () => p && p.hideTooltip(e.event)).on("mousemove", () => p && p.moveTooltip(e.event));
          });
          const V = e.svg.axis().scale(b).orient("left").tickFormat(e.format("s"));
          if (!o && p && p.miniAxis)
            L.append("g").attr("class", "miniaxis").call(p.miniAxis.bind(V));
          else {
            L.append("g").attr("class", "y axis").call(V);
            const t = Math.ceil(s.length / a * I * 10) || 1, i = [];
            for (const x in s)
              x % t === 0 && i.push(s[x].name);
            const h = e.svg.axis().scale(F).tickValues(i).orient("bottom");
            L.append("g").attr("class", "x axis").attr("transform", "translate(0," + S + ")").call(h);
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
            let Q = 0;
            for (const x of _)
              M.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", j[x][1]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), M.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(j[x][0]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), Q++;
          }
        });
      }
      function nt(l, w) {
        kt(n, l, w, G);
      }
      function ut(l) {
        Ot(n, l, G);
      }
      function J(l) {
        Mt(n, l);
      }
      function Z(l) {
        Rt(n, l);
      }
      const dt = Tt();
      return { init: R, setMode: Z, crosses: W, mount: nt, update: ut, destroy: J, singleSize: dt };
    }
    return ht(qt, u), (v, m) => (yt(), bt(mt(At), {
      title: c.title,
      "post-title": c.postTitle,
      "help-url": c.helpUrl
    }, {
      toolicons: it((d) => [
        st(v.$slots, "toolicons", lt(ct(d)))
      ]),
      "toolicons-extra": it((d) => [
        st(v.$slots, "toolicons-extra", lt(ct(d)))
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
  setup(c) {
    const u = c, v = {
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
      prefix: d = "",
      t: $ = (_) => _,
      kind: K = "purchase",
      mode: N = "table",
      d3: s = null,
      graph: n = null
    } = {}) {
      const _ = v[K] || v.purchase;
      let f = [];
      const R = $t(N);
      let B = [], W = {};
      function G(y, e, p) {
        B = e || [], f = p || [], W = {};
        for (const q of B) W[q] = 0;
      }
      function nt(y) {
        let e = `${d}/data/input/${_.path}/?noautofilter`;
        return _.query.forEach((p, q) => {
          e += `&${p}=${H(y[_.idFields[q]])}`;
        }), e;
      }
      function ut(y, e, p) {
        let q = "";
        for (const T in B) {
          const o = B[T], r = e.colModel.startdate, g = e.colModel.enddate;
          let a = null;
          switch (o) {
            case 0:
              a = `&startdate__gte=${r}&startdate__lt=${g}&status=proposed`;
              break;
            case 1:
              a = `&startdate__gte=${r}&startdate__lt=${g}`;
              break;
            case 2:
              a = `&enddate__gte=${r}&enddate__lt=${g}&status=proposed`;
              break;
            case 3:
              a = `&enddate__gte=${r}&enddate__lt=${g}`;
              break;
            case 4:
              a = `&startdate__lt=${g}&enddate__gte=${g}&status=proposed`;
              break;
            case 5:
              a = `&startdate__lt=${g}&enddate__gte=${g}`;
              break;
            default:
              a = null;
          }
          if (a === null) {
            q += P(y[o]) + "<br>";
            continue;
          }
          y[o] != 0 ? q += P(y[o]) + `&nbsp;<a href="${nt(p)}${a}"><span class="context cross fa fa-caret-right"></span></a><br>` : q += "0<br>";
        }
        return q;
      }
      function J(y, e = null) {
        e && (R.mountRoot = e);
        const p = e || R.mountRoot, q = s;
        if (!q) return;
        const T = n, o = window.jQuery;
        o("#curerror").html("");
        const r = { top: 0, right: 0, bottom: 0, left: 50 }, g = Math.max(
          xt(p, "#grid_graph") - r.left - r.right,
          0
        ), a = 80 - r.top - r.bottom, S = [];
        let C = 0;
        for (const b in f)
          S.push(f[b].name), C = Math.max(f[b].name.length, C);
        const I = q.scale.ordinal().domain(S).rangeRoundBands([0, g], 0), F = I.rangeBand();
        R.currentMode === "graph" && T && T.header && T.header(r.left, I);
        const E = q.scale.linear().rangeRound([a, 0]);
        o(p || "#grid").find(".graph").each(function(b) {
          o(this).html("");
          const at = q.select(this).append("svg").attr("class", "graphcell").attr("width", g + r.left + r.right).attr("height", a + r.top + r.bottom).append("g").attr(
            "transform",
            "translate(" + r.left + "," + r.top + ")"
          );
          let U = 0;
          const Y = [];
          for (const k in f) {
            const O = y.rows[b][f[k].name];
            Y.push({
              _row: y.rows[b],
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
          if (0 in W || 1 in W ? L++ : D[1]--, (2 in W || 3 in W) && L++, at.selectAll("g").data(Y).enter().append("g").attr(
            "transform",
            (k) => "translate(" + I(f[k.bucket].name) + ",0)"
          ).each(function(k) {
            const O = q.select(this), V = k._row, t = f[k.bucket], i = `${nt(V)}&startdate__lt=${t.enddate}&startdate__gte=${t.startdate}`, h = `${nt(V)}&enddate__lt=${t.enddate}&enddate__gte=${t.startdate}`;
            let M = E(0);
            const j = (x, et, ft) => {
              const ot = O.append("rect").attr("width", F / L).attr("x", x * F / L).attr("y", M).attr("height", E(0) - M).style("fill", et);
              return ft && ot.on("click", ft), ot;
            }, Q = (x) => function() {
              q.select("#tooltip").style("display", "none"), window.location = x, q.event.stopPropagation();
            };
            if (k.total_start > k.proposed_start && 1 in W && (M = E(k.total_start - k.proposed_start), j(
              D[0],
              "var(--frepple-color-produced-confirmed, #113C5E)",
              Q(i)
            )), k.proposed_start > 0 && (0 in W || 1 in W)) {
              const x = E(k.total_start), et = M;
              M = x, j(
                D[0],
                "var(--frepple-color-produced, #2B95EC)",
                Q(i)
              ).attr("height", et - x);
            }
            if (M = E(0), k.total_end > k.proposed_end && 3 in W && (M = E(k.total_end - k.proposed_end), j(
              D[1],
              "var(--frepple-color-consumed-confirmed, #7B5E08)",
              Q(h)
            )), k.proposed_end > 0 && (2 in W || 3 in W)) {
              const x = E(k.total_end), et = M;
              M = x, j(
                D[1],
                "var(--frepple-color-consumed, #F6BD0F)",
                Q(h)
              ).attr("height", et - x);
            }
            O.append("rect").attr("height", a).attr("width", F).attr("fill-opacity", 0).on("click", Q(i)).on("mouseenter", function() {
              T && T.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + t.name + "</div><table><tr><td>" + A($(_.labels[0])) + '</td><td style="text-align:center">' + P(k.proposed_start) + "</td></tr><tr><td>" + A($(_.labels[1])) + '</td><td style="text-align:center">' + P(k.total_start) + "</td></tr><tr><td>" + A($(_.labels[2])) + '</td><td style="text-align:center">' + P(k.proposed_end) + "</td></tr><tr><td>" + A($(_.labels[3])) + '</td><td style="text-align:center">' + P(k.total_end) + "</td></tr><tr><td>" + A($(_.labels[4])) + '</td><td style="text-align:center">' + P(k.proposed_x) + "</td></tr><tr><td>" + A($(_.labels[5])) + '</td><td style="text-align:center">' + P(k.total_x) + "</td></tr></table>",
                q.event
              );
            }).on("mouseleave", () => T && T.hideTooltip(q.event)).on("mousemove", () => T && T.moveTooltip(q.event));
          }), 5 in W) {
            const k = q.svg.line().x((O) => I(f[O.bucket].name) + F / 2).y((O) => E(O.total_x));
            at.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", k(Y));
          }
          const tt = q.svg.axis().scale(E).orient("left").tickFormat(q.format("s"));
          at.append("g").attr("class", "miniaxis").call(T.miniAxis.bind(tt));
        });
      }
      function Z(y, e) {
        kt(R, y, e, J);
      }
      function dt(y) {
        Ot(R, y, J);
      }
      function l(y) {
        Mt(R, y);
      }
      function w(y) {
        Rt(R, y);
      }
      return { init: G, setMode: w, crosses: ut, mount: Z, update: dt, destroy: l };
    }
    return ht(
      qt,
      (d) => m({ ...d, kind: u.kind })
    ), (d, $) => (yt(), bt(mt(At), {
      title: c.title,
      "post-title": c.postTitle,
      "help-url": c.helpUrl
    }, {
      toolicons: it((K) => [
        st(d.$slots, "toolicons", lt(ct(K)))
      ]),
      "toolicons-extra": it((K) => [
        st(d.$slots, "toolicons-extra", lt(ct(K)))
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
  setup(c) {
    function u({
      prefix: v = "",
      t: m = (s) => s,
      dateStyleWithHours: d = !1,
      mode: $ = "table",
      d3: K = null,
      graph: N = null
    } = {}) {
      let s = [], n = [], _ = {};
      const f = $t($);
      function R(l, w, y) {
        n = w || [], s = y || [], _ = {};
        for (const e of n) _[e] = 0;
      }
      const B = () => d;
      function W(l, w, y) {
        let e = "";
        for (const p in n)
          switch (n[p]) {
            case 3:
              if (l[3] != 0) {
                const T = y.type, r = typeof T < "u" && String(T).includes("bucket") ? "&operationplan__startdate__gte=" : B() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
                e += P(l[3]) + `<a href="${v}/data/input/operationplanresource/resource/${H(y.resource)}/?noautofilter&operationplan__startdate__lt=` + w.colModel.enddate + r + w.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
              } else e += "0<br>";
              break;
            case 4:
              l[4] > 95 ? e += '<span style="color:red; font-weight:bold">' + l[4] + "%</span><br>" : e += l[4] + "%<br>";
              break;
            default:
              e += P(l[n[p]]) + "<br>";
          }
        return e;
      }
      function G(l, w = null) {
        w && (f.mountRoot = w);
        const y = w || f.mountRoot, e = K;
        if (!e) return;
        const p = N, q = window.jQuery;
        q("#curerror").html("");
        const T = Dt(y), o = !!T, r = o ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, g = o ? Ft(T, "#graph", "#graph") : { width: xt(y, "#grid_graph"), height: 80 }, a = Math.max(g.width - r.left - r.right, 0), S = g.height - r.top - r.bottom, C = [];
        let I = 0;
        for (const U in s)
          C.push(s[U].name), I = Math.max(s[U].name.length, I);
        const F = e.scale.ordinal().domain(C).rangeRoundBands([0, a], 0), E = F.rangeBand();
        !o && f.currentMode === "graph" && p && p.header && p.header(r.left, F);
        const b = e.scale.linear().rangeRound([S, 0]);
        Pt({ hostEl: y, singleEl: T, single: o }).forEach((U, Y) => {
          q(U).html("");
          const L = e.select(U).append("svg").attr("class", "graphcell").attr("width", a + r.left + r.right).attr("height", S + r.top + r.bottom).append("g").attr("transform", "translate(" + r.left + "," + r.top + ")");
          let D = 0;
          const tt = [], k = [];
          for (const V in s) {
            const t = l.rows[Y][s[V].name];
            tt.push({
              resource: l.rows[Y].resource,
              type: l.rows[Y].type,
              bucket: V,
              available: t[0],
              unavailable: t[1],
              setup: t[2],
              load: t[3],
              perc: t[4],
              load_confirmed: t[5]
            }), 1 in _ ? (t[0] + t[1] > D && (D = t[0] + t[1]), t[1] + t[2] + t[3] > D && (D = t[1] + t[2] + t[3])) : (t[0] > D && (D = t[0]), t[2] + t[3] > D && (D = t[2] + t[3]));
          }
          if (b.domain([0, D]), L.selectAll("g").data(tt).enter().append("g").attr(
            "transform",
            (V) => "translate(" + F(s[V.bucket].name) + ",0)"
          ).each(function(V) {
            const t = e.select(this);
            let i = 0, h = 0, M = V.load, j = V.available - V.setup - M, Q = 0;
            if (j < 0 && (Q = -j, j = 0, M = V.available - V.setup), V.unavailable > 0 && 1 in _ && (i = h + V.unavailable, t.append("rect").attr("width", E).attr("y", b(i)).attr("height", b(h) - b(i)).style(
              "fill",
              "var(--frepple-color-capacity-unavailable, #F6BD0F)"
            ), h = i), V.setup > 0 && 2 in _ && (i = h + V.setup, t.append("rect").attr("width", E).attr("y", b(i)).attr("height", b(h) - b(i)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), h = i), V.load_confirmed > 0 && 5 in _ && (i = h + V.load_confirmed, t.append("rect").attr("width", E).attr("y", b(i)).attr("height", b(h) - b(i)).style(
              "fill",
              "var(--frepple-color-capacity-confirmed, #113C5E)"
            ), h = i), M > 0 && 3 in _ && (i = h + M, 5 in _ && (i -= V.load_confirmed), t.append("rect").attr("width", E).attr("y", b(i)).attr("height", b(h) - b(i)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), h = i), Q > 0 && (i = h + Q, t.append("rect").attr("width", E).attr("y", b(i)).attr("height", b(h) - b(i)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in _) {
              const x = 1 in _ ? V.available + V.unavailable : V.available;
              k.push([F(s[V.bucket].name), b(x)]), k.push([F(s[V.bucket].name) + E, b(x)]);
            }
            t.append("rect").attr("height", S).attr("width", E).attr("fill-opacity", 0).on("click", function(x) {
              if (e.event.defaultPrevented || x.load + x.setup == 0) return;
              e.select("#tooltip").style("display", "none");
              const et = x.type, ft = typeof et < "u" && String(et).includes("bucket");
              window.location = `${v}/data/input/operationplanresource/resource/${H(x.resource)}/?noautofilter&operationplan__startdate__lt=${s[x.bucket].enddate}` + (ft ? "&operationplan__startdate__gte=" : B() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + s[x.bucket].startdate, e.event.stopPropagation();
            }).on("mouseenter", function(x) {
              p && p.showTooltip && p.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + s[x.bucket].name + "&nbsp;" + x.perc + "%</div><table><tr><td>" + A(m("available")) + '</td><td style="text-align:center">' + P(x.available) + "</td></tr><tr><td>" + A(m("unavailable")) + '</td><td style="text-align:center">' + P(x.unavailable) + "</td></tr><tr><td>" + A(m("setup")) + '</td><td style="text-align:center">' + P(x.setup) + "</td></tr><tr><td>" + A(m("load")) + '</td><td style="text-align:center">' + P(x.load) + "</td></tr><tr><td>" + A(m("load confirmed")) + '</td><td style="text-align:center">' + P(x.load_confirmed) + "</td></tr></table>",
                e.event
              );
            }).on("mouseleave", () => p && p.hideTooltip(e.event)).on("mousemove", () => p && p.moveTooltip(e.event));
          }), 0 in _) {
            const V = e.svg.line().x((t) => t[0]).y((t) => t[1]);
            L.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", V(k));
          }
          const O = e.svg.axis().scale(b).orient("left").tickFormat(e.format("s"));
          if (!o)
            p && p.miniAxis && L.append("g").attr("class", "miniaxis").call(p.miniAxis.bind(O));
          else {
            L.append("g").attr("class", "y axis").call(O);
            const V = Math.ceil(s.length / a * I * 10) || 1, t = [];
            for (const Q in s)
              Q % V === 0 && t.push(s[Q].name);
            const i = e.svg.axis().scale(F).tickValues(t).orient("bottom");
            L.append("g").attr("class", "x axis").attr("transform", "translate(0," + S + ")").call(i);
            const h = L.append("g"), M = [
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
            for (const Q of M)
              Q[2] !== -1 && (Q[2] >= 0 && !(Q[2] in _) || (h.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", Q[1]).attr("transform", "translate(0," + (j * 20 + 10) + ")"), h.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(Q[0]).attr("transform", "translate(0," + (j * 20 + 10) + ")"), j += 1));
          }
        });
      }
      function nt(l, w) {
        kt(f, l, w, G);
      }
      function ut(l) {
        Ot(f, l, G);
      }
      function J(l) {
        Mt(f, l);
      }
      function Z(l) {
        Rt(f, l);
      }
      const dt = Tt();
      return { init: R, setMode: Z, crosses: W, mount: nt, update: ut, destroy: J, singleSize: dt };
    }
    return ht(qt, u), (v, m) => (yt(), bt(mt(At), {
      title: c.title,
      "post-title": c.postTitle,
      "help-url": c.helpUrl
    }, {
      toolicons: it((d) => [
        st(v.$slots, "toolicons", lt(ct(d)))
      ]),
      "toolicons-extra": it((d) => [
        st(v.$slots, "toolicons-extra", lt(ct(d)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
};
function zt(c) {
  return c ? String(c).replace(/_/g, "_5F").replace(/:/g, "_3A").replace(/\//g, "_2F").replace(/#/g, "_23").replace(/\?/g, "_3F").replace(/;/g, "_3B").replace(/@/g, "_40").replace(/&/g, "_26").replace(/=/g, "_3D").replace(/\+/g, "_2B").replace(/\$/g, "_24").replace(/,/g, "_2C").replace(/"/g, "_22").replace(/</g, "_3C").replace(/>/g, "_3E").replace(/%/g, "_25").replace(/\\/g, "_5C").replace(/\t/g, "%09") : "";
}
function It(c) {
  return String(c ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
const Zt = {
  __name: "ProblemReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(c) {
    function u({ prefix: v = "" } = {}) {
      function m(d, $, K) {
        let N;
        if (K.entity === "material") N = "input/buffer";
        else if (K.entity === "capacity") N = "input/resource";
        else if (K.entity === "forecast") {
          const s = K.owner.substring(0, K.owner.lastIndexOf(" - "));
          return It(d) + '<a href="' + v + "/detail/forecast/forecast/" + zt(s) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
        } else K.entity === "demand" ? N = "input/demand" : N = "input/operation";
        return It(d) + '<a href="' + v + "/detail/" + N + "/" + zt(d) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
      }
      return { globals: { probfmt: m } };
    }
    return ht(Wt, u), (v, m) => (yt(), bt(mt(Vt), {
      title: c.title,
      "post-title": c.postTitle,
      "help-url": c.helpUrl
    }, {
      save_undo_buttons: it((d) => [
        st(v.$slots, "save_undo_buttons", lt(ct(d)))
      ]),
      toolicons: it((d) => [
        st(v.$slots, "toolicons", lt(ct(d)))
      ]),
      "toolicons-extra": it((d) => [
        st(v.$slots, "toolicons-extra", lt(ct(d)))
      ]),
      after_table: it((d) => [
        st(v.$slots, "after_table", lt(ct(d)))
      ]),
      "empty-message": it((d) => [
        st(v.$slots, "empty-message", lt(ct(d)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
};
function te({ prefix: c = "", t: u = (v) => v } = {}) {
  function v(N) {
    let s = parseInt(N.color);
    if (N.inventory_item || N.leadtime) {
      if (!isNaN(s))
        return s >= 100 && s < 999999 ? "#008000" : s === 0 ? "#f00" : s === 999999 ? "white" : (s = Math.round(s / 100 * 255), "rgb(255," + s + ",0)");
    } else {
      const n = Math.round(parseInt(N.delay) / 8640) / 10;
      if (parseInt(N.criticality) === 999) return "#f00";
      if (n < 0 || n === 0) return "#008000";
      if (n > 0)
        return s > 100 || s < 0 ? "#f00" : "rgb(255," + Math.round(s / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function m(N) {
    return typeof N == "string" || N instanceof String ? N.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : N;
  }
  function d(N, s, n) {
    const _ = window.gantt, f = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, R = window.jQuery("#jqgh_grid_operationplans").width() || 1, B = R / 1e4, W = 1e4 / R * 0.5, G = [], nt = (n.operationplans || []).slice().sort((J, Z) => {
      const dt = Number(J.start_ts ?? J.startdate ?? J.x ?? 0), l = Number(Z.start_ts ?? Z.startdate ?? Z.x ?? 0);
      if (dt !== l) return dt - l;
      const w = Number(J.end_ts ?? J.enddate ?? (J.x ?? 0) + (J.w ?? 0)), y = Number(Z.end_ts ?? Z.enddate ?? (Z.x ?? 0) + (Z.w ?? 0));
      if (w !== y) return w - y;
      const e = Number(J.x) || 0, p = Number(Z.x) || 0;
      if (e !== p) return e - p;
      const q = Number(J.w) || 0, T = Number(Z.w) || 0;
      return q !== T ? q - T : String(J.reference || "").localeCompare(String(Z.reference || ""));
    }), ut = [];
    for (const J of nt) {
      const Z = Number(J.x) || 0, dt = Math.max(Number(J.w) || 0, 1), l = Z + dt;
      let w = 0;
      for (; w < G.length; ++w)
        if (Z >= G[w] - W) {
          G[w] = l;
          break;
        }
      w >= G.length && G.push(l);
      const y = f[J.type] || "";
      let p = `<a href="${y ? `${c}/data/input/${y}/?reference=${encodeURIComponent(String(J.reference || ""))}` : "#"}"><rect class="opplan" x="${Z}" y="${-w * _.rowsize}" fill="${v(J)}" width="${dt}" height="${_.rowsize - 3}"`;
      J.status === "proposed" && (p += ' fill-opacity="0.5"');
      for (const [q, T] of Object.entries(J))
        T != null && (q === "w" || q === "x" || (p += ` data-${q}="${m(String(T))}"`));
      p += "/></a>", ut.push(p);
    }
    return ut.push(
      `<line x1="${n.due}" y1="${_.rowsize}" x2="${n.due}" y2="-${G.length * _.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), ut.push(
      `<line x1="${n.current}" y1="${_.rowsize}" x2="${n.current}" y2="-${G.length * _.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${_.rowsize * G.length + 3}px"><g class="transformer" transform="scale(${B},1) translate(0, ${(G.length - 1) * _.rowsize + 3})" title="${G.length}">` + ut.join(`
`) + "</g></svg>";
  }
  function $(N) {
    if (N === void 0 || N === "") return "";
    let s = "";
    for (const n in N)
      s += N[n] + `<a href="${c}/detail/input/resource/` + window.admin_escape(N[n]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return s;
  }
  function K() {
    const N = this, s = (G) => window.jQuery(N).attr("data-" + G), n = window.gettext || ((G) => G);
    let _ = "", f = Math.round(parseFloat(parseInt(s("delay"))) / 8640) / 10;
    f < 0.1 ? f = "" + -f + " days early" : f > 0.1 ? f = "" + f + " days late" : f = "on time", s("description") && (_ += n("description") + ": " + s("description") + "<br>"), s("batch") && (_ += n("batch") + ": " + s("batch") + "<br>");
    const R = s("type"), B = (G) => window.grid ? window.grid.formatNumber(G) : G, W = (G) => n(G) + "<br>" + (s("operation") ? s("operation") + "<br>" : "") + n("reference") + ": " + s("reference") + "<br>" + _ + n("start") + ": " + s("startdate") + "<br>" + n("end") + ": " + s("enddate") + "<br>" + n("quantity") + ": " + B(parseFloat(s("quantity"))) + "<br>" + (s("required_quantity") != null ? n("required quantity") + ": " + B(parseFloat(s("required_quantity"))) + "<br>" : "") + n("criticality") + ": " + s("criticality") + "<br>" + n("delay") + ": " + f + "<br>" + n("status") + ": " + n(s("status")) + "<br>";
    return R === "MO" ? W("manufacturing order") : R === "WO" ? W("work order") : R === "PO" ? W("purchase order").replace(
      "<br>",
      " " + s("item") + " @ " + s("location") + "<br>" + (s("supplier") ? n("supplier") + ": " + s("supplier") + "<br>" : "")
    ) : R === "DO" ? W("distribution order").replace(
      "<br>",
      " " + s("item") + " @ " + s("location") + "<br>" + (s("origin") ? n("origin") + ": " + s("origin") + "<br>" : "")
    ) : R === "STCK" ? n("inventory") + "<br>" + s("item") + " @ " + s("location") + "<br>" + n("quantity") + ": " + B(parseFloat(s("quantity"))) + "<br>" : R === "DLVR" ? n("customer delivery") + "<br>" + _ + s("item") + " @ " + s("location") + "<br>" + n("demand") + ": " + s("demand") + "<br>" + n("start") + ": " + s("startdate") + "<br>" + n("end") + ": " + s("enddate") + "<br>" + n("quantity") + ": " + B(parseFloat(s("quantity"))) + "<br>" + n("criticality") + ": " + s("criticality") + "<br>" + n("delay") + ": " + f + "<br>" + n("status") + ": " + n(s("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: {
      ganttcell: d,
      reslistfmt: $,
      buildcolor: v,
      escapeAttribute: m,
      buildtooltip: K
    },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(N) {
      if (window.jQuery("#curerror").html(""), N.rows && N.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(u("This demand has not been planned"))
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
  setup(c) {
    return ht(Gt, te), (u, v) => (yt(), bt(mt(Vt), {
      "post-title": mt(rt)("plan"),
      "help-url": "user-interface/plan-analysis/demand-gantt-report.html"
    }, {
      save_undo_buttons: it((m) => [
        st(u.$slots, "save_undo_buttons", lt(ct(m)))
      ]),
      toolicons: it((m) => [
        st(u.$slots, "toolicons", lt(ct(m)))
      ]),
      "toolicons-extra": it((m) => [
        st(u.$slots, "toolicons-extra", lt(ct(m)))
      ]),
      after_table: it((m) => [
        st(u.$slots, "after_table", lt(ct(m)))
      ]),
      _: 3
    }, 8, ["post-title"]));
  }
}, vt = (c, u = "output") => (v, m, d, $, K) => ({
  path: v,
  name: m,
  component: c,
  ...$ !== void 0 ? { props: $ } : {},
  meta: { app: u, reportKey: d, ...K || {} }
}), Ut = vt(Kt), oe = vt(Ht), Et = vt(Jt), jt = vt(Xt), Nt = vt(Yt), wt = vt(Zt), ne = vt(ee), re = [
  // Cross-tabulation reports. Each view imports its own D3 pivot renderer.
  Ut(
    "/buffer/",
    "output-buffer-list",
    "freppledb.output.views.buffer.OverviewReport",
    {
      title: rt("Inventory report"),
      helpUrl: "user-interface/plan-analysis/inventory-report.html"
    }
  ),
  Ut(
    "/buffer/:name(.+)/",
    "output-buffer-detail",
    "freppledb.output.views.buffer.OverviewReport"
  ),
  Ut(
    "/buffer/item/:name(.+)/",
    "output-buffer-item",
    "freppledb.output.views.buffer.OverviewReport"
  ),
  // The demand report serves two Django renderers (with/without forecast);
  // DemandReportView honors the server's meta.renderer choice.
  oe(
    "/demand/",
    "output-demand-list",
    "freppledb.output.views.demand.OverviewReport",
    {
      title: rt("Demand report"),
      postTitle: rt("plan"),
      helpUrl: "user-interface/plan-analysis/demand-report.html"
    }
  ),
  jt(
    "/distribution/",
    "output-distribution-list",
    "freppledb.output.views.operation.DistributionReport",
    {
      kind: "distribution",
      title: rt("Distribution order summary"),
      helpUrl: "user-interface/plan-analysis/distribution-order-summary.html"
    }
  ),
  Et(
    "/operation/",
    "output-operation-list",
    "freppledb.output.views.operation.OverviewReport",
    {
      title: rt("Manufacturing order summary"),
      helpUrl: "user-interface/plan-analysis/manufacturing-order-summary.html"
    }
  ),
  Et(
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
      title: rt("Purchase order summary"),
      helpUrl: "user-interface/plan-analysis/purchase-order-summary.html"
    }
  ),
  // The resource report.
  Nt(
    "/resource/",
    "output-resource",
    "freppledb.output.views.resource.OverviewReport",
    {
      title: rt("Resource report"),
      helpUrl: "user-interface/plan-analysis/resource-report.html"
    }
  ),
  Nt(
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
      title: rt("Problem report"),
      helpUrl: "user-interface/plan-analysis/problem-report.html"
    }
  ),
  wt(
    "/constraint/",
    "output-constraint-list",
    "freppledb.output.views.constraint.BaseReport",
    {
      title: rt("Constraint report"),
      helpUrl: "user-interface/plan-analysis/constraint-report.html"
    }
  ),
  wt(
    "/constraintbuffer/:name(.+)/",
    "output-constraint-buffer",
    "freppledb.output.views.constraint.ReportByBuffer",
    void 0,
    {
      // Legacy: "<verbose_name> <name>" (buffer resolves to "item @ location").
      title: St("buffer", (c, { params: u }) => {
        const v = u && u.name ? String(u.name) : "";
        return v ? `${rt(c)} ${v}` : rt(c);
      })
    }
  ),
  wt(
    "/constraintdemand/:name(.+)/",
    "output-constraint-demand",
    "freppledb.output.views.constraint.ReportByDemand",
    void 0,
    {
      title: St("demand", (c, { params: u }) => {
        const v = u && u.name ? String(u.name) : "";
        return v ? `${rt(c)} ${v}` : rt(c);
      })
    }
  ),
  wt(
    "/constraintoperation/:name(.+)/",
    "output-constraint-operation",
    "freppledb.output.views.constraint.ReportByOperation",
    void 0,
    {
      title: St("operation", (c, { params: u }) => {
        const v = u && u.name ? String(u.name) : "";
        return v ? `${rt(c)} ${v}` : rt(c);
      })
    }
  ),
  wt(
    "/constraintresource/:name(.+)/",
    "output-constraint-resource",
    "freppledb.output.views.constraint.ReportByResource",
    void 0,
    {
      title: St("resource", (c, { params: u }) => {
        const v = u && u.name ? String(u.name) : "";
        return v ? `${rt(c)} ${v}` : rt(c);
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
      title: St("demand", (c, { params: u }) => {
        const v = u && u.name ? String(u.name) : "";
        return v ? `${rt(c)} ${v}` : rt(c);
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
