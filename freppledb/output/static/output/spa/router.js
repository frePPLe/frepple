import { PivotReportView as qt, GridReportView as Dt } from "@spa";
const Rt = (r, i) => (N, I, K, w, o) => ({
  path: N,
  name: I,
  component: r,
  props: { formatterFactory: w, treeFactory: o },
  meta: { app: i, reportKey: K }
}), Pt = (r, i) => (N, I, K, w) => ({
  path: N,
  name: I,
  component: r,
  props: { rendererFactory: w },
  meta: { app: i, reportKey: K }
});
function yt(r) {
  if (r)
    try {
      if (typeof r.matches == "function" && r.matches("#graph,[data-d3-single]"))
        return r;
      if (typeof r.querySelector == "function") {
        const i = r.querySelector("#graph,[data-d3-single]");
        if (i) return i;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function kt() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function wt(r, i, N) {
  const I = kt();
  let K = 0, w = 0;
  if (r && (K = r.clientWidth || 0, w = r.clientHeight || 0), (!K || !w) && I)
    try {
      !K && i && (K = I(i).width() || 0), !w && N && (w = I(N).height() || 0);
    } catch {
    }
  return { width: K, height: w };
}
function gt(r, i) {
  if (r && typeof r.querySelector == "function") {
    const I = r.querySelector(i);
    if (I && I.clientWidth) return I.clientWidth;
    if (r.clientWidth) return r.clientWidth;
  }
  const N = kt();
  if (N)
    try {
      const I = N(i).width();
      if (I) return I;
    } catch {
    }
  return 0;
}
function vt({ hostEl: r, singleEl: i, single: N }) {
  if (N) return i ? [i] : [];
  const I = kt(), K = r || (typeof document < "u" ? document : null);
  if (I && K)
    try {
      if (K === document) return I("#grid").find(".graph").toArray();
      const w = I(K).find(".graph").toArray();
      if (w.length) return w;
    } catch {
    }
  return K && typeof K.querySelectorAll == "function" ? Array.from(K.querySelectorAll(".graph")) : [];
}
function ht(r) {
  const i = r || (typeof document < "u" ? document : null);
  if (!(!i || typeof i.querySelectorAll != "function"))
    try {
      i.querySelectorAll("svg").forEach((N) => N.remove());
    } catch {
    }
}
const it = {
  inventory: "var(--frepple-color-inventory, #8BBA00)",
  safetystock: "var(--frepple-color-safetystock, #FF0000)",
  consumed: "var(--frepple-color-consumed, #F6BD0F)",
  consumedConfirmed: "var(--frepple-color-consumed-confirmed, #7B5E08)",
  produced: "var(--frepple-color-produced, #2B95EC)",
  producedConfirmed: "var(--frepple-color-produced-confirmed, #113C5E)",
  backlog: "var(--frepple-color-backlog, #000000)"
};
function $t({ prefix: r = "", t: i = (w) => w, mode: N = "table", d3: I = null, graph: K = null } = {}) {
  const w = {}, o = {};
  let _ = [], n = null, p = [], v = [], W = N;
  function E(t, a, l) {
    p = t || [], v = a || [], _ = l || [];
    for (const c in w) delete w[c];
    for (const c in o) delete o[c];
    for (let c = 0; c < p.length; c++)
      w[c] = p[c].key, o[p[c].key] = c;
  }
  const S = (t) => window.grid.formatNumber(t), Q = (t) => window.admin_escape(t);
  function G(t, a, l) {
    return `${r}/data/input/operationplanmaterial/buffer/${Q(t.buffer)}/?flowdate__gte=${a.colModel.startdate}&flowdate__lt=${a.colModel.enddate}` + (l ? `&${l}` : "") + "&noautofilter";
  }
  function tt(t) {
    return t.batch === void 0 || t.batch === "" ? "" : "&batch=" + Q(t.batch);
  }
  const rt = {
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
  function J(t, a, l) {
    if (t === "consumedSO" || t === "consumedFcst") {
      const c = t === "consumedSO";
      return `${r}/data/input/deliveryorder/consumed/${Q(a.item)}/${Q(a.location)}/${l.colModel.startdate}/${l.colModel.enddate}/?noautofilter${tt(a)}&orders=${c ? "True" : "False"}`;
    }
    if (t.startsWith("work_in_progress_mo")) {
      let c = "";
      return t === "work_in_progress_mo_confirmed" ? c = "&operationplan__status__in=confirmed,approved,completed&noautofilter" : t === "work_in_progress_mo_proposed" && (c = "&operationplan__status=proposed&noautofilter"), `${r}/data/input/manufacturingorder/operationplanmaterial/${Q(a.item)}/${Q(a.location)}/${l.colModel.enddate}/?noautofilter${tt(a)}${c}`;
    }
    if (t.startsWith("on_order_po") || t === "proposed_ordering") {
      if (t === "proposed_ordering")
        return `${r}/data/input/purchaseorder/?noautofilter&item=${Q(a.item)}&location=${Q(a.location)}&startdate__lt=${l.colModel.enddate}&startdate__gte=${l.colModel.startdate}&status=proposed${tt(a)}`;
      let c = "";
      return t === "on_order_po_confirmed" ? c = "&operationplan__status__in=confirmed,approved,completed" : t === "on_order_po_proposed" && (c = "&operationplan__status=proposed"), `${r}/data/input/purchaseorder/operationplanmaterial/${Q(a.item)}/${Q(a.location)}/${l.colModel.enddate}/?noautofilter${tt(a)}${c}`;
    }
    if (t.startsWith("in_transit_do")) {
      let c = "";
      return t === "in_transit_do_confirmed" ? c = "&operationplan__status__in=confirmed,approved,completed" : t === "in_transit_do_proposed" && (c = "&operationplan__status=proposed"), `${r}/data/input/distributionorder/operationplanmaterial/${Q(a.item)}/${Q(a.location)}/${l.colModel.enddate}/?noautofilter${tt(a)}${c}`;
    }
    if (t === "open_orders" || t === "total_demand") {
      const c = t === "open_orders" ? "due__" : "demand__due__", B = l.colModel.startdate;
      return `${r}/data/input/demand/?noautofilter&item=${Q(a.item)}&location=${Q(a.location)}&${c}gte=${B}&${c}${l.colModel.enddate ? "lt" : "lte"}=${l.colModel.enddate}${tt(a)}`;
    }
    if (t === "net_forecast")
      return `${r}/forecast/?noautofilter&item=${Q(a.item)}&location=${Q(a.location)}`;
    if (t === "order_backlog" || t === "forecast_backlog" || t === "total_backlog") {
      const c = t === "forecast_backlog" ? "orders=False&" : "";
      return `${r}/data/input/deliveryorder/?noautofilter&item=${Q(a.item)}&location=${Q(a.location)}&${c}duedate__lt=${l.colModel.enddate}&enddate__gte=${l.colModel.enddate}${tt(a)}`;
    }
    return rt[t] ? G(a, l, rt[t]) : null;
  }
  function et(t, a, l) {
    const c = t[o.startoh], B = t[o.safetystock];
    let k;
    c < 0 && !a.colModel.history ? k = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">' : c >= B || B === 0 || a.colModel.history ? k = "<div>" : k = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' + Math.round(c / B * 165) + ",0,0.2) 40%, rgba(255," + Math.round(c / B * 165) + ',0,0.2) 60%, white 100%)">';
    for (const C in v) {
      const x = w[v[C]];
      switch (x) {
        case "startohdoc":
          a.colModel.history || (k += t[v[C]]), k += "<br>";
          break;
        case "startoh":
          t[v[C]] !== null && (c < 0 || !(c >= B || B === 0) ? k += '<span style="color: red; font-weight: bold">' + S(t[v[C]]) + "</span>" : k += S(t[v[C]])), k += "<br>";
          break;
        case "safetystock":
          t[v[C]] !== null && (k += S(t[v[C]])), k += "<br>";
          break;
        case "color":
          a.colModel.history ? k += "<br>" : t[o.color] !== 0 ? k += S(
            l.is_ip_buffer === "True" ? t[o.color] : Math.abs(t[o.color])
          ) + (l.is_ip_buffer === "True" ? " %" : " days " + (t[o.color] < 0 ? "early" : "late")) + "<br>" : k += "0" + (l.is_ip_buffer === "True" ? " %" : "") + "<br>";
          break;
        default: {
          const H = p[v[C]];
          if (a.colModel.history) {
            k += "<br>";
            break;
          }
          if (H && H.hidden) {
            k += "<br>";
            break;
          }
          const q = t[o[x]];
          if (q !== 0 && q !== null && q !== void 0) {
            const T = J(x, l, a);
            k += S(q) + (T ? b(T) : "") + "<br>";
          } else k += "0<br>";
        }
      }
    }
    return k += "</div>", k;
  }
  function b(t) {
    return `&nbsp;<a href="${t}"><span class='context cross fa fa-caret-right'></span></a>`;
  }
  function j(t, a = null) {
    a && (n = a);
    const l = a || n, c = I;
    if (!c) return;
    const B = K;
    window.jQuery("#curerror").html("");
    const k = yt(l), C = !!k, x = C ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, H = C ? k : null, q = C ? wt(k, "#graph", "#graph") : { width: gt(l, "#grid_graph"), height: 80 }, T = Math.max(q.width - x.left - x.right, 0), V = q.height - x.top - x.bottom, z = /* @__PURE__ */ new Set();
    for (const m of v) z.add(p[m].key);
    const ot = [];
    let Y = 0;
    for (const m in _)
      ot.push(_[m].name), Y = Math.max(_[m].name.length, Y);
    const $ = c.scale.ordinal().domain(ot).rangeRoundBands([0, T], 0), D = $.rangeBand();
    !C && W === "graph" && B && B.header && B.header(x.left, $);
    const g = c.scale.linear().rangeRound([V, 0]);
    (C ? [H] : vt({ hostEl: l, singleEl: k, single: C })).forEach((m, f) => {
      window.jQuery(m).html("");
      const h = c.select(m).append("svg").attr("class", "graphcell").attr("width", T + x.left + x.right).attr("height", V + x.top + x.bottom).append("g").attr("transform", "translate(" + x.left + "," + x.top + ")");
      let U = 0, F = 0;
      const A = [];
      for (const nt in _) {
        const P = t.rows[f][_[nt].name];
        A.push({
          buffer: t.rows[f].buffer,
          bucket: nt,
          startinv: P[o.startoh],
          startohdoc: P[o.startohdoc],
          safetystock: P[o.safetystock],
          consumed: P[o.consumed],
          consumed_proposed: P[o.consumed_proposed],
          consumed_confirmed: P[o.consumed_confirmed],
          consumedMO: P[o.consumedMO],
          consumedDO: P[o.consumedDO],
          consumedMO_confirmed: P[o.consumedMO_confirmed],
          consumedMO_proposed: P[o.consumedMO_proposed],
          consumedDO_confirmed: P[o.consumedDO_confirmed],
          consumedDO_proposed: P[o.consumedDO_proposed],
          consumedSO: P[o.consumedSO],
          consumedFcst: P[o.consumedFcst],
          produced: P[o.produced],
          produced_confirmed: P[o.produced_confirmed],
          produced_proposed: P[o.produced_proposed],
          producedMO: P[o.producedMO],
          producedDO: P[o.producedDO],
          producedPO: P[o.producedPO],
          producedMO_proposed: P[o.producedMO_proposed],
          producedDO_proposed: P[o.producedDO_proposed],
          producedPO_proposed: P[o.producedPO_proposed],
          producedMO_confirmed: P[o.producedMO_confirmed],
          producedDO_confirmed: P[o.producedDO_confirmed],
          producedPO_confirmed: P[o.producedPO_confirmed],
          endinv: P[o.endoh],
          total_in_progress: P[o.total_in_progress],
          work_in_progress_mo: P[o.work_in_progress_mo],
          on_order_po: P[o.on_order_po],
          in_transit_do: P[o.in_transit_do],
          total_demand: P[o.total_demand],
          total_backlog: P[o.total_backlog],
          reasons: P[o.reasons]
        });
        for (const X of v) {
          const at = w[X];
          if (at === "startoh" || at === "safetystock" || at === "consumed" || at === "produced" || at === "endoh" || at === "total_backlog") {
            const ut = P[X];
            ut < F && (F = ut), ut > U && (U = ut);
          }
        }
      }
      g.domain([F, U]);
      const L = g(0);
      let Z;
      h.selectAll("g").data(A).enter().append("g").attr("transform", (nt) => "translate(" + $(_[nt.bucket].name) + ",0)").each(function(nt) {
        const P = c.select(this);
        if (nt.produced > 0 && z.has("produced")) {
          Z = g(nt.produced);
          const X = g(nt.produced_confirmed);
          nt.produced_confirmed > 0 && P.append("rect").attr("width", D / 2).attr("height", L - X).attr("x", D / 2).attr("y", X).style("fill", it.producedConfirmed), nt.produced_proposed > 0 && P.append("rect").attr("width", D / 2).attr("height", X - Z).attr("x", D / 2).attr("y", Z).style("fill", it.produced);
        }
        if (nt.consumed > 0 && z.has("consumed")) {
          Z = g(nt.consumed);
          const X = g(nt.consumed_confirmed);
          nt.consumed_confirmed > 0 && P.append("rect").attr("width", D / 2).attr("height", L - X).attr("y", X).style("fill", it.consumedConfirmed), nt.consumed_proposed > 0 && P.append("rect").attr("width", D / 2).attr("height", X - Z).attr("y", Z).style("fill", it.consumed);
        }
        P.append("rect").attr("height", V).attr("width", D).attr(
          "fill-opacity",
          (X) => X.startinv >= 0 && (X.startinv >= X.safetystock || X.safetystock === 0) ? 0 : 0.2
        ).attr("fill", (X) => X.startinv < 0 ? "url(#gradient_0)" : X.startinv >= X.safetystock || X.safetystock === 0 ? null : "url(#gradient_undefined)").on("click", function(X) {
          c.event.defaultPrevented || X.produced === 0 && X.consumed === 0 || (window.location = `${r}/data/input/operationplanmaterial/buffer/${Q(X.buffer)}/?noautofilter&flowdate__gte=${_[X.bucket].startdate}&flowdate__lt=${_[X.bucket].enddate}`, c.event.stopPropagation());
        }).on("mouseenter", function(X) {
          const at = e(X, _[X.bucket]);
          B && B.showTooltip && B.showTooltip(at);
        }).on("mouseleave", () => B && B.hideTooltip()).on("mousemove", () => B && B.moveTooltip());
      }), y(h, A, z, "total_backlog", "total_backlog", it.backlog, $, g, D), y(h, A, z, "safetystock", "safetystock", it.safetystock, $, g, D), z.has("startoh") ? y(h, A, z, "startoh", "startinv", it.inventory, $, g, D) : z.has("endoh") && y(h, A, z, "endoh", "endinv", it.inventory, $, g, D);
      const st = c.svg.axis().scale(g).orient("left").tickFormat(c.format("s"));
      if (!C && B && B.miniAxis)
        h.append("g").attr("class", "miniaxis").call(B.miniAxis.bind(st));
      else {
        h.append("g").attr("class", "y axis").call(st), F < 0 && U > 0 && h.append("line").attr("x1", 0).attr("x2", T).attr("y1", g(0)).attr("y2", g(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
        const nt = Math.ceil(_.length / T * Y * 10) || 1, P = [];
        for (const bt in _) bt % nt === 0 && P.push(_[bt].name);
        const X = c.svg.axis().scale($).tickValues(P).orient("bottom");
        h.append("g").attr("class", "x axis").attr("transform", "translate(0," + V + ")").call(X);
        const at = [];
        v.includes(parseInt(o.startoh)) ? at.push([i("start inventory"), it.inventory]) : v.includes(parseInt(o.endoh)) && at.push([i("end inventory"), it.inventory]), v.includes(parseInt(o.safetystock)) && at.push([i("safety stock"), it.safetystock]), at.push([i("consumed"), it.consumed]), at.push([i("consumed confirmed"), it.consumedConfirmed]), at.push([i("produced"), it.produced]), at.push([i("produced confirmed"), it.producedConfirmed]), v.includes(parseInt(o.total_backlog)) && at.push([i("total backlog"), it.backlog]);
        const ut = h.append("g");
        let xt = 0;
        for (const bt of at)
          ut.append("rect").attr("x", T + 82).attr("width", 18).attr("height", 18).style("fill", bt[1]).attr("transform", "translate(0," + (xt * 20 + 10) + ")"), ut.append("text").attr("x", T + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(bt[0]).attr("transform", "translate(0," + (xt * 20 + 10) + ")"), ++xt;
      }
    });
  }
  function y(t, a, l, c, B, k, C, x, H) {
    if (!l.has(c)) return;
    const q = I;
    if (!q) return;
    const T = q.svg.line().x((V) => C(_[V.bucket].name) + H / 2).y((V) => x(V[B]));
    t.append("svg:path").attr("class", "graphline").attr("stroke", k).attr("d", T(a));
  }
  function e(t, a) {
    const l = S;
    if (a.history)
      return '<div style="text-align:center; font-style:italic">' + i("Archived") + " " + a.name + "</div><table><tr><td>" + i("start inventory") + '</td><td class="text-end">' + l(t.startinv) + "</td></tr><tr><td>" + i("safety stock") + '</td><td class="text-end">' + l(t.safetystock) + "</td></tr></table>";
    let c = '<div style="text-align:center; font-weight:bold">' + a.name + "</div><table><tr><td>" + i("start inventory days of cover") + '</td><td class="text-end">' + t.startohdoc + " " + i("days") + "</td></tr><tr><td>" + i("start inventory") + '</td><td class="text-end">' + l(t.startinv);
    const B = [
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
    for (const [k, C, x] of B)
      C && (c += `</td></tr><tr><td>${i(k)}</td><td class="text-end">${x} ${l(C)}`);
    if (c += "</td></tr><tr><td>" + i("end inventory") + '</td><td class="text-end">= ' + l(t.startinv + t.produced - t.consumed), t.safetystock && (c += "</td></tr><tr><td>" + i("safety stock") + '</td><td class="text-end">' + l(t.safetystock)), t.total_in_progress && (c += "</td></tr><tr><td>" + i("total in progress") + '</td><td class="text-end">' + l(t.total_in_progress)), t.work_in_progress_mo && (c += "</td></tr><tr><td>" + i("work in progress MO") + '</td><td class="text-end">' + l(t.work_in_progress_mo)), t.on_order_po && (c += "</td></tr><tr><td>" + i("on order PO") + '</td><td class="text-end">' + l(t.on_order_po)), t.in_transit_do && (c += "</td></tr><tr><td>" + i("in transit DO") + '</td><td class="text-end">' + l(t.in_transit_do)), t.total_demand && (c += "</td></tr><tr><td>" + i("total demand") + '</td><td class="text-end">' + l(t.total_demand)), t.total_backlog && (c += "</td></tr><tr><td>" + i("total backlog") + '</td><td class="text-end">' + l(t.total_backlog)), c += "</td></tr></table>", t.reasons) {
      c += '<div style="text-align:center; font-weight:bold">' + i("constraints") + '</div><table style="white-space:nowrap">';
      for (const k of t.reasons) c += "<tr><td>" + k[0] + "</td><td>" + k[1] + "</td></tr>";
      c += "</table>";
    }
    return c;
  }
  function u(t, a) {
    n = t || null, a && j(a, t);
  }
  function O(t) {
    t && j(t, n);
  }
  function s(t) {
    try {
      ht(t || n);
    } catch {
    }
    n = null;
  }
  function M(t) {
    W = t || "table";
  }
  function R(t) {
    if (typeof window > "u" || !window.jQuery) return null;
    const a = window.jQuery;
    let c = a(window).height() - a(t).offset().top - v.length * 21 - 145;
    return c > 350 ? c = 350 : c < 200 && (c = 200), { width: a(window).width() - 60, height: c };
  }
  return { init: E, setMode: M, crosses: et, mount: u, update: O, destroy: s, singleSize: R, id_by_field: o, field_by_id: w };
}
function Ot({ prefix: r = "", t: i = (o) => o, dateStyleWithHours: N = !1, mode: I = "table", d3: K = null, graph: w = null } = {}) {
  let o = [], _ = [], n = {}, p = null, v = I;
  function W(y, e, u) {
    _ = e || [], o = u || [], n = {};
    for (const O of _) n[O] = 0;
  }
  function E(y) {
    v = y || "table";
  }
  const S = (y) => window.grid.formatNumber(y), Q = (y) => window.admin_escape(y), G = () => N;
  function tt(y, e, u) {
    let O = "";
    for (const s in _)
      switch (_[s]) {
        case 3:
          if (y[3] != 0) {
            const R = u.type, a = typeof R < "u" && String(R).includes("bucket") ? "&operationplan__startdate__gte=" : G() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
            O += S(y[3]) + `<a href="${r}/data/input/operationplanresource/resource/${Q(u.resource)}/?noautofilter&operationplan__startdate__lt=` + e.colModel.enddate + a + e.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
          } else O += "0<br>";
          break;
        case 4:
          y[4] > 95 ? O += '<span class="highutil">' + y[4] + "%</span><br>" : O += y[4] + "%<br>";
          break;
        default:
          O += S(y[_[s]]) + "<br>";
      }
    return O;
  }
  function rt(y, e = null) {
    e && (p = e);
    const u = e || p, O = K;
    if (!O) return;
    const s = w, M = window.jQuery;
    M("#curerror").html("");
    const R = yt(u), t = !!R, a = t ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, l = t ? wt(R, "#graph", "#graph") : { width: gt(u, "#grid_graph"), height: 80 }, c = Math.max(l.width - a.left - a.right, 0), B = l.height - a.top - a.bottom, k = [];
    let C = 0;
    for (const V in o)
      k.push(o[V].name), C = Math.max(o[V].name.length, C);
    const x = O.scale.ordinal().domain(k).rangeRoundBands([0, c], 0), H = x.rangeBand();
    !t && v === "graph" && s && s.header && s.header(a.left, x);
    const q = O.scale.linear().rangeRound([B, 0]);
    vt({ hostEl: u, singleEl: R, single: t }).forEach((V, z) => {
      M(V).html("");
      const ot = O.select(V).append("svg").attr("class", "graphcell").attr("width", c + a.left + a.right).attr("height", B + a.top + a.bottom).append("g").attr("transform", "translate(" + a.left + "," + a.top + ")");
      let Y = 0;
      const $ = [], D = [];
      for (const d in o) {
        const m = y.rows[z][o[d].name];
        $.push({
          resource: y.rows[z].resource,
          type: y.rows[z].type,
          bucket: d,
          available: m[0],
          unavailable: m[1],
          setup: m[2],
          load: m[3],
          perc: m[4],
          load_confirmed: m[5]
        }), 1 in n ? (m[0] + m[1] > Y && (Y = m[0] + m[1]), m[1] + m[2] + m[3] > Y && (Y = m[1] + m[2] + m[3])) : (m[0] > Y && (Y = m[0]), m[2] + m[3] > Y && (Y = m[2] + m[3]));
      }
      if (q.domain([0, Y]), ot.selectAll("g").data($).enter().append("g").attr("transform", (d) => "translate(" + x(o[d.bucket].name) + ",0)").each(function(d) {
        const m = O.select(this);
        let f = 0, h = 0, U = d.load, F = d.available - d.setup - U, A = 0;
        if (F < 0 && (A = -F, F = 0, U = d.available - d.setup), d.unavailable > 0 && 1 in n && (f = h + d.unavailable, m.append("rect").attr("width", H).attr("y", q(f)).attr("height", q(h) - q(f)).style("fill", "var(--frepple-color-capacity-unavailable, #F6BD0F)"), h = f), d.setup > 0 && 2 in n && (f = h + d.setup, m.append("rect").attr("width", H).attr("y", q(f)).attr("height", q(h) - q(f)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), h = f), d.load_confirmed > 0 && 5 in n && (f = h + d.load_confirmed, m.append("rect").attr("width", H).attr("y", q(f)).attr("height", q(h) - q(f)).style("fill", "var(--frepple-color-capacity-confirmed, #113C5E)"), h = f), U > 0 && 3 in n && (f = h + U, 5 in n && (f -= d.load_confirmed), m.append("rect").attr("width", H).attr("y", q(f)).attr("height", q(h) - q(f)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), h = f), A > 0 && (f = h + A, m.append("rect").attr("width", H).attr("y", q(f)).attr("height", q(h) - q(f)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in n) {
          const L = 1 in n ? d.available + d.unavailable : d.available;
          D.push([x(o[d.bucket].name), q(L)]), D.push([x(o[d.bucket].name) + H, q(L)]);
        }
        m.append("rect").attr("height", B).attr("width", H).attr("fill-opacity", 0).on("click", function(L) {
          if (O.event.defaultPrevented || L.load + L.setup == 0) return;
          O.select("#tooltip").style("display", "none");
          const Z = L.type, st = typeof Z < "u" && String(Z).includes("bucket");
          window.location = `${r}/data/input/operationplanresource/resource/${Q(L.resource)}/?noautofilter&operationplan__startdate__lt=${o[L.bucket].enddate}` + (st ? "&operationplan__startdate__gte=" : G() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + o[L.bucket].startdate, O.event.stopPropagation();
        }).on("mouseenter", function(L) {
          s && s.showTooltip && s.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + o[L.bucket].name + "&nbsp;" + L.perc + "%</div><table><tr><td>" + ct(i("available")) + '</td><td style="text-align:center">' + S(L.available) + "</td></tr><tr><td>" + ct(i("unavailable")) + '</td><td style="text-align:center">' + S(L.unavailable) + "</td></tr><tr><td>" + ct(i("setup")) + '</td><td style="text-align:center">' + S(L.setup) + "</td></tr><tr><td>" + ct(i("load")) + '</td><td style="text-align:center">' + S(L.load) + "</td></tr><tr><td>" + ct(i("load confirmed")) + '</td><td style="text-align:center">' + S(L.load_confirmed) + "</td></tr></table>"
          );
        }).on("mouseleave", () => s && s.hideTooltip()).on("mousemove", () => s && s.moveTooltip());
      }), 0 in n) {
        const d = O.svg.line().x((m) => m[0]).y((m) => m[1]);
        ot.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", d(D));
      }
      const g = O.svg.axis().scale(q).orient("left").tickFormat(O.format("s"));
      if (!t)
        s && s.miniAxis && ot.append("g").attr("class", "miniaxis").call(s.miniAxis.bind(g));
      else {
        ot.append("g").attr("class", "y axis").call(g);
        const d = Math.ceil(o.length / c * C * 10) || 1, m = [];
        for (const A in o) A % d === 0 && m.push(o[A].name);
        const f = O.svg.axis().scale(x).tickValues(m).orient("bottom");
        ot.append("g").attr("class", "x axis").attr("transform", "translate(0," + B + ")").call(f);
        const h = ot.append("g"), U = [
          [ct(i("available")), "var(--frepple-color-capacity-available, #8BBA00)", 0],
          [ct(i("unavailable")), "var(--frepple-color-capacity-unavailable, #F6BD0F)", 1],
          [ct(i("setup")), "var(--frepple-color-capacity-setup, #2B95EC)", 2],
          [ct(i("load")), "var(--frepple-color-capacity-load, #AFD8F8)", 3],
          [ct(i("load confirmed")), "var(--frepple-color-capacity-confirmed, #113C5E)", 4],
          [ct(i("overload")), "var(--frepple-color-capacity-overload, #FF0000)", -2]
        ];
        let F = 0;
        for (const A of U)
          A[2] !== -1 && (A[2] >= 0 && !(A[2] in n) || (h.append("rect").attr("x", c + 82).attr("width", 18).attr("height", 18).style("fill", A[1]).attr("transform", "translate(0," + (F * 20 + 10) + ")"), h.append("text").attr("x", c + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(A[0]).attr("transform", "translate(0," + (F * 20 + 10) + ")"), F += 1));
      }
    });
  }
  function J(y, e) {
    p = y || null, e && rt(e, y);
  }
  function et(y) {
    y && rt(y, p);
  }
  function b(y) {
    try {
      ht(y || p);
    } catch {
    }
    p = null;
  }
  function j() {
    if (typeof window > "u" || !window.jQuery) return null;
    const y = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 60,
      height: y > 800 || y < 550 ? 360 : y - 450
    };
  }
  return { init: W, setMode: E, crosses: tt, mount: J, update: et, destroy: b, singleSize: j };
}
function ct(r) {
  return r && r.charAt(0).toUpperCase() + r.slice(1);
}
function At({ prefix: r = "", t: i = (w) => w, mode: N = "table", d3: I = null, graph: K = null } = {}) {
  let w = [], o = null, _ = [], n = {}, p = N;
  function v(b, j, y) {
    _ = j || [], w = y || [], n = {};
    for (const e of _) n[e] = 0;
  }
  const W = (b) => window.grid.formatNumber(b), E = (b) => window.admin_escape(b);
  function S(b, j, y) {
    let e = "";
    for (const u in _)
      switch (_[u]) {
        case 0:
          b[_[u]] != 0 ? e += W(b[_[u]]) + `<a href="${r}/data/input/demand/?noautofilter&due__gte=` + j.colModel.startdate + "&due__lt=" + j.colModel.enddate + "&item__name__ico=" + E(y.item) + "&status__in=" + E("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : e += "0<br>";
          break;
        case 2:
          b[_[u]] != 0 ? e += W(b[_[u]]) + `<a href="${r}/data/input/demand/?noautofilter&deliverydate__gte=` + j.colModel.enddate + "&due__lt=" + j.colModel.enddate + "&item__name__ico=" + E(y.item) + "&status__in=" + E("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : e += "0<br>";
          break;
        default:
          e += W(b[_[u]]) + "<br>";
      }
    return e;
  }
  function Q(b, j = null) {
    j && (o = j);
    const y = j || o, e = I;
    if (!e) return;
    const u = K, O = window.jQuery;
    O("#curerror").html("");
    const s = yt(y), M = !!s, R = M ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, t = M ? wt(s, "#graph", "#graph") : { width: gt(y, "#grid_graph"), height: 80 }, a = Math.max(t.width - R.left - R.right, 0), l = t.height - R.top - R.bottom, c = [];
    let B = 0;
    for (const q in w)
      c.push(w[q].name), B = Math.max(w[q].name.length, B);
    const k = e.scale.ordinal().domain(c).rangeRoundBands([0, a], 0), C = k.rangeBand();
    !M && p === "graph" && u && u.header && u.header(R.left, k);
    const x = e.scale.linear().rangeRound([l, 0]);
    vt({ hostEl: y, singleEl: s, single: M }).forEach((q, T) => {
      O(q).html("");
      const V = e.select(q).append("svg").attr("class", "graphcell").attr("width", a + R.left + R.right).attr("height", l + R.top + R.bottom).append("g").attr("transform", "translate(" + R.left + "," + R.top + ")");
      let z = 0, ot = 0;
      const Y = [];
      for (const g in w) {
        const d = b.rows[T][w[g].name];
        Y.push({
          item: b.rows[T].item,
          bucket: g,
          demand: d[0],
          supply: d[1],
          backlog: d[2],
          reasons: d[3]
        }), d[2] < ot && 2 in n && (ot = d[2]), d[0] > z && 0 in n && (z = d[0]), d[1] > z && 1 in n && (z = d[1]), d[2] > z && 2 in n && (z = d[2]);
      }
      x.domain([ot, z]);
      const $ = x(0);
      if (V.selectAll("g").data(Y).enter().append("g").attr("transform", (g) => "translate(" + k(w[g.bucket].name) + ",0)").each(function(g) {
        const d = e.select(this);
        g.demand > 0 && 0 in n && d.append("rect").attr("width", C / 2).attr("height", $ - x(g.demand)).attr("x", C / 2).attr("y", x(g.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), g.supply > 0 && 1 in n && d.append("rect").attr("width", C / 2).attr("height", $ - x(g.supply)).attr("y", x(g.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), d.append("rect").attr("height", l).attr("width", C).attr("fill-opacity", 0).on("click", function(m) {
          e.event.defaultPrevented || m.demand == 0 && m.backlog == 0 || (e.select("#tooltip").style("display", "none"), window.location = `${r}/data/input/demand/?noautofilter&deliverydate__gte=${w[m.bucket].startdate}&due__lt=${w[m.bucket].enddate}&item__name=${E(m.item)}&status__in=open,quote`, e.event.stopPropagation());
        }).on("mouseenter", function(m) {
          let f = '<div style="text-align:center; font-weight:bold">' + w[m.bucket].name + "</div><table><tr><td>" + ft(i("sales orders")) + '</td><td style="text-align:center">' + W(m.demand) + "</td></tr><tr><td>" + ft(i("supply")) + '</td><td style="text-align:center">' + W(m.supply) + "</td></tr><tr><td>" + ft(i("backlog")) + '</td><td style="text-align:center">' + W(m.backlog) + "</td></tr></table>";
          if (m.reasons) {
            f += '<div style="text-align:center; font-weight:bold">' + ft(i("constraints")) + '</div><table style="white-space:nowrap">';
            for (const h of m.reasons) f += "<tr><td>" + h[0] + "</td><td>" + h[1] + "</td></tr>";
            f += "</table>";
          }
          u && u.showTooltip(f);
        }).on("mouseleave", () => u && u.hideTooltip()).on("mousemove", () => u && u.moveTooltip());
      }), 2 in n) {
        const g = e.svg.line().x((d) => k(w[d.bucket].name) + C / 2).y((d) => x(d.backlog));
        V.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", g(Y));
      }
      const D = e.svg.axis().scale(x).orient("left").tickFormat(e.format("s"));
      if (!M && u && u.miniAxis)
        V.append("g").attr("class", "miniaxis").call(u.miniAxis.bind(D));
      else {
        V.append("g").attr("class", "y axis").call(D);
        const g = Math.ceil(w.length / a * B * 10) || 1, d = [];
        for (const F in w) F % g === 0 && d.push(w[F].name);
        const m = e.svg.axis().scale(k).tickValues(d).orient("bottom");
        V.append("g").attr("class", "x axis").attr("transform", "translate(0," + l + ")").call(m);
        const f = V.append("g"), h = [
          [1, ft(i("sales orders")), "var(--frepple-color-consumed, #F6BD0F)"],
          [2, ft(i("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [3, ft(i("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let U = 0;
        for (const F of h)
          F[0] in n && (f.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", F[2]).attr("transform", "translate(0," + (U * 20 + 10) + ")"), f.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(F[1]).attr("transform", "translate(0," + (U * 20 + 10) + ")"), U += 1);
      }
    });
  }
  function G(b, j) {
    o = b || null, j && Q(j, b);
  }
  function tt(b) {
    b && Q(b, o);
  }
  function rt(b) {
    try {
      ht(b || o);
    } catch {
    }
    o = null;
  }
  function J(b) {
    p = b || "table";
  }
  function et() {
    if (typeof window > "u" || !window.jQuery) return null;
    const b = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 60,
      height: b > 800 || b < 550 ? 360 : b - 450
    };
  }
  return { init: v, setMode: J, crosses: S, mount: G, update: tt, destroy: rt, singleSize: et };
}
function ft(r) {
  return r && r.charAt(0).toUpperCase() + r.slice(1);
}
function Ct({ prefix: r = "", t: i = (w) => w, mode: N = "table", d3: I = null, graph: K = null } = {}) {
  let w = [], o = null, _ = [], n = {}, p = N;
  function v(b, j, y) {
    _ = j || [], w = y || [], n = {};
    for (const e of _) n[e] = 0;
  }
  const W = (b) => window.grid.formatNumber(b), E = (b) => window.admin_escape(b);
  function S(b, j, y) {
    let e = "";
    for (const u in _)
      switch (_[u]) {
        case 1:
          b[_[u]] != 0 ? e += W(b[_[u]]) + `<a href="${r}/data/input/demand/?noautofilter&due__gte=` + j.colModel.startdate + "&due__lt=" + j.colModel.enddate + "&item__name=" + E(y.item) + "&status_in=" + E("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : e += "0<br>";
          break;
        case 4:
          b[_[u]] != 0 ? e += W(b[_[u]]) + `<a href="${r}/data/input/demand/?noautofilter&item__name=` + E(y.item) + "&deliverydate__gte=" + j.colModel.enddate + "&due__lt=" + j.colModel.enddate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : e += "0<br>";
          break;
        default:
          e += W(b[_[u]]) + "<br>";
      }
    return e;
  }
  function Q(b, j = null) {
    j && (o = j);
    const y = j || o, e = I;
    if (!e) return;
    const u = K, O = window.jQuery;
    O("#curerror").html("");
    const s = yt(y), M = !!s, R = M ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, t = M ? wt(s, "#graph", "#graph") : { width: gt(y, "#grid_graph"), height: 80 }, a = Math.max(t.width - R.left - R.right, 0), l = t.height - R.top - R.bottom, c = [];
    let B = 0;
    for (const q in w)
      c.push(w[q].name), B = Math.max(w[q].name.length, B);
    const k = e.scale.ordinal().domain(c).rangeRoundBands([0, a], 0), C = k.rangeBand();
    !M && p === "graph" && u && u.header && u.header(R.left, k);
    const x = e.scale.linear().rangeRound([l, 0]);
    vt({ hostEl: y, singleEl: s, single: M }).forEach((q, T) => {
      O(q).html("");
      const V = e.select(q).append("svg").attr("class", "graphcell").attr("width", a + R.left + R.right).attr("height", l + R.top + R.bottom).append("g").attr("transform", "translate(" + R.left + "," + R.top + ")");
      let z = 0, ot = 0;
      const Y = [];
      for (const g in w) {
        const d = b.rows[T][w[g].name];
        Y.push({
          item: b.rows[T].item,
          bucket: g,
          forecast: d[0],
          orders: d[1],
          demand: d[2],
          supply: d[3],
          backlog_o: d[4],
          backlog_f: d[5],
          backlog: d[6],
          reasons: d[7]
        }), d[6] < ot && 6 in n && (ot = d[6]), d[2] > z && 2 in n && (z = d[2]), d[3] > z && 3 in n && (z = d[3]), d[6] > z && 6 in n && (z = d[6]);
      }
      x.domain([ot, z]);
      const $ = x(0);
      if (V.selectAll("g").data(Y).enter().append("g").attr("transform", (g) => "translate(" + k(w[g.bucket].name) + ",0)").on("click", function(g) {
        e.event.defaultPrevented || g.orders == 0 && g.backlog_o == 0 || (e.select("#tooltip").style("display", "none"), window.location = `${r}/data/input/demand/?noautofilter&item__name=${E(g.item)}&deliverydate__gte=${w[g.bucket].startdate}&due__lt=${w[g.bucket].enddate}&status__in=open,quote`, e.event.stopPropagation());
      }).each(function(g) {
        const d = e.select(this);
        g.demand > 0 && 2 in n && d.append("rect").attr("width", C / 2).attr("height", $ - x(g.demand)).attr("x", C / 2).attr("y", x(g.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), g.supply > 0 && 3 in n && d.append("rect").attr("width", C / 2).attr("height", $ - x(g.supply)).attr("y", x(g.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), d.append("rect").attr("height", l).attr("width", C).attr("fill-opacity", 0).on("mouseenter", function() {
          let m = '<div style="text-align:center; font-weight:bold">' + w[g.bucket].name + "</div><table>";
          if (g.forecast != 0 && (m += "<tr><td>" + lt(i("net forecast")) + '</td><td style="text-align:center">' + W(g.forecast) + "</td></tr>"), g.orders != 0 && (m += "<tr><td>" + lt(i("sales orders")) + '</td><td style="text-align:center">' + W(g.orders) + "</td></tr>"), g.demand == 0 && (m += "<tr><td>" + lt(i("demand")) + '</td><td style="text-align:center">0</td></tr>'), m += "</td></tr><tr><td>" + lt(i("supply")) + '</td><td style="text-align:center">' + W(g.supply) + "</td></tr>", g.backlog_o != 0 && (m += "<tr><td>" + lt(i("sales order backlog")) + '</td><td style="text-align:center">' + W(g.backlog_o) + "</td></tr>"), g.backlog_f != 0 && (m += "<tr><td>" + lt(i("forecast backlog")) + '</td><td style="text-align:center">' + W(g.backlog_f) + "</td></tr>"), g.backlog == 0 && (m += "<tr><td>" + lt(i("backlog")) + '</td><td style="text-align:center">0</td></tr>'), m += "</table>", g.reasons) {
            m += '<div style="text-align:center; font-weight:bold">' + lt(i("constraints")) + '</div><table style="white-space:nowrap">';
            for (const f of g.reasons) m += "<tr><td>" + f[0] + "</td><td>" + f[1] + "</td></tr>";
            m += "</table>";
          }
          u && u.showTooltip(m);
        }).on("mouseleave", () => u && u.hideTooltip()).on("mousemove", () => u && u.moveTooltip());
      }), 6 in n || 4 in n || 5 in n) {
        const g = e.svg.line().x((d) => k(w[d.bucket].name) + C / 2).y((d) => x(d.backlog));
        V.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", g(Y));
      }
      const D = e.svg.axis().scale(x).orient("left").tickFormat(e.format("s"));
      if (!M && u && u.miniAxis)
        V.append("g").attr("class", "miniaxis").call(u.miniAxis.bind(D));
      else {
        V.append("g").attr("class", "y axis").call(D);
        const g = Math.ceil(w.length / a * B * 10) || 1, d = [];
        for (const F in w) F % g === 0 && d.push(w[F].name);
        const m = e.svg.axis().scale(k).tickValues(d).orient("bottom");
        V.append("g").attr("class", "x axis").attr("transform", "translate(0," + l + ")").call(m);
        const f = V.append("g"), h = [
          [2, lt(i("demand")), "var(--frepple-color-consumed, #F6BD0F)"],
          [3, lt(i("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [6, lt(i("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let U = 0;
        for (const F of h)
          F[0] in n && (f.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", F[2]).attr("transform", "translate(0," + (U * 20 + 10) + ")"), f.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(F[1]).attr("transform", "translate(0," + (U * 20 + 10) + ")"), U += 1);
      }
    });
  }
  function G(b, j) {
    o = b || null, j && Q(j, b);
  }
  function tt(b) {
    b && Q(b, o);
  }
  function rt(b) {
    try {
      ht(b || o);
    } catch {
    }
    o = null;
  }
  function J(b) {
    p = b || "table";
  }
  function et() {
    if (typeof window > "u" || !window.jQuery) return null;
    const b = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 60,
      height: b > 800 || b < 480 ? 400 : b - 420
    };
  }
  return { init: v, setMode: J, crosses: S, mount: G, update: tt, destroy: rt, singleSize: et };
}
function lt(r) {
  return r && r.charAt(0).toUpperCase() + r.slice(1);
}
function Mt({ prefix: r = "", t: i = (o) => o, dateStyleWithHours: N = !1, mode: I = "table", d3: K = null, graph: w = null } = {}) {
  let o = [], _ = null, n = [], p = {}, v = I;
  function W(e, u, O) {
    n = u || [], o = O || [], p = {};
    for (const s of n) p[s] = 0;
  }
  const E = (e) => window.grid.formatNumber(e), S = (e) => window.admin_escape(e), Q = (e, u) => `${r}/data/input/manufacturingorder/?noautofilter&operation__name=${S(e)}${u}`;
  function G(e, u, O) {
    let s = "";
    for (const M in n) {
      const R = n[M], t = O.operation, a = u.colModel.startdate, l = u.colModel.enddate, c = N ? "lte=" : "lt=", B = N ? "gt=" : "gte=";
      switch (R) {
        case 0:
          e[0] != 0 ? s += E(e[0]) + tt(Q(t, `&startdate__gte=${a}&startdate__lt=${l}&status=proposed`)) : s += "0";
          break;
        case 1:
          e[1] != 0 ? s += E(e[1]) + tt(Q(t, `&startdate__gte=${a}&startdate__lt=${l}`)) : s += "0";
          break;
        case 2:
          e[2] != 0 ? s += E(e[2]) + tt(Q(t, `&enddate__gte=${a}&enddate__lt=${l}&status=proposed`)) : s += "0";
          break;
        case 3:
          e[3] != 0 ? s += E(e[3]) + tt(Q(t, `&enddate__gte=${a}&enddate__lt=${l}`)) : s += "0";
          break;
        case 4:
          e[4] != 0 ? s += E(e[4]) + tt(Q(t, `&startdate__${c}${l}&enddate__${B}${a}&status=proposed`)) : s += "0";
          break;
        case 5:
          e[5] != 0 ? s += E(e[5]) + tt(Q(t, `&startdate__${c}${l}&enddate__${B}${a}`)) : s += "0";
          break;
        default:
          s += E(e[R]);
      }
      s += "<br>";
    }
    return s;
  }
  function tt(e) {
    return `&nbsp;<a href="${e}"><span class="context cross fa fa-caret-right"></span></a>`;
  }
  function rt(e, u = null) {
    u && (_ = u);
    const O = u || _, s = K;
    if (!s) return;
    const M = w, R = window.jQuery;
    R("#curerror").html("");
    const t = yt(O), a = !!t, l = a ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, c = a ? wt(t, "#graph", "#graph") : { width: gt(O, "#grid_graph"), height: 80 }, B = Math.max(c.width - l.left - l.right, 0), k = c.height - l.top - l.bottom, C = [];
    let x = 0;
    for (const z in o)
      C.push(o[z].name), x = Math.max(o[z].name.length, x);
    const H = s.scale.ordinal().domain(C).rangeRoundBands([0, B], 0), q = H.rangeBand();
    !a && v === "graph" && M && M.header && M.header(l.left, H);
    const T = s.scale.linear().rangeRound([k, 0]);
    vt({ hostEl: O, singleEl: t, single: a }).forEach((z, ot) => {
      R(z).html("");
      const Y = s.select(z).append("svg").attr("class", "graphcell").attr("width", B + l.left + l.right).attr("height", k + l.top + l.bottom).append("g").attr("transform", "translate(" + l.left + "," + l.top + ")");
      let $ = 0;
      const D = [];
      for (const f in o) {
        const h = e.rows[ot][o[f].name];
        D.push({
          operation: e.rows[ot].operation,
          bucket: f,
          proposed_start: h[0],
          total_start: h[1],
          proposed_end: h[2],
          total_end: h[3],
          proposed_production: h[4],
          total_production: h[5]
        }), h[1] > $ && 1 in p ? $ = h[1] : h[0] > $ && 0 in p && ($ = h[0]), h[3] > $ && 3 in p ? $ = h[3] : h[2] > $ && 2 in p && ($ = h[2]), h[5] > $ && 5 in p ? $ = h[5] : h[4] > $ && 4 in p && ($ = h[4]);
      }
      T.domain([0, $]);
      let g = 0;
      const d = [0, 1, 2];
      0 in p || 1 in p ? g++ : (d[1]--, d[2]--), 2 in p || 3 in p ? g++ : d[2]--, (4 in p || 5 in p) && g++, Y.selectAll("g").data(D).enter().append("g").attr("transform", (f) => "translate(" + H(o[f.bucket].name) + ",0)").each(function(f) {
        const h = s.select(this), U = f.operation, F = o[f.bucket];
        let A = T(0);
        const L = (Z, st, nt) => {
          const P = h.append("rect").attr("width", q / g).attr("x", Z * q / g).attr("y", A).attr("height", T(0) - A).style("fill", st);
          return nt && P.on("click", nt), P;
        };
        if (f.total_start > f.proposed_start && 1 in p && (A = T(f.total_start - f.proposed_start), L(d[0], "var(--frepple-color-produced-confirmed, #113C5E)", function() {
          s.event.defaultPrevented || f.total_start == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${r}/data/input/manufacturingorder/?noautofilter&operation__name=${S(U)}&startdate__lt=${F.enddate}&startdate__gte=${F.startdate}`, s.event.stopPropagation());
        })), f.proposed_start > 0 && (0 in p || 1 in p)) {
          const Z = T(f.total_start), st = A;
          A = Z, L(d[0], "var(--frepple-color-produced, #2B95EC)", function() {
            s.event.defaultPrevented || f.total_start == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${r}/data/input/manufacturingorder/?noautofilter&operation__name=${S(U)}&startdate__lt=${F.enddate}&startdate__gte=${F.startdate}`, s.event.stopPropagation());
          }).attr("height", st - Z);
        }
        if (A = T(0), f.total_production > f.proposed_production && 5 in p && (A = T(f.total_production - f.proposed_production), L(d[1], "#0C3B00", function() {
          s.event.defaultPrevented || f.total_production == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${r}/data/input/manufacturingorder/?noautofilter&operation__name=${S(U)}&startdate__${N ? "lte=" : "lt="}${F.enddate}&enddate__${N ? "gt=" : "gte="}${F.startdate}`, s.event.stopPropagation());
        })), f.proposed_production > 0 && (4 in p || 5 in p)) {
          const Z = T(f.total_production), st = A;
          A = Z, L(d[1], "var(--frepple-color-inventory, #8BBA00)", function() {
            s.event.defaultPrevented || f.total_production == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${r}/data/input/manufacturingorder/?noautofilter&operation__name=${S(U)}&startdate__lt=${F.enddate}&enddate__gt=${F.startdate}`, s.event.stopPropagation());
          }).attr("height", st - Z);
        }
        if (A = T(0), f.total_end > f.proposed_end && 3 in p && (A = T(f.total_end - f.proposed_end), L(d[2], "var(--frepple-color-consumed-confirmed, #7B5E08)", function() {
          s.event.defaultPrevented || f.total_end == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${r}/data/input/manufacturingorder/?noautofilter&operation__name=${S(U)}&enddate__lte=${F.enddate}&enddate__gt=${F.startdate}`, s.event.stopPropagation());
        })), f.proposed_end > 0 && (2 in p || 3 in p)) {
          const Z = T(f.total_end), st = A;
          A = Z, L(d[2], "var(--frepple-color-consumed, #F6BD0F)", function() {
            s.event.defaultPrevented || f.total_end == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${r}/data/input/manufacturingorder/?noautofilter&operation__name=${S(U)}&enddate__lte=${F.enddate}&enddate__gt=${F.startdate}`, s.event.stopPropagation());
          }).attr("height", st - Z);
        }
        h.append("rect").attr("height", k).attr("width", q).attr("fill-opacity", 0).on("click", function() {
          s.event.defaultPrevented || f.total_start == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${r}/data/input/manufacturingorder/?noautofilter&operation__name=${S(U)}&startdate__lt=${F.enddate}&enddate__gte=${F.startdate}`, s.event.stopPropagation());
        }).on("mouseenter", function() {
          M && M.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + F.name + "</div><table><tr><td>" + dt(i("proposed starts")) + '</td><td style="text-align:center">' + E(f.proposed_start) + "</td></tr><tr><td>" + dt(i("total starts")) + '</td><td style="text-align:center">' + E(f.total_start) + "</td></tr><tr><td>" + dt(i("proposed ends")) + '</td><td style="text-align:center">' + E(f.proposed_end) + "</td></tr><tr><td>" + dt(i("total ends")) + '</td><td style="text-align:center">' + E(f.total_end) + "</td></tr><tr><td>" + dt(i("proposed production")) + '</td><td style="text-align:center">' + E(f.proposed_production) + "</td></tr><tr><td>" + dt(i("total production")) + '</td><td style="text-align:center">' + E(f.total_production) + "</td></tr></table>"
          );
        }).on("mouseleave", () => M && M.hideTooltip()).on("mousemove", () => M && M.moveTooltip());
      });
      const m = s.svg.axis().scale(T).orient("left").tickFormat(s.format("s"));
      if (!a && M && M.miniAxis)
        Y.append("g").attr("class", "miniaxis").call(M.miniAxis.bind(m));
      else {
        Y.append("g").attr("class", "y axis").call(m);
        const f = Math.ceil(o.length / B * x * 10) || 1, h = [];
        for (const Z in o) Z % f === 0 && h.push(o[Z].name);
        const U = s.svg.axis().scale(H).tickValues(h).orient("bottom");
        Y.append("g").attr("class", "x axis").attr("transform", "translate(0," + k + ")").call(U);
        const F = Y.append("g"), A = [
          [dt(i("approved and confirmed starts")), "var(--frepple-color-produced-confirmed, #113C5E)"],
          [dt(i("proposed starts")), "var(--frepple-color-produced, #2B95EC)"],
          [dt(i("approved and confirmed ends")), "var(--frepple-color-consumed-confirmed, #7B5E08)"],
          [dt(i("proposed ends")), "var(--frepple-color-consumed, #F6BD0F)"],
          [dt(i("approved and confirmed production")), "#0C3B00"],
          [dt(i("proposed production")), "var(--frepple-color-inventory, #8BBA00)"]
        ];
        let L = 0;
        for (const Z of n)
          F.append("rect").attr("x", B + 82).attr("width", 18).attr("height", 18).style("fill", A[Z][1]).attr("transform", "translate(0," + (L * 20 + 10) + ")"), F.append("text").attr("x", B + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(A[Z][0]).attr("transform", "translate(0," + (L * 20 + 10) + ")"), L++;
      }
    });
  }
  function J(e, u) {
    _ = e || null, u && rt(u, e);
  }
  function et(e) {
    e && rt(e, _);
  }
  function b(e) {
    try {
      ht(e || _);
    } catch {
    }
    _ = null;
  }
  function j(e) {
    v = e || "table";
  }
  function y() {
    if (typeof window > "u" || !window.jQuery) return null;
    const e = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 60,
      height: e > 800 || e < 550 ? 360 : e - 450
    };
  }
  return { init: W, setMode: j, crosses: G, mount: J, update: et, destroy: b, singleSize: y };
}
function dt(r) {
  return r && r.charAt(0).toUpperCase() + r.slice(1);
}
const Bt = {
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
function Ft({ prefix: r = "", t: i = (o) => o, kind: N = "purchase", mode: I = "table", d3: K = null, graph: w = null } = {}) {
  const o = Bt[N] || Bt.purchase;
  let _ = [], n = null, p = [], v = {}, W = I;
  function E(e, u, O) {
    p = u || [], _ = O || [], v = {};
    for (const s of p) v[s] = 0;
  }
  const S = (e) => window.grid.formatNumber(e), Q = (e) => window.admin_escape(e), G = (e) => e && e.charAt(0).toUpperCase() + e.slice(1);
  function tt(e) {
    let u = `${r}/data/input/${o.path}/?noautofilter`;
    return o.query.forEach((O, s) => {
      u += `&${O}=${Q(e[o.idFields[s]])}`;
    }), u;
  }
  function rt(e, u, O) {
    let s = "";
    for (const M in p) {
      const R = p[M], t = u.colModel.startdate, a = u.colModel.enddate;
      let l = null;
      switch (R) {
        case 0:
          l = `&startdate__gte=${t}&startdate__lt=${a}&status=proposed`;
          break;
        case 1:
          l = `&startdate__gte=${t}&startdate__lt=${a}`;
          break;
        case 2:
          l = `&enddate__gte=${t}&enddate__lt=${a}&status=proposed`;
          break;
        case 3:
          l = `&enddate__gte=${t}&enddate__lt=${a}`;
          break;
        case 4:
          l = `&startdate__lt=${a}&enddate__gte=${a}&status=proposed`;
          break;
        case 5:
          l = `&startdate__lt=${a}&enddate__gte=${a}`;
          break;
        default:
          l = null;
      }
      if (l === null) {
        s += S(e[R]) + "<br>";
        continue;
      }
      e[R] != 0 ? s += S(e[R]) + `&nbsp;<a href="${tt(O)}${l}"><span class="context cross fa fa-caret-right"></span></a><br>` : s += "0<br>";
    }
    return s;
  }
  function J(e, u = null) {
    u && (n = u);
    const O = u || n, s = K;
    if (!s) return;
    const M = w, R = window.jQuery;
    R("#curerror").html("");
    const t = { top: 0, right: 0, bottom: 0, left: 50 }, a = Math.max(gt(O, "#grid_graph") - t.left - t.right, 0), l = 80 - t.top - t.bottom, c = [];
    let B = 0;
    for (const H in _)
      c.push(_[H].name), B = Math.max(_[H].name.length, B);
    const k = s.scale.ordinal().domain(c).rangeRoundBands([0, a], 0), C = k.rangeBand();
    W === "graph" && M && M.header && M.header(t.left, k);
    const x = s.scale.linear().rangeRound([l, 0]);
    R(O || "#grid").find(".graph").each(function(H) {
      R(this).html("");
      const q = s.select(this).append("svg").attr("class", "graphcell").attr("width", a + t.left + t.right).attr("height", l + t.top + t.bottom).append("g").attr("transform", "translate(" + t.left + "," + t.top + ")");
      let T = 0;
      const V = [];
      for (const $ in _) {
        const D = e.rows[H][_[$].name];
        V.push({
          _row: e.rows[H],
          bucket: $,
          proposed_start: D[0],
          total_start: D[1],
          proposed_end: D[2],
          total_end: D[3],
          proposed_x: D[4],
          total_x: D[5]
        }), D[1] > T && 1 in v ? T = D[1] : D[0] > T && 0 in v && (T = D[0]), D[3] > T && 3 in v ? T = D[3] : D[2] > T && 2 in v && (T = D[2]), D[5] > T && 5 in v && (T = D[5]);
      }
      x.domain([0, T]);
      let z = 0;
      const ot = [0, 1];
      if (0 in v || 1 in v ? z++ : ot[1]--, (2 in v || 3 in v) && z++, q.selectAll("g").data(V).enter().append("g").attr("transform", ($) => "translate(" + k(_[$.bucket].name) + ",0)").each(function($) {
        const D = s.select(this), g = $._row, d = _[$.bucket], m = `${tt(g)}&startdate__lt=${d.enddate}&startdate__gte=${d.startdate}`, f = `${tt(g)}&enddate__lt=${d.enddate}&enddate__gte=${d.startdate}`;
        let h = x(0);
        const U = (A, L, Z) => {
          const st = D.append("rect").attr("width", C / z).attr("x", A * C / z).attr("y", h).attr("height", x(0) - h).style("fill", L);
          return Z && st.on("click", Z), st;
        }, F = (A) => function() {
          s.select("#tooltip").style("display", "none"), window.location = A, s.event.stopPropagation();
        };
        if ($.total_start > $.proposed_start && 1 in v && (h = x($.total_start - $.proposed_start), U(ot[0], "var(--frepple-color-produced-confirmed, #113C5E)", F(m))), $.proposed_start > 0 && (0 in v || 1 in v)) {
          const A = x($.total_start), L = h;
          h = A, U(ot[0], "var(--frepple-color-produced, #2B95EC)", F(m)).attr("height", L - A);
        }
        if (h = x(0), $.total_end > $.proposed_end && 3 in v && (h = x($.total_end - $.proposed_end), U(ot[1], "var(--frepple-color-consumed-confirmed, #7B5E08)", F(f))), $.proposed_end > 0 && (2 in v || 3 in v)) {
          const A = x($.total_end), L = h;
          h = A, U(ot[1], "var(--frepple-color-consumed, #F6BD0F)", F(f)).attr("height", L - A);
        }
        D.append("rect").attr("height", l).attr("width", C).attr("fill-opacity", 0).on("click", F(m)).on("mouseenter", function() {
          M && M.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + d.name + "</div><table><tr><td>" + G(i(o.labels[0])) + '</td><td style="text-align:center">' + S($.proposed_start) + "</td></tr><tr><td>" + G(i(o.labels[1])) + '</td><td style="text-align:center">' + S($.total_start) + "</td></tr><tr><td>" + G(i(o.labels[2])) + '</td><td style="text-align:center">' + S($.proposed_end) + "</td></tr><tr><td>" + G(i(o.labels[3])) + '</td><td style="text-align:center">' + S($.total_end) + "</td></tr><tr><td>" + G(i(o.labels[4])) + '</td><td style="text-align:center">' + S($.proposed_x) + "</td></tr><tr><td>" + G(i(o.labels[5])) + '</td><td style="text-align:center">' + S($.total_x) + "</td></tr></table>"
          );
        }).on("mouseleave", () => M && M.hideTooltip()).on("mousemove", () => M && M.moveTooltip());
      }), 5 in v) {
        const $ = s.svg.line().x((D) => k(_[D.bucket].name) + C / 2).y((D) => x(D.total_x));
        q.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", $(V));
      }
      const Y = s.svg.axis().scale(x).orient("left").tickFormat(s.format("s"));
      q.append("g").attr("class", "miniaxis").call(M.miniAxis.bind(Y));
    });
  }
  function et(e, u) {
    n = e || null, u && J(u, e);
  }
  function b(e) {
    e && J(e, n);
  }
  function j(e) {
    try {
      ht(e || n);
    } catch {
    }
    n = null;
  }
  function y(e) {
    W = e || "table";
  }
  return { init: E, setMode: y, crosses: rt, mount: et, update: b, destroy: j };
}
function Qt(r, i, N) {
  let I;
  if (N.entity === "material") I = "input/buffer";
  else if (N.entity === "capacity") I = "input/resource";
  else if (N.entity === "forecast") {
    const K = N.owner.substring(0, N.owner.lastIndexOf(" - "));
    return r + '<a href="' + window.url_prefix + "/detail/forecast/forecast/" + window.admin_escape(K) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
  } else N.entity === "demand" ? I = "input/demand" : I = "input/operation";
  return window.jQuery.jgrid.htmlEncode(r) + '<a href="' + window.url_prefix + "/detail/" + I + "/" + window.admin_escape(r) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
}
function _t() {
  return { globals: { probfmt: Qt } };
}
function jt({ prefix: r = "", t: i = (N) => N } = {}) {
  function N(_) {
    let n = parseInt(_.color);
    if (_.inventory_item || _.leadtime) {
      if (!isNaN(n))
        return n >= 100 && n < 999999 ? "#008000" : n === 0 ? "#f00" : n === 999999 ? "white" : (n = Math.round(n / 100 * 255), "rgb(255," + n + ",0)");
    } else {
      const p = Math.round(parseInt(_.delay) / 8640) / 10;
      if (parseInt(_.criticality) === 999) return "#f00";
      if (p < 0 || p === 0) return "#008000";
      if (p > 0)
        return n > 100 || n < 0 ? "#f00" : "rgb(255," + Math.round(n / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function I(_) {
    return typeof _ == "string" || _ instanceof String ? _.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : _;
  }
  function K(_, n, p) {
    const v = window.gantt, W = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, E = window.jQuery("#jqgh_grid_operationplans").width() || 1, S = E / 1e4, Q = 1e4 / E * 0.5, G = [], tt = (p.operationplans || []).slice().sort((J, et) => {
      const b = Number(J.start_ts ?? J.startdate ?? J.x ?? 0), j = Number(et.start_ts ?? et.startdate ?? et.x ?? 0);
      if (b !== j) return b - j;
      const y = Number(J.end_ts ?? J.enddate ?? (J.x ?? 0) + (J.w ?? 0)), e = Number(et.end_ts ?? et.enddate ?? (et.x ?? 0) + (et.w ?? 0));
      if (y !== e) return y - e;
      const u = Number(J.x) || 0, O = Number(et.x) || 0;
      if (u !== O) return u - O;
      const s = Number(J.w) || 0, M = Number(et.w) || 0;
      return s !== M ? s - M : String(J.reference || "").localeCompare(String(et.reference || ""));
    }), rt = [];
    for (const J of tt) {
      const et = Number(J.x) || 0, b = Math.max(Number(J.w) || 0, 1), j = et + b;
      let y = 0;
      for (; y < G.length; ++y)
        if (et >= G[y] - Q) {
          G[y] = j;
          break;
        }
      y >= G.length && G.push(j);
      const e = W[J.type] || "";
      let O = `<a href="${e ? `${r}/data/input/${e}/?reference=${encodeURIComponent(String(J.reference || ""))}` : "#"}"><rect class="opplan" x="${et}" y="${-y * v.rowsize}" fill="${N(J)}" width="${b}" height="${v.rowsize - 3}"`;
      J.status === "proposed" && (O += ' fill-opacity="0.5"');
      for (const [s, M] of Object.entries(J))
        M != null && (s === "w" || s === "x" || (O += ` data-${s}="${I(String(M))}"`));
      O += "/></a>", rt.push(O);
    }
    return rt.push(
      `<line x1="${p.due}" y1="${v.rowsize}" x2="${p.due}" y2="-${G.length * v.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), rt.push(
      `<line x1="${p.current}" y1="${v.rowsize}" x2="${p.current}" y2="-${G.length * v.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${v.rowsize * G.length + 3}px"><g class="transformer" transform="scale(${S},1) translate(0, ${(G.length - 1) * v.rowsize + 3})" title="${G.length}">` + rt.join(`
`) + "</g></svg>";
  }
  function w(_) {
    if (_ === void 0 || _ === "") return "";
    let n = "";
    for (const p in _)
      n += _[p] + `<a href="${r}/detail/input/resource/` + window.admin_escape(_[p]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return n;
  }
  function o() {
    const _ = this, n = (G) => window.jQuery(_).attr("data-" + G), p = window.gettext || ((G) => G);
    let v = "", W = Math.round(parseFloat(parseInt(n("delay"))) / 8640) / 10;
    W < 0.1 ? W = "" + -W + " days early" : W > 0.1 ? W = "" + W + " days late" : W = "on time", n("description") && (v += p("description") + ": " + n("description") + "<br>"), n("batch") && (v += p("batch") + ": " + n("batch") + "<br>");
    const E = n("type"), S = (G) => window.grid ? window.grid.formatNumber(G) : G, Q = (G) => p(G) + "<br>" + (n("operation") ? n("operation") + "<br>" : "") + p("reference") + ": " + n("reference") + "<br>" + v + p("start") + ": " + n("startdate") + "<br>" + p("end") + ": " + n("enddate") + "<br>" + p("quantity") + ": " + S(parseFloat(n("quantity"))) + "<br>" + (n("required_quantity") != null ? p("required quantity") + ": " + S(parseFloat(n("required_quantity"))) + "<br>" : "") + p("criticality") + ": " + n("criticality") + "<br>" + p("delay") + ": " + W + "<br>" + p("status") + ": " + p(n("status")) + "<br>";
    return E === "MO" ? Q("manufacturing order") : E === "WO" ? Q("work order") : E === "PO" ? Q("purchase order").replace(
      "<br>",
      " " + n("item") + " @ " + n("location") + "<br>" + (n("supplier") ? p("supplier") + ": " + n("supplier") + "<br>" : "")
    ) : E === "DO" ? Q("distribution order").replace(
      "<br>",
      " " + n("item") + " @ " + n("location") + "<br>" + (n("origin") ? p("origin") + ": " + n("origin") + "<br>" : "")
    ) : E === "STCK" ? p("inventory") + "<br>" + n("item") + " @ " + n("location") + "<br>" + p("quantity") + ": " + S(parseFloat(n("quantity"))) + "<br>" : E === "DLVR" ? p("customer delivery") + "<br>" + v + n("item") + " @ " + n("location") + "<br>" + p("demand") + ": " + n("demand") + "<br>" + p("start") + ": " + n("startdate") + "<br>" + p("end") + ": " + n("enddate") + "<br>" + p("quantity") + ": " + S(parseFloat(n("quantity"))) + "<br>" + p("criticality") + ": " + n("criticality") + "<br>" + p("delay") + ": " + W + "<br>" + p("status") + ": " + p(n("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: { ganttcell: K, reslistfmt: w, buildcolor: N, escapeAttribute: I, buildtooltip: o },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(_) {
      if (window.jQuery("#curerror").html(""), _.rows && _.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(i("This demand has not been planned"))
        );
        return;
      }
      window.jQuery("#grid").jqGrid("gridResize", { shrinkToFit: !1 }), window.jQuery("svg rect").each(function() {
        window.bootstrap.Tooltip.getOrCreateInstance(this, {
          title: o,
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
const pt = Pt(qt, "output"), mt = Rt(Dt, "output"), St = [
  // Cross-tabulation reports. Each route owns its D3 pivot renderer via
  // rendererFactory (the routes are the registry); the generic
  // PivotReportView only forwards it to <FrepplePivotGrid>.
  pt("/buffer/", "output-buffer-list", "freppledb.output.views.buffer.OverviewReport", (r) => $t(r)),
  pt("/buffer/:name(.+)/", "output-buffer-detail", "freppledb.output.views.buffer.OverviewReport", (r) => $t(r)),
  pt("/buffer/item/:name(.+)/", "output-buffer-item", "freppledb.output.views.buffer.OverviewReport", (r) => $t(r)),
  // The demand report serves two Django renderers (with/without forecast);
  // the server picks via meta.renderer and the route honors it.
  pt(
    "/demand/",
    "output-demand-list",
    "freppledb.output.views.demand.OverviewReport",
    (r, i) => i && i.renderer === "demand_forecast" ? Ct(r) : At(r)
  ),
  pt("/distribution/", "output-distribution-list", "freppledb.output.views.operation.DistributionReport", (r) => Ft({ ...r, kind: "distribution" })),
  pt("/operation/", "output-operation-list", "freppledb.output.views.operation.OverviewReport", (r) => Mt(r)),
  pt("/operation/:name(.+)/", "output-operation-detail", "freppledb.output.views.operation.OverviewReport", (r) => Mt(r)),
  pt("/purchase/", "output-purchase-list", "freppledb.output.views.operation.PurchaseReport", (r) => Ft({ ...r, kind: "purchase" })),
  // The resource report.
  pt("/resource/", "output-resource", "freppledb.output.views.resource.OverviewReport", (r) => Ot(r)),
  pt("/resource/:name(.+)/", "output-resource-detail", "freppledb.output.views.resource.OverviewReport", (r) => Ot(r)),
  // Problem and constraint reports. The routes own their cell formatters
  // via formatterFactory (the routes are the registry).
  mt("/problem/", "output-problem-list", "freppledb.output.views.problem.Report", () => _t()),
  mt("/constraint/", "output-constraint-list", "freppledb.output.views.constraint.BaseReport", () => _t()),
  mt("/constraintbuffer/:name(.+)/", "output-constraint-buffer", "freppledb.output.views.constraint.ReportByBuffer", () => _t()),
  mt("/constraintdemand/:name(.+)/", "output-constraint-demand", "freppledb.output.views.constraint.ReportByDemand", () => _t()),
  mt("/constraintoperation/:name(.+)/", "output-constraint-operation", "freppledb.output.views.constraint.ReportByOperation", () => _t()),
  mt("/constraintresource/:name(.+)/", "output-constraint-resource", "freppledb.output.views.constraint.ReportByResource", () => _t()),
  // The pegging tree. The route owns its tree renderer via treeFactory.
  mt("/demandpegging/:name(.+)/", "output-demandpegging", "freppledb.output.views.pegging.ReportByDemand", null, (r) => jt(r))
], Tt = "/spa/api/output/context/", It = { app: "output", routes: St, contextPath: Tt };
export {
  Tt as contextPath,
  It as default,
  St as routes
};
