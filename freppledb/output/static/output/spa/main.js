import { provide as ht, openBlock as yt, createBlock as bt, unref as mt, withCtx as at, renderSlot as it, normalizeProps as st, guardReactiveProps as lt } from "vue";
import { PivotRendererKey as St, PivotReportView as qt, FormatterCreatorKey as Vt, GridReportView as Nt, TreeCreatorKey as Wt, t as ft } from "@spa";
function Dt(u) {
  if (u)
    try {
      if (typeof u.matches == "function" && u.matches("#graph,[data-d3-single]"))
        return u;
      if (typeof u.querySelector == "function") {
        const b = u.querySelector("#graph,[data-d3-single]");
        if (b) return b;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function Ut() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function Ft(u, b, R) {
  const f = Ut();
  let c = 0, x = 0;
  if (u && (c = u.clientWidth || 0, x = u.clientHeight || 0), (!c || !x) && f)
    try {
      !c && b && (c = f(b).width() || 0), !x && R && (x = f(R).height() || 0);
    } catch {
    }
  return { width: c, height: x };
}
function xt(u, b) {
  if (u && typeof u.querySelector == "function") {
    const f = u.querySelector(b);
    if (f && f.clientWidth) return f.clientWidth;
    if (u.clientWidth) return u.clientWidth;
  }
  const R = Ut();
  if (R)
    try {
      const f = R(b).width();
      if (f) return f;
    } catch {
    }
  return 0;
}
function Pt({ hostEl: u, singleEl: b, single: R }) {
  if (R) return b ? [b] : [];
  const f = Ut(), c = u || (typeof document < "u" ? document : null);
  if (f && c)
    try {
      if (c === document) return f("#grid").find(".graph").toArray();
      const x = f(c).find(".graph").toArray();
      if (x.length) return x;
    } catch {
    }
  return c && typeof c.querySelectorAll == "function" ? Array.from(c.querySelectorAll(".graph")) : [];
}
function Gt(u) {
  const b = u || (typeof document < "u" ? document : null);
  if (!(!b || typeof b.querySelectorAll != "function"))
    try {
      b.querySelectorAll("svg").forEach((R) => R.remove());
    } catch {
    }
}
const A = (u) => u && u.charAt(0).toUpperCase() + u.slice(1), S = (u, b) => window.grid.formatNumber(u, b), H = (u) => window.admin_escape(u);
function $t(u = "table") {
  return { mountRoot: null, currentMode: u || "table" };
}
function kt(u, b, R, f) {
  u.mountRoot = b || null, R && f(R, b);
}
function Ot(u, b, R) {
  b && R(b, u.mountRoot);
}
function Mt(u, b) {
  try {
    Gt(b || u.mountRoot);
  } catch {
  }
  u.mountRoot = null;
}
function Rt(u, b) {
  u.currentMode = b || "table";
}
function gt(u) {
  return `&nbsp;<a href="${u}"><span class="context cross fa fa-caret-right"></span></a>`;
}
function At({
  high: u = 800,
  low: b = 550,
  tall: R = 360,
  short: f = 450
} = {}) {
  return function() {
    if (typeof window > "u" || !window.jQuery) return null;
    const x = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 60,
      height: x > u || x < b ? R : x - f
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
    const b = {
      inventory: "var(--frepple-color-inventory, #8BBA00)",
      safetystock: "var(--frepple-color-safetystock, #FF0000)",
      consumed: "var(--frepple-color-consumed, #F6BD0F)",
      consumedConfirmed: "var(--frepple-color-consumed-confirmed, #7B5E08)",
      produced: "var(--frepple-color-produced, #2B95EC)",
      producedConfirmed: "var(--frepple-color-produced-confirmed, #113C5E)",
      backlog: "var(--frepple-color-backlog, #000000)"
    };
    function R({
      prefix: f = "",
      t: c = (s) => s,
      mode: x = "table",
      d3: K = null,
      graph: N = null
    } = {}) {
      const s = {}, r = {};
      let m = [];
      const p = $t(x);
      let M = [], B = [];
      function W(o, n, _) {
        M = o || [], B = n || [], m = _ || [];
        for (const a in s) delete s[a];
        for (const a in r) delete r[a];
        for (let a = 0; a < M.length; a++)
          s[a] = M[a].key, r[M[a].key] = a;
      }
      function G(o, n, _) {
        return `${f}/data/input/operationplanmaterial/buffer/${H(o.buffer)}/?flowdate__gte=${n.colModel.startdate}&flowdate__lt=${n.colModel.enddate}` + (_ ? `&${_}` : "") + "&noautofilter";
      }
      function rt(o) {
        return o.batch === void 0 || o.batch === "" ? "" : "&batch=" + H(o.batch);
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
      function J(o, n, _) {
        if (o === "consumedSO" || o === "consumedFcst") {
          const a = o === "consumedSO";
          return `${f}/data/input/deliveryorder/consumed/${H(n.item)}/${H(n.location)}/${_.colModel.startdate}/${_.colModel.enddate}/?noautofilter${rt(n)}&orders=${a ? "True" : "False"}`;
        }
        if (o.startsWith("work_in_progress_mo")) {
          let a = "";
          return o === "work_in_progress_mo_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed&noautofilter" : o === "work_in_progress_mo_proposed" && (a = "&operationplan__status=proposed&noautofilter"), `${f}/data/input/manufacturingorder/operationplanmaterial/${H(n.item)}/${H(n.location)}/${_.colModel.enddate}/?noautofilter${rt(n)}${a}`;
        }
        if (o.startsWith("on_order_po") || o === "proposed_ordering") {
          if (o === "proposed_ordering")
            return `${f}/data/input/purchaseorder/?noautofilter&item=${H(n.item)}&location=${H(n.location)}&startdate__lt=${_.colModel.enddate}&startdate__gte=${_.colModel.startdate}&status=proposed${rt(n)}`;
          let a = "";
          return o === "on_order_po_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed" : o === "on_order_po_proposed" && (a = "&operationplan__status=proposed"), `${f}/data/input/purchaseorder/operationplanmaterial/${H(n.item)}/${H(n.location)}/${_.colModel.enddate}/?noautofilter${rt(n)}${a}`;
        }
        if (o.startsWith("in_transit_do")) {
          let a = "";
          return o === "in_transit_do_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed" : o === "in_transit_do_proposed" && (a = "&operationplan__status=proposed"), `${f}/data/input/distributionorder/operationplanmaterial/${H(n.item)}/${H(n.location)}/${_.colModel.enddate}/?noautofilter${rt(n)}${a}`;
        }
        if (o === "open_orders" || o === "total_demand") {
          const a = o === "open_orders" ? "due__" : "demand__due__", D = _.colModel.startdate;
          return `${f}/data/input/demand/?noautofilter&item=${H(n.item)}&location=${H(n.location)}&${a}gte=${D}&${a}${_.colModel.enddate ? "lt" : "lte"}=${_.colModel.enddate}${rt(n)}`;
        }
        if (o === "net_forecast")
          return `${f}/forecast/?noautofilter&item=${H(n.item)}&location=${H(n.location)}`;
        if (o === "order_backlog" || o === "forecast_backlog" || o === "total_backlog") {
          const a = o === "forecast_backlog" ? "orders=False&" : "";
          return `${f}/data/input/deliveryorder/?noautofilter&item=${H(n.item)}&location=${H(n.location)}&${a}duedate__lt=${_.colModel.enddate}&enddate__gte=${_.colModel.enddate}${rt(n)}`;
        }
        return pt[o] ? G(n, _, pt[o]) : null;
      }
      function Z(o, n, _) {
        const a = o[r.startoh], D = o[r.safetystock];
        let C;
        a < 0 && !n.colModel.history ? C = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">' : a >= D || D === 0 || n.colModel.history ? C = "<div>" : C = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' + Math.round(a / D * 165) + ",0,0.2) 40%, rgba(255," + Math.round(a / D * 165) + ',0,0.2) 60%, white 100%)">';
        for (const I in B) {
          const P = s[B[I]];
          switch (P) {
            case "startohdoc":
              n.colModel.history || (C += o[B[I]]), C += "<br>";
              break;
            case "startoh":
              o[B[I]] !== null && (a < 0 || !(a >= D || D === 0) ? C += '<span style="color: red; font-weight: bold">' + S(o[B[I]]) + "</span>" : C += S(o[B[I]])), C += "<br>";
              break;
            case "safetystock":
              o[B[I]] !== null && (C += S(o[B[I]])), C += "<br>";
              break;
            case "color":
              n.colModel.history ? C += "<br>" : o[r.color] !== 0 ? C += S(
                _.is_ip_buffer === "True" ? o[r.color] : Math.abs(o[r.color])
              ) + (_.is_ip_buffer === "True" ? " %" : " days " + (o[r.color] < 0 ? "early" : "late")) + "<br>" : C += "0" + (_.is_ip_buffer === "True" ? " %" : "") + "<br>";
              break;
            default: {
              const E = M[B[I]];
              if (n.colModel.history) {
                C += "<br>";
                break;
              }
              if (E && E.hidden) {
                C += "<br>";
                break;
              }
              const y = o[r[P]];
              if (y !== 0 && y !== null && y !== void 0) {
                const nt = J(P, _, n);
                C += S(y) + (nt ? gt(nt) : "") + "<br>";
              } else C += "0<br>";
            }
          }
        }
        return C += "</div>", C;
      }
      function ct(o, n = null) {
        n && (p.mountRoot = n);
        const _ = n || p.mountRoot, a = K;
        if (!a) return;
        const D = N;
        window.jQuery("#curerror").html("");
        const C = Dt(_), I = !!C, P = I ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, E = I ? C : null, y = I ? Ft(C, "#graph", "#graph") : { width: xt(_, "#grid_graph"), height: 80 }, nt = Math.max(y.width - P.left - P.right, 0), U = y.height - P.top - P.bottom, Y = /* @__PURE__ */ new Set();
        for (const t of B) Y.add(M[t].key);
        const L = [];
        let F = 0;
        for (const t in m)
          L.push(m[t].name), F = Math.max(m[t].name.length, F);
        const tt = a.scale.ordinal().domain(L).rangeRoundBands([0, nt], 0), $ = tt.rangeBand();
        !I && p.currentMode === "graph" && D && D.header && D.header(P.left, tt);
        const k = a.scale.linear().rangeRound([U, 0]);
        (I ? [E] : Pt({ hostEl: _, singleEl: C, single: I })).forEach((t, i) => {
          window.jQuery(t).html("");
          const g = a.select(t).append("svg").attr("class", "graphcell").attr("width", nt + P.left + P.right).attr("height", U + P.top + P.bottom).append("g").attr("transform", "translate(" + P.left + "," + P.top + ")");
          let O = 0, j = 0;
          const Q = [];
          for (const ot in m) {
            const z = o.rows[i][m[ot].name];
            Q.push({
              buffer: o.rows[i].buffer,
              bucket: ot,
              startinv: z[r.startoh],
              startohdoc: z[r.startohdoc],
              safetystock: z[r.safetystock],
              consumed: z[r.consumed],
              consumed_proposed: z[r.consumed_proposed],
              consumed_confirmed: z[r.consumed_confirmed],
              consumedMO: z[r.consumedMO],
              consumedDO: z[r.consumedDO],
              consumedMO_confirmed: z[r.consumedMO_confirmed],
              consumedMO_proposed: z[r.consumedMO_proposed],
              consumedDO_confirmed: z[r.consumedDO_confirmed],
              consumedDO_proposed: z[r.consumedDO_proposed],
              consumedSO: z[r.consumedSO],
              consumedFcst: z[r.consumedFcst],
              produced: z[r.produced],
              produced_confirmed: z[r.produced_confirmed],
              produced_proposed: z[r.produced_proposed],
              producedMO: z[r.producedMO],
              producedDO: z[r.producedDO],
              producedPO: z[r.producedPO],
              producedMO_proposed: z[r.producedMO_proposed],
              producedDO_proposed: z[r.producedDO_proposed],
              producedPO_proposed: z[r.producedPO_proposed],
              producedMO_confirmed: z[r.producedMO_confirmed],
              producedDO_confirmed: z[r.producedDO_confirmed],
              producedPO_confirmed: z[r.producedPO_confirmed],
              endinv: z[r.endoh],
              total_in_progress: z[r.total_in_progress],
              work_in_progress_mo: z[r.work_in_progress_mo],
              on_order_po: z[r.on_order_po],
              in_transit_do: z[r.in_transit_do],
              total_demand: z[r.total_demand],
              total_backlog: z[r.total_backlog],
              reasons: z[r.reasons]
            });
            for (const X of B) {
              const dt = s[X];
              if (dt === "startoh" || dt === "safetystock" || dt === "consumed" || dt === "produced" || dt === "endoh" || dt === "total_backlog") {
                const _t = z[X];
                _t < j && (j = _t), _t > O && (O = _t);
              }
            }
          }
          k.domain([j, O]);
          const w = k(0);
          let et;
          g.selectAll("g").data(Q).enter().append("g").attr(
            "transform",
            (ot) => "translate(" + tt(m[ot.bucket].name) + ",0)"
          ).each(function(ot) {
            const z = a.select(this);
            if (ot.produced > 0 && Y.has("produced")) {
              et = k(ot.produced);
              const X = k(ot.produced_confirmed);
              ot.produced_confirmed > 0 && z.append("rect").attr("width", $ / 2).attr("height", w - X).attr("x", $ / 2).attr("y", X).style("fill", b.producedConfirmed), ot.produced_proposed > 0 && z.append("rect").attr("width", $ / 2).attr("height", X - et).attr("x", $ / 2).attr("y", et).style("fill", b.produced);
            }
            if (ot.consumed > 0 && Y.has("consumed")) {
              et = k(ot.consumed);
              const X = k(ot.consumed_confirmed);
              ot.consumed_confirmed > 0 && z.append("rect").attr("width", $ / 2).attr("height", w - X).attr("y", X).style("fill", b.consumedConfirmed), ot.consumed_proposed > 0 && z.append("rect").attr("width", $ / 2).attr("height", X - et).attr("y", et).style("fill", b.consumed);
            }
            z.append("rect").attr("height", U).attr("width", $).attr(
              "fill-opacity",
              (X) => X.startinv >= 0 && (X.startinv >= X.safetystock || X.safetystock === 0) ? 0 : 0.2
            ).attr("fill", (X) => X.startinv < 0 ? "url(#gradient_0)" : X.startinv >= X.safetystock || X.safetystock === 0 ? null : "url(#gradient_undefined)").on("click", function(X) {
              a.event.defaultPrevented || X.produced === 0 && X.consumed === 0 || (window.location = `${f}/data/input/operationplanmaterial/buffer/${H(X.buffer)}/?noautofilter&flowdate__gte=${m[X.bucket].startdate}&flowdate__lt=${m[X.bucket].enddate}`, a.event.stopPropagation());
            }).on("mouseenter", function(X) {
              const dt = v(X, m[X.bucket]);
              D && D.showTooltip && D.showTooltip(dt, a.event);
            }).on("mouseleave", () => D && D.hideTooltip(a.event)).on("mousemove", () => D && D.moveTooltip(a.event));
          }), l(
            g,
            Q,
            Y,
            "total_backlog",
            "total_backlog",
            b.backlog,
            tt,
            k,
            $
          ), l(
            g,
            Q,
            Y,
            "safetystock",
            "safetystock",
            b.safetystock,
            tt,
            k,
            $
          ), Y.has("startoh") ? l(
            g,
            Q,
            Y,
            "startoh",
            "startinv",
            b.inventory,
            tt,
            k,
            $
          ) : Y.has("endoh") && l(
            g,
            Q,
            Y,
            "endoh",
            "endinv",
            b.inventory,
            tt,
            k,
            $
          );
          const ut = a.svg.axis().scale(k).orient("left").tickFormat(a.format("s"));
          if (!I && D && D.miniAxis)
            g.append("g").attr("class", "miniaxis").call(D.miniAxis.bind(ut));
          else {
            g.append("g").attr("class", "y axis").call(ut), j < 0 && O > 0 && g.append("line").attr("x1", 0).attr("x2", nt).attr("y1", k(0)).attr("y2", k(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
            const ot = Math.ceil(m.length / nt * F * 10) || 1, z = [];
            for (const Bt in m)
              Bt % ot === 0 && z.push(m[Bt].name);
            const X = a.svg.axis().scale(tt).tickValues(z).orient("bottom");
            g.append("g").attr("class", "x axis").attr("transform", "translate(0," + U + ")").call(X);
            const dt = [];
            B.includes(parseInt(r.startoh)) ? dt.push([c("start inventory"), b.inventory]) : B.includes(parseInt(r.endoh)) && dt.push([c("end inventory"), b.inventory]), B.includes(parseInt(r.safetystock)) && dt.push([c("safety stock"), b.safetystock]), dt.push([c("consumed"), b.consumed]), dt.push([c("consumed confirmed"), b.consumedConfirmed]), dt.push([c("produced"), b.produced]), dt.push([c("produced confirmed"), b.producedConfirmed]), B.includes(parseInt(r.total_backlog)) && dt.push([c("total backlog"), b.backlog]);
            const _t = g.append("g");
            let Tt = 0;
            for (const Bt of dt)
              _t.append("rect").attr("x", nt + 82).attr("width", 18).attr("height", 18).style("fill", Bt[1]).attr("transform", "translate(0," + (Tt * 20 + 10) + ")"), _t.append("text").attr("x", nt + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(Bt[0]).attr("transform", "translate(0," + (Tt * 20 + 10) + ")"), ++Tt;
          }
        });
      }
      function l(o, n, _, a, D, C, I, P, E) {
        if (!_.has(a)) return;
        const y = K;
        if (!y) return;
        const nt = y.svg.line().x((U) => I(m[U.bucket].name) + E / 2).y((U) => P(U[D]));
        o.append("svg:path").attr("class", "graphline").attr("stroke", C).attr("d", nt(n));
      }
      function v(o, n) {
        const _ = S;
        if (n.history)
          return '<div style="text-align:center; font-style:italic">' + c("Archived") + " " + n.name + "</div><table><tr><td>" + c("start inventory") + '</td><td class="text-end">' + _(o.startinv) + "</td></tr><tr><td>" + c("safety stock") + '</td><td class="text-end">' + _(o.safetystock) + "</td></tr></table>";
        let a = '<div style="text-align:center; font-weight:bold">' + n.name + "</div><table><tr><td>" + c("start inventory days of cover") + '</td><td class="text-end">' + o.startohdoc + " " + c("days") + "</td></tr><tr><td>" + c("start inventory") + '</td><td class="text-end">' + _(o.startinv);
        const D = [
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
        for (const [C, I, P] of D)
          I && (a += `</td></tr><tr><td>${c(C)}</td><td class="text-end">${P} ${_(I)}`);
        if (a += "</td></tr><tr><td>" + c("end inventory") + '</td><td class="text-end">= ' + _(o.startinv + o.produced - o.consumed), o.safetystock && (a += "</td></tr><tr><td>" + c("safety stock") + '</td><td class="text-end">' + _(o.safetystock)), o.total_in_progress && (a += "</td></tr><tr><td>" + c("total in progress") + '</td><td class="text-end">' + _(o.total_in_progress)), o.work_in_progress_mo && (a += "</td></tr><tr><td>" + c("work in progress MO") + '</td><td class="text-end">' + _(o.work_in_progress_mo)), o.on_order_po && (a += "</td></tr><tr><td>" + c("on order PO") + '</td><td class="text-end">' + _(o.on_order_po)), o.in_transit_do && (a += "</td></tr><tr><td>" + c("in transit DO") + '</td><td class="text-end">' + _(o.in_transit_do)), o.total_demand && (a += "</td></tr><tr><td>" + c("total demand") + '</td><td class="text-end">' + _(o.total_demand)), o.total_backlog && (a += "</td></tr><tr><td>" + c("total backlog") + '</td><td class="text-end">' + _(o.total_backlog)), a += "</td></tr></table>", o.reasons) {
          a += '<div style="text-align:center; font-weight:bold">' + c("constraints") + '</div><table style="white-space:nowrap">';
          for (const C of o.reasons)
            a += "<tr><td>" + C[0] + "</td><td>" + C[1] + "</td></tr>";
          a += "</table>";
        }
        return a;
      }
      function h(o, n) {
        kt(p, o, n, ct);
      }
      function e(o) {
        Ot(p, o, ct);
      }
      function d(o) {
        Mt(p, o);
      }
      function q(o) {
        Rt(p, o);
      }
      function T(o) {
        if (typeof window > "u" || !window.jQuery) return null;
        const n = window.jQuery;
        let a = n(window).height() - n(o).offset().top - B.length * 21 - 145;
        return a > 350 ? a = 350 : a < 200 && (a = 200), { width: n(window).width() - 60, height: a };
      }
      return {
        init: W,
        setMode: q,
        crosses: Z,
        mount: h,
        update: e,
        destroy: d,
        singleSize: T,
        id_by_field: r,
        field_by_id: s
      };
    }
    return ht(St, R), (f, c) => (yt(), bt(mt(qt), {
      title: u.title,
      "post-title": u.postTitle,
      "help-url": u.helpUrl
    }, {
      toolicons: at((x) => [
        it(f.$slots, "toolicons", st(lt(x)))
      ]),
      "toolicons-extra": at((x) => [
        it(f.$slots, "toolicons-extra", st(lt(x)))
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
    function b({
      prefix: c = "",
      t: x = (r) => r,
      mode: K = "table",
      d3: N = null,
      graph: s = null
    } = {}) {
      let r = [];
      const m = $t(K);
      let p = [], M = {};
      function B(l, v, h) {
        p = v || [], r = h || [], M = {};
        for (const e of p) M[e] = 0;
      }
      function W(l, v, h) {
        let e = "";
        for (const d in p)
          switch (p[d]) {
            case 0:
              l[p[d]] != 0 ? e += S(l[p[d]]) + `<a href="${c}/data/input/demand/?noautofilter&due__gte=` + v.colModel.startdate + "&due__lt=" + v.colModel.enddate + "&item__name__ico=" + H(h.item) + "&status__in=" + H("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : e += "0<br>";
              break;
            case 2:
              l[p[d]] != 0 ? e += S(l[p[d]]) + `<a href="${c}/data/input/demand/?noautofilter&deliverydate__gte=` + v.colModel.enddate + "&due__lt=" + v.colModel.enddate + "&item__name__ico=" + H(h.item) + "&status__in=" + H("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : e += "0<br>";
              break;
            default:
              e += S(l[p[d]]) + "<br>";
          }
        return e;
      }
      function G(l, v = null) {
        v && (m.mountRoot = v);
        const h = v || m.mountRoot, e = N;
        if (!e) return;
        const d = s, q = window.jQuery;
        q("#curerror").html("");
        const T = Dt(h), o = !!T, n = o ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, _ = o ? Ft(T, "#graph", "#graph") : { width: xt(h, "#grid_graph"), height: 80 }, a = Math.max(_.width - n.left - n.right, 0), D = _.height - n.top - n.bottom, C = [];
        let I = 0;
        for (const U in r)
          C.push(r[U].name), I = Math.max(r[U].name.length, I);
        const P = e.scale.ordinal().domain(C).rangeRoundBands([0, a], 0), E = P.rangeBand();
        !o && m.currentMode === "graph" && d && d.header && d.header(n.left, P);
        const y = e.scale.linear().rangeRound([D, 0]);
        Pt({ hostEl: h, singleEl: T, single: o }).forEach((U, Y) => {
          q(U).html("");
          const L = e.select(U).append("svg").attr("class", "graphcell").attr("width", a + n.left + n.right).attr("height", D + n.top + n.bottom).append("g").attr("transform", "translate(" + n.left + "," + n.top + ")");
          let F = 0, tt = 0;
          const $ = [];
          for (const t in r) {
            const i = l.rows[Y][r[t].name];
            $.push({
              item: l.rows[Y].item,
              bucket: t,
              demand: i[0],
              supply: i[1],
              backlog: i[2],
              reasons: i[3]
            }), i[2] < tt && 2 in M && (tt = i[2]), i[0] > F && 0 in M && (F = i[0]), i[1] > F && 1 in M && (F = i[1]), i[2] > F && 2 in M && (F = i[2]);
          }
          y.domain([tt, F]);
          const k = y(0);
          if (L.selectAll("g").data($).enter().append("g").attr(
            "transform",
            (t) => "translate(" + P(r[t.bucket].name) + ",0)"
          ).each(function(t) {
            const i = e.select(this);
            t.demand > 0 && 0 in M && i.append("rect").attr("width", E / 2).attr("height", k - y(t.demand)).attr("x", E / 2).attr("y", y(t.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), t.supply > 0 && 1 in M && i.append("rect").attr("width", E / 2).attr("height", k - y(t.supply)).attr("y", y(t.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), i.append("rect").attr("height", D).attr("width", E).attr("fill-opacity", 0).on("click", function(g) {
              e.event.defaultPrevented || g.demand == 0 && g.backlog == 0 || (e.select("#tooltip").style("display", "none"), window.location = `${c}/data/input/demand/?noautofilter&deliverydate__gte=${r[g.bucket].startdate}&due__lt=${r[g.bucket].enddate}&item__name=${H(g.item)}&status__in=open,quote`, e.event.stopPropagation());
            }).on("mouseenter", function(g) {
              let O = '<div style="text-align:center; font-weight:bold">' + r[g.bucket].name + "</div><table><tr><td>" + A(x("sales orders")) + '</td><td style="text-align:center">' + S(g.demand) + "</td></tr><tr><td>" + A(x("supply")) + '</td><td style="text-align:center">' + S(g.supply) + "</td></tr><tr><td>" + A(x("backlog")) + '</td><td style="text-align:center">' + S(g.backlog) + "</td></tr></table>";
              if (g.reasons) {
                O += '<div style="text-align:center; font-weight:bold">' + A(x("constraints")) + '</div><table style="white-space:nowrap">';
                for (const j of g.reasons)
                  O += "<tr><td>" + j[0] + "</td><td>" + j[1] + "</td></tr>";
                O += "</table>";
              }
              d && d.showTooltip(O, e.event);
            }).on("mouseleave", () => d && d.hideTooltip(e.event)).on("mousemove", () => d && d.moveTooltip(e.event));
          }), 2 in M) {
            const t = e.svg.line().x((i) => P(r[i.bucket].name) + E / 2).y((i) => y(i.backlog));
            L.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", t($));
          }
          const V = e.svg.axis().scale(y).orient("left").tickFormat(e.format("s"));
          if (!o && d && d.miniAxis)
            L.append("g").attr("class", "miniaxis").call(d.miniAxis.bind(V));
          else {
            L.append("g").attr("class", "y axis").call(V);
            const t = Math.ceil(r.length / a * I * 10) || 1, i = [];
            for (const w in r)
              w % t === 0 && i.push(r[w].name);
            const g = e.svg.axis().scale(P).tickValues(i).orient("bottom");
            L.append("g").attr("class", "x axis").attr("transform", "translate(0," + D + ")").call(g);
            const O = L.append("g"), j = [
              [1, A(x("sales orders")), "var(--frepple-color-consumed, #F6BD0F)"],
              [2, A(x("supply")), "var(--frepple-color-produced, #2B95EC)"],
              [3, A(x("backlog")), "var(--frepple-color-backlog, #000000)"]
            ];
            let Q = 0;
            for (const w of j)
              w[0] in M && (O.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", w[2]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), O.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(w[1]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), Q += 1);
          }
        });
      }
      function rt(l, v) {
        kt(m, l, v, G);
      }
      function pt(l) {
        Ot(m, l, G);
      }
      function J(l) {
        Mt(m, l);
      }
      function Z(l) {
        Rt(m, l);
      }
      const ct = At();
      return { init: B, setMode: Z, crosses: W, mount: rt, update: pt, destroy: J, singleSize: ct };
    }
    function R({
      prefix: c = "",
      t: x = (r) => r,
      mode: K = "table",
      d3: N = null,
      graph: s = null
    } = {}) {
      let r = [];
      const m = $t(K);
      let p = [], M = {};
      function B(l, v, h) {
        p = v || [], r = h || [], M = {};
        for (const e of p) M[e] = 0;
      }
      function W(l, v, h) {
        let e = "";
        for (const d in p)
          switch (p[d]) {
            case 1:
              l[p[d]] != 0 ? e += S(l[p[d]]) + `<a href="${c}/data/input/demand/?noautofilter&due__gte=` + v.colModel.startdate + "&due__lt=" + v.colModel.enddate + "&item__name=" + H(h.item) + "&status_in=" + H("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : e += "0<br>";
              break;
            case 4:
              l[p[d]] != 0 ? e += S(l[p[d]]) + `<a href="${c}/data/input/demand/?noautofilter&item__name=` + H(h.item) + "&deliverydate__gte=" + v.colModel.enddate + "&due__lt=" + v.colModel.enddate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : e += "0<br>";
              break;
            default:
              e += S(l[p[d]]) + "<br>";
          }
        return e;
      }
      function G(l, v = null) {
        v && (m.mountRoot = v);
        const h = v || m.mountRoot, e = N;
        if (!e) return;
        const d = s, q = window.jQuery;
        q("#curerror").html("");
        const T = Dt(h), o = !!T, n = o ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, _ = o ? Ft(T, "#graph", "#graph") : { width: xt(h, "#grid_graph"), height: 80 }, a = Math.max(_.width - n.left - n.right, 0), D = _.height - n.top - n.bottom, C = [];
        let I = 0;
        for (const U in r)
          C.push(r[U].name), I = Math.max(r[U].name.length, I);
        const P = e.scale.ordinal().domain(C).rangeRoundBands([0, a], 0), E = P.rangeBand();
        !o && m.currentMode === "graph" && d && d.header && d.header(n.left, P);
        const y = e.scale.linear().rangeRound([D, 0]);
        Pt({ hostEl: h, singleEl: T, single: o }).forEach((U, Y) => {
          q(U).html("");
          const L = e.select(U).append("svg").attr("class", "graphcell").attr("width", a + n.left + n.right).attr("height", D + n.top + n.bottom).append("g").attr("transform", "translate(" + n.left + "," + n.top + ")");
          let F = 0, tt = 0;
          const $ = [];
          for (const t in r) {
            const i = l.rows[Y][r[t].name];
            $.push({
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
            }), i[6] < tt && 6 in M && (tt = i[6]), i[2] > F && 2 in M && (F = i[2]), i[3] > F && 3 in M && (F = i[3]), i[6] > F && 6 in M && (F = i[6]);
          }
          y.domain([tt, F]);
          const k = y(0);
          if (L.selectAll("g").data($).enter().append("g").attr(
            "transform",
            (t) => "translate(" + P(r[t.bucket].name) + ",0)"
          ).on("click", function(t) {
            e.event.defaultPrevented || t.orders == 0 && t.backlog_o == 0 || (e.select("#tooltip").style("display", "none"), window.location = `${c}/data/input/demand/?noautofilter&item__name=${H(t.item)}&deliverydate__gte=${r[t.bucket].startdate}&due__lt=${r[t.bucket].enddate}&status__in=open,quote`, e.event.stopPropagation());
          }).each(function(t) {
            const i = e.select(this);
            t.demand > 0 && 2 in M && i.append("rect").attr("width", E / 2).attr("height", k - y(t.demand)).attr("x", E / 2).attr("y", y(t.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), t.supply > 0 && 3 in M && i.append("rect").attr("width", E / 2).attr("height", k - y(t.supply)).attr("y", y(t.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), i.append("rect").attr("height", D).attr("width", E).attr("fill-opacity", 0).on("mouseenter", function() {
              let g = '<div style="text-align:center; font-weight:bold">' + r[t.bucket].name + "</div><table>";
              if (t.forecast != 0 && (g += "<tr><td>" + A(x("net forecast")) + '</td><td style="text-align:center">' + S(t.forecast) + "</td></tr>"), t.orders != 0 && (g += "<tr><td>" + A(x("sales orders")) + '</td><td style="text-align:center">' + S(t.orders) + "</td></tr>"), t.demand == 0 && (g += "<tr><td>" + A(x("demand")) + '</td><td style="text-align:center">0</td></tr>'), g += "</td></tr><tr><td>" + A(x("supply")) + '</td><td style="text-align:center">' + S(t.supply) + "</td></tr>", t.backlog_o != 0 && (g += "<tr><td>" + A(x("sales order backlog")) + '</td><td style="text-align:center">' + S(t.backlog_o) + "</td></tr>"), t.backlog_f != 0 && (g += "<tr><td>" + A(x("forecast backlog")) + '</td><td style="text-align:center">' + S(t.backlog_f) + "</td></tr>"), t.backlog == 0 && (g += "<tr><td>" + A(x("backlog")) + '</td><td style="text-align:center">0</td></tr>'), g += "</table>", t.reasons) {
                g += '<div style="text-align:center; font-weight:bold">' + A(x("constraints")) + '</div><table style="white-space:nowrap">';
                for (const O of t.reasons)
                  g += "<tr><td>" + O[0] + "</td><td>" + O[1] + "</td></tr>";
                g += "</table>";
              }
              d && d.showTooltip(g, e.event);
            }).on("mouseleave", () => d && d.hideTooltip(e.event)).on("mousemove", () => d && d.moveTooltip(e.event));
          }), 6 in M || 4 in M || 5 in M) {
            const t = e.svg.line().x((i) => P(r[i.bucket].name) + E / 2).y((i) => y(i.backlog));
            L.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", t($));
          }
          const V = e.svg.axis().scale(y).orient("left").tickFormat(e.format("s"));
          if (!o && d && d.miniAxis)
            L.append("g").attr("class", "miniaxis").call(d.miniAxis.bind(V));
          else {
            L.append("g").attr("class", "y axis").call(V);
            const t = Math.ceil(r.length / a * I * 10) || 1, i = [];
            for (const w in r)
              w % t === 0 && i.push(r[w].name);
            const g = e.svg.axis().scale(P).tickValues(i).orient("bottom");
            L.append("g").attr("class", "x axis").attr("transform", "translate(0," + D + ")").call(g);
            const O = L.append("g"), j = [
              [2, A(x("demand")), "var(--frepple-color-consumed, #F6BD0F)"],
              [3, A(x("supply")), "var(--frepple-color-produced, #2B95EC)"],
              [6, A(x("backlog")), "var(--frepple-color-backlog, #000000)"]
            ];
            let Q = 0;
            for (const w of j)
              w[0] in M && (O.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", w[2]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), O.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(w[1]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), Q += 1);
          }
        });
      }
      function rt(l, v) {
        kt(m, l, v, G);
      }
      function pt(l) {
        Ot(m, l, G);
      }
      function J(l) {
        Mt(m, l);
      }
      function Z(l) {
        Rt(m, l);
      }
      const ct = At({ low: 480, tall: 400, short: 420 });
      return { init: B, setMode: Z, crosses: W, mount: rt, update: pt, destroy: J, singleSize: ct };
    }
    function f(c, x) {
      return x && x.renderer === "demand_forecast" ? R(c) : b(c);
    }
    return ht(St, f), (c, x) => (yt(), bt(mt(qt), {
      title: u.title,
      "post-title": u.postTitle,
      "help-url": u.helpUrl
    }, {
      toolicons: at((K) => [
        it(c.$slots, "toolicons", st(lt(K)))
      ]),
      "toolicons-extra": at((K) => [
        it(c.$slots, "toolicons-extra", st(lt(K)))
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
    function b({
      prefix: R = "",
      t: f = (s) => s,
      dateStyleWithHours: c = !1,
      mode: x = "table",
      d3: K = null,
      graph: N = null
    } = {}) {
      let s = [];
      const r = $t(x);
      let m = [], p = {};
      function M(l, v, h) {
        m = v || [], s = h || [], p = {};
        for (const e of m) p[e] = 0;
      }
      const B = (l, v, h) => `${R}/data/input/${v ? "workorder" : "manufacturingorder"}/?noautofilter&operation__name=${H(l)}${h}`;
      function W(l, v, h) {
        let e = "";
        for (const d in m) {
          const q = m[d], T = h.operation, o = v.colModel.startdate, n = v.colModel.enddate, _ = c ? "lte=" : "lt=", a = c ? "gt=" : "gte=";
          switch (q) {
            case 0:
              l[0] != 0 ? e += S(l[0]) + gt(
                B(
                  T,
                  h.owner,
                  `&startdate__gte=${o}&startdate__lt=${n}&status=proposed`
                )
              ) : e += "0";
              break;
            case 1:
              l[1] != 0 ? e += S(l[1]) + gt(
                B(
                  T,
                  h.owner,
                  `&startdate__gte=${o}&startdate__lt=${n}`
                )
              ) : e += "0";
              break;
            case 2:
              l[2] != 0 ? e += S(l[2]) + gt(
                B(
                  T,
                  h.owner,
                  `&enddate__gte=${o}&enddate__lt=${n}&status=proposed`
                )
              ) : e += "0";
              break;
            case 3:
              l[3] != 0 ? e += S(l[3]) + gt(
                B(
                  T,
                  h.owner,
                  `&enddate__gte=${o}&enddate__lt=${n}`
                )
              ) : e += "0";
              break;
            case 4:
              l[4] != 0 ? e += S(l[4]) + gt(
                B(
                  T,
                  h.owner,
                  `&startdate__${_}${n}&enddate__${a}${o}&status=proposed`
                )
              ) : e += "0";
              break;
            case 5:
              l[5] != 0 ? e += S(l[5]) + gt(
                B(
                  T,
                  h.owner,
                  `&startdate__${_}${n}&enddate__${a}${o}`
                )
              ) : e += "0";
              break;
            default:
              e += S(l[q]);
          }
          e += "<br>";
        }
        return e;
      }
      function G(l, v = null) {
        v && (r.mountRoot = v);
        const h = v || r.mountRoot, e = K;
        if (!e) return;
        const d = N, q = window.jQuery;
        q("#curerror").html("");
        const T = Dt(h), o = !!T, n = o ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, _ = o ? Ft(T, "#graph", "#graph") : { width: xt(h, "#grid_graph"), height: 80 }, a = Math.max(_.width - n.left - n.right, 0), D = _.height - n.top - n.bottom, C = [];
        let I = 0;
        for (const U in s)
          C.push(s[U].name), I = Math.max(s[U].name.length, I);
        const P = e.scale.ordinal().domain(C).rangeRoundBands([0, a], 0), E = P.rangeBand();
        !o && r.currentMode === "graph" && d && d.header && d.header(n.left, P);
        const y = e.scale.linear().rangeRound([D, 0]);
        Pt({ hostEl: h, singleEl: T, single: o }).forEach((U, Y) => {
          q(U).html("");
          const L = e.select(U).append("svg").attr("class", "graphcell").attr("width", a + n.left + n.right).attr("height", D + n.top + n.bottom).append("g").attr("transform", "translate(" + n.left + "," + n.top + ")");
          let F = 0;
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
            }), i[1] > F && 1 in p ? F = i[1] : i[0] > F && 0 in p && (F = i[0]), i[3] > F && 3 in p ? F = i[3] : i[2] > F && 2 in p && (F = i[2]), i[5] > F && 5 in p ? F = i[5] : i[4] > F && 4 in p && (F = i[4]);
          }
          y.domain([0, F]);
          let $ = 0;
          const k = [0, 1, 2];
          0 in p || 1 in p ? $++ : (k[1]--, k[2]--), 2 in p || 3 in p ? $++ : k[2]--, (4 in p || 5 in p) && $++, L.selectAll("g").data(tt).enter().append("g").attr(
            "transform",
            (t) => "translate(" + P(s[t.bucket].name) + ",0)"
          ).each(function(t) {
            const i = e.select(this), g = t.operation, O = s[t.bucket];
            let j = y(0);
            const Q = (w, et, ut) => {
              const ot = i.append("rect").attr("width", E / $).attr("x", w * E / $).attr("y", j).attr("height", y(0) - j).style("fill", et);
              return ut && ot.on("click", ut), ot;
            };
            if (t.total_start > t.proposed_start && 1 in p && (j = y(t.total_start - t.proposed_start), Q(
              k[0],
              "var(--frepple-color-produced-confirmed, #113C5E)",
              function() {
                e.event.defaultPrevented || t.total_start == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                  g,
                  t.owner,
                  `&startdate__lt=${O.enddate}&startdate__gte=${O.startdate}`
                ), e.event.stopPropagation());
              }
            )), t.proposed_start > 0 && (0 in p || 1 in p)) {
              const w = y(t.total_start), et = j;
              j = w, Q(
                k[0],
                "var(--frepple-color-produced, #2B95EC)",
                function() {
                  e.event.defaultPrevented || t.total_start == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                    g,
                    t.owner,
                    `&startdate__lt=${O.enddate}&startdate__gte=${O.startdate}`
                  ), e.event.stopPropagation());
                }
              ).attr("height", et - w);
            }
            if (j = y(0), t.total_production > t.proposed_production && 5 in p && (j = y(t.total_production - t.proposed_production), Q(k[1], "#0C3B00", function() {
              e.event.defaultPrevented || t.total_production == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                g,
                t.owner,
                `&startdate__${c ? "lte=" : "lt="}${O.enddate}&enddate__${c ? "gt=" : "gte="}${O.startdate}`
              ), e.event.stopPropagation());
            })), t.proposed_production > 0 && (4 in p || 5 in p)) {
              const w = y(t.total_production), et = j;
              j = w, Q(
                k[1],
                "var(--frepple-color-inventory, #8BBA00)",
                function() {
                  e.event.defaultPrevented || t.total_production == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                    g,
                    t.owner,
                    `&startdate__lt=${O.enddate}&enddate__gt=${O.startdate}`
                  ), e.event.stopPropagation());
                }
              ).attr("height", et - w);
            }
            if (j = y(0), t.total_end > t.proposed_end && 3 in p && (j = y(t.total_end - t.proposed_end), Q(
              k[2],
              "var(--frepple-color-consumed-confirmed, #7B5E08)",
              function() {
                e.event.defaultPrevented || t.total_end == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                  g,
                  t.owner,
                  `&enddate__lte=${O.enddate}&enddate__gt=${O.startdate}`
                ), e.event.stopPropagation());
              }
            )), t.proposed_end > 0 && (2 in p || 3 in p)) {
              const w = y(t.total_end), et = j;
              j = w, Q(
                k[2],
                "var(--frepple-color-consumed, #F6BD0F)",
                function() {
                  e.event.defaultPrevented || t.total_end == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                    g,
                    t.owner,
                    `&enddate__lte=${O.enddate}&enddate__gt=${O.startdate}`
                  ), e.event.stopPropagation());
                }
              ).attr("height", et - w);
            }
            i.append("rect").attr("height", D).attr("width", E).attr("fill-opacity", 0).on("click", function() {
              e.event.defaultPrevented || t.total_start == 0 || (e.select("#tooltip").style("display", "none"), window.location = B(
                g,
                t.owner,
                `&startdate__lt=${O.enddate}&enddate__gte=${O.startdate}`
              ), e.event.stopPropagation());
            }).on("mouseenter", function() {
              d && d.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + O.name + "</div><table><tr><td>" + A(f("proposed starts")) + '</td><td style="text-align:center">' + S(t.proposed_start) + "</td></tr><tr><td>" + A(f("total starts")) + '</td><td style="text-align:center">' + S(t.total_start) + "</td></tr><tr><td>" + A(f("proposed ends")) + '</td><td style="text-align:center">' + S(t.proposed_end) + "</td></tr><tr><td>" + A(f("total ends")) + '</td><td style="text-align:center">' + S(t.total_end) + "</td></tr><tr><td>" + A(f("proposed production")) + '</td><td style="text-align:center">' + S(t.proposed_production) + "</td></tr><tr><td>" + A(f("total production")) + '</td><td style="text-align:center">' + S(t.total_production) + "</td></tr></table>",
                e.event
              );
            }).on("mouseleave", () => d && d.hideTooltip(e.event)).on("mousemove", () => d && d.moveTooltip(e.event));
          });
          const V = e.svg.axis().scale(y).orient("left").tickFormat(e.format("s"));
          if (!o && d && d.miniAxis)
            L.append("g").attr("class", "miniaxis").call(d.miniAxis.bind(V));
          else {
            L.append("g").attr("class", "y axis").call(V);
            const t = Math.ceil(s.length / a * I * 10) || 1, i = [];
            for (const w in s)
              w % t === 0 && i.push(s[w].name);
            const g = e.svg.axis().scale(P).tickValues(i).orient("bottom");
            L.append("g").attr("class", "x axis").attr("transform", "translate(0," + D + ")").call(g);
            const O = L.append("g"), j = [
              [
                A(f("approved and confirmed starts")),
                "var(--frepple-color-produced-confirmed, #113C5E)"
              ],
              [A(f("proposed starts")), "var(--frepple-color-produced, #2B95EC)"],
              [
                A(f("approved and confirmed ends")),
                "var(--frepple-color-consumed-confirmed, #7B5E08)"
              ],
              [A(f("proposed ends")), "var(--frepple-color-consumed, #F6BD0F)"],
              [A(f("approved and confirmed production")), "#0C3B00"],
              [
                A(f("proposed production")),
                "var(--frepple-color-inventory, #8BBA00)"
              ]
            ];
            let Q = 0;
            for (const w of m)
              O.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", j[w][1]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), O.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(j[w][0]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), Q++;
          }
        });
      }
      function rt(l, v) {
        kt(r, l, v, G);
      }
      function pt(l) {
        Ot(r, l, G);
      }
      function J(l) {
        Mt(r, l);
      }
      function Z(l) {
        Rt(r, l);
      }
      const ct = At();
      return { init: M, setMode: Z, crosses: W, mount: rt, update: pt, destroy: J, singleSize: ct };
    }
    return ht(St, b), (R, f) => (yt(), bt(mt(qt), {
      title: u.title,
      "post-title": u.postTitle,
      "help-url": u.helpUrl
    }, {
      toolicons: at((c) => [
        it(R.$slots, "toolicons", st(lt(c)))
      ]),
      "toolicons-extra": at((c) => [
        it(R.$slots, "toolicons-extra", st(lt(c)))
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
    const b = u, R = {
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
      t: x = (m) => m,
      kind: K = "purchase",
      mode: N = "table",
      d3: s = null,
      graph: r = null
    } = {}) {
      const m = R[K] || R.purchase;
      let p = [];
      const M = $t(N);
      let B = [], W = {};
      function G(h, e, d) {
        B = e || [], p = d || [], W = {};
        for (const q of B) W[q] = 0;
      }
      function rt(h) {
        let e = `${c}/data/input/${m.path}/?noautofilter`;
        return m.query.forEach((d, q) => {
          e += `&${d}=${H(h[m.idFields[q]])}`;
        }), e;
      }
      function pt(h, e, d) {
        let q = "";
        for (const T in B) {
          const o = B[T], n = e.colModel.startdate, _ = e.colModel.enddate;
          let a = null;
          switch (o) {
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
            q += S(h[o]) + "<br>";
            continue;
          }
          h[o] != 0 ? q += S(h[o]) + `&nbsp;<a href="${rt(d)}${a}"><span class="context cross fa fa-caret-right"></span></a><br>` : q += "0<br>";
        }
        return q;
      }
      function J(h, e = null) {
        e && (M.mountRoot = e);
        const d = e || M.mountRoot, q = s;
        if (!q) return;
        const T = r, o = window.jQuery;
        o("#curerror").html("");
        const n = { top: 0, right: 0, bottom: 0, left: 50 }, _ = Math.max(
          xt(d, "#grid_graph") - n.left - n.right,
          0
        ), a = 80 - n.top - n.bottom, D = [];
        let C = 0;
        for (const y in p)
          D.push(p[y].name), C = Math.max(p[y].name.length, C);
        const I = q.scale.ordinal().domain(D).rangeRoundBands([0, _], 0), P = I.rangeBand();
        M.currentMode === "graph" && T && T.header && T.header(n.left, I);
        const E = q.scale.linear().rangeRound([a, 0]);
        o(d || "#grid").find(".graph").each(function(y) {
          o(this).html("");
          const nt = q.select(this).append("svg").attr("class", "graphcell").attr("width", _ + n.left + n.right).attr("height", a + n.top + n.bottom).append("g").attr(
            "transform",
            "translate(" + n.left + "," + n.top + ")"
          );
          let U = 0;
          const Y = [];
          for (const $ in p) {
            const k = h.rows[y][p[$].name];
            Y.push({
              _row: h.rows[y],
              bucket: $,
              proposed_start: k[0],
              total_start: k[1],
              proposed_end: k[2],
              total_end: k[3],
              proposed_x: k[4],
              total_x: k[5]
            }), k[1] > U && 1 in W ? U = k[1] : k[0] > U && 0 in W && (U = k[0]), k[3] > U && 3 in W ? U = k[3] : k[2] > U && 2 in W && (U = k[2]), k[5] > U && 5 in W && (U = k[5]);
          }
          E.domain([0, U]);
          let L = 0;
          const F = [0, 1];
          if (0 in W || 1 in W ? L++ : F[1]--, (2 in W || 3 in W) && L++, nt.selectAll("g").data(Y).enter().append("g").attr(
            "transform",
            ($) => "translate(" + I(p[$.bucket].name) + ",0)"
          ).each(function($) {
            const k = q.select(this), V = $._row, t = p[$.bucket], i = `${rt(V)}&startdate__lt=${t.enddate}&startdate__gte=${t.startdate}`, g = `${rt(V)}&enddate__lt=${t.enddate}&enddate__gte=${t.startdate}`;
            let O = E(0);
            const j = (w, et, ut) => {
              const ot = k.append("rect").attr("width", P / L).attr("x", w * P / L).attr("y", O).attr("height", E(0) - O).style("fill", et);
              return ut && ot.on("click", ut), ot;
            }, Q = (w) => function() {
              q.select("#tooltip").style("display", "none"), window.location = w, q.event.stopPropagation();
            };
            if ($.total_start > $.proposed_start && 1 in W && (O = E($.total_start - $.proposed_start), j(
              F[0],
              "var(--frepple-color-produced-confirmed, #113C5E)",
              Q(i)
            )), $.proposed_start > 0 && (0 in W || 1 in W)) {
              const w = E($.total_start), et = O;
              O = w, j(
                F[0],
                "var(--frepple-color-produced, #2B95EC)",
                Q(i)
              ).attr("height", et - w);
            }
            if (O = E(0), $.total_end > $.proposed_end && 3 in W && (O = E($.total_end - $.proposed_end), j(
              F[1],
              "var(--frepple-color-consumed-confirmed, #7B5E08)",
              Q(g)
            )), $.proposed_end > 0 && (2 in W || 3 in W)) {
              const w = E($.total_end), et = O;
              O = w, j(
                F[1],
                "var(--frepple-color-consumed, #F6BD0F)",
                Q(g)
              ).attr("height", et - w);
            }
            k.append("rect").attr("height", a).attr("width", P).attr("fill-opacity", 0).on("click", Q(i)).on("mouseenter", function() {
              T && T.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + t.name + "</div><table><tr><td>" + A(x(m.labels[0])) + '</td><td style="text-align:center">' + S($.proposed_start) + "</td></tr><tr><td>" + A(x(m.labels[1])) + '</td><td style="text-align:center">' + S($.total_start) + "</td></tr><tr><td>" + A(x(m.labels[2])) + '</td><td style="text-align:center">' + S($.proposed_end) + "</td></tr><tr><td>" + A(x(m.labels[3])) + '</td><td style="text-align:center">' + S($.total_end) + "</td></tr><tr><td>" + A(x(m.labels[4])) + '</td><td style="text-align:center">' + S($.proposed_x) + "</td></tr><tr><td>" + A(x(m.labels[5])) + '</td><td style="text-align:center">' + S($.total_x) + "</td></tr></table>",
                q.event
              );
            }).on("mouseleave", () => T && T.hideTooltip(q.event)).on("mousemove", () => T && T.moveTooltip(q.event));
          }), 5 in W) {
            const $ = q.svg.line().x((k) => I(p[k.bucket].name) + P / 2).y((k) => E(k.total_x));
            nt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", $(Y));
          }
          const tt = q.svg.axis().scale(E).orient("left").tickFormat(q.format("s"));
          nt.append("g").attr("class", "miniaxis").call(T.miniAxis.bind(tt));
        });
      }
      function Z(h, e) {
        kt(M, h, e, J);
      }
      function ct(h) {
        Ot(M, h, J);
      }
      function l(h) {
        Mt(M, h);
      }
      function v(h) {
        Rt(M, h);
      }
      return { init: G, setMode: v, crosses: pt, mount: Z, update: ct, destroy: l };
    }
    return ht(
      St,
      (c) => f({ ...c, kind: b.kind })
    ), (c, x) => (yt(), bt(mt(qt), {
      title: u.title,
      "post-title": u.postTitle,
      "help-url": u.helpUrl
    }, {
      toolicons: at((K) => [
        it(c.$slots, "toolicons", st(lt(K)))
      ]),
      "toolicons-extra": at((K) => [
        it(c.$slots, "toolicons-extra", st(lt(K)))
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
    function b({
      prefix: R = "",
      t: f = (s) => s,
      dateStyleWithHours: c = !1,
      mode: x = "table",
      d3: K = null,
      graph: N = null
    } = {}) {
      let s = [], r = [], m = {};
      const p = $t(x);
      function M(l, v, h) {
        r = v || [], s = h || [], m = {};
        for (const e of r) m[e] = 0;
      }
      const B = () => c;
      function W(l, v, h) {
        let e = "";
        for (const d in r)
          switch (r[d]) {
            case 3:
              if (l[3] != 0) {
                const T = h.type, n = typeof T < "u" && String(T).includes("bucket") ? "&operationplan__startdate__gte=" : B() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
                e += S(l[3]) + `<a href="${R}/data/input/operationplanresource/resource/${H(h.resource)}/?noautofilter&operationplan__startdate__lt=` + v.colModel.enddate + n + v.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
              } else e += "0<br>";
              break;
            case 4:
              l[4] > 95 ? e += '<span style="color:red; font-weight:bold">' + l[4] + "%</span><br>" : e += l[4] + "%<br>";
              break;
            default:
              e += S(l[r[d]]) + "<br>";
          }
        return e;
      }
      function G(l, v = null) {
        v && (p.mountRoot = v);
        const h = v || p.mountRoot, e = K;
        if (!e) return;
        const d = N, q = window.jQuery;
        q("#curerror").html("");
        const T = Dt(h), o = !!T, n = o ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, _ = o ? Ft(T, "#graph", "#graph") : { width: xt(h, "#grid_graph"), height: 80 }, a = Math.max(_.width - n.left - n.right, 0), D = _.height - n.top - n.bottom, C = [];
        let I = 0;
        for (const U in s)
          C.push(s[U].name), I = Math.max(s[U].name.length, I);
        const P = e.scale.ordinal().domain(C).rangeRoundBands([0, a], 0), E = P.rangeBand();
        !o && p.currentMode === "graph" && d && d.header && d.header(n.left, P);
        const y = e.scale.linear().rangeRound([D, 0]);
        Pt({ hostEl: h, singleEl: T, single: o }).forEach((U, Y) => {
          q(U).html("");
          const L = e.select(U).append("svg").attr("class", "graphcell").attr("width", a + n.left + n.right).attr("height", D + n.top + n.bottom).append("g").attr("transform", "translate(" + n.left + "," + n.top + ")");
          let F = 0;
          const tt = [], $ = [];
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
            }), 1 in m ? (t[0] + t[1] > F && (F = t[0] + t[1]), t[1] + t[2] + t[3] > F && (F = t[1] + t[2] + t[3])) : (t[0] > F && (F = t[0]), t[2] + t[3] > F && (F = t[2] + t[3]));
          }
          if (y.domain([0, F]), L.selectAll("g").data(tt).enter().append("g").attr(
            "transform",
            (V) => "translate(" + P(s[V.bucket].name) + ",0)"
          ).each(function(V) {
            const t = e.select(this);
            let i = 0, g = 0, O = V.load, j = V.available - V.setup - O, Q = 0;
            if (j < 0 && (Q = -j, j = 0, O = V.available - V.setup), V.unavailable > 0 && 1 in m && (i = g + V.unavailable, t.append("rect").attr("width", E).attr("y", y(i)).attr("height", y(g) - y(i)).style(
              "fill",
              "var(--frepple-color-capacity-unavailable, #F6BD0F)"
            ), g = i), V.setup > 0 && 2 in m && (i = g + V.setup, t.append("rect").attr("width", E).attr("y", y(i)).attr("height", y(g) - y(i)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), g = i), V.load_confirmed > 0 && 5 in m && (i = g + V.load_confirmed, t.append("rect").attr("width", E).attr("y", y(i)).attr("height", y(g) - y(i)).style(
              "fill",
              "var(--frepple-color-capacity-confirmed, #113C5E)"
            ), g = i), O > 0 && 3 in m && (i = g + O, 5 in m && (i -= V.load_confirmed), t.append("rect").attr("width", E).attr("y", y(i)).attr("height", y(g) - y(i)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), g = i), Q > 0 && (i = g + Q, t.append("rect").attr("width", E).attr("y", y(i)).attr("height", y(g) - y(i)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in m) {
              const w = 1 in m ? V.available + V.unavailable : V.available;
              $.push([P(s[V.bucket].name), y(w)]), $.push([P(s[V.bucket].name) + E, y(w)]);
            }
            t.append("rect").attr("height", D).attr("width", E).attr("fill-opacity", 0).on("click", function(w) {
              if (e.event.defaultPrevented || w.load + w.setup == 0) return;
              e.select("#tooltip").style("display", "none");
              const et = w.type, ut = typeof et < "u" && String(et).includes("bucket");
              window.location = `${R}/data/input/operationplanresource/resource/${H(w.resource)}/?noautofilter&operationplan__startdate__lt=${s[w.bucket].enddate}` + (ut ? "&operationplan__startdate__gte=" : B() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + s[w.bucket].startdate, e.event.stopPropagation();
            }).on("mouseenter", function(w) {
              d && d.showTooltip && d.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + s[w.bucket].name + "&nbsp;" + w.perc + "%</div><table><tr><td>" + A(f("available")) + '</td><td style="text-align:center">' + S(w.available) + "</td></tr><tr><td>" + A(f("unavailable")) + '</td><td style="text-align:center">' + S(w.unavailable) + "</td></tr><tr><td>" + A(f("setup")) + '</td><td style="text-align:center">' + S(w.setup) + "</td></tr><tr><td>" + A(f("load")) + '</td><td style="text-align:center">' + S(w.load) + "</td></tr><tr><td>" + A(f("load confirmed")) + '</td><td style="text-align:center">' + S(w.load_confirmed) + "</td></tr></table>",
                e.event
              );
            }).on("mouseleave", () => d && d.hideTooltip(e.event)).on("mousemove", () => d && d.moveTooltip(e.event));
          }), 0 in m) {
            const V = e.svg.line().x((t) => t[0]).y((t) => t[1]);
            L.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", V($));
          }
          const k = e.svg.axis().scale(y).orient("left").tickFormat(e.format("s"));
          if (!o)
            d && d.miniAxis && L.append("g").attr("class", "miniaxis").call(d.miniAxis.bind(k));
          else {
            L.append("g").attr("class", "y axis").call(k);
            const V = Math.ceil(s.length / a * I * 10) || 1, t = [];
            for (const Q in s)
              Q % V === 0 && t.push(s[Q].name);
            const i = e.svg.axis().scale(P).tickValues(t).orient("bottom");
            L.append("g").attr("class", "x axis").attr("transform", "translate(0," + D + ")").call(i);
            const g = L.append("g"), O = [
              [
                A(f("available")),
                "var(--frepple-color-capacity-available, #8BBA00)",
                0
              ],
              [
                A(f("unavailable")),
                "var(--frepple-color-capacity-unavailable, #F6BD0F)",
                1
              ],
              [A(f("setup")), "var(--frepple-color-capacity-setup, #2B95EC)", 2],
              [A(f("load")), "var(--frepple-color-capacity-load, #AFD8F8)", 3],
              [
                A(f("load confirmed")),
                "var(--frepple-color-capacity-confirmed, #113C5E)",
                4
              ],
              [
                A(f("overload")),
                "var(--frepple-color-capacity-overload, #FF0000)",
                -2
              ]
            ];
            let j = 0;
            for (const Q of O)
              Q[2] !== -1 && (Q[2] >= 0 && !(Q[2] in m) || (g.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", Q[1]).attr("transform", "translate(0," + (j * 20 + 10) + ")"), g.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(Q[0]).attr("transform", "translate(0," + (j * 20 + 10) + ")"), j += 1));
          }
        });
      }
      function rt(l, v) {
        kt(p, l, v, G);
      }
      function pt(l) {
        Ot(p, l, G);
      }
      function J(l) {
        Mt(p, l);
      }
      function Z(l) {
        Rt(p, l);
      }
      const ct = At();
      return { init: M, setMode: Z, crosses: W, mount: rt, update: pt, destroy: J, singleSize: ct };
    }
    return ht(St, b), (R, f) => (yt(), bt(mt(qt), {
      title: u.title,
      "post-title": u.postTitle,
      "help-url": u.helpUrl
    }, {
      toolicons: at((c) => [
        it(R.$slots, "toolicons", st(lt(c)))
      ]),
      "toolicons-extra": at((c) => [
        it(R.$slots, "toolicons-extra", st(lt(c)))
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
    function b({ prefix: R = "" } = {}) {
      function f(c, x, K) {
        let N;
        if (K.entity === "material") N = "input/buffer";
        else if (K.entity === "capacity") N = "input/resource";
        else if (K.entity === "forecast") {
          const s = K.owner.substring(0, K.owner.lastIndexOf(" - "));
          return zt(c) + '<a href="' + R + "/detail/forecast/forecast/" + Qt(s) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
        } else K.entity === "demand" ? N = "input/demand" : N = "input/operation";
        return zt(c) + '<a href="' + R + "/detail/" + N + "/" + Qt(c) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
      }
      return { globals: { probfmt: f } };
    }
    return ht(Vt, b), (R, f) => (yt(), bt(mt(Nt), {
      title: u.title,
      "post-title": u.postTitle,
      "help-url": u.helpUrl
    }, {
      save_undo_buttons: at((c) => [
        it(R.$slots, "save_undo_buttons", st(lt(c)))
      ]),
      toolicons: at((c) => [
        it(R.$slots, "toolicons", st(lt(c)))
      ]),
      "toolicons-extra": at((c) => [
        it(R.$slots, "toolicons-extra", st(lt(c)))
      ]),
      after_table: at((c) => [
        it(R.$slots, "after_table", st(lt(c)))
      ]),
      "empty-message": at((c) => [
        it(R.$slots, "empty-message", st(lt(c)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
};
function Zt({ prefix: u = "", t: b = (R) => R } = {}) {
  function R(N) {
    let s = parseInt(N.color);
    if (N.inventory_item || N.leadtime) {
      if (!isNaN(s))
        return s >= 100 && s < 999999 ? "#008000" : s === 0 ? "#f00" : s === 999999 ? "white" : (s = Math.round(s / 100 * 255), "rgb(255," + s + ",0)");
    } else {
      const r = Math.round(parseInt(N.delay) / 8640) / 10;
      if (parseInt(N.criticality) === 999) return "#f00";
      if (r < 0 || r === 0) return "#008000";
      if (r > 0)
        return s > 100 || s < 0 ? "#f00" : "rgb(255," + Math.round(s / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function f(N) {
    return typeof N == "string" || N instanceof String ? N.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : N;
  }
  function c(N, s, r) {
    const m = window.gantt, p = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, M = window.jQuery("#jqgh_grid_operationplans").width() || 1, B = M / 1e4, W = 1e4 / M * 0.5, G = [], rt = (r.operationplans || []).slice().sort((J, Z) => {
      const ct = Number(J.start_ts ?? J.startdate ?? J.x ?? 0), l = Number(Z.start_ts ?? Z.startdate ?? Z.x ?? 0);
      if (ct !== l) return ct - l;
      const v = Number(J.end_ts ?? J.enddate ?? (J.x ?? 0) + (J.w ?? 0)), h = Number(Z.end_ts ?? Z.enddate ?? (Z.x ?? 0) + (Z.w ?? 0));
      if (v !== h) return v - h;
      const e = Number(J.x) || 0, d = Number(Z.x) || 0;
      if (e !== d) return e - d;
      const q = Number(J.w) || 0, T = Number(Z.w) || 0;
      return q !== T ? q - T : String(J.reference || "").localeCompare(String(Z.reference || ""));
    }), pt = [];
    for (const J of rt) {
      const Z = Number(J.x) || 0, ct = Math.max(Number(J.w) || 0, 1), l = Z + ct;
      let v = 0;
      for (; v < G.length; ++v)
        if (Z >= G[v] - W) {
          G[v] = l;
          break;
        }
      v >= G.length && G.push(l);
      const h = p[J.type] || "";
      let d = `<a href="${h ? `${u}/data/input/${h}/?reference=${encodeURIComponent(String(J.reference || ""))}` : "#"}"><rect class="opplan" x="${Z}" y="${-v * m.rowsize}" fill="${R(J)}" width="${ct}" height="${m.rowsize - 3}"`;
      J.status === "proposed" && (d += ' fill-opacity="0.5"');
      for (const [q, T] of Object.entries(J))
        T != null && (q === "w" || q === "x" || (d += ` data-${q}="${f(String(T))}"`));
      d += "/></a>", pt.push(d);
    }
    return pt.push(
      `<line x1="${r.due}" y1="${m.rowsize}" x2="${r.due}" y2="-${G.length * m.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), pt.push(
      `<line x1="${r.current}" y1="${m.rowsize}" x2="${r.current}" y2="-${G.length * m.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${m.rowsize * G.length + 3}px"><g class="transformer" transform="scale(${B},1) translate(0, ${(G.length - 1) * m.rowsize + 3})" title="${G.length}">` + pt.join(`
`) + "</g></svg>";
  }
  function x(N) {
    if (N === void 0 || N === "") return "";
    let s = "";
    for (const r in N)
      s += N[r] + `<a href="${u}/detail/input/resource/` + window.admin_escape(N[r]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return s;
  }
  function K() {
    const N = this, s = (G) => window.jQuery(N).attr("data-" + G), r = window.gettext || ((G) => G);
    let m = "", p = Math.round(parseFloat(parseInt(s("delay"))) / 8640) / 10;
    p < 0.1 ? p = "" + -p + " days early" : p > 0.1 ? p = "" + p + " days late" : p = "on time", s("description") && (m += r("description") + ": " + s("description") + "<br>"), s("batch") && (m += r("batch") + ": " + s("batch") + "<br>");
    const M = s("type"), B = (G) => window.grid ? window.grid.formatNumber(G) : G, W = (G) => r(G) + "<br>" + (s("operation") ? s("operation") + "<br>" : "") + r("reference") + ": " + s("reference") + "<br>" + m + r("start") + ": " + s("startdate") + "<br>" + r("end") + ": " + s("enddate") + "<br>" + r("quantity") + ": " + B(parseFloat(s("quantity"))) + "<br>" + (s("required_quantity") != null ? r("required quantity") + ": " + B(parseFloat(s("required_quantity"))) + "<br>" : "") + r("criticality") + ": " + s("criticality") + "<br>" + r("delay") + ": " + p + "<br>" + r("status") + ": " + r(s("status")) + "<br>";
    return M === "MO" ? W("manufacturing order") : M === "WO" ? W("work order") : M === "PO" ? W("purchase order").replace(
      "<br>",
      " " + s("item") + " @ " + s("location") + "<br>" + (s("supplier") ? r("supplier") + ": " + s("supplier") + "<br>" : "")
    ) : M === "DO" ? W("distribution order").replace(
      "<br>",
      " " + s("item") + " @ " + s("location") + "<br>" + (s("origin") ? r("origin") + ": " + s("origin") + "<br>" : "")
    ) : M === "STCK" ? r("inventory") + "<br>" + s("item") + " @ " + s("location") + "<br>" + r("quantity") + ": " + B(parseFloat(s("quantity"))) + "<br>" : M === "DLVR" ? r("customer delivery") + "<br>" + m + s("item") + " @ " + s("location") + "<br>" + r("demand") + ": " + s("demand") + "<br>" + r("start") + ": " + s("startdate") + "<br>" + r("end") + ": " + s("enddate") + "<br>" + r("quantity") + ": " + B(parseFloat(s("quantity"))) + "<br>" + r("criticality") + ": " + s("criticality") + "<br>" + r("delay") + ": " + p + "<br>" + r("status") + ": " + r(s("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: {
      ganttcell: c,
      reslistfmt: x,
      buildcolor: R,
      escapeAttribute: f,
      buildtooltip: K
    },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(N) {
      if (window.jQuery("#curerror").html(""), N.rows && N.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(b("This demand has not been planned"))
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
const te = {
  __name: "PeggingReportView",
  setup(u) {
    return ht(Wt, Zt), (b, R) => (yt(), bt(mt(Nt), {
      "post-title": mt(ft)("plan"),
      "help-url": "user-interface/plan-analysis/demand-gantt-report.html"
    }, {
      save_undo_buttons: at((f) => [
        it(b.$slots, "save_undo_buttons", st(lt(f)))
      ]),
      toolicons: at((f) => [
        it(b.$slots, "toolicons", st(lt(f)))
      ]),
      "toolicons-extra": at((f) => [
        it(b.$slots, "toolicons-extra", st(lt(f)))
      ]),
      after_table: at((f) => [
        it(b.$slots, "after_table", st(lt(f)))
      ]),
      _: 3
    }, 8, ["post-title"]));
  }
}, vt = (u, b = "output") => (R, f, c, x, K) => ({
  path: R,
  name: f,
  component: u,
  ...x !== void 0 ? { props: x } : {},
  meta: { app: b, reportKey: c, ...K || {} }
}), Ct = vt(Lt), ee = vt(Kt), It = vt(Ht), Et = vt(Jt), jt = vt(Xt), wt = vt(Yt), oe = vt(te), re = [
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
  Et(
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
  Et(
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
  jt(
    "/resource/",
    "output-resource",
    "freppledb.output.views.resource.OverviewReport",
    {
      title: ft("Resource report"),
      helpUrl: "user-interface/plan-analysis/resource-report.html"
    }
  ),
  jt(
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
