import { openBlock as Dt, createBlock as qt, unref as Pt, createSlots as At, renderList as St, withCtx as Ct, renderSlot as Tt, normalizeProps as Qt, guardReactiveProps as jt } from "vue";
import { GridReportView as zt, PivotReportView as It } from "@spa";
const Et = {
  __name: "OutputGridReportView",
  props: {
    // Forwarded to the generic grid screen; owned by the output routes.
    formatterFactory: { type: Function, default: null },
    treeFactory: { type: Function, default: null }
  },
  setup(o) {
    return (e, M) => (Dt(), qt(Pt(zt), {
      "formatter-factory": o.formatterFactory,
      "tree-factory": o.treeFactory
    }, At({ _: 2 }, [
      St(e.$slots, (q, E) => ({
        name: E,
        fn: Ct((h) => [
          Tt(e.$slots, E, Qt(jt(h)))
        ])
      }))
    ]), 1032, ["formatter-factory", "tree-factory"]));
  }
}, Nt = {
  __name: "OutputPivotReportView",
  props: {
    // Forwarded to the generic pivot screen; owned by the output routes.
    rendererFactory: { type: Function, default: null }
  },
  setup(o) {
    return (e, M) => (Dt(), qt(Pt(It), { "renderer-factory": o.rendererFactory }, At({ _: 2 }, [
      St(e.$slots, (q, E) => ({
        name: E,
        fn: Ct((h) => [
          Tt(e.$slots, E, Qt(jt(h)))
        ])
      }))
    ]), 1032, ["renderer-factory"]));
  }
}, Wt = (o, e) => (M, q, E, h, n) => ({
  path: M,
  name: q,
  component: o,
  props: { formatterFactory: h, treeFactory: n },
  meta: { app: e, reportKey: E }
}), Gt = (o, e) => (M, q, E, h) => ({
  path: M,
  name: q,
  component: o,
  props: { rendererFactory: h },
  meta: { app: e, reportKey: E }
});
function bt(o) {
  if (o)
    try {
      if (typeof o.matches == "function" && o.matches("#graph,[data-d3-single]"))
        return o;
      if (typeof o.querySelector == "function") {
        const e = o.querySelector("#graph,[data-d3-single]");
        if (e) return e;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function Ot() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function wt(o, e, M) {
  const q = Ot();
  let E = 0, h = 0;
  if (o && (E = o.clientWidth || 0, h = o.clientHeight || 0), (!E || !h) && q)
    try {
      !E && e && (E = q(e).width() || 0), !h && M && (h = q(M).height() || 0);
    } catch {
    }
  return { width: E, height: h };
}
function ut(o, e) {
  if (o && typeof o.querySelector == "function") {
    const q = o.querySelector(e);
    if (q && q.clientWidth) return q.clientWidth;
    if (o.clientWidth) return o.clientWidth;
  }
  const M = Ot();
  if (M)
    try {
      const q = M(e).width();
      if (q) return q;
    } catch {
    }
  return 0;
}
function vt({ hostEl: o, singleEl: e, single: M }) {
  if (M) return e ? [e] : [];
  const q = Ot(), E = o || (typeof document < "u" ? document : null);
  if (q && E)
    try {
      if (E === document) return q("#grid").find(".graph").toArray();
      const h = q(E).find(".graph").toArray();
      if (h.length) return h;
    } catch {
    }
  return E && typeof E.querySelectorAll == "function" ? Array.from(E.querySelectorAll(".graph")) : [];
}
function Lt(o) {
  const e = o || (typeof document < "u" ? document : null);
  if (!(!e || typeof e.querySelectorAll != "function"))
    try {
      e.querySelectorAll("svg").forEach((M) => M.remove());
    } catch {
    }
}
const S = (o) => o && o.charAt(0).toUpperCase() + o.slice(1), D = (o, e) => window.grid.formatNumber(o, e), N = (o) => window.admin_escape(o);
function ft(o = "table") {
  return { mountRoot: null, currentMode: o || "table" };
}
function mt(o, e, M, q) {
  o.mountRoot = e || null, M && q(M, e);
}
function _t(o, e, M) {
  e && M(e, o.mountRoot);
}
function gt(o, e) {
  try {
    Lt(e || o.mountRoot);
  } catch {
  }
  o.mountRoot = null;
}
function ht(o, e) {
  o.currentMode = e || "table";
}
function lt(o) {
  return `&nbsp;<a href="${o}"><span class="context cross fa fa-caret-right"></span></a>`;
}
function xt({ high: o = 800, low: e = 550, tall: M = 360, short: q = 450 } = {}) {
  return function() {
    if (typeof window > "u" || !window.jQuery) return null;
    const h = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 60,
      height: h > o || h < e ? M : h - q
    };
  };
}
const at = {
  inventory: "var(--frepple-color-inventory, #8BBA00)",
  safetystock: "var(--frepple-color-safetystock, #FF0000)",
  consumed: "var(--frepple-color-consumed, #F6BD0F)",
  consumedConfirmed: "var(--frepple-color-consumed-confirmed, #7B5E08)",
  produced: "var(--frepple-color-produced, #2B95EC)",
  producedConfirmed: "var(--frepple-color-produced-confirmed, #113C5E)",
  backlog: "var(--frepple-color-backlog, #000000)"
};
function kt({ prefix: o = "", t: e = (h) => h, mode: M = "table", d3: q = null, graph: E = null } = {}) {
  const h = {}, n = {};
  let _ = [];
  const a = ft(M);
  let f = [], x = [];
  function V(t, c, i) {
    f = t || [], x = c || [], _ = i || [];
    for (const p in h) delete h[p];
    for (const p in n) delete n[p];
    for (let p = 0; p < f.length; p++)
      h[p] = f[p].key, n[f[p].key] = p;
  }
  function H(t, c, i) {
    return `${o}/data/input/operationplanmaterial/buffer/${N(t.buffer)}/?flowdate__gte=${c.colModel.startdate}&flowdate__lt=${c.colModel.enddate}` + (i ? `&${i}` : "") + "&noautofilter";
  }
  function Y(t) {
    return t.batch === void 0 || t.batch === "" ? "" : "&batch=" + N(t.batch);
  }
  const et = {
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
  function U(t, c, i) {
    if (t === "consumedSO" || t === "consumedFcst") {
      const p = t === "consumedSO";
      return `${o}/data/input/deliveryorder/consumed/${N(c.item)}/${N(c.location)}/${i.colModel.startdate}/${i.colModel.enddate}/?noautofilter${Y(c)}&orders=${p ? "True" : "False"}`;
    }
    if (t.startsWith("work_in_progress_mo")) {
      let p = "";
      return t === "work_in_progress_mo_confirmed" ? p = "&operationplan__status__in=confirmed,approved,completed&noautofilter" : t === "work_in_progress_mo_proposed" && (p = "&operationplan__status=proposed&noautofilter"), `${o}/data/input/manufacturingorder/operationplanmaterial/${N(c.item)}/${N(c.location)}/${i.colModel.enddate}/?noautofilter${Y(c)}${p}`;
    }
    if (t.startsWith("on_order_po") || t === "proposed_ordering") {
      if (t === "proposed_ordering")
        return `${o}/data/input/purchaseorder/?noautofilter&item=${N(c.item)}&location=${N(c.location)}&startdate__lt=${i.colModel.enddate}&startdate__gte=${i.colModel.startdate}&status=proposed${Y(c)}`;
      let p = "";
      return t === "on_order_po_confirmed" ? p = "&operationplan__status__in=confirmed,approved,completed" : t === "on_order_po_proposed" && (p = "&operationplan__status=proposed"), `${o}/data/input/purchaseorder/operationplanmaterial/${N(c.item)}/${N(c.location)}/${i.colModel.enddate}/?noautofilter${Y(c)}${p}`;
    }
    if (t.startsWith("in_transit_do")) {
      let p = "";
      return t === "in_transit_do_confirmed" ? p = "&operationplan__status__in=confirmed,approved,completed" : t === "in_transit_do_proposed" && (p = "&operationplan__status=proposed"), `${o}/data/input/distributionorder/operationplanmaterial/${N(c.item)}/${N(c.location)}/${i.colModel.enddate}/?noautofilter${Y(c)}${p}`;
    }
    if (t === "open_orders" || t === "total_demand") {
      const p = t === "open_orders" ? "due__" : "demand__due__", R = i.colModel.startdate;
      return `${o}/data/input/demand/?noautofilter&item=${N(c.item)}&location=${N(c.location)}&${p}gte=${R}&${p}${i.colModel.enddate ? "lt" : "lte"}=${i.colModel.enddate}${Y(c)}`;
    }
    if (t === "net_forecast")
      return `${o}/forecast/?noautofilter&item=${N(c.item)}&location=${N(c.location)}`;
    if (t === "order_backlog" || t === "forecast_backlog" || t === "total_backlog") {
      const p = t === "forecast_backlog" ? "orders=False&" : "";
      return `${o}/data/input/deliveryorder/?noautofilter&item=${N(c.item)}&location=${N(c.location)}&${p}duedate__lt=${i.colModel.enddate}&enddate__gte=${i.colModel.enddate}${Y(c)}`;
    }
    return et[t] ? H(c, i, et[t]) : null;
  }
  function it(t, c, i) {
    const p = t[n.startoh], R = t[n.safetystock];
    let O;
    p < 0 && !c.colModel.history ? O = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">' : p >= R || R === 0 || c.colModel.history ? O = "<div>" : O = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' + Math.round(p / R * 165) + ",0,0.2) 40%, rgba(255," + Math.round(p / R * 165) + ',0,0.2) 60%, white 100%)">';
    for (const C in x) {
      const F = h[x[C]];
      switch (F) {
        case "startohdoc":
          c.colModel.history || (O += t[x[C]]), O += "<br>";
          break;
        case "startoh":
          t[x[C]] !== null && (p < 0 || !(p >= R || R === 0) ? O += '<span style="color: red; font-weight: bold">' + D(t[x[C]]) + "</span>" : O += D(t[x[C]])), O += "<br>";
          break;
        case "safetystock":
          t[x[C]] !== null && (O += D(t[x[C]])), O += "<br>";
          break;
        case "color":
          c.colModel.history ? O += "<br>" : t[n.color] !== 0 ? O += D(
            i.is_ip_buffer === "True" ? t[n.color] : Math.abs(t[n.color])
          ) + (i.is_ip_buffer === "True" ? " %" : " days " + (t[n.color] < 0 ? "early" : "late")) + "<br>" : O += "0" + (i.is_ip_buffer === "True" ? " %" : "") + "<br>";
          break;
        default: {
          const z = f[x[C]];
          if (c.colModel.history) {
            O += "<br>";
            break;
          }
          if (z && z.hidden) {
            O += "<br>";
            break;
          }
          const X = t[n[F]];
          if (X !== 0 && X !== null && X !== void 0) {
            const b = U(F, i, c);
            O += D(X) + (b ? lt(b) : "") + "<br>";
          } else O += "0<br>";
        }
      }
    }
    return O += "</div>", O;
  }
  function B(t, c = null) {
    c && (a.mountRoot = c);
    const i = c || a.mountRoot, p = q;
    if (!p) return;
    const R = E;
    window.jQuery("#curerror").html("");
    const O = bt(i), C = !!O, F = C ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, z = C ? O : null, X = C ? wt(O, "#graph", "#graph") : { width: ut(i, "#grid_graph"), height: 80 }, b = Math.max(X.width - F.left - F.right, 0), ot = X.height - F.top - F.bottom, I = /* @__PURE__ */ new Set();
    for (const l of x) I.add(f[l].key);
    const K = [];
    let Z = 0;
    for (const l in _)
      K.push(_[l].name), Z = Math.max(_[l].name.length, Z);
    const w = p.scale.ordinal().domain(K).rangeRoundBands([0, b], 0), P = w.rangeBand();
    !C && a.currentMode === "graph" && R && R.header && R.header(F.left, w);
    const G = p.scale.linear().rangeRound([ot, 0]);
    (C ? [z] : vt({ hostEl: i, singleEl: O, single: C })).forEach((l, r) => {
      window.jQuery(l).html("");
      const m = p.select(l).append("svg").attr("class", "graphcell").attr("width", b + F.left + F.right).attr("height", ot + F.top + F.bottom).append("g").attr("transform", "translate(" + F.left + "," + F.top + ")");
      let T = 0, Q = 0;
      const k = [];
      for (const tt in _) {
        const A = t.rows[r][_[tt].name];
        k.push({
          buffer: t.rows[r].buffer,
          bucket: tt,
          startinv: A[n.startoh],
          startohdoc: A[n.startohdoc],
          safetystock: A[n.safetystock],
          consumed: A[n.consumed],
          consumed_proposed: A[n.consumed_proposed],
          consumed_confirmed: A[n.consumed_confirmed],
          consumedMO: A[n.consumedMO],
          consumedDO: A[n.consumedDO],
          consumedMO_confirmed: A[n.consumedMO_confirmed],
          consumedMO_proposed: A[n.consumedMO_proposed],
          consumedDO_confirmed: A[n.consumedDO_confirmed],
          consumedDO_proposed: A[n.consumedDO_proposed],
          consumedSO: A[n.consumedSO],
          consumedFcst: A[n.consumedFcst],
          produced: A[n.produced],
          produced_confirmed: A[n.produced_confirmed],
          produced_proposed: A[n.produced_proposed],
          producedMO: A[n.producedMO],
          producedDO: A[n.producedDO],
          producedPO: A[n.producedPO],
          producedMO_proposed: A[n.producedMO_proposed],
          producedDO_proposed: A[n.producedDO_proposed],
          producedPO_proposed: A[n.producedPO_proposed],
          producedMO_confirmed: A[n.producedMO_confirmed],
          producedDO_confirmed: A[n.producedDO_confirmed],
          producedPO_confirmed: A[n.producedPO_confirmed],
          endinv: A[n.endoh],
          total_in_progress: A[n.total_in_progress],
          work_in_progress_mo: A[n.work_in_progress_mo],
          on_order_po: A[n.on_order_po],
          in_transit_do: A[n.in_transit_do],
          total_demand: A[n.total_demand],
          total_backlog: A[n.total_backlog],
          reasons: A[n.reasons]
        });
        for (const J of x) {
          const nt = h[J];
          if (nt === "startoh" || nt === "safetystock" || nt === "consumed" || nt === "produced" || nt === "endoh" || nt === "total_backlog") {
            const dt = A[J];
            dt < Q && (Q = dt), dt > T && (T = dt);
          }
        }
      }
      G.domain([Q, T]);
      const L = G(0);
      let j;
      m.selectAll("g").data(k).enter().append("g").attr("transform", (tt) => "translate(" + w(_[tt.bucket].name) + ",0)").each(function(tt) {
        const A = p.select(this);
        if (tt.produced > 0 && I.has("produced")) {
          j = G(tt.produced);
          const J = G(tt.produced_confirmed);
          tt.produced_confirmed > 0 && A.append("rect").attr("width", P / 2).attr("height", L - J).attr("x", P / 2).attr("y", J).style("fill", at.producedConfirmed), tt.produced_proposed > 0 && A.append("rect").attr("width", P / 2).attr("height", J - j).attr("x", P / 2).attr("y", j).style("fill", at.produced);
        }
        if (tt.consumed > 0 && I.has("consumed")) {
          j = G(tt.consumed);
          const J = G(tt.consumed_confirmed);
          tt.consumed_confirmed > 0 && A.append("rect").attr("width", P / 2).attr("height", L - J).attr("y", J).style("fill", at.consumedConfirmed), tt.consumed_proposed > 0 && A.append("rect").attr("width", P / 2).attr("height", J - j).attr("y", j).style("fill", at.consumed);
        }
        A.append("rect").attr("height", ot).attr("width", P).attr(
          "fill-opacity",
          (J) => J.startinv >= 0 && (J.startinv >= J.safetystock || J.safetystock === 0) ? 0 : 0.2
        ).attr("fill", (J) => J.startinv < 0 ? "url(#gradient_0)" : J.startinv >= J.safetystock || J.safetystock === 0 ? null : "url(#gradient_undefined)").on("click", function(J) {
          p.event.defaultPrevented || J.produced === 0 && J.consumed === 0 || (window.location = `${o}/data/input/operationplanmaterial/buffer/${N(J.buffer)}/?noautofilter&flowdate__gte=${_[J.bucket].startdate}&flowdate__lt=${_[J.bucket].enddate}`, p.event.stopPropagation());
        }).on("mouseenter", function(J) {
          const nt = d(J, _[J.bucket]);
          R && R.showTooltip && R.showTooltip(nt);
        }).on("mouseleave", () => R && R.hideTooltip()).on("mousemove", () => R && R.moveTooltip());
      }), $(m, k, I, "total_backlog", "total_backlog", at.backlog, w, G, P), $(m, k, I, "safetystock", "safetystock", at.safetystock, w, G, P), I.has("startoh") ? $(m, k, I, "startoh", "startinv", at.inventory, w, G, P) : I.has("endoh") && $(m, k, I, "endoh", "endinv", at.inventory, w, G, P);
      const rt = p.svg.axis().scale(G).orient("left").tickFormat(p.format("s"));
      if (!C && R && R.miniAxis)
        m.append("g").attr("class", "miniaxis").call(R.miniAxis.bind(rt));
      else {
        m.append("g").attr("class", "y axis").call(rt), Q < 0 && T > 0 && m.append("line").attr("x1", 0).attr("x2", b).attr("y1", G(0)).attr("y2", G(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
        const tt = Math.ceil(_.length / b * Z * 10) || 1, A = [];
        for (const yt in _) yt % tt === 0 && A.push(_[yt].name);
        const J = p.svg.axis().scale(w).tickValues(A).orient("bottom");
        m.append("g").attr("class", "x axis").attr("transform", "translate(0," + ot + ")").call(J);
        const nt = [];
        x.includes(parseInt(n.startoh)) ? nt.push([e("start inventory"), at.inventory]) : x.includes(parseInt(n.endoh)) && nt.push([e("end inventory"), at.inventory]), x.includes(parseInt(n.safetystock)) && nt.push([e("safety stock"), at.safetystock]), nt.push([e("consumed"), at.consumed]), nt.push([e("consumed confirmed"), at.consumedConfirmed]), nt.push([e("produced"), at.produced]), nt.push([e("produced confirmed"), at.producedConfirmed]), x.includes(parseInt(n.total_backlog)) && nt.push([e("total backlog"), at.backlog]);
        const dt = m.append("g");
        let $t = 0;
        for (const yt of nt)
          dt.append("rect").attr("x", b + 82).attr("width", 18).attr("height", 18).style("fill", yt[1]).attr("transform", "translate(0," + ($t * 20 + 10) + ")"), dt.append("text").attr("x", b + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(yt[0]).attr("transform", "translate(0," + ($t * 20 + 10) + ")"), ++$t;
      }
    });
  }
  function $(t, c, i, p, R, O, C, F, z) {
    if (!i.has(p)) return;
    const X = q;
    if (!X) return;
    const b = X.svg.line().x((ot) => C(_[ot.bucket].name) + z / 2).y((ot) => F(ot[R]));
    t.append("svg:path").attr("class", "graphline").attr("stroke", O).attr("d", b(c));
  }
  function d(t, c) {
    const i = D;
    if (c.history)
      return '<div style="text-align:center; font-style:italic">' + e("Archived") + " " + c.name + "</div><table><tr><td>" + e("start inventory") + '</td><td class="text-end">' + i(t.startinv) + "</td></tr><tr><td>" + e("safety stock") + '</td><td class="text-end">' + i(t.safetystock) + "</td></tr></table>";
    let p = '<div style="text-align:center; font-weight:bold">' + c.name + "</div><table><tr><td>" + e("start inventory days of cover") + '</td><td class="text-end">' + t.startohdoc + " " + e("days") + "</td></tr><tr><td>" + e("start inventory") + '</td><td class="text-end">' + i(t.startinv);
    const R = [
      ["produced by PO confirmed", t.producedPO_confirmed, "+"],
      ["produced by PO proposed", t.producedPO_proposed, "+"],
      ["produced by MO confirmed", t.producedMO_confirmed, "+"],
      ["produced by MO proposed", t.producedMO_proposed, "+"],
      ["produced by DO confirmed", t.producedDO_confirmed, "+"],
      ["produced by DO proposed", t.producedDO_proposed, "+"],
      ["consumed by MO confirmed", t.consumedMO_confirmed, "-"],
      ["consumed by MO proposed", t.consumedMO_proposed, "-"],
      ["consumed by SO", t.consumedSO, "-"],
      ["consumed by Fcst", t.consumedFcst, "-"],
      ["consumed by DO confirmed", t.consumedDO_confirmed, "-"],
      ["consumed by DO proposed", t.consumedDO_proposed, "-"]
    ];
    for (const [O, C, F] of R)
      C && (p += `</td></tr><tr><td>${e(O)}</td><td class="text-end">${F} ${i(C)}`);
    if (p += "</td></tr><tr><td>" + e("end inventory") + '</td><td class="text-end">= ' + i(t.startinv + t.produced - t.consumed), t.safetystock && (p += "</td></tr><tr><td>" + e("safety stock") + '</td><td class="text-end">' + i(t.safetystock)), t.total_in_progress && (p += "</td></tr><tr><td>" + e("total in progress") + '</td><td class="text-end">' + i(t.total_in_progress)), t.work_in_progress_mo && (p += "</td></tr><tr><td>" + e("work in progress MO") + '</td><td class="text-end">' + i(t.work_in_progress_mo)), t.on_order_po && (p += "</td></tr><tr><td>" + e("on order PO") + '</td><td class="text-end">' + i(t.on_order_po)), t.in_transit_do && (p += "</td></tr><tr><td>" + e("in transit DO") + '</td><td class="text-end">' + i(t.in_transit_do)), t.total_demand && (p += "</td></tr><tr><td>" + e("total demand") + '</td><td class="text-end">' + i(t.total_demand)), t.total_backlog && (p += "</td></tr><tr><td>" + e("total backlog") + '</td><td class="text-end">' + i(t.total_backlog)), p += "</td></tr></table>", t.reasons) {
      p += '<div style="text-align:center; font-weight:bold">' + e("constraints") + '</div><table style="white-space:nowrap">';
      for (const O of t.reasons) p += "<tr><td>" + O[0] + "</td><td>" + O[1] + "</td></tr>";
      p += "</table>";
    }
    return p;
  }
  function u(t, c) {
    mt(a, t, c, B);
  }
  function g(t) {
    _t(a, t, B);
  }
  function s(t) {
    gt(a, t);
  }
  function v(t) {
    ht(a, t);
  }
  function W(t) {
    if (typeof window > "u" || !window.jQuery) return null;
    const c = window.jQuery;
    let p = c(window).height() - c(t).offset().top - x.length * 21 - 145;
    return p > 350 ? p = 350 : p < 200 && (p = 200), { width: c(window).width() - 60, height: p };
  }
  return { init: V, setMode: v, crosses: it, mount: u, update: g, destroy: s, singleSize: W, id_by_field: n, field_by_id: h };
}
function Mt({ prefix: o = "", t: e = (n) => n, dateStyleWithHours: M = !1, mode: q = "table", d3: E = null, graph: h = null } = {}) {
  let n = [], _ = [], a = {};
  const f = ft(q);
  function x(d, u, g) {
    _ = u || [], n = g || [], a = {};
    for (const s of _) a[s] = 0;
  }
  const V = () => M;
  function H(d, u, g) {
    let s = "";
    for (const v in _)
      switch (_[v]) {
        case 3:
          if (d[3] != 0) {
            const t = g.type, i = typeof t < "u" && String(t).includes("bucket") ? "&operationplan__startdate__gte=" : V() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
            s += D(d[3]) + `<a href="${o}/data/input/operationplanresource/resource/${N(g.resource)}/?noautofilter&operationplan__startdate__lt=` + u.colModel.enddate + i + u.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
          } else s += "0<br>";
          break;
        case 4:
          d[4] > 95 ? s += '<span class="highutil">' + d[4] + "%</span><br>" : s += d[4] + "%<br>";
          break;
        default:
          s += D(d[_[v]]) + "<br>";
      }
    return s;
  }
  function Y(d, u = null) {
    u && (f.mountRoot = u);
    const g = u || f.mountRoot, s = E;
    if (!s) return;
    const v = h, W = window.jQuery;
    W("#curerror").html("");
    const t = bt(g), c = !!t, i = c ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, p = c ? wt(t, "#graph", "#graph") : { width: ut(g, "#grid_graph"), height: 80 }, R = Math.max(p.width - i.left - i.right, 0), O = p.height - i.top - i.bottom, C = [];
    let F = 0;
    for (const I in n)
      C.push(n[I].name), F = Math.max(n[I].name.length, F);
    const z = s.scale.ordinal().domain(C).rangeRoundBands([0, R], 0), X = z.rangeBand();
    !c && f.currentMode === "graph" && v && v.header && v.header(i.left, z);
    const b = s.scale.linear().rangeRound([O, 0]);
    vt({ hostEl: g, singleEl: t, single: c }).forEach((I, K) => {
      W(I).html("");
      const Z = s.select(I).append("svg").attr("class", "graphcell").attr("width", R + i.left + i.right).attr("height", O + i.top + i.bottom).append("g").attr("transform", "translate(" + i.left + "," + i.top + ")");
      let w = 0;
      const P = [], G = [];
      for (const l in n) {
        const r = d.rows[K][n[l].name];
        P.push({
          resource: d.rows[K].resource,
          type: d.rows[K].type,
          bucket: l,
          available: r[0],
          unavailable: r[1],
          setup: r[2],
          load: r[3],
          perc: r[4],
          load_confirmed: r[5]
        }), 1 in a ? (r[0] + r[1] > w && (w = r[0] + r[1]), r[1] + r[2] + r[3] > w && (w = r[1] + r[2] + r[3])) : (r[0] > w && (w = r[0]), r[2] + r[3] > w && (w = r[2] + r[3]));
      }
      if (b.domain([0, w]), Z.selectAll("g").data(P).enter().append("g").attr("transform", (l) => "translate(" + z(n[l.bucket].name) + ",0)").each(function(l) {
        const r = s.select(this);
        let m = 0, T = 0, Q = l.load, k = l.available - l.setup - Q, L = 0;
        if (k < 0 && (L = -k, k = 0, Q = l.available - l.setup), l.unavailable > 0 && 1 in a && (m = T + l.unavailable, r.append("rect").attr("width", X).attr("y", b(m)).attr("height", b(T) - b(m)).style("fill", "var(--frepple-color-capacity-unavailable, #F6BD0F)"), T = m), l.setup > 0 && 2 in a && (m = T + l.setup, r.append("rect").attr("width", X).attr("y", b(m)).attr("height", b(T) - b(m)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), T = m), l.load_confirmed > 0 && 5 in a && (m = T + l.load_confirmed, r.append("rect").attr("width", X).attr("y", b(m)).attr("height", b(T) - b(m)).style("fill", "var(--frepple-color-capacity-confirmed, #113C5E)"), T = m), Q > 0 && 3 in a && (m = T + Q, 5 in a && (m -= l.load_confirmed), r.append("rect").attr("width", X).attr("y", b(m)).attr("height", b(T) - b(m)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), T = m), L > 0 && (m = T + L, r.append("rect").attr("width", X).attr("y", b(m)).attr("height", b(T) - b(m)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in a) {
          const j = 1 in a ? l.available + l.unavailable : l.available;
          G.push([z(n[l.bucket].name), b(j)]), G.push([z(n[l.bucket].name) + X, b(j)]);
        }
        r.append("rect").attr("height", O).attr("width", X).attr("fill-opacity", 0).on("click", function(j) {
          if (s.event.defaultPrevented || j.load + j.setup == 0) return;
          s.select("#tooltip").style("display", "none");
          const rt = j.type, tt = typeof rt < "u" && String(rt).includes("bucket");
          window.location = `${o}/data/input/operationplanresource/resource/${N(j.resource)}/?noautofilter&operationplan__startdate__lt=${n[j.bucket].enddate}` + (tt ? "&operationplan__startdate__gte=" : V() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + n[j.bucket].startdate, s.event.stopPropagation();
        }).on("mouseenter", function(j) {
          v && v.showTooltip && v.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + n[j.bucket].name + "&nbsp;" + j.perc + "%</div><table><tr><td>" + S(e("available")) + '</td><td style="text-align:center">' + D(j.available) + "</td></tr><tr><td>" + S(e("unavailable")) + '</td><td style="text-align:center">' + D(j.unavailable) + "</td></tr><tr><td>" + S(e("setup")) + '</td><td style="text-align:center">' + D(j.setup) + "</td></tr><tr><td>" + S(e("load")) + '</td><td style="text-align:center">' + D(j.load) + "</td></tr><tr><td>" + S(e("load confirmed")) + '</td><td style="text-align:center">' + D(j.load_confirmed) + "</td></tr></table>"
          );
        }).on("mouseleave", () => v && v.hideTooltip()).on("mousemove", () => v && v.moveTooltip());
      }), 0 in a) {
        const l = s.svg.line().x((r) => r[0]).y((r) => r[1]);
        Z.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", l(G));
      }
      const y = s.svg.axis().scale(b).orient("left").tickFormat(s.format("s"));
      if (!c)
        v && v.miniAxis && Z.append("g").attr("class", "miniaxis").call(v.miniAxis.bind(y));
      else {
        Z.append("g").attr("class", "y axis").call(y);
        const l = Math.ceil(n.length / R * F * 10) || 1, r = [];
        for (const L in n) L % l === 0 && r.push(n[L].name);
        const m = s.svg.axis().scale(z).tickValues(r).orient("bottom");
        Z.append("g").attr("class", "x axis").attr("transform", "translate(0," + O + ")").call(m);
        const T = Z.append("g"), Q = [
          [S(e("available")), "var(--frepple-color-capacity-available, #8BBA00)", 0],
          [S(e("unavailable")), "var(--frepple-color-capacity-unavailable, #F6BD0F)", 1],
          [S(e("setup")), "var(--frepple-color-capacity-setup, #2B95EC)", 2],
          [S(e("load")), "var(--frepple-color-capacity-load, #AFD8F8)", 3],
          [S(e("load confirmed")), "var(--frepple-color-capacity-confirmed, #113C5E)", 4],
          [S(e("overload")), "var(--frepple-color-capacity-overload, #FF0000)", -2]
        ];
        let k = 0;
        for (const L of Q)
          L[2] !== -1 && (L[2] >= 0 && !(L[2] in a) || (T.append("rect").attr("x", R + 82).attr("width", 18).attr("height", 18).style("fill", L[1]).attr("transform", "translate(0," + (k * 20 + 10) + ")"), T.append("text").attr("x", R + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(L[0]).attr("transform", "translate(0," + (k * 20 + 10) + ")"), k += 1));
      }
    });
  }
  function et(d, u) {
    mt(f, d, u, Y);
  }
  function U(d) {
    _t(f, d, Y);
  }
  function it(d) {
    gt(f, d);
  }
  function B(d) {
    ht(f, d);
  }
  const $ = xt();
  return { init: x, setMode: B, crosses: H, mount: et, update: U, destroy: it, singleSize: $ };
}
function Vt({
  prefix: o = "",
  t: e = (h) => h,
  mode: M = "table",
  d3: q = null,
  graph: E = null
} = {}) {
  let h = [];
  const n = ft(M);
  let _ = [], a = {};
  function f(B, $, d) {
    _ = $ || [], h = d || [], a = {};
    for (const u of _) a[u] = 0;
  }
  function x(B, $, d) {
    let u = "";
    for (const g in _)
      switch (_[g]) {
        case 0:
          B[_[g]] != 0 ? u += D(B[_[g]]) + `<a href="${o}/data/input/demand/?noautofilter&due__gte=` + $.colModel.startdate + "&due__lt=" + $.colModel.enddate + "&item__name__ico=" + N(d.item) + "&status__in=" + N("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : u += "0<br>";
          break;
        case 2:
          B[_[g]] != 0 ? u += D(B[_[g]]) + `<a href="${o}/data/input/demand/?noautofilter&deliverydate__gte=` + $.colModel.enddate + "&due__lt=" + $.colModel.enddate + "&item__name__ico=" + N(d.item) + "&status__in=" + N("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : u += "0<br>";
          break;
        default:
          u += D(B[_[g]]) + "<br>";
      }
    return u;
  }
  function V(B, $ = null) {
    $ && (n.mountRoot = $);
    const d = $ || n.mountRoot, u = q;
    if (!u) return;
    const g = E, s = window.jQuery;
    s("#curerror").html("");
    const v = bt(d), W = !!v, t = W ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, c = W ? wt(v, "#graph", "#graph") : { width: ut(d, "#grid_graph"), height: 80 }, i = Math.max(c.width - t.left - t.right, 0), p = c.height - t.top - t.bottom, R = [];
    let O = 0;
    for (const b in h)
      R.push(h[b].name), O = Math.max(h[b].name.length, O);
    const C = u.scale.ordinal().domain(R).rangeRoundBands([0, i], 0), F = C.rangeBand();
    !W && n.currentMode === "graph" && g && g.header && g.header(t.left, C);
    const z = u.scale.linear().rangeRound([p, 0]);
    vt({ hostEl: d, singleEl: v, single: W }).forEach((b, ot) => {
      s(b).html("");
      const I = u.select(b).append("svg").attr("class", "graphcell").attr("width", i + t.left + t.right).attr("height", p + t.top + t.bottom).append("g").attr("transform", "translate(" + t.left + "," + t.top + ")");
      let K = 0, Z = 0;
      const w = [];
      for (const y in h) {
        const l = B.rows[ot][h[y].name];
        w.push({
          item: B.rows[ot].item,
          bucket: y,
          demand: l[0],
          supply: l[1],
          backlog: l[2],
          reasons: l[3]
        }), l[2] < Z && 2 in a && (Z = l[2]), l[0] > K && 0 in a && (K = l[0]), l[1] > K && 1 in a && (K = l[1]), l[2] > K && 2 in a && (K = l[2]);
      }
      z.domain([Z, K]);
      const P = z(0);
      if (I.selectAll("g").data(w).enter().append("g").attr(
        "transform",
        (y) => "translate(" + C(h[y.bucket].name) + ",0)"
      ).each(function(y) {
        const l = u.select(this);
        y.demand > 0 && 0 in a && l.append("rect").attr("width", F / 2).attr("height", P - z(y.demand)).attr("x", F / 2).attr("y", z(y.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), y.supply > 0 && 1 in a && l.append("rect").attr("width", F / 2).attr("height", P - z(y.supply)).attr("y", z(y.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), l.append("rect").attr("height", p).attr("width", F).attr("fill-opacity", 0).on("click", function(r) {
          u.event.defaultPrevented || r.demand == 0 && r.backlog == 0 || (u.select("#tooltip").style("display", "none"), window.location = `${o}/data/input/demand/?noautofilter&deliverydate__gte=${h[r.bucket].startdate}&due__lt=${h[r.bucket].enddate}&item__name=${N(r.item)}&status__in=open,quote`, u.event.stopPropagation());
        }).on("mouseenter", function(r) {
          let m = '<div style="text-align:center; font-weight:bold">' + h[r.bucket].name + "</div><table><tr><td>" + S(e("sales orders")) + '</td><td style="text-align:center">' + D(r.demand) + "</td></tr><tr><td>" + S(e("supply")) + '</td><td style="text-align:center">' + D(r.supply) + "</td></tr><tr><td>" + S(e("backlog")) + '</td><td style="text-align:center">' + D(r.backlog) + "</td></tr></table>";
          if (r.reasons) {
            m += '<div style="text-align:center; font-weight:bold">' + S(e("constraints")) + '</div><table style="white-space:nowrap">';
            for (const T of r.reasons)
              m += "<tr><td>" + T[0] + "</td><td>" + T[1] + "</td></tr>";
            m += "</table>";
          }
          g && g.showTooltip(m);
        }).on("mouseleave", () => g && g.hideTooltip()).on("mousemove", () => g && g.moveTooltip());
      }), 2 in a) {
        const y = u.svg.line().x((l) => C(h[l.bucket].name) + F / 2).y((l) => z(l.backlog));
        I.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", y(w));
      }
      const G = u.svg.axis().scale(z).orient("left").tickFormat(u.format("s"));
      if (!W && g && g.miniAxis)
        I.append("g").attr("class", "miniaxis").call(g.miniAxis.bind(G));
      else {
        I.append("g").attr("class", "y axis").call(G);
        const y = Math.ceil(h.length / i * O * 10) || 1, l = [];
        for (const k in h)
          k % y === 0 && l.push(h[k].name);
        const r = u.svg.axis().scale(C).tickValues(l).orient("bottom");
        I.append("g").attr("class", "x axis").attr("transform", "translate(0," + p + ")").call(r);
        const m = I.append("g"), T = [
          [1, S(e("sales orders")), "var(--frepple-color-consumed, #F6BD0F)"],
          [2, S(e("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [3, S(e("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let Q = 0;
        for (const k of T)
          k[0] in a && (m.append("rect").attr("x", i + 82).attr("width", 18).attr("height", 18).style("fill", k[2]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), m.append("text").attr("x", i + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(k[1]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), Q += 1);
      }
    });
  }
  function H(B, $) {
    mt(n, B, $, V);
  }
  function Y(B) {
    _t(n, B, V);
  }
  function et(B) {
    gt(n, B);
  }
  function U(B) {
    ht(n, B);
  }
  const it = xt();
  return { init: f, setMode: U, crosses: x, mount: H, update: Y, destroy: et, singleSize: it };
}
function Ut({ prefix: o = "", t: e = (h) => h, mode: M = "table", d3: q = null, graph: E = null } = {}) {
  let h = [];
  const n = ft(M);
  let _ = [], a = {};
  function f(B, $, d) {
    _ = $ || [], h = d || [], a = {};
    for (const u of _) a[u] = 0;
  }
  function x(B, $, d) {
    let u = "";
    for (const g in _)
      switch (_[g]) {
        case 1:
          B[_[g]] != 0 ? u += D(B[_[g]]) + `<a href="${o}/data/input/demand/?noautofilter&due__gte=` + $.colModel.startdate + "&due__lt=" + $.colModel.enddate + "&item__name=" + N(d.item) + "&status_in=" + N("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : u += "0<br>";
          break;
        case 4:
          B[_[g]] != 0 ? u += D(B[_[g]]) + `<a href="${o}/data/input/demand/?noautofilter&item__name=` + N(d.item) + "&deliverydate__gte=" + $.colModel.enddate + "&due__lt=" + $.colModel.enddate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : u += "0<br>";
          break;
        default:
          u += D(B[_[g]]) + "<br>";
      }
    return u;
  }
  function V(B, $ = null) {
    $ && (n.mountRoot = $);
    const d = $ || n.mountRoot, u = q;
    if (!u) return;
    const g = E, s = window.jQuery;
    s("#curerror").html("");
    const v = bt(d), W = !!v, t = W ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, c = W ? wt(v, "#graph", "#graph") : { width: ut(d, "#grid_graph"), height: 80 }, i = Math.max(c.width - t.left - t.right, 0), p = c.height - t.top - t.bottom, R = [];
    let O = 0;
    for (const b in h)
      R.push(h[b].name), O = Math.max(h[b].name.length, O);
    const C = u.scale.ordinal().domain(R).rangeRoundBands([0, i], 0), F = C.rangeBand();
    !W && n.currentMode === "graph" && g && g.header && g.header(t.left, C);
    const z = u.scale.linear().rangeRound([p, 0]);
    vt({ hostEl: d, singleEl: v, single: W }).forEach((b, ot) => {
      s(b).html("");
      const I = u.select(b).append("svg").attr("class", "graphcell").attr("width", i + t.left + t.right).attr("height", p + t.top + t.bottom).append("g").attr("transform", "translate(" + t.left + "," + t.top + ")");
      let K = 0, Z = 0;
      const w = [];
      for (const y in h) {
        const l = B.rows[ot][h[y].name];
        w.push({
          item: B.rows[ot].item,
          bucket: y,
          forecast: l[0],
          orders: l[1],
          demand: l[2],
          supply: l[3],
          backlog_o: l[4],
          backlog_f: l[5],
          backlog: l[6],
          reasons: l[7]
        }), l[6] < Z && 6 in a && (Z = l[6]), l[2] > K && 2 in a && (K = l[2]), l[3] > K && 3 in a && (K = l[3]), l[6] > K && 6 in a && (K = l[6]);
      }
      z.domain([Z, K]);
      const P = z(0);
      if (I.selectAll("g").data(w).enter().append("g").attr("transform", (y) => "translate(" + C(h[y.bucket].name) + ",0)").on("click", function(y) {
        u.event.defaultPrevented || y.orders == 0 && y.backlog_o == 0 || (u.select("#tooltip").style("display", "none"), window.location = `${o}/data/input/demand/?noautofilter&item__name=${N(y.item)}&deliverydate__gte=${h[y.bucket].startdate}&due__lt=${h[y.bucket].enddate}&status__in=open,quote`, u.event.stopPropagation());
      }).each(function(y) {
        const l = u.select(this);
        y.demand > 0 && 2 in a && l.append("rect").attr("width", F / 2).attr("height", P - z(y.demand)).attr("x", F / 2).attr("y", z(y.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), y.supply > 0 && 3 in a && l.append("rect").attr("width", F / 2).attr("height", P - z(y.supply)).attr("y", z(y.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), l.append("rect").attr("height", p).attr("width", F).attr("fill-opacity", 0).on("mouseenter", function() {
          let r = '<div style="text-align:center; font-weight:bold">' + h[y.bucket].name + "</div><table>";
          if (y.forecast != 0 && (r += "<tr><td>" + S(e("net forecast")) + '</td><td style="text-align:center">' + D(y.forecast) + "</td></tr>"), y.orders != 0 && (r += "<tr><td>" + S(e("sales orders")) + '</td><td style="text-align:center">' + D(y.orders) + "</td></tr>"), y.demand == 0 && (r += "<tr><td>" + S(e("demand")) + '</td><td style="text-align:center">0</td></tr>'), r += "</td></tr><tr><td>" + S(e("supply")) + '</td><td style="text-align:center">' + D(y.supply) + "</td></tr>", y.backlog_o != 0 && (r += "<tr><td>" + S(e("sales order backlog")) + '</td><td style="text-align:center">' + D(y.backlog_o) + "</td></tr>"), y.backlog_f != 0 && (r += "<tr><td>" + S(e("forecast backlog")) + '</td><td style="text-align:center">' + D(y.backlog_f) + "</td></tr>"), y.backlog == 0 && (r += "<tr><td>" + S(e("backlog")) + '</td><td style="text-align:center">0</td></tr>'), r += "</table>", y.reasons) {
            r += '<div style="text-align:center; font-weight:bold">' + S(e("constraints")) + '</div><table style="white-space:nowrap">';
            for (const m of y.reasons) r += "<tr><td>" + m[0] + "</td><td>" + m[1] + "</td></tr>";
            r += "</table>";
          }
          g && g.showTooltip(r);
        }).on("mouseleave", () => g && g.hideTooltip()).on("mousemove", () => g && g.moveTooltip());
      }), 6 in a || 4 in a || 5 in a) {
        const y = u.svg.line().x((l) => C(h[l.bucket].name) + F / 2).y((l) => z(l.backlog));
        I.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", y(w));
      }
      const G = u.svg.axis().scale(z).orient("left").tickFormat(u.format("s"));
      if (!W && g && g.miniAxis)
        I.append("g").attr("class", "miniaxis").call(g.miniAxis.bind(G));
      else {
        I.append("g").attr("class", "y axis").call(G);
        const y = Math.ceil(h.length / i * O * 10) || 1, l = [];
        for (const k in h) k % y === 0 && l.push(h[k].name);
        const r = u.svg.axis().scale(C).tickValues(l).orient("bottom");
        I.append("g").attr("class", "x axis").attr("transform", "translate(0," + p + ")").call(r);
        const m = I.append("g"), T = [
          [2, S(e("demand")), "var(--frepple-color-consumed, #F6BD0F)"],
          [3, S(e("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [6, S(e("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let Q = 0;
        for (const k of T)
          k[0] in a && (m.append("rect").attr("x", i + 82).attr("width", 18).attr("height", 18).style("fill", k[2]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), m.append("text").attr("x", i + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(k[1]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), Q += 1);
      }
    });
  }
  function H(B, $) {
    mt(n, B, $, V);
  }
  function Y(B) {
    _t(n, B, V);
  }
  function et(B) {
    gt(n, B);
  }
  function U(B) {
    ht(n, B);
  }
  const it = xt({ low: 480, tall: 400, short: 420 });
  return { init: f, setMode: U, crosses: x, mount: H, update: Y, destroy: et, singleSize: it };
}
function Rt({ prefix: o = "", t: e = (n) => n, dateStyleWithHours: M = !1, mode: q = "table", d3: E = null, graph: h = null } = {}) {
  let n = [];
  const _ = ft(q);
  let a = [], f = {};
  function x(d, u, g) {
    a = u || [], n = g || [], f = {};
    for (const s of a) f[s] = 0;
  }
  const V = (d, u) => `${o}/data/input/manufacturingorder/?noautofilter&operation__name=${N(d)}${u}`;
  function H(d, u, g) {
    let s = "";
    for (const v in a) {
      const W = a[v], t = g.operation, c = u.colModel.startdate, i = u.colModel.enddate, p = M ? "lte=" : "lt=", R = M ? "gt=" : "gte=";
      switch (W) {
        case 0:
          d[0] != 0 ? s += D(d[0]) + lt(V(t, `&startdate__gte=${c}&startdate__lt=${i}&status=proposed`)) : s += "0";
          break;
        case 1:
          d[1] != 0 ? s += D(d[1]) + lt(V(t, `&startdate__gte=${c}&startdate__lt=${i}`)) : s += "0";
          break;
        case 2:
          d[2] != 0 ? s += D(d[2]) + lt(V(t, `&enddate__gte=${c}&enddate__lt=${i}&status=proposed`)) : s += "0";
          break;
        case 3:
          d[3] != 0 ? s += D(d[3]) + lt(V(t, `&enddate__gte=${c}&enddate__lt=${i}`)) : s += "0";
          break;
        case 4:
          d[4] != 0 ? s += D(d[4]) + lt(V(t, `&startdate__${p}${i}&enddate__${R}${c}&status=proposed`)) : s += "0";
          break;
        case 5:
          d[5] != 0 ? s += D(d[5]) + lt(V(t, `&startdate__${p}${i}&enddate__${R}${c}`)) : s += "0";
          break;
        default:
          s += D(d[W]);
      }
      s += "<br>";
    }
    return s;
  }
  function Y(d, u = null) {
    u && (_.mountRoot = u);
    const g = u || _.mountRoot, s = E;
    if (!s) return;
    const v = h, W = window.jQuery;
    W("#curerror").html("");
    const t = bt(g), c = !!t, i = c ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, p = c ? wt(t, "#graph", "#graph") : { width: ut(g, "#grid_graph"), height: 80 }, R = Math.max(p.width - i.left - i.right, 0), O = p.height - i.top - i.bottom, C = [];
    let F = 0;
    for (const I in n)
      C.push(n[I].name), F = Math.max(n[I].name.length, F);
    const z = s.scale.ordinal().domain(C).rangeRoundBands([0, R], 0), X = z.rangeBand();
    !c && _.currentMode === "graph" && v && v.header && v.header(i.left, z);
    const b = s.scale.linear().rangeRound([O, 0]);
    vt({ hostEl: g, singleEl: t, single: c }).forEach((I, K) => {
      W(I).html("");
      const Z = s.select(I).append("svg").attr("class", "graphcell").attr("width", R + i.left + i.right).attr("height", O + i.top + i.bottom).append("g").attr("transform", "translate(" + i.left + "," + i.top + ")");
      let w = 0;
      const P = [];
      for (const r in n) {
        const m = d.rows[K][n[r].name];
        P.push({
          operation: d.rows[K].operation,
          bucket: r,
          proposed_start: m[0],
          total_start: m[1],
          proposed_end: m[2],
          total_end: m[3],
          proposed_production: m[4],
          total_production: m[5]
        }), m[1] > w && 1 in f ? w = m[1] : m[0] > w && 0 in f && (w = m[0]), m[3] > w && 3 in f ? w = m[3] : m[2] > w && 2 in f && (w = m[2]), m[5] > w && 5 in f ? w = m[5] : m[4] > w && 4 in f && (w = m[4]);
      }
      b.domain([0, w]);
      let G = 0;
      const y = [0, 1, 2];
      0 in f || 1 in f ? G++ : (y[1]--, y[2]--), 2 in f || 3 in f ? G++ : y[2]--, (4 in f || 5 in f) && G++, Z.selectAll("g").data(P).enter().append("g").attr("transform", (r) => "translate(" + z(n[r.bucket].name) + ",0)").each(function(r) {
        const m = s.select(this), T = r.operation, Q = n[r.bucket];
        let k = b(0);
        const L = (j, rt, tt) => {
          const A = m.append("rect").attr("width", X / G).attr("x", j * X / G).attr("y", k).attr("height", b(0) - k).style("fill", rt);
          return tt && A.on("click", tt), A;
        };
        if (r.total_start > r.proposed_start && 1 in f && (k = b(r.total_start - r.proposed_start), L(y[0], "var(--frepple-color-produced-confirmed, #113C5E)", function() {
          s.event.defaultPrevented || r.total_start == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${o}/data/input/manufacturingorder/?noautofilter&operation__name=${N(T)}&startdate__lt=${Q.enddate}&startdate__gte=${Q.startdate}`, s.event.stopPropagation());
        })), r.proposed_start > 0 && (0 in f || 1 in f)) {
          const j = b(r.total_start), rt = k;
          k = j, L(y[0], "var(--frepple-color-produced, #2B95EC)", function() {
            s.event.defaultPrevented || r.total_start == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${o}/data/input/manufacturingorder/?noautofilter&operation__name=${N(T)}&startdate__lt=${Q.enddate}&startdate__gte=${Q.startdate}`, s.event.stopPropagation());
          }).attr("height", rt - j);
        }
        if (k = b(0), r.total_production > r.proposed_production && 5 in f && (k = b(r.total_production - r.proposed_production), L(y[1], "#0C3B00", function() {
          s.event.defaultPrevented || r.total_production == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${o}/data/input/manufacturingorder/?noautofilter&operation__name=${N(T)}&startdate__${M ? "lte=" : "lt="}${Q.enddate}&enddate__${M ? "gt=" : "gte="}${Q.startdate}`, s.event.stopPropagation());
        })), r.proposed_production > 0 && (4 in f || 5 in f)) {
          const j = b(r.total_production), rt = k;
          k = j, L(y[1], "var(--frepple-color-inventory, #8BBA00)", function() {
            s.event.defaultPrevented || r.total_production == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${o}/data/input/manufacturingorder/?noautofilter&operation__name=${N(T)}&startdate__lt=${Q.enddate}&enddate__gt=${Q.startdate}`, s.event.stopPropagation());
          }).attr("height", rt - j);
        }
        if (k = b(0), r.total_end > r.proposed_end && 3 in f && (k = b(r.total_end - r.proposed_end), L(y[2], "var(--frepple-color-consumed-confirmed, #7B5E08)", function() {
          s.event.defaultPrevented || r.total_end == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${o}/data/input/manufacturingorder/?noautofilter&operation__name=${N(T)}&enddate__lte=${Q.enddate}&enddate__gt=${Q.startdate}`, s.event.stopPropagation());
        })), r.proposed_end > 0 && (2 in f || 3 in f)) {
          const j = b(r.total_end), rt = k;
          k = j, L(y[2], "var(--frepple-color-consumed, #F6BD0F)", function() {
            s.event.defaultPrevented || r.total_end == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${o}/data/input/manufacturingorder/?noautofilter&operation__name=${N(T)}&enddate__lte=${Q.enddate}&enddate__gt=${Q.startdate}`, s.event.stopPropagation());
          }).attr("height", rt - j);
        }
        m.append("rect").attr("height", O).attr("width", X).attr("fill-opacity", 0).on("click", function() {
          s.event.defaultPrevented || r.total_start == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${o}/data/input/manufacturingorder/?noautofilter&operation__name=${N(T)}&startdate__lt=${Q.enddate}&enddate__gte=${Q.startdate}`, s.event.stopPropagation());
        }).on("mouseenter", function() {
          v && v.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + Q.name + "</div><table><tr><td>" + S(e("proposed starts")) + '</td><td style="text-align:center">' + D(r.proposed_start) + "</td></tr><tr><td>" + S(e("total starts")) + '</td><td style="text-align:center">' + D(r.total_start) + "</td></tr><tr><td>" + S(e("proposed ends")) + '</td><td style="text-align:center">' + D(r.proposed_end) + "</td></tr><tr><td>" + S(e("total ends")) + '</td><td style="text-align:center">' + D(r.total_end) + "</td></tr><tr><td>" + S(e("proposed production")) + '</td><td style="text-align:center">' + D(r.proposed_production) + "</td></tr><tr><td>" + S(e("total production")) + '</td><td style="text-align:center">' + D(r.total_production) + "</td></tr></table>"
          );
        }).on("mouseleave", () => v && v.hideTooltip()).on("mousemove", () => v && v.moveTooltip());
      });
      const l = s.svg.axis().scale(b).orient("left").tickFormat(s.format("s"));
      if (!c && v && v.miniAxis)
        Z.append("g").attr("class", "miniaxis").call(v.miniAxis.bind(l));
      else {
        Z.append("g").attr("class", "y axis").call(l);
        const r = Math.ceil(n.length / R * F * 10) || 1, m = [];
        for (const j in n) j % r === 0 && m.push(n[j].name);
        const T = s.svg.axis().scale(z).tickValues(m).orient("bottom");
        Z.append("g").attr("class", "x axis").attr("transform", "translate(0," + O + ")").call(T);
        const Q = Z.append("g"), k = [
          [S(e("approved and confirmed starts")), "var(--frepple-color-produced-confirmed, #113C5E)"],
          [S(e("proposed starts")), "var(--frepple-color-produced, #2B95EC)"],
          [S(e("approved and confirmed ends")), "var(--frepple-color-consumed-confirmed, #7B5E08)"],
          [S(e("proposed ends")), "var(--frepple-color-consumed, #F6BD0F)"],
          [S(e("approved and confirmed production")), "#0C3B00"],
          [S(e("proposed production")), "var(--frepple-color-inventory, #8BBA00)"]
        ];
        let L = 0;
        for (const j of a)
          Q.append("rect").attr("x", R + 82).attr("width", 18).attr("height", 18).style("fill", k[j][1]).attr("transform", "translate(0," + (L * 20 + 10) + ")"), Q.append("text").attr("x", R + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(k[j][0]).attr("transform", "translate(0," + (L * 20 + 10) + ")"), L++;
      }
    });
  }
  function et(d, u) {
    mt(_, d, u, Y);
  }
  function U(d) {
    _t(_, d, Y);
  }
  function it(d) {
    gt(_, d);
  }
  function B(d) {
    ht(_, d);
  }
  const $ = xt();
  return { init: x, setMode: B, crosses: H, mount: et, update: U, destroy: it, singleSize: $ };
}
const Ft = {
  purchase: {
    path: "purchaseorder",
    idFields: ["item", "location", "supplier"],
    query: ["item__name", "location__name", "supplier__name"],
    labels: ["proposed ordering", "total ordering", "proposed receiving", "total receiving", "proposed on order", "total on order"],
    rowLine: "total_on_order"
  },
  distribution: {
    path: "distributionorder",
    idFields: ["item", "origin", "destination"],
    query: ["item__name", "origin__name", "destination__name"],
    labels: ["proposed shipping", "total shipping", "proposed receiving", "total receiving", "proposed in transit", "total in transit"],
    rowLine: "total_in_transit"
  }
};
function Bt({ prefix: o = "", t: e = (n) => n, kind: M = "purchase", mode: q = "table", d3: E = null, graph: h = null } = {}) {
  const n = Ft[M] || Ft.purchase;
  let _ = [];
  const a = ft(q);
  let f = [], x = {};
  function V(d, u, g) {
    f = u || [], _ = g || [], x = {};
    for (const s of f) x[s] = 0;
  }
  function H(d) {
    let u = `${o}/data/input/${n.path}/?noautofilter`;
    return n.query.forEach((g, s) => {
      u += `&${g}=${N(d[n.idFields[s]])}`;
    }), u;
  }
  function Y(d, u, g) {
    let s = "";
    for (const v in f) {
      const W = f[v], t = u.colModel.startdate, c = u.colModel.enddate;
      let i = null;
      switch (W) {
        case 0:
          i = `&startdate__gte=${t}&startdate__lt=${c}&status=proposed`;
          break;
        case 1:
          i = `&startdate__gte=${t}&startdate__lt=${c}`;
          break;
        case 2:
          i = `&enddate__gte=${t}&enddate__lt=${c}&status=proposed`;
          break;
        case 3:
          i = `&enddate__gte=${t}&enddate__lt=${c}`;
          break;
        case 4:
          i = `&startdate__lt=${c}&enddate__gte=${c}&status=proposed`;
          break;
        case 5:
          i = `&startdate__lt=${c}&enddate__gte=${c}`;
          break;
        default:
          i = null;
      }
      if (i === null) {
        s += D(d[W]) + "<br>";
        continue;
      }
      d[W] != 0 ? s += D(d[W]) + `&nbsp;<a href="${H(g)}${i}"><span class="context cross fa fa-caret-right"></span></a><br>` : s += "0<br>";
    }
    return s;
  }
  function et(d, u = null) {
    u && (a.mountRoot = u);
    const g = u || a.mountRoot, s = E;
    if (!s) return;
    const v = h, W = window.jQuery;
    W("#curerror").html("");
    const t = { top: 0, right: 0, bottom: 0, left: 50 }, c = Math.max(ut(g, "#grid_graph") - t.left - t.right, 0), i = 80 - t.top - t.bottom, p = [];
    let R = 0;
    for (const z in _)
      p.push(_[z].name), R = Math.max(_[z].name.length, R);
    const O = s.scale.ordinal().domain(p).rangeRoundBands([0, c], 0), C = O.rangeBand();
    a.currentMode === "graph" && v && v.header && v.header(t.left, O);
    const F = s.scale.linear().rangeRound([i, 0]);
    W(g || "#grid").find(".graph").each(function(z) {
      W(this).html("");
      const X = s.select(this).append("svg").attr("class", "graphcell").attr("width", c + t.left + t.right).attr("height", i + t.top + t.bottom).append("g").attr("transform", "translate(" + t.left + "," + t.top + ")");
      let b = 0;
      const ot = [];
      for (const w in _) {
        const P = d.rows[z][_[w].name];
        ot.push({
          _row: d.rows[z],
          bucket: w,
          proposed_start: P[0],
          total_start: P[1],
          proposed_end: P[2],
          total_end: P[3],
          proposed_x: P[4],
          total_x: P[5]
        }), P[1] > b && 1 in x ? b = P[1] : P[0] > b && 0 in x && (b = P[0]), P[3] > b && 3 in x ? b = P[3] : P[2] > b && 2 in x && (b = P[2]), P[5] > b && 5 in x && (b = P[5]);
      }
      F.domain([0, b]);
      let I = 0;
      const K = [0, 1];
      if (0 in x || 1 in x ? I++ : K[1]--, (2 in x || 3 in x) && I++, X.selectAll("g").data(ot).enter().append("g").attr("transform", (w) => "translate(" + O(_[w.bucket].name) + ",0)").each(function(w) {
        const P = s.select(this), G = w._row, y = _[w.bucket], l = `${H(G)}&startdate__lt=${y.enddate}&startdate__gte=${y.startdate}`, r = `${H(G)}&enddate__lt=${y.enddate}&enddate__gte=${y.startdate}`;
        let m = F(0);
        const T = (k, L, j) => {
          const rt = P.append("rect").attr("width", C / I).attr("x", k * C / I).attr("y", m).attr("height", F(0) - m).style("fill", L);
          return j && rt.on("click", j), rt;
        }, Q = (k) => function() {
          s.select("#tooltip").style("display", "none"), window.location = k, s.event.stopPropagation();
        };
        if (w.total_start > w.proposed_start && 1 in x && (m = F(w.total_start - w.proposed_start), T(K[0], "var(--frepple-color-produced-confirmed, #113C5E)", Q(l))), w.proposed_start > 0 && (0 in x || 1 in x)) {
          const k = F(w.total_start), L = m;
          m = k, T(K[0], "var(--frepple-color-produced, #2B95EC)", Q(l)).attr("height", L - k);
        }
        if (m = F(0), w.total_end > w.proposed_end && 3 in x && (m = F(w.total_end - w.proposed_end), T(K[1], "var(--frepple-color-consumed-confirmed, #7B5E08)", Q(r))), w.proposed_end > 0 && (2 in x || 3 in x)) {
          const k = F(w.total_end), L = m;
          m = k, T(K[1], "var(--frepple-color-consumed, #F6BD0F)", Q(r)).attr("height", L - k);
        }
        P.append("rect").attr("height", i).attr("width", C).attr("fill-opacity", 0).on("click", Q(l)).on("mouseenter", function() {
          v && v.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + y.name + "</div><table><tr><td>" + S(e(n.labels[0])) + '</td><td style="text-align:center">' + D(w.proposed_start) + "</td></tr><tr><td>" + S(e(n.labels[1])) + '</td><td style="text-align:center">' + D(w.total_start) + "</td></tr><tr><td>" + S(e(n.labels[2])) + '</td><td style="text-align:center">' + D(w.proposed_end) + "</td></tr><tr><td>" + S(e(n.labels[3])) + '</td><td style="text-align:center">' + D(w.total_end) + "</td></tr><tr><td>" + S(e(n.labels[4])) + '</td><td style="text-align:center">' + D(w.proposed_x) + "</td></tr><tr><td>" + S(e(n.labels[5])) + '</td><td style="text-align:center">' + D(w.total_x) + "</td></tr></table>"
          );
        }).on("mouseleave", () => v && v.hideTooltip()).on("mousemove", () => v && v.moveTooltip());
      }), 5 in x) {
        const w = s.svg.line().x((P) => O(_[P.bucket].name) + C / 2).y((P) => F(P.total_x));
        X.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", w(ot));
      }
      const Z = s.svg.axis().scale(F).orient("left").tickFormat(s.format("s"));
      X.append("g").attr("class", "miniaxis").call(v.miniAxis.bind(Z));
    });
  }
  function U(d, u) {
    mt(a, d, u, et);
  }
  function it(d) {
    _t(a, d, et);
  }
  function B(d) {
    gt(a, d);
  }
  function $(d) {
    ht(a, d);
  }
  return { init: V, setMode: $, crosses: Y, mount: U, update: it, destroy: B };
}
function Kt(o, e, M) {
  let q;
  if (M.entity === "material") q = "input/buffer";
  else if (M.entity === "capacity") q = "input/resource";
  else if (M.entity === "forecast") {
    const E = M.owner.substring(0, M.owner.lastIndexOf(" - "));
    return o + '<a href="' + window.url_prefix + "/detail/forecast/forecast/" + window.admin_escape(E) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
  } else M.entity === "demand" ? q = "input/demand" : q = "input/operation";
  return window.jQuery.jgrid.htmlEncode(o) + '<a href="' + window.url_prefix + "/detail/" + q + "/" + window.admin_escape(o) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
}
function pt() {
  return { globals: { probfmt: Kt } };
}
function Jt({ prefix: o = "", t: e = (M) => M } = {}) {
  function M(_) {
    let a = parseInt(_.color);
    if (_.inventory_item || _.leadtime) {
      if (!isNaN(a))
        return a >= 100 && a < 999999 ? "#008000" : a === 0 ? "#f00" : a === 999999 ? "white" : (a = Math.round(a / 100 * 255), "rgb(255," + a + ",0)");
    } else {
      const f = Math.round(parseInt(_.delay) / 8640) / 10;
      if (parseInt(_.criticality) === 999) return "#f00";
      if (f < 0 || f === 0) return "#008000";
      if (f > 0)
        return a > 100 || a < 0 ? "#f00" : "rgb(255," + Math.round(a / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function q(_) {
    return typeof _ == "string" || _ instanceof String ? _.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : _;
  }
  function E(_, a, f) {
    const x = window.gantt, V = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, H = window.jQuery("#jqgh_grid_operationplans").width() || 1, Y = H / 1e4, et = 1e4 / H * 0.5, U = [], it = (f.operationplans || []).slice().sort(($, d) => {
      const u = Number($.start_ts ?? $.startdate ?? $.x ?? 0), g = Number(d.start_ts ?? d.startdate ?? d.x ?? 0);
      if (u !== g) return u - g;
      const s = Number($.end_ts ?? $.enddate ?? ($.x ?? 0) + ($.w ?? 0)), v = Number(d.end_ts ?? d.enddate ?? (d.x ?? 0) + (d.w ?? 0));
      if (s !== v) return s - v;
      const W = Number($.x) || 0, t = Number(d.x) || 0;
      if (W !== t) return W - t;
      const c = Number($.w) || 0, i = Number(d.w) || 0;
      return c !== i ? c - i : String($.reference || "").localeCompare(String(d.reference || ""));
    }), B = [];
    for (const $ of it) {
      const d = Number($.x) || 0, u = Math.max(Number($.w) || 0, 1), g = d + u;
      let s = 0;
      for (; s < U.length; ++s)
        if (d >= U[s] - et) {
          U[s] = g;
          break;
        }
      s >= U.length && U.push(g);
      const v = V[$.type] || "";
      let t = `<a href="${v ? `${o}/data/input/${v}/?reference=${encodeURIComponent(String($.reference || ""))}` : "#"}"><rect class="opplan" x="${d}" y="${-s * x.rowsize}" fill="${M($)}" width="${u}" height="${x.rowsize - 3}"`;
      $.status === "proposed" && (t += ' fill-opacity="0.5"');
      for (const [c, i] of Object.entries($))
        i != null && (c === "w" || c === "x" || (t += ` data-${c}="${q(String(i))}"`));
      t += "/></a>", B.push(t);
    }
    return B.push(
      `<line x1="${f.due}" y1="${x.rowsize}" x2="${f.due}" y2="-${U.length * x.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), B.push(
      `<line x1="${f.current}" y1="${x.rowsize}" x2="${f.current}" y2="-${U.length * x.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${x.rowsize * U.length + 3}px"><g class="transformer" transform="scale(${Y},1) translate(0, ${(U.length - 1) * x.rowsize + 3})" title="${U.length}">` + B.join(`
`) + "</g></svg>";
  }
  function h(_) {
    if (_ === void 0 || _ === "") return "";
    let a = "";
    for (const f in _)
      a += _[f] + `<a href="${o}/detail/input/resource/` + window.admin_escape(_[f]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return a;
  }
  function n() {
    const _ = this, a = (U) => window.jQuery(_).attr("data-" + U), f = window.gettext || ((U) => U);
    let x = "", V = Math.round(parseFloat(parseInt(a("delay"))) / 8640) / 10;
    V < 0.1 ? V = "" + -V + " days early" : V > 0.1 ? V = "" + V + " days late" : V = "on time", a("description") && (x += f("description") + ": " + a("description") + "<br>"), a("batch") && (x += f("batch") + ": " + a("batch") + "<br>");
    const H = a("type"), Y = (U) => window.grid ? window.grid.formatNumber(U) : U, et = (U) => f(U) + "<br>" + (a("operation") ? a("operation") + "<br>" : "") + f("reference") + ": " + a("reference") + "<br>" + x + f("start") + ": " + a("startdate") + "<br>" + f("end") + ": " + a("enddate") + "<br>" + f("quantity") + ": " + Y(parseFloat(a("quantity"))) + "<br>" + (a("required_quantity") != null ? f("required quantity") + ": " + Y(parseFloat(a("required_quantity"))) + "<br>" : "") + f("criticality") + ": " + a("criticality") + "<br>" + f("delay") + ": " + V + "<br>" + f("status") + ": " + f(a("status")) + "<br>";
    return H === "MO" ? et("manufacturing order") : H === "WO" ? et("work order") : H === "PO" ? et("purchase order").replace(
      "<br>",
      " " + a("item") + " @ " + a("location") + "<br>" + (a("supplier") ? f("supplier") + ": " + a("supplier") + "<br>" : "")
    ) : H === "DO" ? et("distribution order").replace(
      "<br>",
      " " + a("item") + " @ " + a("location") + "<br>" + (a("origin") ? f("origin") + ": " + a("origin") + "<br>" : "")
    ) : H === "STCK" ? f("inventory") + "<br>" + a("item") + " @ " + a("location") + "<br>" + f("quantity") + ": " + Y(parseFloat(a("quantity"))) + "<br>" : H === "DLVR" ? f("customer delivery") + "<br>" + x + a("item") + " @ " + a("location") + "<br>" + f("demand") + ": " + a("demand") + "<br>" + f("start") + ": " + a("startdate") + "<br>" + f("end") + ": " + a("enddate") + "<br>" + f("quantity") + ": " + Y(parseFloat(a("quantity"))) + "<br>" + f("criticality") + ": " + a("criticality") + "<br>" + f("delay") + ": " + V + "<br>" + f("status") + ": " + f(a("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: { ganttcell: E, reslistfmt: h, buildcolor: M, escapeAttribute: q, buildtooltip: n },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(_) {
      if (window.jQuery("#curerror").html(""), _.rows && _.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(e("This demand has not been planned"))
        );
        return;
      }
      window.jQuery("#grid").jqGrid("gridResize", { shrinkToFit: !1 }), window.jQuery("svg rect").each(function() {
        window.bootstrap.Tooltip.getOrCreateInstance(this, {
          title: n,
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
const st = Gt(Nt, "output"), ct = Wt(Et, "output"), Xt = [
  // Cross-tabulation reports. Each route owns its D3 pivot renderer via
  // rendererFactory (the routes are the registry); the output pivot view
  // only forwards it to <FrepplePivotGrid>.
  st("/buffer/", "output-buffer-list", "freppledb.output.views.buffer.OverviewReport", (o) => kt(o)),
  st("/buffer/:name(.+)/", "output-buffer-detail", "freppledb.output.views.buffer.OverviewReport", (o) => kt(o)),
  st("/buffer/item/:name(.+)/", "output-buffer-item", "freppledb.output.views.buffer.OverviewReport", (o) => kt(o)),
  // The demand report serves two Django renderers (with/without forecast);
  // the server picks via meta.renderer and the route honors it.
  st(
    "/demand/",
    "output-demand-list",
    "freppledb.output.views.demand.OverviewReport",
    (o, e) => e && e.renderer === "demand_forecast" ? Ut(o) : Vt(o)
  ),
  st("/distribution/", "output-distribution-list", "freppledb.output.views.operation.DistributionReport", (o) => Bt({ ...o, kind: "distribution" })),
  st("/operation/", "output-operation-list", "freppledb.output.views.operation.OverviewReport", (o) => Rt(o)),
  st("/operation/:name(.+)/", "output-operation-detail", "freppledb.output.views.operation.OverviewReport", (o) => Rt(o)),
  st("/purchase/", "output-purchase-list", "freppledb.output.views.operation.PurchaseReport", (o) => Bt({ ...o, kind: "purchase" })),
  // The resource report.
  st("/resource/", "output-resource", "freppledb.output.views.resource.OverviewReport", (o) => Mt(o)),
  st("/resource/:name(.+)/", "output-resource-detail", "freppledb.output.views.resource.OverviewReport", (o) => Mt(o)),
  // Problem and constraint reports. The routes own their cell formatters
  // via formatterFactory (the routes are the registry).
  ct("/problem/", "output-problem-list", "freppledb.output.views.problem.Report", () => pt()),
  ct("/constraint/", "output-constraint-list", "freppledb.output.views.constraint.BaseReport", () => pt()),
  ct("/constraintbuffer/:name(.+)/", "output-constraint-buffer", "freppledb.output.views.constraint.ReportByBuffer", () => pt()),
  ct("/constraintdemand/:name(.+)/", "output-constraint-demand", "freppledb.output.views.constraint.ReportByDemand", () => pt()),
  ct("/constraintoperation/:name(.+)/", "output-constraint-operation", "freppledb.output.views.constraint.ReportByOperation", () => pt()),
  ct("/constraintresource/:name(.+)/", "output-constraint-resource", "freppledb.output.views.constraint.ReportByResource", () => pt()),
  // The pegging tree. The route owns its tree renderer via treeFactory.
  ct("/demandpegging/:name(.+)/", "output-demandpegging", "freppledb.output.views.pegging.ReportByDemand", null, (o) => Jt(o))
], Yt = "/spa/api/output/context/", te = { app: "output", routes: Xt, contextPath: Yt };
export {
  Yt as contextPath,
  te as default,
  Xt as routes
};
