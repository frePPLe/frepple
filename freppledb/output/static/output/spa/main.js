import { provide as mt, openBlock as gt, createBlock as ht, unref as bt, withCtx as st, renderSlot as ct, normalizeProps as dt, guardReactiveProps as lt } from "vue";
import { PivotRendererKey as Pt, PivotReportView as qt, FormatterCreatorKey as Vt, GridReportView as Nt, TreeCreatorKey as Wt } from "@spa";
function Bt(y) {
  if (y)
    try {
      if (typeof y.matches == "function" && y.matches("#graph,[data-d3-single]"))
        return y;
      if (typeof y.querySelector == "function") {
        const h = y.querySelector("#graph,[data-d3-single]");
        if (h) return h;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function Tt() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function Ft(y, h, k) {
  const u = Tt();
  let d = 0, v = 0;
  if (y && (d = y.clientWidth || 0, v = y.clientHeight || 0), (!d || !v) && u)
    try {
      !d && h && (d = u(h).width() || 0), !v && k && (v = u(k).height() || 0);
    } catch {
    }
  return { width: d, height: v };
}
function vt(y, h) {
  if (y && typeof y.querySelector == "function") {
    const u = y.querySelector(h);
    if (u && u.clientWidth) return u.clientWidth;
    if (y.clientWidth) return y.clientWidth;
  }
  const k = Tt();
  if (k)
    try {
      const u = k(h).width();
      if (u) return u;
    } catch {
    }
  return 0;
}
function Dt({ hostEl: y, singleEl: h, single: k }) {
  if (k) return h ? [h] : [];
  const u = Tt(), d = y || (typeof document < "u" ? document : null);
  if (u && d)
    try {
      if (d === document) return u("#grid").find(".graph").toArray();
      const v = u(d).find(".graph").toArray();
      if (v.length) return v;
    } catch {
    }
  return d && typeof d.querySelectorAll == "function" ? Array.from(d.querySelectorAll(".graph")) : [];
}
function Gt(y) {
  const h = y || (typeof document < "u" ? document : null);
  if (!(!h || typeof h.querySelectorAll != "function"))
    try {
      h.querySelectorAll("svg").forEach((k) => k.remove());
    } catch {
    }
}
const q = (y) => y && y.charAt(0).toUpperCase() + y.slice(1), P = (y, h) => window.grid.formatNumber(y, h), G = (y) => window.admin_escape(y);
function xt(y = "table") {
  return { mountRoot: null, currentMode: y || "table" };
}
function $t(y, h, k, u) {
  y.mountRoot = h || null, k && u(k, h);
}
function kt(y, h, k) {
  h && k(h, y.mountRoot);
}
function Ot(y, h) {
  try {
    Gt(h || y.mountRoot);
  } catch {
  }
  y.mountRoot = null;
}
function Mt(y, h) {
  y.currentMode = h || "table";
}
function _t(y) {
  return `&nbsp;<a href="${y}"><span class="context cross fa fa-caret-right"></span></a>`;
}
function At({
  high: y = 800,
  low: h = 550,
  tall: k = 360,
  short: u = 450
} = {}) {
  return function() {
    if (typeof window > "u" || !window.jQuery) return null;
    const v = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 60,
      height: v > y || v < h ? k : v - u
    };
  };
}
const Lt = {
  __name: "BufferReportView",
  setup(y) {
    const h = {
      inventory: "var(--frepple-color-inventory, #8BBA00)",
      safetystock: "var(--frepple-color-safetystock, #FF0000)",
      consumed: "var(--frepple-color-consumed, #F6BD0F)",
      consumedConfirmed: "var(--frepple-color-consumed-confirmed, #7B5E08)",
      produced: "var(--frepple-color-produced, #2B95EC)",
      producedConfirmed: "var(--frepple-color-produced-confirmed, #113C5E)",
      backlog: "var(--frepple-color-backlog, #000000)"
    };
    function k({
      prefix: u = "",
      t: d = (s) => s,
      mode: v = "table",
      d3: X = null,
      graph: V = null
    } = {}) {
      const s = {}, o = {};
      let f = [];
      const p = xt(v);
      let R = [], j = [];
      function L(e, r, _) {
        R = e || [], j = r || [], f = _ || [];
        for (const a in s) delete s[a];
        for (const a in o) delete o[a];
        for (let a = 0; a < R.length; a++)
          s[a] = R[a].key, o[R[a].key] = a;
      }
      function U(e, r, _) {
        return `${u}/data/input/operationplanmaterial/buffer/${G(e.buffer)}/?flowdate__gte=${r.colModel.startdate}&flowdate__lt=${r.colModel.enddate}` + (_ ? `&${_}` : "") + "&noautofilter";
      }
      function nt(e) {
        return e.batch === void 0 || e.batch === "" ? "" : "&batch=" + G(e.batch);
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
      function H(e, r, _) {
        if (e === "consumedSO" || e === "consumedFcst") {
          const a = e === "consumedSO";
          return `${u}/data/input/deliveryorder/consumed/${G(r.item)}/${G(r.location)}/${_.colModel.startdate}/${_.colModel.enddate}/?noautofilter${nt(r)}&orders=${a ? "True" : "False"}`;
        }
        if (e.startsWith("work_in_progress_mo")) {
          let a = "";
          return e === "work_in_progress_mo_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed&noautofilter" : e === "work_in_progress_mo_proposed" && (a = "&operationplan__status=proposed&noautofilter"), `${u}/data/input/manufacturingorder/operationplanmaterial/${G(r.item)}/${G(r.location)}/${_.colModel.enddate}/?noautofilter${nt(r)}${a}`;
        }
        if (e.startsWith("on_order_po") || e === "proposed_ordering") {
          if (e === "proposed_ordering")
            return `${u}/data/input/purchaseorder/?noautofilter&item=${G(r.item)}&location=${G(r.location)}&startdate__lt=${_.colModel.enddate}&startdate__gte=${_.colModel.startdate}&status=proposed${nt(r)}`;
          let a = "";
          return e === "on_order_po_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed" : e === "on_order_po_proposed" && (a = "&operationplan__status=proposed"), `${u}/data/input/purchaseorder/operationplanmaterial/${G(r.item)}/${G(r.location)}/${_.colModel.enddate}/?noautofilter${nt(r)}${a}`;
        }
        if (e.startsWith("in_transit_do")) {
          let a = "";
          return e === "in_transit_do_confirmed" ? a = "&operationplan__status__in=confirmed,approved,completed" : e === "in_transit_do_proposed" && (a = "&operationplan__status=proposed"), `${u}/data/input/distributionorder/operationplanmaterial/${G(r.item)}/${G(r.location)}/${_.colModel.enddate}/?noautofilter${nt(r)}${a}`;
        }
        if (e === "open_orders" || e === "total_demand") {
          const a = e === "open_orders" ? "due__" : "demand__due__", B = _.colModel.startdate;
          return `${u}/data/input/demand/?noautofilter&item=${G(r.item)}&location=${G(r.location)}&${a}gte=${B}&${a}${_.colModel.enddate ? "lt" : "lte"}=${_.colModel.enddate}${nt(r)}`;
        }
        if (e === "net_forecast")
          return `${u}/forecast/?noautofilter&item=${G(r.item)}&location=${G(r.location)}`;
        if (e === "order_backlog" || e === "forecast_backlog" || e === "total_backlog") {
          const a = e === "forecast_backlog" ? "orders=False&" : "";
          return `${u}/data/input/deliveryorder/?noautofilter&item=${G(r.item)}&location=${G(r.location)}&${a}duedate__lt=${_.colModel.enddate}&enddate__gte=${_.colModel.enddate}${nt(r)}`;
        }
        return pt[e] ? U(r, _, pt[e]) : null;
      }
      function Y(e, r, _) {
        const a = e[o.startoh], B = e[o.safetystock];
        let S;
        a < 0 && !r.colModel.history ? S = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">' : a >= B || B === 0 || r.colModel.history ? S = "<div>" : S = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' + Math.round(a / B * 165) + ",0,0.2) 40%, rgba(255," + Math.round(a / B * 165) + ',0,0.2) 60%, white 100%)">';
        for (const E in j) {
          const D = s[j[E]];
          switch (D) {
            case "startohdoc":
              r.colModel.history || (S += e[j[E]]), S += "<br>";
              break;
            case "startoh":
              e[j[E]] !== null && (a < 0 || !(a >= B || B === 0) ? S += '<span style="color: red; font-weight: bold">' + P(e[j[E]]) + "</span>" : S += P(e[j[E]])), S += "<br>";
              break;
            case "safetystock":
              e[j[E]] !== null && (S += P(e[j[E]])), S += "<br>";
              break;
            case "color":
              r.colModel.history ? S += "<br>" : e[o.color] !== 0 ? S += P(
                _.is_ip_buffer === "True" ? e[o.color] : Math.abs(e[o.color])
              ) + (_.is_ip_buffer === "True" ? " %" : " days " + (e[o.color] < 0 ? "early" : "late")) + "<br>" : S += "0" + (_.is_ip_buffer === "True" ? " %" : "") + "<br>";
              break;
            default: {
              const I = R[j[E]];
              if (r.colModel.history) {
                S += "<br>";
                break;
              }
              if (I && I.hidden) {
                S += "<br>";
                break;
              }
              const g = e[o[D]];
              if (g !== 0 && g !== null && g !== void 0) {
                const rt = H(D, _, r);
                S += P(g) + (rt ? _t(rt) : "") + "<br>";
              } else S += "0<br>";
            }
          }
        }
        return S += "</div>", S;
      }
      function at(e, r = null) {
        r && (p.mountRoot = r);
        const _ = r || p.mountRoot, a = X;
        if (!a) return;
        const B = V;
        window.jQuery("#curerror").html("");
        const S = Bt(_), E = !!S, D = E ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, I = E ? S : null, g = E ? Ft(S, "#graph", "#graph") : { width: vt(_, "#grid_graph"), height: 80 }, rt = Math.max(g.width - D.left - D.right, 0), T = g.height - D.top - D.bottom, Z = /* @__PURE__ */ new Set();
        for (const t of j) Z.add(R[t].key);
        const K = [];
        let F = 0;
        for (const t in f)
          K.push(f[t].name), F = Math.max(f[t].name.length, F);
        const tt = a.scale.ordinal().domain(K).rangeRoundBands([0, rt], 0), $ = tt.rangeBand();
        !E && p.currentMode === "graph" && B && B.header && B.header(D.left, tt);
        const O = a.scale.linear().rangeRound([T, 0]);
        (E ? [I] : Dt({ hostEl: _, singleEl: S, single: E })).forEach((t, i) => {
          window.jQuery(t).html("");
          const m = a.select(t).append("svg").attr("class", "graphcell").attr("width", rt + D.left + D.right).attr("height", T + D.top + D.bottom).append("g").attr("transform", "translate(" + D.left + "," + D.top + ")");
          let M = 0, N = 0;
          const Q = [];
          for (const ot in f) {
            const z = e.rows[i][f[ot].name];
            Q.push({
              buffer: e.rows[i].buffer,
              bucket: ot,
              startinv: z[o.startoh],
              startohdoc: z[o.startohdoc],
              safetystock: z[o.safetystock],
              consumed: z[o.consumed],
              consumed_proposed: z[o.consumed_proposed],
              consumed_confirmed: z[o.consumed_confirmed],
              consumedMO: z[o.consumedMO],
              consumedDO: z[o.consumedDO],
              consumedMO_confirmed: z[o.consumedMO_confirmed],
              consumedMO_proposed: z[o.consumedMO_proposed],
              consumedDO_confirmed: z[o.consumedDO_confirmed],
              consumedDO_proposed: z[o.consumedDO_proposed],
              consumedSO: z[o.consumedSO],
              consumedFcst: z[o.consumedFcst],
              produced: z[o.produced],
              produced_confirmed: z[o.produced_confirmed],
              produced_proposed: z[o.produced_proposed],
              producedMO: z[o.producedMO],
              producedDO: z[o.producedDO],
              producedPO: z[o.producedPO],
              producedMO_proposed: z[o.producedMO_proposed],
              producedDO_proposed: z[o.producedDO_proposed],
              producedPO_proposed: z[o.producedPO_proposed],
              producedMO_confirmed: z[o.producedMO_confirmed],
              producedDO_confirmed: z[o.producedDO_confirmed],
              producedPO_confirmed: z[o.producedPO_confirmed],
              endinv: z[o.endoh],
              total_in_progress: z[o.total_in_progress],
              work_in_progress_mo: z[o.work_in_progress_mo],
              on_order_po: z[o.on_order_po],
              in_transit_do: z[o.in_transit_do],
              total_demand: z[o.total_demand],
              total_backlog: z[o.total_backlog],
              reasons: z[o.reasons]
            });
            for (const J of j) {
              const it = s[J];
              if (it === "startoh" || it === "safetystock" || it === "consumed" || it === "produced" || it === "endoh" || it === "total_backlog") {
                const ft = z[J];
                ft < N && (N = ft), ft > M && (M = ft);
              }
            }
          }
          O.domain([N, M]);
          const w = O(0);
          let et;
          m.selectAll("g").data(Q).enter().append("g").attr(
            "transform",
            (ot) => "translate(" + tt(f[ot.bucket].name) + ",0)"
          ).each(function(ot) {
            const z = a.select(this);
            if (ot.produced > 0 && Z.has("produced")) {
              et = O(ot.produced);
              const J = O(ot.produced_confirmed);
              ot.produced_confirmed > 0 && z.append("rect").attr("width", $ / 2).attr("height", w - J).attr("x", $ / 2).attr("y", J).style("fill", h.producedConfirmed), ot.produced_proposed > 0 && z.append("rect").attr("width", $ / 2).attr("height", J - et).attr("x", $ / 2).attr("y", et).style("fill", h.produced);
            }
            if (ot.consumed > 0 && Z.has("consumed")) {
              et = O(ot.consumed);
              const J = O(ot.consumed_confirmed);
              ot.consumed_confirmed > 0 && z.append("rect").attr("width", $ / 2).attr("height", w - J).attr("y", J).style("fill", h.consumedConfirmed), ot.consumed_proposed > 0 && z.append("rect").attr("width", $ / 2).attr("height", J - et).attr("y", et).style("fill", h.consumed);
            }
            z.append("rect").attr("height", T).attr("width", $).attr(
              "fill-opacity",
              (J) => J.startinv >= 0 && (J.startinv >= J.safetystock || J.safetystock === 0) ? 0 : 0.2
            ).attr("fill", (J) => J.startinv < 0 ? "url(#gradient_0)" : J.startinv >= J.safetystock || J.safetystock === 0 ? null : "url(#gradient_undefined)").on("click", function(J) {
              a.event.defaultPrevented || J.produced === 0 && J.consumed === 0 || (window.location = `${u}/data/input/operationplanmaterial/buffer/${G(J.buffer)}/?noautofilter&flowdate__gte=${f[J.bucket].startdate}&flowdate__lt=${f[J.bucket].enddate}`, a.event.stopPropagation());
            }).on("mouseenter", function(J) {
              const it = b(J, f[J.bucket]);
              B && B.showTooltip && B.showTooltip(it);
            }).on("mouseleave", () => B && B.hideTooltip()).on("mousemove", () => B && B.moveTooltip());
          }), c(
            m,
            Q,
            Z,
            "total_backlog",
            "total_backlog",
            h.backlog,
            tt,
            O,
            $
          ), c(
            m,
            Q,
            Z,
            "safetystock",
            "safetystock",
            h.safetystock,
            tt,
            O,
            $
          ), Z.has("startoh") ? c(
            m,
            Q,
            Z,
            "startoh",
            "startinv",
            h.inventory,
            tt,
            O,
            $
          ) : Z.has("endoh") && c(
            m,
            Q,
            Z,
            "endoh",
            "endinv",
            h.inventory,
            tt,
            O,
            $
          );
          const ut = a.svg.axis().scale(O).orient("left").tickFormat(a.format("s"));
          if (!E && B && B.miniAxis)
            m.append("g").attr("class", "miniaxis").call(B.miniAxis.bind(ut));
          else {
            m.append("g").attr("class", "y axis").call(ut), N < 0 && M > 0 && m.append("line").attr("x1", 0).attr("x2", rt).attr("y1", O(0)).attr("y2", O(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
            const ot = Math.ceil(f.length / rt * F * 10) || 1, z = [];
            for (const Rt in f)
              Rt % ot === 0 && z.push(f[Rt].name);
            const J = a.svg.axis().scale(tt).tickValues(z).orient("bottom");
            m.append("g").attr("class", "x axis").attr("transform", "translate(0," + T + ")").call(J);
            const it = [];
            j.includes(parseInt(o.startoh)) ? it.push([d("start inventory"), h.inventory]) : j.includes(parseInt(o.endoh)) && it.push([d("end inventory"), h.inventory]), j.includes(parseInt(o.safetystock)) && it.push([d("safety stock"), h.safetystock]), it.push([d("consumed"), h.consumed]), it.push([d("consumed confirmed"), h.consumedConfirmed]), it.push([d("produced"), h.produced]), it.push([d("produced confirmed"), h.producedConfirmed]), j.includes(parseInt(o.total_backlog)) && it.push([d("total backlog"), h.backlog]);
            const ft = m.append("g");
            let St = 0;
            for (const Rt of it)
              ft.append("rect").attr("x", rt + 82).attr("width", 18).attr("height", 18).style("fill", Rt[1]).attr("transform", "translate(0," + (St * 20 + 10) + ")"), ft.append("text").attr("x", rt + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(Rt[0]).attr("transform", "translate(0," + (St * 20 + 10) + ")"), ++St;
          }
        });
      }
      function c(e, r, _, a, B, S, E, D, I) {
        if (!_.has(a)) return;
        const g = X;
        if (!g) return;
        const rt = g.svg.line().x((T) => E(f[T.bucket].name) + I / 2).y((T) => D(T[B]));
        e.append("svg:path").attr("class", "graphline").attr("stroke", S).attr("d", rt(r));
      }
      function b(e, r) {
        const _ = P;
        if (r.history)
          return '<div style="text-align:center; font-style:italic">' + d("Archived") + " " + r.name + "</div><table><tr><td>" + d("start inventory") + '</td><td class="text-end">' + _(e.startinv) + "</td></tr><tr><td>" + d("safety stock") + '</td><td class="text-end">' + _(e.safetystock) + "</td></tr></table>";
        let a = '<div style="text-align:center; font-weight:bold">' + r.name + "</div><table><tr><td>" + d("start inventory days of cover") + '</td><td class="text-end">' + e.startohdoc + " " + d("days") + "</td></tr><tr><td>" + d("start inventory") + '</td><td class="text-end">' + _(e.startinv);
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
        for (const [S, E, D] of B)
          E && (a += `</td></tr><tr><td>${d(S)}</td><td class="text-end">${D} ${_(E)}`);
        if (a += "</td></tr><tr><td>" + d("end inventory") + '</td><td class="text-end">= ' + _(e.startinv + e.produced - e.consumed), e.safetystock && (a += "</td></tr><tr><td>" + d("safety stock") + '</td><td class="text-end">' + _(e.safetystock)), e.total_in_progress && (a += "</td></tr><tr><td>" + d("total in progress") + '</td><td class="text-end">' + _(e.total_in_progress)), e.work_in_progress_mo && (a += "</td></tr><tr><td>" + d("work in progress MO") + '</td><td class="text-end">' + _(e.work_in_progress_mo)), e.on_order_po && (a += "</td></tr><tr><td>" + d("on order PO") + '</td><td class="text-end">' + _(e.on_order_po)), e.in_transit_do && (a += "</td></tr><tr><td>" + d("in transit DO") + '</td><td class="text-end">' + _(e.in_transit_do)), e.total_demand && (a += "</td></tr><tr><td>" + d("total demand") + '</td><td class="text-end">' + _(e.total_demand)), e.total_backlog && (a += "</td></tr><tr><td>" + d("total backlog") + '</td><td class="text-end">' + _(e.total_backlog)), a += "</td></tr></table>", e.reasons) {
          a += '<div style="text-align:center; font-weight:bold">' + d("constraints") + '</div><table style="white-space:nowrap">';
          for (const S of e.reasons)
            a += "<tr><td>" + S[0] + "</td><td>" + S[1] + "</td></tr>";
          a += "</table>";
        }
        return a;
      }
      function x(e, r) {
        $t(p, e, r, at);
      }
      function n(e) {
        kt(p, e, at);
      }
      function l(e) {
        Ot(p, e);
      }
      function C(e) {
        Mt(p, e);
      }
      function A(e) {
        if (typeof window > "u" || !window.jQuery) return null;
        const r = window.jQuery;
        let a = r(window).height() - r(e).offset().top - j.length * 21 - 145;
        return a > 350 ? a = 350 : a < 200 && (a = 200), { width: r(window).width() - 60, height: a };
      }
      return {
        init: L,
        setMode: C,
        crosses: Y,
        mount: x,
        update: n,
        destroy: l,
        singleSize: A,
        id_by_field: o,
        field_by_id: s
      };
    }
    return mt(Pt, k), (u, d) => (gt(), ht(bt(qt), null, {
      toolicons: st((v) => [
        ct(u.$slots, "toolicons", dt(lt(v)))
      ]),
      "toolicons-extra": st((v) => [
        ct(u.$slots, "toolicons-extra", dt(lt(v)))
      ]),
      _: 3
    }));
  }
}, Ut = {
  __name: "DemandReportView",
  setup(y) {
    function h({
      prefix: d = "",
      t: v = (o) => o,
      mode: X = "table",
      d3: V = null,
      graph: s = null
    } = {}) {
      let o = [];
      const f = xt(X);
      let p = [], R = {};
      function j(c, b, x) {
        p = b || [], o = x || [], R = {};
        for (const n of p) R[n] = 0;
      }
      function L(c, b, x) {
        let n = "";
        for (const l in p)
          switch (p[l]) {
            case 0:
              c[p[l]] != 0 ? n += P(c[p[l]]) + `<a href="${d}/data/input/demand/?noautofilter&due__gte=` + b.colModel.startdate + "&due__lt=" + b.colModel.enddate + "&item__name__ico=" + G(x.item) + "&status__in=" + G("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : n += "0<br>";
              break;
            case 2:
              c[p[l]] != 0 ? n += P(c[p[l]]) + `<a href="${d}/data/input/demand/?noautofilter&deliverydate__gte=` + b.colModel.enddate + "&due__lt=" + b.colModel.enddate + "&item__name__ico=" + G(x.item) + "&status__in=" + G("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : n += "0<br>";
              break;
            default:
              n += P(c[p[l]]) + "<br>";
          }
        return n;
      }
      function U(c, b = null) {
        b && (f.mountRoot = b);
        const x = b || f.mountRoot, n = V;
        if (!n) return;
        const l = s, C = window.jQuery;
        C("#curerror").html("");
        const A = Bt(x), e = !!A, r = e ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, _ = e ? Ft(A, "#graph", "#graph") : { width: vt(x, "#grid_graph"), height: 80 }, a = Math.max(_.width - r.left - r.right, 0), B = _.height - r.top - r.bottom, S = [];
        let E = 0;
        for (const T in o)
          S.push(o[T].name), E = Math.max(o[T].name.length, E);
        const D = n.scale.ordinal().domain(S).rangeRoundBands([0, a], 0), I = D.rangeBand();
        !e && f.currentMode === "graph" && l && l.header && l.header(r.left, D);
        const g = n.scale.linear().rangeRound([B, 0]);
        Dt({ hostEl: x, singleEl: A, single: e }).forEach((T, Z) => {
          C(T).html("");
          const K = n.select(T).append("svg").attr("class", "graphcell").attr("width", a + r.left + r.right).attr("height", B + r.top + r.bottom).append("g").attr("transform", "translate(" + r.left + "," + r.top + ")");
          let F = 0, tt = 0;
          const $ = [];
          for (const t in o) {
            const i = c.rows[Z][o[t].name];
            $.push({
              item: c.rows[Z].item,
              bucket: t,
              demand: i[0],
              supply: i[1],
              backlog: i[2],
              reasons: i[3]
            }), i[2] < tt && 2 in R && (tt = i[2]), i[0] > F && 0 in R && (F = i[0]), i[1] > F && 1 in R && (F = i[1]), i[2] > F && 2 in R && (F = i[2]);
          }
          g.domain([tt, F]);
          const O = g(0);
          if (K.selectAll("g").data($).enter().append("g").attr(
            "transform",
            (t) => "translate(" + D(o[t.bucket].name) + ",0)"
          ).each(function(t) {
            const i = n.select(this);
            t.demand > 0 && 0 in R && i.append("rect").attr("width", I / 2).attr("height", O - g(t.demand)).attr("x", I / 2).attr("y", g(t.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), t.supply > 0 && 1 in R && i.append("rect").attr("width", I / 2).attr("height", O - g(t.supply)).attr("y", g(t.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), i.append("rect").attr("height", B).attr("width", I).attr("fill-opacity", 0).on("click", function(m) {
              n.event.defaultPrevented || m.demand == 0 && m.backlog == 0 || (n.select("#tooltip").style("display", "none"), window.location = `${d}/data/input/demand/?noautofilter&deliverydate__gte=${o[m.bucket].startdate}&due__lt=${o[m.bucket].enddate}&item__name=${G(m.item)}&status__in=open,quote`, n.event.stopPropagation());
            }).on("mouseenter", function(m) {
              let M = '<div style="text-align:center; font-weight:bold">' + o[m.bucket].name + "</div><table><tr><td>" + q(v("sales orders")) + '</td><td style="text-align:center">' + P(m.demand) + "</td></tr><tr><td>" + q(v("supply")) + '</td><td style="text-align:center">' + P(m.supply) + "</td></tr><tr><td>" + q(v("backlog")) + '</td><td style="text-align:center">' + P(m.backlog) + "</td></tr></table>";
              if (m.reasons) {
                M += '<div style="text-align:center; font-weight:bold">' + q(v("constraints")) + '</div><table style="white-space:nowrap">';
                for (const N of m.reasons)
                  M += "<tr><td>" + N[0] + "</td><td>" + N[1] + "</td></tr>";
                M += "</table>";
              }
              l && l.showTooltip(M);
            }).on("mouseleave", () => l && l.hideTooltip()).on("mousemove", () => l && l.moveTooltip());
          }), 2 in R) {
            const t = n.svg.line().x((i) => D(o[i.bucket].name) + I / 2).y((i) => g(i.backlog));
            K.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", t($));
          }
          const W = n.svg.axis().scale(g).orient("left").tickFormat(n.format("s"));
          if (!e && l && l.miniAxis)
            K.append("g").attr("class", "miniaxis").call(l.miniAxis.bind(W));
          else {
            K.append("g").attr("class", "y axis").call(W);
            const t = Math.ceil(o.length / a * E * 10) || 1, i = [];
            for (const w in o)
              w % t === 0 && i.push(o[w].name);
            const m = n.svg.axis().scale(D).tickValues(i).orient("bottom");
            K.append("g").attr("class", "x axis").attr("transform", "translate(0," + B + ")").call(m);
            const M = K.append("g"), N = [
              [1, q(v("sales orders")), "var(--frepple-color-consumed, #F6BD0F)"],
              [2, q(v("supply")), "var(--frepple-color-produced, #2B95EC)"],
              [3, q(v("backlog")), "var(--frepple-color-backlog, #000000)"]
            ];
            let Q = 0;
            for (const w of N)
              w[0] in R && (M.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", w[2]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), M.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(w[1]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), Q += 1);
          }
        });
      }
      function nt(c, b) {
        $t(f, c, b, U);
      }
      function pt(c) {
        kt(f, c, U);
      }
      function H(c) {
        Ot(f, c);
      }
      function Y(c) {
        Mt(f, c);
      }
      const at = At();
      return { init: j, setMode: Y, crosses: L, mount: nt, update: pt, destroy: H, singleSize: at };
    }
    function k({
      prefix: d = "",
      t: v = (o) => o,
      mode: X = "table",
      d3: V = null,
      graph: s = null
    } = {}) {
      let o = [];
      const f = xt(X);
      let p = [], R = {};
      function j(c, b, x) {
        p = b || [], o = x || [], R = {};
        for (const n of p) R[n] = 0;
      }
      function L(c, b, x) {
        let n = "";
        for (const l in p)
          switch (p[l]) {
            case 1:
              c[p[l]] != 0 ? n += P(c[p[l]]) + `<a href="${d}/data/input/demand/?noautofilter&due__gte=` + b.colModel.startdate + "&due__lt=" + b.colModel.enddate + "&item__name=" + G(x.item) + "&status_in=" + G("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : n += "0<br>";
              break;
            case 4:
              c[p[l]] != 0 ? n += P(c[p[l]]) + `<a href="${d}/data/input/demand/?noautofilter&item__name=` + G(x.item) + "&deliverydate__gte=" + b.colModel.enddate + "&due__lt=" + b.colModel.enddate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : n += "0<br>";
              break;
            default:
              n += P(c[p[l]]) + "<br>";
          }
        return n;
      }
      function U(c, b = null) {
        b && (f.mountRoot = b);
        const x = b || f.mountRoot, n = V;
        if (!n) return;
        const l = s, C = window.jQuery;
        C("#curerror").html("");
        const A = Bt(x), e = !!A, r = e ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, _ = e ? Ft(A, "#graph", "#graph") : { width: vt(x, "#grid_graph"), height: 80 }, a = Math.max(_.width - r.left - r.right, 0), B = _.height - r.top - r.bottom, S = [];
        let E = 0;
        for (const T in o)
          S.push(o[T].name), E = Math.max(o[T].name.length, E);
        const D = n.scale.ordinal().domain(S).rangeRoundBands([0, a], 0), I = D.rangeBand();
        !e && f.currentMode === "graph" && l && l.header && l.header(r.left, D);
        const g = n.scale.linear().rangeRound([B, 0]);
        Dt({ hostEl: x, singleEl: A, single: e }).forEach((T, Z) => {
          C(T).html("");
          const K = n.select(T).append("svg").attr("class", "graphcell").attr("width", a + r.left + r.right).attr("height", B + r.top + r.bottom).append("g").attr("transform", "translate(" + r.left + "," + r.top + ")");
          let F = 0, tt = 0;
          const $ = [];
          for (const t in o) {
            const i = c.rows[Z][o[t].name];
            $.push({
              item: c.rows[Z].item,
              bucket: t,
              forecast: i[0],
              orders: i[1],
              demand: i[2],
              supply: i[3],
              backlog_o: i[4],
              backlog_f: i[5],
              backlog: i[6],
              reasons: i[7]
            }), i[6] < tt && 6 in R && (tt = i[6]), i[2] > F && 2 in R && (F = i[2]), i[3] > F && 3 in R && (F = i[3]), i[6] > F && 6 in R && (F = i[6]);
          }
          g.domain([tt, F]);
          const O = g(0);
          if (K.selectAll("g").data($).enter().append("g").attr(
            "transform",
            (t) => "translate(" + D(o[t.bucket].name) + ",0)"
          ).on("click", function(t) {
            n.event.defaultPrevented || t.orders == 0 && t.backlog_o == 0 || (n.select("#tooltip").style("display", "none"), window.location = `${d}/data/input/demand/?noautofilter&item__name=${G(t.item)}&deliverydate__gte=${o[t.bucket].startdate}&due__lt=${o[t.bucket].enddate}&status__in=open,quote`, n.event.stopPropagation());
          }).each(function(t) {
            const i = n.select(this);
            t.demand > 0 && 2 in R && i.append("rect").attr("width", I / 2).attr("height", O - g(t.demand)).attr("x", I / 2).attr("y", g(t.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), t.supply > 0 && 3 in R && i.append("rect").attr("width", I / 2).attr("height", O - g(t.supply)).attr("y", g(t.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), i.append("rect").attr("height", B).attr("width", I).attr("fill-opacity", 0).on("mouseenter", function() {
              let m = '<div style="text-align:center; font-weight:bold">' + o[t.bucket].name + "</div><table>";
              if (t.forecast != 0 && (m += "<tr><td>" + q(v("net forecast")) + '</td><td style="text-align:center">' + P(t.forecast) + "</td></tr>"), t.orders != 0 && (m += "<tr><td>" + q(v("sales orders")) + '</td><td style="text-align:center">' + P(t.orders) + "</td></tr>"), t.demand == 0 && (m += "<tr><td>" + q(v("demand")) + '</td><td style="text-align:center">0</td></tr>'), m += "</td></tr><tr><td>" + q(v("supply")) + '</td><td style="text-align:center">' + P(t.supply) + "</td></tr>", t.backlog_o != 0 && (m += "<tr><td>" + q(v("sales order backlog")) + '</td><td style="text-align:center">' + P(t.backlog_o) + "</td></tr>"), t.backlog_f != 0 && (m += "<tr><td>" + q(v("forecast backlog")) + '</td><td style="text-align:center">' + P(t.backlog_f) + "</td></tr>"), t.backlog == 0 && (m += "<tr><td>" + q(v("backlog")) + '</td><td style="text-align:center">0</td></tr>'), m += "</table>", t.reasons) {
                m += '<div style="text-align:center; font-weight:bold">' + q(v("constraints")) + '</div><table style="white-space:nowrap">';
                for (const M of t.reasons)
                  m += "<tr><td>" + M[0] + "</td><td>" + M[1] + "</td></tr>";
                m += "</table>";
              }
              l && l.showTooltip(m);
            }).on("mouseleave", () => l && l.hideTooltip()).on("mousemove", () => l && l.moveTooltip());
          }), 6 in R || 4 in R || 5 in R) {
            const t = n.svg.line().x((i) => D(o[i.bucket].name) + I / 2).y((i) => g(i.backlog));
            K.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", t($));
          }
          const W = n.svg.axis().scale(g).orient("left").tickFormat(n.format("s"));
          if (!e && l && l.miniAxis)
            K.append("g").attr("class", "miniaxis").call(l.miniAxis.bind(W));
          else {
            K.append("g").attr("class", "y axis").call(W);
            const t = Math.ceil(o.length / a * E * 10) || 1, i = [];
            for (const w in o)
              w % t === 0 && i.push(o[w].name);
            const m = n.svg.axis().scale(D).tickValues(i).orient("bottom");
            K.append("g").attr("class", "x axis").attr("transform", "translate(0," + B + ")").call(m);
            const M = K.append("g"), N = [
              [2, q(v("demand")), "var(--frepple-color-consumed, #F6BD0F)"],
              [3, q(v("supply")), "var(--frepple-color-produced, #2B95EC)"],
              [6, q(v("backlog")), "var(--frepple-color-backlog, #000000)"]
            ];
            let Q = 0;
            for (const w of N)
              w[0] in R && (M.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", w[2]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), M.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(w[1]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), Q += 1);
          }
        });
      }
      function nt(c, b) {
        $t(f, c, b, U);
      }
      function pt(c) {
        kt(f, c, U);
      }
      function H(c) {
        Ot(f, c);
      }
      function Y(c) {
        Mt(f, c);
      }
      const at = At({ low: 480, tall: 400, short: 420 });
      return { init: j, setMode: Y, crosses: L, mount: nt, update: pt, destroy: H, singleSize: at };
    }
    function u(d, v) {
      return v && v.renderer === "demand_forecast" ? k(d) : h(d);
    }
    return mt(Pt, u), (d, v) => (gt(), ht(bt(qt), null, {
      toolicons: st((X) => [
        ct(d.$slots, "toolicons", dt(lt(X)))
      ]),
      "toolicons-extra": st((X) => [
        ct(d.$slots, "toolicons-extra", dt(lt(X)))
      ]),
      _: 3
    }));
  }
}, Kt = {
  __name: "OperationReportView",
  setup(y) {
    function h({
      prefix: k = "",
      t: u = (s) => s,
      dateStyleWithHours: d = !1,
      mode: v = "table",
      d3: X = null,
      graph: V = null
    } = {}) {
      let s = [];
      const o = xt(v);
      let f = [], p = {};
      function R(c, b, x) {
        f = b || [], s = x || [], p = {};
        for (const n of f) p[n] = 0;
      }
      const j = (c, b) => `${k}/data/input/manufacturingorder/?noautofilter&operation__name=${G(c)}${b}`;
      function L(c, b, x) {
        let n = "";
        for (const l in f) {
          const C = f[l], A = x.operation, e = b.colModel.startdate, r = b.colModel.enddate, _ = d ? "lte=" : "lt=", a = d ? "gt=" : "gte=";
          switch (C) {
            case 0:
              c[0] != 0 ? n += P(c[0]) + _t(
                j(
                  A,
                  `&startdate__gte=${e}&startdate__lt=${r}&status=proposed`
                )
              ) : n += "0";
              break;
            case 1:
              c[1] != 0 ? n += P(c[1]) + _t(j(A, `&startdate__gte=${e}&startdate__lt=${r}`)) : n += "0";
              break;
            case 2:
              c[2] != 0 ? n += P(c[2]) + _t(
                j(
                  A,
                  `&enddate__gte=${e}&enddate__lt=${r}&status=proposed`
                )
              ) : n += "0";
              break;
            case 3:
              c[3] != 0 ? n += P(c[3]) + _t(j(A, `&enddate__gte=${e}&enddate__lt=${r}`)) : n += "0";
              break;
            case 4:
              c[4] != 0 ? n += P(c[4]) + _t(
                j(
                  A,
                  `&startdate__${_}${r}&enddate__${a}${e}&status=proposed`
                )
              ) : n += "0";
              break;
            case 5:
              c[5] != 0 ? n += P(c[5]) + _t(
                j(A, `&startdate__${_}${r}&enddate__${a}${e}`)
              ) : n += "0";
              break;
            default:
              n += P(c[C]);
          }
          n += "<br>";
        }
        return n;
      }
      function U(c, b = null) {
        b && (o.mountRoot = b);
        const x = b || o.mountRoot, n = X;
        if (!n) return;
        const l = V, C = window.jQuery;
        C("#curerror").html("");
        const A = Bt(x), e = !!A, r = e ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, _ = e ? Ft(A, "#graph", "#graph") : { width: vt(x, "#grid_graph"), height: 80 }, a = Math.max(_.width - r.left - r.right, 0), B = _.height - r.top - r.bottom, S = [];
        let E = 0;
        for (const T in s)
          S.push(s[T].name), E = Math.max(s[T].name.length, E);
        const D = n.scale.ordinal().domain(S).rangeRoundBands([0, a], 0), I = D.rangeBand();
        !e && o.currentMode === "graph" && l && l.header && l.header(r.left, D);
        const g = n.scale.linear().rangeRound([B, 0]);
        Dt({ hostEl: x, singleEl: A, single: e }).forEach((T, Z) => {
          C(T).html("");
          const K = n.select(T).append("svg").attr("class", "graphcell").attr("width", a + r.left + r.right).attr("height", B + r.top + r.bottom).append("g").attr("transform", "translate(" + r.left + "," + r.top + ")");
          let F = 0;
          const tt = [];
          for (const t in s) {
            const i = c.rows[Z][s[t].name];
            tt.push({
              operation: c.rows[Z].operation,
              bucket: t,
              proposed_start: i[0],
              total_start: i[1],
              proposed_end: i[2],
              total_end: i[3],
              proposed_production: i[4],
              total_production: i[5]
            }), i[1] > F && 1 in p ? F = i[1] : i[0] > F && 0 in p && (F = i[0]), i[3] > F && 3 in p ? F = i[3] : i[2] > F && 2 in p && (F = i[2]), i[5] > F && 5 in p ? F = i[5] : i[4] > F && 4 in p && (F = i[4]);
          }
          g.domain([0, F]);
          let $ = 0;
          const O = [0, 1, 2];
          0 in p || 1 in p ? $++ : (O[1]--, O[2]--), 2 in p || 3 in p ? $++ : O[2]--, (4 in p || 5 in p) && $++, K.selectAll("g").data(tt).enter().append("g").attr(
            "transform",
            (t) => "translate(" + D(s[t.bucket].name) + ",0)"
          ).each(function(t) {
            const i = n.select(this), m = t.operation, M = s[t.bucket];
            let N = g(0);
            const Q = (w, et, ut) => {
              const ot = i.append("rect").attr("width", I / $).attr("x", w * I / $).attr("y", N).attr("height", g(0) - N).style("fill", et);
              return ut && ot.on("click", ut), ot;
            };
            if (t.total_start > t.proposed_start && 1 in p && (N = g(t.total_start - t.proposed_start), Q(
              O[0],
              "var(--frepple-color-produced-confirmed, #113C5E)",
              function() {
                n.event.defaultPrevented || t.total_start == 0 || (n.select("#tooltip").style("display", "none"), window.location = `${k}/data/input/manufacturingorder/?noautofilter&operation__name=${G(m)}&startdate__lt=${M.enddate}&startdate__gte=${M.startdate}`, n.event.stopPropagation());
              }
            )), t.proposed_start > 0 && (0 in p || 1 in p)) {
              const w = g(t.total_start), et = N;
              N = w, Q(
                O[0],
                "var(--frepple-color-produced, #2B95EC)",
                function() {
                  n.event.defaultPrevented || t.total_start == 0 || (n.select("#tooltip").style("display", "none"), window.location = `${k}/data/input/manufacturingorder/?noautofilter&operation__name=${G(m)}&startdate__lt=${M.enddate}&startdate__gte=${M.startdate}`, n.event.stopPropagation());
                }
              ).attr("height", et - w);
            }
            if (N = g(0), t.total_production > t.proposed_production && 5 in p && (N = g(t.total_production - t.proposed_production), Q(O[1], "#0C3B00", function() {
              n.event.defaultPrevented || t.total_production == 0 || (n.select("#tooltip").style("display", "none"), window.location = `${k}/data/input/manufacturingorder/?noautofilter&operation__name=${G(m)}&startdate__${d ? "lte=" : "lt="}${M.enddate}&enddate__${d ? "gt=" : "gte="}${M.startdate}`, n.event.stopPropagation());
            })), t.proposed_production > 0 && (4 in p || 5 in p)) {
              const w = g(t.total_production), et = N;
              N = w, Q(
                O[1],
                "var(--frepple-color-inventory, #8BBA00)",
                function() {
                  n.event.defaultPrevented || t.total_production == 0 || (n.select("#tooltip").style("display", "none"), window.location = `${k}/data/input/manufacturingorder/?noautofilter&operation__name=${G(m)}&startdate__lt=${M.enddate}&enddate__gt=${M.startdate}`, n.event.stopPropagation());
                }
              ).attr("height", et - w);
            }
            if (N = g(0), t.total_end > t.proposed_end && 3 in p && (N = g(t.total_end - t.proposed_end), Q(
              O[2],
              "var(--frepple-color-consumed-confirmed, #7B5E08)",
              function() {
                n.event.defaultPrevented || t.total_end == 0 || (n.select("#tooltip").style("display", "none"), window.location = `${k}/data/input/manufacturingorder/?noautofilter&operation__name=${G(m)}&enddate__lte=${M.enddate}&enddate__gt=${M.startdate}`, n.event.stopPropagation());
              }
            )), t.proposed_end > 0 && (2 in p || 3 in p)) {
              const w = g(t.total_end), et = N;
              N = w, Q(
                O[2],
                "var(--frepple-color-consumed, #F6BD0F)",
                function() {
                  n.event.defaultPrevented || t.total_end == 0 || (n.select("#tooltip").style("display", "none"), window.location = `${k}/data/input/manufacturingorder/?noautofilter&operation__name=${G(m)}&enddate__lte=${M.enddate}&enddate__gt=${M.startdate}`, n.event.stopPropagation());
                }
              ).attr("height", et - w);
            }
            i.append("rect").attr("height", B).attr("width", I).attr("fill-opacity", 0).on("click", function() {
              n.event.defaultPrevented || t.total_start == 0 || (n.select("#tooltip").style("display", "none"), window.location = `${k}/data/input/manufacturingorder/?noautofilter&operation__name=${G(m)}&startdate__lt=${M.enddate}&enddate__gte=${M.startdate}`, n.event.stopPropagation());
            }).on("mouseenter", function() {
              l && l.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + M.name + "</div><table><tr><td>" + q(u("proposed starts")) + '</td><td style="text-align:center">' + P(t.proposed_start) + "</td></tr><tr><td>" + q(u("total starts")) + '</td><td style="text-align:center">' + P(t.total_start) + "</td></tr><tr><td>" + q(u("proposed ends")) + '</td><td style="text-align:center">' + P(t.proposed_end) + "</td></tr><tr><td>" + q(u("total ends")) + '</td><td style="text-align:center">' + P(t.total_end) + "</td></tr><tr><td>" + q(u("proposed production")) + '</td><td style="text-align:center">' + P(t.proposed_production) + "</td></tr><tr><td>" + q(u("total production")) + '</td><td style="text-align:center">' + P(t.total_production) + "</td></tr></table>"
              );
            }).on("mouseleave", () => l && l.hideTooltip()).on("mousemove", () => l && l.moveTooltip());
          });
          const W = n.svg.axis().scale(g).orient("left").tickFormat(n.format("s"));
          if (!e && l && l.miniAxis)
            K.append("g").attr("class", "miniaxis").call(l.miniAxis.bind(W));
          else {
            K.append("g").attr("class", "y axis").call(W);
            const t = Math.ceil(s.length / a * E * 10) || 1, i = [];
            for (const w in s)
              w % t === 0 && i.push(s[w].name);
            const m = n.svg.axis().scale(D).tickValues(i).orient("bottom");
            K.append("g").attr("class", "x axis").attr("transform", "translate(0," + B + ")").call(m);
            const M = K.append("g"), N = [
              [
                q(u("approved and confirmed starts")),
                "var(--frepple-color-produced-confirmed, #113C5E)"
              ],
              [q(u("proposed starts")), "var(--frepple-color-produced, #2B95EC)"],
              [
                q(u("approved and confirmed ends")),
                "var(--frepple-color-consumed-confirmed, #7B5E08)"
              ],
              [q(u("proposed ends")), "var(--frepple-color-consumed, #F6BD0F)"],
              [q(u("approved and confirmed production")), "#0C3B00"],
              [
                q(u("proposed production")),
                "var(--frepple-color-inventory, #8BBA00)"
              ]
            ];
            let Q = 0;
            for (const w of f)
              M.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", N[w][1]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), M.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(N[w][0]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), Q++;
          }
        });
      }
      function nt(c, b) {
        $t(o, c, b, U);
      }
      function pt(c) {
        kt(o, c, U);
      }
      function H(c) {
        Ot(o, c);
      }
      function Y(c) {
        Mt(o, c);
      }
      const at = At();
      return { init: R, setMode: Y, crosses: L, mount: nt, update: pt, destroy: H, singleSize: at };
    }
    return mt(Pt, h), (k, u) => (gt(), ht(bt(qt), null, {
      toolicons: st((d) => [
        ct(k.$slots, "toolicons", dt(lt(d)))
      ]),
      "toolicons-extra": st((d) => [
        ct(k.$slots, "toolicons-extra", dt(lt(d)))
      ]),
      _: 3
    }));
  }
}, Ht = {
  __name: "OrderSummaryReportView",
  props: {
    kind: { type: String, default: "purchase" }
  },
  setup(y) {
    const h = {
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
    function k({
      prefix: d = "",
      t: v = (f) => f,
      kind: X = "purchase",
      mode: V = "table",
      d3: s = null,
      graph: o = null
    } = {}) {
      const f = h[X] || h.purchase;
      let p = [];
      const R = xt(V);
      let j = [], L = {};
      function U(x, n, l) {
        j = n || [], p = l || [], L = {};
        for (const C of j) L[C] = 0;
      }
      function nt(x) {
        let n = `${d}/data/input/${f.path}/?noautofilter`;
        return f.query.forEach((l, C) => {
          n += `&${l}=${G(x[f.idFields[C]])}`;
        }), n;
      }
      function pt(x, n, l) {
        let C = "";
        for (const A in j) {
          const e = j[A], r = n.colModel.startdate, _ = n.colModel.enddate;
          let a = null;
          switch (e) {
            case 0:
              a = `&startdate__gte=${r}&startdate__lt=${_}&status=proposed`;
              break;
            case 1:
              a = `&startdate__gte=${r}&startdate__lt=${_}`;
              break;
            case 2:
              a = `&enddate__gte=${r}&enddate__lt=${_}&status=proposed`;
              break;
            case 3:
              a = `&enddate__gte=${r}&enddate__lt=${_}`;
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
            C += P(x[e]) + "<br>";
            continue;
          }
          x[e] != 0 ? C += P(x[e]) + `&nbsp;<a href="${nt(l)}${a}"><span class="context cross fa fa-caret-right"></span></a><br>` : C += "0<br>";
        }
        return C;
      }
      function H(x, n = null) {
        n && (R.mountRoot = n);
        const l = n || R.mountRoot, C = s;
        if (!C) return;
        const A = o, e = window.jQuery;
        e("#curerror").html("");
        const r = { top: 0, right: 0, bottom: 0, left: 50 }, _ = Math.max(
          vt(l, "#grid_graph") - r.left - r.right,
          0
        ), a = 80 - r.top - r.bottom, B = [];
        let S = 0;
        for (const g in p)
          B.push(p[g].name), S = Math.max(p[g].name.length, S);
        const E = C.scale.ordinal().domain(B).rangeRoundBands([0, _], 0), D = E.rangeBand();
        R.currentMode === "graph" && A && A.header && A.header(r.left, E);
        const I = C.scale.linear().rangeRound([a, 0]);
        e(l || "#grid").find(".graph").each(function(g) {
          e(this).html("");
          const rt = C.select(this).append("svg").attr("class", "graphcell").attr("width", _ + r.left + r.right).attr("height", a + r.top + r.bottom).append("g").attr(
            "transform",
            "translate(" + r.left + "," + r.top + ")"
          );
          let T = 0;
          const Z = [];
          for (const $ in p) {
            const O = x.rows[g][p[$].name];
            Z.push({
              _row: x.rows[g],
              bucket: $,
              proposed_start: O[0],
              total_start: O[1],
              proposed_end: O[2],
              total_end: O[3],
              proposed_x: O[4],
              total_x: O[5]
            }), O[1] > T && 1 in L ? T = O[1] : O[0] > T && 0 in L && (T = O[0]), O[3] > T && 3 in L ? T = O[3] : O[2] > T && 2 in L && (T = O[2]), O[5] > T && 5 in L && (T = O[5]);
          }
          I.domain([0, T]);
          let K = 0;
          const F = [0, 1];
          if (0 in L || 1 in L ? K++ : F[1]--, (2 in L || 3 in L) && K++, rt.selectAll("g").data(Z).enter().append("g").attr(
            "transform",
            ($) => "translate(" + E(p[$.bucket].name) + ",0)"
          ).each(function($) {
            const O = C.select(this), W = $._row, t = p[$.bucket], i = `${nt(W)}&startdate__lt=${t.enddate}&startdate__gte=${t.startdate}`, m = `${nt(W)}&enddate__lt=${t.enddate}&enddate__gte=${t.startdate}`;
            let M = I(0);
            const N = (w, et, ut) => {
              const ot = O.append("rect").attr("width", D / K).attr("x", w * D / K).attr("y", M).attr("height", I(0) - M).style("fill", et);
              return ut && ot.on("click", ut), ot;
            }, Q = (w) => function() {
              C.select("#tooltip").style("display", "none"), window.location = w, C.event.stopPropagation();
            };
            if ($.total_start > $.proposed_start && 1 in L && (M = I($.total_start - $.proposed_start), N(
              F[0],
              "var(--frepple-color-produced-confirmed, #113C5E)",
              Q(i)
            )), $.proposed_start > 0 && (0 in L || 1 in L)) {
              const w = I($.total_start), et = M;
              M = w, N(
                F[0],
                "var(--frepple-color-produced, #2B95EC)",
                Q(i)
              ).attr("height", et - w);
            }
            if (M = I(0), $.total_end > $.proposed_end && 3 in L && (M = I($.total_end - $.proposed_end), N(
              F[1],
              "var(--frepple-color-consumed-confirmed, #7B5E08)",
              Q(m)
            )), $.proposed_end > 0 && (2 in L || 3 in L)) {
              const w = I($.total_end), et = M;
              M = w, N(
                F[1],
                "var(--frepple-color-consumed, #F6BD0F)",
                Q(m)
              ).attr("height", et - w);
            }
            O.append("rect").attr("height", a).attr("width", D).attr("fill-opacity", 0).on("click", Q(i)).on("mouseenter", function() {
              A && A.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + t.name + "</div><table><tr><td>" + q(v(f.labels[0])) + '</td><td style="text-align:center">' + P($.proposed_start) + "</td></tr><tr><td>" + q(v(f.labels[1])) + '</td><td style="text-align:center">' + P($.total_start) + "</td></tr><tr><td>" + q(v(f.labels[2])) + '</td><td style="text-align:center">' + P($.proposed_end) + "</td></tr><tr><td>" + q(v(f.labels[3])) + '</td><td style="text-align:center">' + P($.total_end) + "</td></tr><tr><td>" + q(v(f.labels[4])) + '</td><td style="text-align:center">' + P($.proposed_x) + "</td></tr><tr><td>" + q(v(f.labels[5])) + '</td><td style="text-align:center">' + P($.total_x) + "</td></tr></table>"
              );
            }).on("mouseleave", () => A && A.hideTooltip()).on("mousemove", () => A && A.moveTooltip());
          }), 5 in L) {
            const $ = C.svg.line().x((O) => E(p[O.bucket].name) + D / 2).y((O) => I(O.total_x));
            rt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", $(Z));
          }
          const tt = C.svg.axis().scale(I).orient("left").tickFormat(C.format("s"));
          rt.append("g").attr("class", "miniaxis").call(A.miniAxis.bind(tt));
        });
      }
      function Y(x, n) {
        $t(R, x, n, H);
      }
      function at(x) {
        kt(R, x, H);
      }
      function c(x) {
        Ot(R, x);
      }
      function b(x) {
        Mt(R, x);
      }
      return { init: U, setMode: b, crosses: pt, mount: Y, update: at, destroy: c };
    }
    const u = y;
    return mt(
      Pt,
      (d) => k({ ...d, kind: u.kind })
    ), (d, v) => (gt(), ht(bt(qt), null, {
      toolicons: st((X) => [
        ct(d.$slots, "toolicons", dt(lt(X)))
      ]),
      "toolicons-extra": st((X) => [
        ct(d.$slots, "toolicons-extra", dt(lt(X)))
      ]),
      _: 3
    }));
  }
}, Jt = {
  __name: "ResourceReportView",
  setup(y) {
    function h({
      prefix: k = "",
      t: u = (s) => s,
      dateStyleWithHours: d = !1,
      mode: v = "table",
      d3: X = null,
      graph: V = null
    } = {}) {
      let s = [], o = [], f = {};
      const p = xt(v);
      function R(c, b, x) {
        o = b || [], s = x || [], f = {};
        for (const n of o) f[n] = 0;
      }
      const j = () => d;
      function L(c, b, x) {
        let n = "";
        for (const l in o)
          switch (o[l]) {
            case 3:
              if (c[3] != 0) {
                const A = x.type, r = typeof A < "u" && String(A).includes("bucket") ? "&operationplan__startdate__gte=" : j() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
                n += P(c[3]) + `<a href="${k}/data/input/operationplanresource/resource/${G(x.resource)}/?noautofilter&operationplan__startdate__lt=` + b.colModel.enddate + r + b.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
              } else n += "0<br>";
              break;
            case 4:
              c[4] > 95 ? n += '<span style="color:red; font-weight:bold">' + c[4] + "%</span><br>" : n += c[4] + "%<br>";
              break;
            default:
              n += P(c[o[l]]) + "<br>";
          }
        return n;
      }
      function U(c, b = null) {
        b && (p.mountRoot = b);
        const x = b || p.mountRoot, n = X;
        if (!n) return;
        const l = V, C = window.jQuery;
        C("#curerror").html("");
        const A = Bt(x), e = !!A, r = e ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, _ = e ? Ft(A, "#graph", "#graph") : { width: vt(x, "#grid_graph"), height: 80 }, a = Math.max(_.width - r.left - r.right, 0), B = _.height - r.top - r.bottom, S = [];
        let E = 0;
        for (const T in s)
          S.push(s[T].name), E = Math.max(s[T].name.length, E);
        const D = n.scale.ordinal().domain(S).rangeRoundBands([0, a], 0), I = D.rangeBand();
        !e && p.currentMode === "graph" && l && l.header && l.header(r.left, D);
        const g = n.scale.linear().rangeRound([B, 0]);
        Dt({ hostEl: x, singleEl: A, single: e }).forEach((T, Z) => {
          C(T).html("");
          const K = n.select(T).append("svg").attr("class", "graphcell").attr("width", a + r.left + r.right).attr("height", B + r.top + r.bottom).append("g").attr("transform", "translate(" + r.left + "," + r.top + ")");
          let F = 0;
          const tt = [], $ = [];
          for (const W in s) {
            const t = c.rows[Z][s[W].name];
            tt.push({
              resource: c.rows[Z].resource,
              type: c.rows[Z].type,
              bucket: W,
              available: t[0],
              unavailable: t[1],
              setup: t[2],
              load: t[3],
              perc: t[4],
              load_confirmed: t[5]
            }), 1 in f ? (t[0] + t[1] > F && (F = t[0] + t[1]), t[1] + t[2] + t[3] > F && (F = t[1] + t[2] + t[3])) : (t[0] > F && (F = t[0]), t[2] + t[3] > F && (F = t[2] + t[3]));
          }
          if (g.domain([0, F]), K.selectAll("g").data(tt).enter().append("g").attr(
            "transform",
            (W) => "translate(" + D(s[W.bucket].name) + ",0)"
          ).each(function(W) {
            const t = n.select(this);
            let i = 0, m = 0, M = W.load, N = W.available - W.setup - M, Q = 0;
            if (N < 0 && (Q = -N, N = 0, M = W.available - W.setup), W.unavailable > 0 && 1 in f && (i = m + W.unavailable, t.append("rect").attr("width", I).attr("y", g(i)).attr("height", g(m) - g(i)).style(
              "fill",
              "var(--frepple-color-capacity-unavailable, #F6BD0F)"
            ), m = i), W.setup > 0 && 2 in f && (i = m + W.setup, t.append("rect").attr("width", I).attr("y", g(i)).attr("height", g(m) - g(i)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), m = i), W.load_confirmed > 0 && 5 in f && (i = m + W.load_confirmed, t.append("rect").attr("width", I).attr("y", g(i)).attr("height", g(m) - g(i)).style(
              "fill",
              "var(--frepple-color-capacity-confirmed, #113C5E)"
            ), m = i), M > 0 && 3 in f && (i = m + M, 5 in f && (i -= W.load_confirmed), t.append("rect").attr("width", I).attr("y", g(i)).attr("height", g(m) - g(i)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), m = i), Q > 0 && (i = m + Q, t.append("rect").attr("width", I).attr("y", g(i)).attr("height", g(m) - g(i)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in f) {
              const w = 1 in f ? W.available + W.unavailable : W.available;
              $.push([D(s[W.bucket].name), g(w)]), $.push([D(s[W.bucket].name) + I, g(w)]);
            }
            t.append("rect").attr("height", B).attr("width", I).attr("fill-opacity", 0).on("click", function(w) {
              if (n.event.defaultPrevented || w.load + w.setup == 0) return;
              n.select("#tooltip").style("display", "none");
              const et = w.type, ut = typeof et < "u" && String(et).includes("bucket");
              window.location = `${k}/data/input/operationplanresource/resource/${G(w.resource)}/?noautofilter&operationplan__startdate__lt=${s[w.bucket].enddate}` + (ut ? "&operationplan__startdate__gte=" : j() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + s[w.bucket].startdate, n.event.stopPropagation();
            }).on("mouseenter", function(w) {
              l && l.showTooltip && l.showTooltip(
                '<div style="text-align:center; font-weight:bold">' + s[w.bucket].name + "&nbsp;" + w.perc + "%</div><table><tr><td>" + q(u("available")) + '</td><td style="text-align:center">' + P(w.available) + "</td></tr><tr><td>" + q(u("unavailable")) + '</td><td style="text-align:center">' + P(w.unavailable) + "</td></tr><tr><td>" + q(u("setup")) + '</td><td style="text-align:center">' + P(w.setup) + "</td></tr><tr><td>" + q(u("load")) + '</td><td style="text-align:center">' + P(w.load) + "</td></tr><tr><td>" + q(u("load confirmed")) + '</td><td style="text-align:center">' + P(w.load_confirmed) + "</td></tr></table>"
              );
            }).on("mouseleave", () => l && l.hideTooltip()).on("mousemove", () => l && l.moveTooltip());
          }), 0 in f) {
            const W = n.svg.line().x((t) => t[0]).y((t) => t[1]);
            K.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", W($));
          }
          const O = n.svg.axis().scale(g).orient("left").tickFormat(n.format("s"));
          if (!e)
            l && l.miniAxis && K.append("g").attr("class", "miniaxis").call(l.miniAxis.bind(O));
          else {
            K.append("g").attr("class", "y axis").call(O);
            const W = Math.ceil(s.length / a * E * 10) || 1, t = [];
            for (const Q in s)
              Q % W === 0 && t.push(s[Q].name);
            const i = n.svg.axis().scale(D).tickValues(t).orient("bottom");
            K.append("g").attr("class", "x axis").attr("transform", "translate(0," + B + ")").call(i);
            const m = K.append("g"), M = [
              [
                q(u("available")),
                "var(--frepple-color-capacity-available, #8BBA00)",
                0
              ],
              [
                q(u("unavailable")),
                "var(--frepple-color-capacity-unavailable, #F6BD0F)",
                1
              ],
              [q(u("setup")), "var(--frepple-color-capacity-setup, #2B95EC)", 2],
              [q(u("load")), "var(--frepple-color-capacity-load, #AFD8F8)", 3],
              [
                q(u("load confirmed")),
                "var(--frepple-color-capacity-confirmed, #113C5E)",
                4
              ],
              [
                q(u("overload")),
                "var(--frepple-color-capacity-overload, #FF0000)",
                -2
              ]
            ];
            let N = 0;
            for (const Q of M)
              Q[2] !== -1 && (Q[2] >= 0 && !(Q[2] in f) || (m.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", Q[1]).attr("transform", "translate(0," + (N * 20 + 10) + ")"), m.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(Q[0]).attr("transform", "translate(0," + (N * 20 + 10) + ")"), N += 1));
          }
        });
      }
      function nt(c, b) {
        $t(p, c, b, U);
      }
      function pt(c) {
        kt(p, c, U);
      }
      function H(c) {
        Ot(p, c);
      }
      function Y(c) {
        Mt(p, c);
      }
      const at = At();
      return { init: R, setMode: Y, crosses: L, mount: nt, update: pt, destroy: H, singleSize: at };
    }
    return mt(Pt, h), (k, u) => (gt(), ht(bt(qt), null, {
      toolicons: st((d) => [
        ct(k.$slots, "toolicons", dt(lt(d)))
      ]),
      "toolicons-extra": st((d) => [
        ct(k.$slots, "toolicons-extra", dt(lt(d)))
      ]),
      _: 3
    }));
  }
};
function Qt(y) {
  return y ? String(y).replace(/_/g, "_5F").replace(/:/g, "_3A").replace(/\//g, "_2F").replace(/#/g, "_23").replace(/\?/g, "_3F").replace(/;/g, "_3B").replace(/@/g, "_40").replace(/&/g, "_26").replace(/=/g, "_3D").replace(/\+/g, "_2B").replace(/\$/g, "_24").replace(/,/g, "_2C").replace(/"/g, "_22").replace(/</g, "_3C").replace(/>/g, "_3E").replace(/%/g, "_25").replace(/\\/g, "_5C").replace(/\t/g, "%09") : "";
}
function zt(y) {
  return String(y ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
const Xt = {
  __name: "ProblemReportView",
  setup(y) {
    function h({ prefix: k = "" } = {}) {
      function u(d, v, X) {
        let V;
        if (X.entity === "material") V = "input/buffer";
        else if (X.entity === "capacity") V = "input/resource";
        else if (X.entity === "forecast") {
          const s = X.owner.substring(0, X.owner.lastIndexOf(" - "));
          return zt(d) + '<a href="' + k + "/detail/forecast/forecast/" + Qt(s) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
        } else X.entity === "demand" ? V = "input/demand" : V = "input/operation";
        return zt(d) + '<a href="' + k + "/detail/" + V + "/" + Qt(d) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
      }
      return { globals: { probfmt: u } };
    }
    return mt(Vt, h), (k, u) => (gt(), ht(bt(Nt), null, {
      save_undo_buttons: st((d) => [
        ct(k.$slots, "save_undo_buttons", dt(lt(d)))
      ]),
      toolicons: st((d) => [
        ct(k.$slots, "toolicons", dt(lt(d)))
      ]),
      "toolicons-extra": st((d) => [
        ct(k.$slots, "toolicons-extra", dt(lt(d)))
      ]),
      after_table: st((d) => [
        ct(k.$slots, "after_table", dt(lt(d)))
      ]),
      _: 3
    }));
  }
};
function Yt({ prefix: y = "", t: h = (k) => k } = {}) {
  function k(V) {
    let s = parseInt(V.color);
    if (V.inventory_item || V.leadtime) {
      if (!isNaN(s))
        return s >= 100 && s < 999999 ? "#008000" : s === 0 ? "#f00" : s === 999999 ? "white" : (s = Math.round(s / 100 * 255), "rgb(255," + s + ",0)");
    } else {
      const o = Math.round(parseInt(V.delay) / 8640) / 10;
      if (parseInt(V.criticality) === 999) return "#f00";
      if (o < 0 || o === 0) return "#008000";
      if (o > 0)
        return s > 100 || s < 0 ? "#f00" : "rgb(255," + Math.round(s / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function u(V) {
    return typeof V == "string" || V instanceof String ? V.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : V;
  }
  function d(V, s, o) {
    const f = window.gantt, p = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, R = window.jQuery("#jqgh_grid_operationplans").width() || 1, j = R / 1e4, L = 1e4 / R * 0.5, U = [], nt = (o.operationplans || []).slice().sort((H, Y) => {
      const at = Number(H.start_ts ?? H.startdate ?? H.x ?? 0), c = Number(Y.start_ts ?? Y.startdate ?? Y.x ?? 0);
      if (at !== c) return at - c;
      const b = Number(H.end_ts ?? H.enddate ?? (H.x ?? 0) + (H.w ?? 0)), x = Number(Y.end_ts ?? Y.enddate ?? (Y.x ?? 0) + (Y.w ?? 0));
      if (b !== x) return b - x;
      const n = Number(H.x) || 0, l = Number(Y.x) || 0;
      if (n !== l) return n - l;
      const C = Number(H.w) || 0, A = Number(Y.w) || 0;
      return C !== A ? C - A : String(H.reference || "").localeCompare(String(Y.reference || ""));
    }), pt = [];
    for (const H of nt) {
      const Y = Number(H.x) || 0, at = Math.max(Number(H.w) || 0, 1), c = Y + at;
      let b = 0;
      for (; b < U.length; ++b)
        if (Y >= U[b] - L) {
          U[b] = c;
          break;
        }
      b >= U.length && U.push(c);
      const x = p[H.type] || "";
      let l = `<a href="${x ? `${y}/data/input/${x}/?reference=${encodeURIComponent(String(H.reference || ""))}` : "#"}"><rect class="opplan" x="${Y}" y="${-b * f.rowsize}" fill="${k(H)}" width="${at}" height="${f.rowsize - 3}"`;
      H.status === "proposed" && (l += ' fill-opacity="0.5"');
      for (const [C, A] of Object.entries(H))
        A != null && (C === "w" || C === "x" || (l += ` data-${C}="${u(String(A))}"`));
      l += "/></a>", pt.push(l);
    }
    return pt.push(
      `<line x1="${o.due}" y1="${f.rowsize}" x2="${o.due}" y2="-${U.length * f.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), pt.push(
      `<line x1="${o.current}" y1="${f.rowsize}" x2="${o.current}" y2="-${U.length * f.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${f.rowsize * U.length + 3}px"><g class="transformer" transform="scale(${j},1) translate(0, ${(U.length - 1) * f.rowsize + 3})" title="${U.length}">` + pt.join(`
`) + "</g></svg>";
  }
  function v(V) {
    if (V === void 0 || V === "") return "";
    let s = "";
    for (const o in V)
      s += V[o] + `<a href="${y}/detail/input/resource/` + window.admin_escape(V[o]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return s;
  }
  function X() {
    const V = this, s = (U) => window.jQuery(V).attr("data-" + U), o = window.gettext || ((U) => U);
    let f = "", p = Math.round(parseFloat(parseInt(s("delay"))) / 8640) / 10;
    p < 0.1 ? p = "" + -p + " days early" : p > 0.1 ? p = "" + p + " days late" : p = "on time", s("description") && (f += o("description") + ": " + s("description") + "<br>"), s("batch") && (f += o("batch") + ": " + s("batch") + "<br>");
    const R = s("type"), j = (U) => window.grid ? window.grid.formatNumber(U) : U, L = (U) => o(U) + "<br>" + (s("operation") ? s("operation") + "<br>" : "") + o("reference") + ": " + s("reference") + "<br>" + f + o("start") + ": " + s("startdate") + "<br>" + o("end") + ": " + s("enddate") + "<br>" + o("quantity") + ": " + j(parseFloat(s("quantity"))) + "<br>" + (s("required_quantity") != null ? o("required quantity") + ": " + j(parseFloat(s("required_quantity"))) + "<br>" : "") + o("criticality") + ": " + s("criticality") + "<br>" + o("delay") + ": " + p + "<br>" + o("status") + ": " + o(s("status")) + "<br>";
    return R === "MO" ? L("manufacturing order") : R === "WO" ? L("work order") : R === "PO" ? L("purchase order").replace(
      "<br>",
      " " + s("item") + " @ " + s("location") + "<br>" + (s("supplier") ? o("supplier") + ": " + s("supplier") + "<br>" : "")
    ) : R === "DO" ? L("distribution order").replace(
      "<br>",
      " " + s("item") + " @ " + s("location") + "<br>" + (s("origin") ? o("origin") + ": " + s("origin") + "<br>" : "")
    ) : R === "STCK" ? o("inventory") + "<br>" + s("item") + " @ " + s("location") + "<br>" + o("quantity") + ": " + j(parseFloat(s("quantity"))) + "<br>" : R === "DLVR" ? o("customer delivery") + "<br>" + f + s("item") + " @ " + s("location") + "<br>" + o("demand") + ": " + s("demand") + "<br>" + o("start") + ": " + s("startdate") + "<br>" + o("end") + ": " + s("enddate") + "<br>" + o("quantity") + ": " + j(parseFloat(s("quantity"))) + "<br>" + o("criticality") + ": " + s("criticality") + "<br>" + o("delay") + ": " + p + "<br>" + o("status") + ": " + o(s("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: {
      ganttcell: d,
      reslistfmt: v,
      buildcolor: k,
      escapeAttribute: u,
      buildtooltip: X
    },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(V) {
      if (window.jQuery("#curerror").html(""), V.rows && V.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(h("This demand has not been planned"))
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
const Zt = {
  __name: "PeggingReportView",
  setup(y) {
    return mt(Wt, Yt), (h, k) => (gt(), ht(bt(Nt), null, {
      save_undo_buttons: st((u) => [
        ct(h.$slots, "save_undo_buttons", dt(lt(u)))
      ]),
      toolicons: st((u) => [
        ct(h.$slots, "toolicons", dt(lt(u)))
      ]),
      "toolicons-extra": st((u) => [
        ct(h.$slots, "toolicons-extra", dt(lt(u)))
      ]),
      after_table: st((u) => [
        ct(h.$slots, "after_table", dt(lt(u)))
      ]),
      _: 3
    }));
  }
}, yt = (y, h = "output") => (k, u, d, v) => ({
  path: k,
  name: u,
  component: y,
  ...v !== void 0 ? { props: v } : {},
  meta: { app: h, reportKey: d }
}), Ct = yt(Lt), te = yt(Ut), jt = yt(Kt), Et = yt(Ht), It = yt(Jt), wt = yt(Xt), ee = yt(Zt), oe = [
  // Cross-tabulation reports. Each view imports its own D3 pivot renderer.
  Ct(
    "/buffer/",
    "output-buffer-list",
    "freppledb.output.views.buffer.OverviewReport"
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
  te(
    "/demand/",
    "output-demand-list",
    "freppledb.output.views.demand.OverviewReport"
  ),
  Et(
    "/distribution/",
    "output-distribution-list",
    "freppledb.output.views.operation.DistributionReport",
    { kind: "distribution" }
  ),
  jt(
    "/operation/",
    "output-operation-list",
    "freppledb.output.views.operation.OverviewReport"
  ),
  jt(
    "/operation/:name(.+)/",
    "output-operation-detail",
    "freppledb.output.views.operation.OverviewReport"
  ),
  Et(
    "/purchase/",
    "output-purchase-list",
    "freppledb.output.views.operation.PurchaseReport",
    { kind: "purchase" }
  ),
  // The resource report.
  It(
    "/resource/",
    "output-resource",
    "freppledb.output.views.resource.OverviewReport"
  ),
  It(
    "/resource/:name(.+)/",
    "output-resource-detail",
    "freppledb.output.views.resource.OverviewReport"
  ),
  // Problem and constraint reports. ProblemReportView imports the cell
  // formatters shared by all of them.
  wt(
    "/problem/",
    "output-problem-list",
    "freppledb.output.views.problem.Report"
  ),
  wt(
    "/constraint/",
    "output-constraint-list",
    "freppledb.output.views.constraint.BaseReport"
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
  ee(
    "/demandpegging/:name(.+)/",
    "output-demandpegging",
    "freppledb.output.views.pegging.ReportByDemand"
  )
], ne = "output", re = 200, se = { app: ne, order: re, routes: oe };
export {
  ne as app,
  se as default,
  re as order,
  oe as routes
};
