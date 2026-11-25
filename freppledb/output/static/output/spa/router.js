import { PivotReportView as Dt, GridReportView as qt } from "@spa";
const Pt = (r, e) => (B, S, W, b, o) => ({
  path: B,
  name: S,
  component: r,
  props: { formatterFactory: b, treeFactory: o },
  meta: { app: e, reportKey: W }
}), At = (r, e) => (B, S, W, b) => ({
  path: B,
  name: S,
  component: r,
  props: { rendererFactory: b },
  meta: { app: e, reportKey: W }
});
function yt(r) {
  if (r)
    try {
      if (typeof r.matches == "function" && r.matches("#graph,[data-d3-single]"))
        return r;
      if (typeof r.querySelector == "function") {
        const e = r.querySelector("#graph,[data-d3-single]");
        if (e) return e;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function Ot() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function wt(r, e, B) {
  const S = Ot();
  let W = 0, b = 0;
  if (r && (W = r.clientWidth || 0, b = r.clientHeight || 0), (!W || !b) && S)
    try {
      !W && e && (W = S(e).width() || 0), !b && B && (b = S(B).height() || 0);
    } catch {
    }
  return { width: W, height: b };
}
function ut(r, e) {
  if (r && typeof r.querySelector == "function") {
    const S = r.querySelector(e);
    if (S && S.clientWidth) return S.clientWidth;
    if (r.clientWidth) return r.clientWidth;
  }
  const B = Ot();
  if (B)
    try {
      const S = B(e).width();
      if (S) return S;
    } catch {
    }
  return 0;
}
function vt({ hostEl: r, singleEl: e, single: B }) {
  if (B) return e ? [e] : [];
  const S = Ot(), W = r || (typeof document < "u" ? document : null);
  if (S && W)
    try {
      if (W === document) return S("#grid").find(".graph").toArray();
      const b = S(W).find(".graph").toArray();
      if (b.length) return b;
    } catch {
    }
  return W && typeof W.querySelectorAll == "function" ? Array.from(W.querySelectorAll(".graph")) : [];
}
function St(r) {
  const e = r || (typeof document < "u" ? document : null);
  if (!(!e || typeof e.querySelectorAll != "function"))
    try {
      e.querySelectorAll("svg").forEach((B) => B.remove());
    } catch {
    }
}
const A = (r) => r && r.charAt(0).toUpperCase() + r.slice(1), D = (r, e) => window.grid.formatNumber(r, e), E = (r) => window.admin_escape(r);
function ft(r = "table") {
  return { mountRoot: null, currentMode: r || "table" };
}
function _t(r, e, B, S) {
  r.mountRoot = e || null, B && S(B, e);
}
function mt(r, e, B) {
  e && B(e, r.mountRoot);
}
function gt(r, e) {
  try {
    St(e || r.mountRoot);
  } catch {
  }
  r.mountRoot = null;
}
function ht(r, e) {
  r.currentMode = e || "table";
}
function lt(r) {
  return `&nbsp;<a href="${r}"><span class="context cross fa fa-caret-right"></span></a>`;
}
function xt({ high: r = 800, low: e = 550, tall: B = 360, short: S = 450 } = {}) {
  return function() {
    if (typeof window > "u" || !window.jQuery) return null;
    const b = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 60,
      height: b > r || b < e ? B : b - S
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
function kt({ prefix: r = "", t: e = (b) => b, mode: B = "table", d3: S = null, graph: W = null } = {}) {
  const b = {}, o = {};
  let m = [];
  const a = ft(B);
  let f = [], x = [];
  function V(t, c, i) {
    f = t || [], x = c || [], m = i || [];
    for (const p in b) delete b[p];
    for (const p in o) delete o[p];
    for (let p = 0; p < f.length; p++)
      b[p] = f[p].key, o[f[p].key] = p;
  }
  function H(t, c, i) {
    return `${r}/data/input/operationplanmaterial/buffer/${E(t.buffer)}/?flowdate__gte=${c.colModel.startdate}&flowdate__lt=${c.colModel.enddate}` + (i ? `&${i}` : "") + "&noautofilter";
  }
  function Y(t) {
    return t.batch === void 0 || t.batch === "" ? "" : "&batch=" + E(t.batch);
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
      return `${r}/data/input/deliveryorder/consumed/${E(c.item)}/${E(c.location)}/${i.colModel.startdate}/${i.colModel.enddate}/?noautofilter${Y(c)}&orders=${p ? "True" : "False"}`;
    }
    if (t.startsWith("work_in_progress_mo")) {
      let p = "";
      return t === "work_in_progress_mo_confirmed" ? p = "&operationplan__status__in=confirmed,approved,completed&noautofilter" : t === "work_in_progress_mo_proposed" && (p = "&operationplan__status=proposed&noautofilter"), `${r}/data/input/manufacturingorder/operationplanmaterial/${E(c.item)}/${E(c.location)}/${i.colModel.enddate}/?noautofilter${Y(c)}${p}`;
    }
    if (t.startsWith("on_order_po") || t === "proposed_ordering") {
      if (t === "proposed_ordering")
        return `${r}/data/input/purchaseorder/?noautofilter&item=${E(c.item)}&location=${E(c.location)}&startdate__lt=${i.colModel.enddate}&startdate__gte=${i.colModel.startdate}&status=proposed${Y(c)}`;
      let p = "";
      return t === "on_order_po_confirmed" ? p = "&operationplan__status__in=confirmed,approved,completed" : t === "on_order_po_proposed" && (p = "&operationplan__status=proposed"), `${r}/data/input/purchaseorder/operationplanmaterial/${E(c.item)}/${E(c.location)}/${i.colModel.enddate}/?noautofilter${Y(c)}${p}`;
    }
    if (t.startsWith("in_transit_do")) {
      let p = "";
      return t === "in_transit_do_confirmed" ? p = "&operationplan__status__in=confirmed,approved,completed" : t === "in_transit_do_proposed" && (p = "&operationplan__status=proposed"), `${r}/data/input/distributionorder/operationplanmaterial/${E(c.item)}/${E(c.location)}/${i.colModel.enddate}/?noautofilter${Y(c)}${p}`;
    }
    if (t === "open_orders" || t === "total_demand") {
      const p = t === "open_orders" ? "due__" : "demand__due__", M = i.colModel.startdate;
      return `${r}/data/input/demand/?noautofilter&item=${E(c.item)}&location=${E(c.location)}&${p}gte=${M}&${p}${i.colModel.enddate ? "lt" : "lte"}=${i.colModel.enddate}${Y(c)}`;
    }
    if (t === "net_forecast")
      return `${r}/forecast/?noautofilter&item=${E(c.item)}&location=${E(c.location)}`;
    if (t === "order_backlog" || t === "forecast_backlog" || t === "total_backlog") {
      const p = t === "forecast_backlog" ? "orders=False&" : "";
      return `${r}/data/input/deliveryorder/?noautofilter&item=${E(c.item)}&location=${E(c.location)}&${p}duedate__lt=${i.colModel.enddate}&enddate__gte=${i.colModel.enddate}${Y(c)}`;
    }
    return et[t] ? H(c, i, et[t]) : null;
  }
  function it(t, c, i) {
    const p = t[o.startoh], M = t[o.safetystock];
    let O;
    p < 0 && !c.colModel.history ? O = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">' : p >= M || M === 0 || c.colModel.history ? O = "<div>" : O = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' + Math.round(p / M * 165) + ",0,0.2) 40%, rgba(255," + Math.round(p / M * 165) + ',0,0.2) 60%, white 100%)">';
    for (const C in x) {
      const R = b[x[C]];
      switch (R) {
        case "startohdoc":
          c.colModel.history || (O += t[x[C]]), O += "<br>";
          break;
        case "startoh":
          t[x[C]] !== null && (p < 0 || !(p >= M || M === 0) ? O += '<span style="color: red; font-weight: bold">' + D(t[x[C]]) + "</span>" : O += D(t[x[C]])), O += "<br>";
          break;
        case "safetystock":
          t[x[C]] !== null && (O += D(t[x[C]])), O += "<br>";
          break;
        case "color":
          c.colModel.history ? O += "<br>" : t[o.color] !== 0 ? O += D(
            i.is_ip_buffer === "True" ? t[o.color] : Math.abs(t[o.color])
          ) + (i.is_ip_buffer === "True" ? " %" : " days " + (t[o.color] < 0 ? "early" : "late")) + "<br>" : O += "0" + (i.is_ip_buffer === "True" ? " %" : "") + "<br>";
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
          const X = t[o[R]];
          if (X !== 0 && X !== null && X !== void 0) {
            const y = U(R, i, c);
            O += D(X) + (y ? lt(y) : "") + "<br>";
          } else O += "0<br>";
        }
      }
    }
    return O += "</div>", O;
  }
  function F(t, c = null) {
    c && (a.mountRoot = c);
    const i = c || a.mountRoot, p = S;
    if (!p) return;
    const M = W;
    window.jQuery("#curerror").html("");
    const O = yt(i), C = !!O, R = C ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, z = C ? O : null, X = C ? wt(O, "#graph", "#graph") : { width: ut(i, "#grid_graph"), height: 80 }, y = Math.max(X.width - R.left - R.right, 0), ot = X.height - R.top - R.bottom, I = /* @__PURE__ */ new Set();
    for (const l of x) I.add(f[l].key);
    const K = [];
    let Z = 0;
    for (const l in m)
      K.push(m[l].name), Z = Math.max(m[l].name.length, Z);
    const w = p.scale.ordinal().domain(K).rangeRoundBands([0, y], 0), q = w.rangeBand();
    !C && a.currentMode === "graph" && M && M.header && M.header(R.left, w);
    const G = p.scale.linear().rangeRound([ot, 0]);
    (C ? [z] : vt({ hostEl: i, singleEl: O, single: C })).forEach((l, n) => {
      window.jQuery(l).html("");
      const _ = p.select(l).append("svg").attr("class", "graphcell").attr("width", y + R.left + R.right).attr("height", ot + R.top + R.bottom).append("g").attr("transform", "translate(" + R.left + "," + R.top + ")");
      let T = 0, Q = 0;
      const k = [];
      for (const tt in m) {
        const P = t.rows[n][m[tt].name];
        k.push({
          buffer: t.rows[n].buffer,
          bucket: tt,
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
        for (const J of x) {
          const nt = b[J];
          if (nt === "startoh" || nt === "safetystock" || nt === "consumed" || nt === "produced" || nt === "endoh" || nt === "total_backlog") {
            const dt = P[J];
            dt < Q && (Q = dt), dt > T && (T = dt);
          }
        }
      }
      G.domain([Q, T]);
      const L = G(0);
      let j;
      _.selectAll("g").data(k).enter().append("g").attr("transform", (tt) => "translate(" + w(m[tt.bucket].name) + ",0)").each(function(tt) {
        const P = p.select(this);
        if (tt.produced > 0 && I.has("produced")) {
          j = G(tt.produced);
          const J = G(tt.produced_confirmed);
          tt.produced_confirmed > 0 && P.append("rect").attr("width", q / 2).attr("height", L - J).attr("x", q / 2).attr("y", J).style("fill", at.producedConfirmed), tt.produced_proposed > 0 && P.append("rect").attr("width", q / 2).attr("height", J - j).attr("x", q / 2).attr("y", j).style("fill", at.produced);
        }
        if (tt.consumed > 0 && I.has("consumed")) {
          j = G(tt.consumed);
          const J = G(tt.consumed_confirmed);
          tt.consumed_confirmed > 0 && P.append("rect").attr("width", q / 2).attr("height", L - J).attr("y", J).style("fill", at.consumedConfirmed), tt.consumed_proposed > 0 && P.append("rect").attr("width", q / 2).attr("height", J - j).attr("y", j).style("fill", at.consumed);
        }
        P.append("rect").attr("height", ot).attr("width", q).attr(
          "fill-opacity",
          (J) => J.startinv >= 0 && (J.startinv >= J.safetystock || J.safetystock === 0) ? 0 : 0.2
        ).attr("fill", (J) => J.startinv < 0 ? "url(#gradient_0)" : J.startinv >= J.safetystock || J.safetystock === 0 ? null : "url(#gradient_undefined)").on("click", function(J) {
          p.event.defaultPrevented || J.produced === 0 && J.consumed === 0 || (window.location = `${r}/data/input/operationplanmaterial/buffer/${E(J.buffer)}/?noautofilter&flowdate__gte=${m[J.bucket].startdate}&flowdate__lt=${m[J.bucket].enddate}`, p.event.stopPropagation());
        }).on("mouseenter", function(J) {
          const nt = d(J, m[J.bucket]);
          M && M.showTooltip && M.showTooltip(nt);
        }).on("mouseleave", () => M && M.hideTooltip()).on("mousemove", () => M && M.moveTooltip());
      }), $(_, k, I, "total_backlog", "total_backlog", at.backlog, w, G, q), $(_, k, I, "safetystock", "safetystock", at.safetystock, w, G, q), I.has("startoh") ? $(_, k, I, "startoh", "startinv", at.inventory, w, G, q) : I.has("endoh") && $(_, k, I, "endoh", "endinv", at.inventory, w, G, q);
      const rt = p.svg.axis().scale(G).orient("left").tickFormat(p.format("s"));
      if (!C && M && M.miniAxis)
        _.append("g").attr("class", "miniaxis").call(M.miniAxis.bind(rt));
      else {
        _.append("g").attr("class", "y axis").call(rt), Q < 0 && T > 0 && _.append("line").attr("x1", 0).attr("x2", y).attr("y1", G(0)).attr("y2", G(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
        const tt = Math.ceil(m.length / y * Z * 10) || 1, P = [];
        for (const bt in m) bt % tt === 0 && P.push(m[bt].name);
        const J = p.svg.axis().scale(w).tickValues(P).orient("bottom");
        _.append("g").attr("class", "x axis").attr("transform", "translate(0," + ot + ")").call(J);
        const nt = [];
        x.includes(parseInt(o.startoh)) ? nt.push([e("start inventory"), at.inventory]) : x.includes(parseInt(o.endoh)) && nt.push([e("end inventory"), at.inventory]), x.includes(parseInt(o.safetystock)) && nt.push([e("safety stock"), at.safetystock]), nt.push([e("consumed"), at.consumed]), nt.push([e("consumed confirmed"), at.consumedConfirmed]), nt.push([e("produced"), at.produced]), nt.push([e("produced confirmed"), at.producedConfirmed]), x.includes(parseInt(o.total_backlog)) && nt.push([e("total backlog"), at.backlog]);
        const dt = _.append("g");
        let $t = 0;
        for (const bt of nt)
          dt.append("rect").attr("x", y + 82).attr("width", 18).attr("height", 18).style("fill", bt[1]).attr("transform", "translate(0," + ($t * 20 + 10) + ")"), dt.append("text").attr("x", y + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(bt[0]).attr("transform", "translate(0," + ($t * 20 + 10) + ")"), ++$t;
      }
    });
  }
  function $(t, c, i, p, M, O, C, R, z) {
    if (!i.has(p)) return;
    const X = S;
    if (!X) return;
    const y = X.svg.line().x((ot) => C(m[ot.bucket].name) + z / 2).y((ot) => R(ot[M]));
    t.append("svg:path").attr("class", "graphline").attr("stroke", O).attr("d", y(c));
  }
  function d(t, c) {
    const i = D;
    if (c.history)
      return '<div style="text-align:center; font-style:italic">' + e("Archived") + " " + c.name + "</div><table><tr><td>" + e("start inventory") + '</td><td class="text-end">' + i(t.startinv) + "</td></tr><tr><td>" + e("safety stock") + '</td><td class="text-end">' + i(t.safetystock) + "</td></tr></table>";
    let p = '<div style="text-align:center; font-weight:bold">' + c.name + "</div><table><tr><td>" + e("start inventory days of cover") + '</td><td class="text-end">' + t.startohdoc + " " + e("days") + "</td></tr><tr><td>" + e("start inventory") + '</td><td class="text-end">' + i(t.startinv);
    const M = [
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
    for (const [O, C, R] of M)
      C && (p += `</td></tr><tr><td>${e(O)}</td><td class="text-end">${R} ${i(C)}`);
    if (p += "</td></tr><tr><td>" + e("end inventory") + '</td><td class="text-end">= ' + i(t.startinv + t.produced - t.consumed), t.safetystock && (p += "</td></tr><tr><td>" + e("safety stock") + '</td><td class="text-end">' + i(t.safetystock)), t.total_in_progress && (p += "</td></tr><tr><td>" + e("total in progress") + '</td><td class="text-end">' + i(t.total_in_progress)), t.work_in_progress_mo && (p += "</td></tr><tr><td>" + e("work in progress MO") + '</td><td class="text-end">' + i(t.work_in_progress_mo)), t.on_order_po && (p += "</td></tr><tr><td>" + e("on order PO") + '</td><td class="text-end">' + i(t.on_order_po)), t.in_transit_do && (p += "</td></tr><tr><td>" + e("in transit DO") + '</td><td class="text-end">' + i(t.in_transit_do)), t.total_demand && (p += "</td></tr><tr><td>" + e("total demand") + '</td><td class="text-end">' + i(t.total_demand)), t.total_backlog && (p += "</td></tr><tr><td>" + e("total backlog") + '</td><td class="text-end">' + i(t.total_backlog)), p += "</td></tr></table>", t.reasons) {
      p += '<div style="text-align:center; font-weight:bold">' + e("constraints") + '</div><table style="white-space:nowrap">';
      for (const O of t.reasons) p += "<tr><td>" + O[0] + "</td><td>" + O[1] + "</td></tr>";
      p += "</table>";
    }
    return p;
  }
  function u(t, c) {
    _t(a, t, c, F);
  }
  function g(t) {
    mt(a, t, F);
  }
  function s(t) {
    gt(a, t);
  }
  function v(t) {
    ht(a, t);
  }
  function N(t) {
    if (typeof window > "u" || !window.jQuery) return null;
    const c = window.jQuery;
    let p = c(window).height() - c(t).offset().top - x.length * 21 - 145;
    return p > 350 ? p = 350 : p < 200 && (p = 200), { width: c(window).width() - 60, height: p };
  }
  return { init: V, setMode: v, crosses: it, mount: u, update: g, destroy: s, singleSize: N, id_by_field: o, field_by_id: b };
}
function Mt({ prefix: r = "", t: e = (o) => o, dateStyleWithHours: B = !1, mode: S = "table", d3: W = null, graph: b = null } = {}) {
  let o = [], m = [], a = {};
  const f = ft(S);
  function x(d, u, g) {
    m = u || [], o = g || [], a = {};
    for (const s of m) a[s] = 0;
  }
  const V = () => B;
  function H(d, u, g) {
    let s = "";
    for (const v in m)
      switch (m[v]) {
        case 3:
          if (d[3] != 0) {
            const t = g.type, i = typeof t < "u" && String(t).includes("bucket") ? "&operationplan__startdate__gte=" : V() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
            s += D(d[3]) + `<a href="${r}/data/input/operationplanresource/resource/${E(g.resource)}/?noautofilter&operationplan__startdate__lt=` + u.colModel.enddate + i + u.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
          } else s += "0<br>";
          break;
        case 4:
          d[4] > 95 ? s += '<span class="highutil">' + d[4] + "%</span><br>" : s += d[4] + "%<br>";
          break;
        default:
          s += D(d[m[v]]) + "<br>";
      }
    return s;
  }
  function Y(d, u = null) {
    u && (f.mountRoot = u);
    const g = u || f.mountRoot, s = W;
    if (!s) return;
    const v = b, N = window.jQuery;
    N("#curerror").html("");
    const t = yt(g), c = !!t, i = c ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, p = c ? wt(t, "#graph", "#graph") : { width: ut(g, "#grid_graph"), height: 80 }, M = Math.max(p.width - i.left - i.right, 0), O = p.height - i.top - i.bottom, C = [];
    let R = 0;
    for (const I in o)
      C.push(o[I].name), R = Math.max(o[I].name.length, R);
    const z = s.scale.ordinal().domain(C).rangeRoundBands([0, M], 0), X = z.rangeBand();
    !c && f.currentMode === "graph" && v && v.header && v.header(i.left, z);
    const y = s.scale.linear().rangeRound([O, 0]);
    vt({ hostEl: g, singleEl: t, single: c }).forEach((I, K) => {
      N(I).html("");
      const Z = s.select(I).append("svg").attr("class", "graphcell").attr("width", M + i.left + i.right).attr("height", O + i.top + i.bottom).append("g").attr("transform", "translate(" + i.left + "," + i.top + ")");
      let w = 0;
      const q = [], G = [];
      for (const l in o) {
        const n = d.rows[K][o[l].name];
        q.push({
          resource: d.rows[K].resource,
          type: d.rows[K].type,
          bucket: l,
          available: n[0],
          unavailable: n[1],
          setup: n[2],
          load: n[3],
          perc: n[4],
          load_confirmed: n[5]
        }), 1 in a ? (n[0] + n[1] > w && (w = n[0] + n[1]), n[1] + n[2] + n[3] > w && (w = n[1] + n[2] + n[3])) : (n[0] > w && (w = n[0]), n[2] + n[3] > w && (w = n[2] + n[3]));
      }
      if (y.domain([0, w]), Z.selectAll("g").data(q).enter().append("g").attr("transform", (l) => "translate(" + z(o[l.bucket].name) + ",0)").each(function(l) {
        const n = s.select(this);
        let _ = 0, T = 0, Q = l.load, k = l.available - l.setup - Q, L = 0;
        if (k < 0 && (L = -k, k = 0, Q = l.available - l.setup), l.unavailable > 0 && 1 in a && (_ = T + l.unavailable, n.append("rect").attr("width", X).attr("y", y(_)).attr("height", y(T) - y(_)).style("fill", "var(--frepple-color-capacity-unavailable, #F6BD0F)"), T = _), l.setup > 0 && 2 in a && (_ = T + l.setup, n.append("rect").attr("width", X).attr("y", y(_)).attr("height", y(T) - y(_)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), T = _), l.load_confirmed > 0 && 5 in a && (_ = T + l.load_confirmed, n.append("rect").attr("width", X).attr("y", y(_)).attr("height", y(T) - y(_)).style("fill", "var(--frepple-color-capacity-confirmed, #113C5E)"), T = _), Q > 0 && 3 in a && (_ = T + Q, 5 in a && (_ -= l.load_confirmed), n.append("rect").attr("width", X).attr("y", y(_)).attr("height", y(T) - y(_)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), T = _), L > 0 && (_ = T + L, n.append("rect").attr("width", X).attr("y", y(_)).attr("height", y(T) - y(_)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in a) {
          const j = 1 in a ? l.available + l.unavailable : l.available;
          G.push([z(o[l.bucket].name), y(j)]), G.push([z(o[l.bucket].name) + X, y(j)]);
        }
        n.append("rect").attr("height", O).attr("width", X).attr("fill-opacity", 0).on("click", function(j) {
          if (s.event.defaultPrevented || j.load + j.setup == 0) return;
          s.select("#tooltip").style("display", "none");
          const rt = j.type, tt = typeof rt < "u" && String(rt).includes("bucket");
          window.location = `${r}/data/input/operationplanresource/resource/${E(j.resource)}/?noautofilter&operationplan__startdate__lt=${o[j.bucket].enddate}` + (tt ? "&operationplan__startdate__gte=" : V() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + o[j.bucket].startdate, s.event.stopPropagation();
        }).on("mouseenter", function(j) {
          v && v.showTooltip && v.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + o[j.bucket].name + "&nbsp;" + j.perc + "%</div><table><tr><td>" + A(e("available")) + '</td><td style="text-align:center">' + D(j.available) + "</td></tr><tr><td>" + A(e("unavailable")) + '</td><td style="text-align:center">' + D(j.unavailable) + "</td></tr><tr><td>" + A(e("setup")) + '</td><td style="text-align:center">' + D(j.setup) + "</td></tr><tr><td>" + A(e("load")) + '</td><td style="text-align:center">' + D(j.load) + "</td></tr><tr><td>" + A(e("load confirmed")) + '</td><td style="text-align:center">' + D(j.load_confirmed) + "</td></tr></table>"
          );
        }).on("mouseleave", () => v && v.hideTooltip()).on("mousemove", () => v && v.moveTooltip());
      }), 0 in a) {
        const l = s.svg.line().x((n) => n[0]).y((n) => n[1]);
        Z.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", l(G));
      }
      const h = s.svg.axis().scale(y).orient("left").tickFormat(s.format("s"));
      if (!c)
        v && v.miniAxis && Z.append("g").attr("class", "miniaxis").call(v.miniAxis.bind(h));
      else {
        Z.append("g").attr("class", "y axis").call(h);
        const l = Math.ceil(o.length / M * R * 10) || 1, n = [];
        for (const L in o) L % l === 0 && n.push(o[L].name);
        const _ = s.svg.axis().scale(z).tickValues(n).orient("bottom");
        Z.append("g").attr("class", "x axis").attr("transform", "translate(0," + O + ")").call(_);
        const T = Z.append("g"), Q = [
          [A(e("available")), "var(--frepple-color-capacity-available, #8BBA00)", 0],
          [A(e("unavailable")), "var(--frepple-color-capacity-unavailable, #F6BD0F)", 1],
          [A(e("setup")), "var(--frepple-color-capacity-setup, #2B95EC)", 2],
          [A(e("load")), "var(--frepple-color-capacity-load, #AFD8F8)", 3],
          [A(e("load confirmed")), "var(--frepple-color-capacity-confirmed, #113C5E)", 4],
          [A(e("overload")), "var(--frepple-color-capacity-overload, #FF0000)", -2]
        ];
        let k = 0;
        for (const L of Q)
          L[2] !== -1 && (L[2] >= 0 && !(L[2] in a) || (T.append("rect").attr("x", M + 82).attr("width", 18).attr("height", 18).style("fill", L[1]).attr("transform", "translate(0," + (k * 20 + 10) + ")"), T.append("text").attr("x", M + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(L[0]).attr("transform", "translate(0," + (k * 20 + 10) + ")"), k += 1));
      }
    });
  }
  function et(d, u) {
    _t(f, d, u, Y);
  }
  function U(d) {
    mt(f, d, Y);
  }
  function it(d) {
    gt(f, d);
  }
  function F(d) {
    ht(f, d);
  }
  const $ = xt();
  return { init: x, setMode: F, crosses: H, mount: et, update: U, destroy: it, singleSize: $ };
}
function Ct({
  prefix: r = "",
  t: e = (b) => b,
  mode: B = "table",
  d3: S = null,
  graph: W = null
} = {}) {
  let b = [];
  const o = ft(B);
  let m = [], a = {};
  function f(F, $, d) {
    m = $ || [], b = d || [], a = {};
    for (const u of m) a[u] = 0;
  }
  function x(F, $, d) {
    let u = "";
    for (const g in m)
      switch (m[g]) {
        case 0:
          F[m[g]] != 0 ? u += D(F[m[g]]) + `<a href="${r}/data/input/demand/?noautofilter&due__gte=` + $.colModel.startdate + "&due__lt=" + $.colModel.enddate + "&item__name__ico=" + E(d.item) + "&status__in=" + E("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : u += "0<br>";
          break;
        case 2:
          F[m[g]] != 0 ? u += D(F[m[g]]) + `<a href="${r}/data/input/demand/?noautofilter&deliverydate__gte=` + $.colModel.enddate + "&due__lt=" + $.colModel.enddate + "&item__name__ico=" + E(d.item) + "&status__in=" + E("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : u += "0<br>";
          break;
        default:
          u += D(F[m[g]]) + "<br>";
      }
    return u;
  }
  function V(F, $ = null) {
    $ && (o.mountRoot = $);
    const d = $ || o.mountRoot, u = S;
    if (!u) return;
    const g = W, s = window.jQuery;
    s("#curerror").html("");
    const v = yt(d), N = !!v, t = N ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, c = N ? wt(v, "#graph", "#graph") : { width: ut(d, "#grid_graph"), height: 80 }, i = Math.max(c.width - t.left - t.right, 0), p = c.height - t.top - t.bottom, M = [];
    let O = 0;
    for (const y in b)
      M.push(b[y].name), O = Math.max(b[y].name.length, O);
    const C = u.scale.ordinal().domain(M).rangeRoundBands([0, i], 0), R = C.rangeBand();
    !N && o.currentMode === "graph" && g && g.header && g.header(t.left, C);
    const z = u.scale.linear().rangeRound([p, 0]);
    vt({ hostEl: d, singleEl: v, single: N }).forEach((y, ot) => {
      s(y).html("");
      const I = u.select(y).append("svg").attr("class", "graphcell").attr("width", i + t.left + t.right).attr("height", p + t.top + t.bottom).append("g").attr("transform", "translate(" + t.left + "," + t.top + ")");
      let K = 0, Z = 0;
      const w = [];
      for (const h in b) {
        const l = F.rows[ot][b[h].name];
        w.push({
          item: F.rows[ot].item,
          bucket: h,
          demand: l[0],
          supply: l[1],
          backlog: l[2],
          reasons: l[3]
        }), l[2] < Z && 2 in a && (Z = l[2]), l[0] > K && 0 in a && (K = l[0]), l[1] > K && 1 in a && (K = l[1]), l[2] > K && 2 in a && (K = l[2]);
      }
      z.domain([Z, K]);
      const q = z(0);
      if (I.selectAll("g").data(w).enter().append("g").attr(
        "transform",
        (h) => "translate(" + C(b[h.bucket].name) + ",0)"
      ).each(function(h) {
        const l = u.select(this);
        h.demand > 0 && 0 in a && l.append("rect").attr("width", R / 2).attr("height", q - z(h.demand)).attr("x", R / 2).attr("y", z(h.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), h.supply > 0 && 1 in a && l.append("rect").attr("width", R / 2).attr("height", q - z(h.supply)).attr("y", z(h.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), l.append("rect").attr("height", p).attr("width", R).attr("fill-opacity", 0).on("click", function(n) {
          u.event.defaultPrevented || n.demand == 0 && n.backlog == 0 || (u.select("#tooltip").style("display", "none"), window.location = `${r}/data/input/demand/?noautofilter&deliverydate__gte=${b[n.bucket].startdate}&due__lt=${b[n.bucket].enddate}&item__name=${E(n.item)}&status__in=open,quote`, u.event.stopPropagation());
        }).on("mouseenter", function(n) {
          let _ = '<div style="text-align:center; font-weight:bold">' + b[n.bucket].name + "</div><table><tr><td>" + A(e("sales orders")) + '</td><td style="text-align:center">' + D(n.demand) + "</td></tr><tr><td>" + A(e("supply")) + '</td><td style="text-align:center">' + D(n.supply) + "</td></tr><tr><td>" + A(e("backlog")) + '</td><td style="text-align:center">' + D(n.backlog) + "</td></tr></table>";
          if (n.reasons) {
            _ += '<div style="text-align:center; font-weight:bold">' + A(e("constraints")) + '</div><table style="white-space:nowrap">';
            for (const T of n.reasons)
              _ += "<tr><td>" + T[0] + "</td><td>" + T[1] + "</td></tr>";
            _ += "</table>";
          }
          g && g.showTooltip(_);
        }).on("mouseleave", () => g && g.hideTooltip()).on("mousemove", () => g && g.moveTooltip());
      }), 2 in a) {
        const h = u.svg.line().x((l) => C(b[l.bucket].name) + R / 2).y((l) => z(l.backlog));
        I.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", h(w));
      }
      const G = u.svg.axis().scale(z).orient("left").tickFormat(u.format("s"));
      if (!N && g && g.miniAxis)
        I.append("g").attr("class", "miniaxis").call(g.miniAxis.bind(G));
      else {
        I.append("g").attr("class", "y axis").call(G);
        const h = Math.ceil(b.length / i * O * 10) || 1, l = [];
        for (const k in b)
          k % h === 0 && l.push(b[k].name);
        const n = u.svg.axis().scale(C).tickValues(l).orient("bottom");
        I.append("g").attr("class", "x axis").attr("transform", "translate(0," + p + ")").call(n);
        const _ = I.append("g"), T = [
          [1, A(e("sales orders")), "var(--frepple-color-consumed, #F6BD0F)"],
          [2, A(e("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [3, A(e("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let Q = 0;
        for (const k of T)
          k[0] in a && (_.append("rect").attr("x", i + 82).attr("width", 18).attr("height", 18).style("fill", k[2]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), _.append("text").attr("x", i + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(k[1]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), Q += 1);
      }
    });
  }
  function H(F, $) {
    _t(o, F, $, V);
  }
  function Y(F) {
    mt(o, F, V);
  }
  function et(F) {
    gt(o, F);
  }
  function U(F) {
    ht(o, F);
  }
  const it = xt();
  return { init: f, setMode: U, crosses: x, mount: H, update: Y, destroy: et, singleSize: it };
}
function Tt({ prefix: r = "", t: e = (b) => b, mode: B = "table", d3: S = null, graph: W = null } = {}) {
  let b = [];
  const o = ft(B);
  let m = [], a = {};
  function f(F, $, d) {
    m = $ || [], b = d || [], a = {};
    for (const u of m) a[u] = 0;
  }
  function x(F, $, d) {
    let u = "";
    for (const g in m)
      switch (m[g]) {
        case 1:
          F[m[g]] != 0 ? u += D(F[m[g]]) + `<a href="${r}/data/input/demand/?noautofilter&due__gte=` + $.colModel.startdate + "&due__lt=" + $.colModel.enddate + "&item__name=" + E(d.item) + "&status_in=" + E("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : u += "0<br>";
          break;
        case 4:
          F[m[g]] != 0 ? u += D(F[m[g]]) + `<a href="${r}/data/input/demand/?noautofilter&item__name=` + E(d.item) + "&deliverydate__gte=" + $.colModel.enddate + "&due__lt=" + $.colModel.enddate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : u += "0<br>";
          break;
        default:
          u += D(F[m[g]]) + "<br>";
      }
    return u;
  }
  function V(F, $ = null) {
    $ && (o.mountRoot = $);
    const d = $ || o.mountRoot, u = S;
    if (!u) return;
    const g = W, s = window.jQuery;
    s("#curerror").html("");
    const v = yt(d), N = !!v, t = N ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, c = N ? wt(v, "#graph", "#graph") : { width: ut(d, "#grid_graph"), height: 80 }, i = Math.max(c.width - t.left - t.right, 0), p = c.height - t.top - t.bottom, M = [];
    let O = 0;
    for (const y in b)
      M.push(b[y].name), O = Math.max(b[y].name.length, O);
    const C = u.scale.ordinal().domain(M).rangeRoundBands([0, i], 0), R = C.rangeBand();
    !N && o.currentMode === "graph" && g && g.header && g.header(t.left, C);
    const z = u.scale.linear().rangeRound([p, 0]);
    vt({ hostEl: d, singleEl: v, single: N }).forEach((y, ot) => {
      s(y).html("");
      const I = u.select(y).append("svg").attr("class", "graphcell").attr("width", i + t.left + t.right).attr("height", p + t.top + t.bottom).append("g").attr("transform", "translate(" + t.left + "," + t.top + ")");
      let K = 0, Z = 0;
      const w = [];
      for (const h in b) {
        const l = F.rows[ot][b[h].name];
        w.push({
          item: F.rows[ot].item,
          bucket: h,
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
      const q = z(0);
      if (I.selectAll("g").data(w).enter().append("g").attr("transform", (h) => "translate(" + C(b[h.bucket].name) + ",0)").on("click", function(h) {
        u.event.defaultPrevented || h.orders == 0 && h.backlog_o == 0 || (u.select("#tooltip").style("display", "none"), window.location = `${r}/data/input/demand/?noautofilter&item__name=${E(h.item)}&deliverydate__gte=${b[h.bucket].startdate}&due__lt=${b[h.bucket].enddate}&status__in=open,quote`, u.event.stopPropagation());
      }).each(function(h) {
        const l = u.select(this);
        h.demand > 0 && 2 in a && l.append("rect").attr("width", R / 2).attr("height", q - z(h.demand)).attr("x", R / 2).attr("y", z(h.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), h.supply > 0 && 3 in a && l.append("rect").attr("width", R / 2).attr("height", q - z(h.supply)).attr("y", z(h.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), l.append("rect").attr("height", p).attr("width", R).attr("fill-opacity", 0).on("mouseenter", function() {
          let n = '<div style="text-align:center; font-weight:bold">' + b[h.bucket].name + "</div><table>";
          if (h.forecast != 0 && (n += "<tr><td>" + A(e("net forecast")) + '</td><td style="text-align:center">' + D(h.forecast) + "</td></tr>"), h.orders != 0 && (n += "<tr><td>" + A(e("sales orders")) + '</td><td style="text-align:center">' + D(h.orders) + "</td></tr>"), h.demand == 0 && (n += "<tr><td>" + A(e("demand")) + '</td><td style="text-align:center">0</td></tr>'), n += "</td></tr><tr><td>" + A(e("supply")) + '</td><td style="text-align:center">' + D(h.supply) + "</td></tr>", h.backlog_o != 0 && (n += "<tr><td>" + A(e("sales order backlog")) + '</td><td style="text-align:center">' + D(h.backlog_o) + "</td></tr>"), h.backlog_f != 0 && (n += "<tr><td>" + A(e("forecast backlog")) + '</td><td style="text-align:center">' + D(h.backlog_f) + "</td></tr>"), h.backlog == 0 && (n += "<tr><td>" + A(e("backlog")) + '</td><td style="text-align:center">0</td></tr>'), n += "</table>", h.reasons) {
            n += '<div style="text-align:center; font-weight:bold">' + A(e("constraints")) + '</div><table style="white-space:nowrap">';
            for (const _ of h.reasons) n += "<tr><td>" + _[0] + "</td><td>" + _[1] + "</td></tr>";
            n += "</table>";
          }
          g && g.showTooltip(n);
        }).on("mouseleave", () => g && g.hideTooltip()).on("mousemove", () => g && g.moveTooltip());
      }), 6 in a || 4 in a || 5 in a) {
        const h = u.svg.line().x((l) => C(b[l.bucket].name) + R / 2).y((l) => z(l.backlog));
        I.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", h(w));
      }
      const G = u.svg.axis().scale(z).orient("left").tickFormat(u.format("s"));
      if (!N && g && g.miniAxis)
        I.append("g").attr("class", "miniaxis").call(g.miniAxis.bind(G));
      else {
        I.append("g").attr("class", "y axis").call(G);
        const h = Math.ceil(b.length / i * O * 10) || 1, l = [];
        for (const k in b) k % h === 0 && l.push(b[k].name);
        const n = u.svg.axis().scale(C).tickValues(l).orient("bottom");
        I.append("g").attr("class", "x axis").attr("transform", "translate(0," + p + ")").call(n);
        const _ = I.append("g"), T = [
          [2, A(e("demand")), "var(--frepple-color-consumed, #F6BD0F)"],
          [3, A(e("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [6, A(e("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let Q = 0;
        for (const k of T)
          k[0] in a && (_.append("rect").attr("x", i + 82).attr("width", 18).attr("height", 18).style("fill", k[2]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), _.append("text").attr("x", i + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(k[1]).attr("transform", "translate(0," + (Q * 20 + 10) + ")"), Q += 1);
      }
    });
  }
  function H(F, $) {
    _t(o, F, $, V);
  }
  function Y(F) {
    mt(o, F, V);
  }
  function et(F) {
    gt(o, F);
  }
  function U(F) {
    ht(o, F);
  }
  const it = xt({ low: 480, tall: 400, short: 420 });
  return { init: f, setMode: U, crosses: x, mount: H, update: Y, destroy: et, singleSize: it };
}
function Rt({ prefix: r = "", t: e = (o) => o, dateStyleWithHours: B = !1, mode: S = "table", d3: W = null, graph: b = null } = {}) {
  let o = [];
  const m = ft(S);
  let a = [], f = {};
  function x(d, u, g) {
    a = u || [], o = g || [], f = {};
    for (const s of a) f[s] = 0;
  }
  const V = (d, u) => `${r}/data/input/manufacturingorder/?noautofilter&operation__name=${E(d)}${u}`;
  function H(d, u, g) {
    let s = "";
    for (const v in a) {
      const N = a[v], t = g.operation, c = u.colModel.startdate, i = u.colModel.enddate, p = B ? "lte=" : "lt=", M = B ? "gt=" : "gte=";
      switch (N) {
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
          d[4] != 0 ? s += D(d[4]) + lt(V(t, `&startdate__${p}${i}&enddate__${M}${c}&status=proposed`)) : s += "0";
          break;
        case 5:
          d[5] != 0 ? s += D(d[5]) + lt(V(t, `&startdate__${p}${i}&enddate__${M}${c}`)) : s += "0";
          break;
        default:
          s += D(d[N]);
      }
      s += "<br>";
    }
    return s;
  }
  function Y(d, u = null) {
    u && (m.mountRoot = u);
    const g = u || m.mountRoot, s = W;
    if (!s) return;
    const v = b, N = window.jQuery;
    N("#curerror").html("");
    const t = yt(g), c = !!t, i = c ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, p = c ? wt(t, "#graph", "#graph") : { width: ut(g, "#grid_graph"), height: 80 }, M = Math.max(p.width - i.left - i.right, 0), O = p.height - i.top - i.bottom, C = [];
    let R = 0;
    for (const I in o)
      C.push(o[I].name), R = Math.max(o[I].name.length, R);
    const z = s.scale.ordinal().domain(C).rangeRoundBands([0, M], 0), X = z.rangeBand();
    !c && m.currentMode === "graph" && v && v.header && v.header(i.left, z);
    const y = s.scale.linear().rangeRound([O, 0]);
    vt({ hostEl: g, singleEl: t, single: c }).forEach((I, K) => {
      N(I).html("");
      const Z = s.select(I).append("svg").attr("class", "graphcell").attr("width", M + i.left + i.right).attr("height", O + i.top + i.bottom).append("g").attr("transform", "translate(" + i.left + "," + i.top + ")");
      let w = 0;
      const q = [];
      for (const n in o) {
        const _ = d.rows[K][o[n].name];
        q.push({
          operation: d.rows[K].operation,
          bucket: n,
          proposed_start: _[0],
          total_start: _[1],
          proposed_end: _[2],
          total_end: _[3],
          proposed_production: _[4],
          total_production: _[5]
        }), _[1] > w && 1 in f ? w = _[1] : _[0] > w && 0 in f && (w = _[0]), _[3] > w && 3 in f ? w = _[3] : _[2] > w && 2 in f && (w = _[2]), _[5] > w && 5 in f ? w = _[5] : _[4] > w && 4 in f && (w = _[4]);
      }
      y.domain([0, w]);
      let G = 0;
      const h = [0, 1, 2];
      0 in f || 1 in f ? G++ : (h[1]--, h[2]--), 2 in f || 3 in f ? G++ : h[2]--, (4 in f || 5 in f) && G++, Z.selectAll("g").data(q).enter().append("g").attr("transform", (n) => "translate(" + z(o[n.bucket].name) + ",0)").each(function(n) {
        const _ = s.select(this), T = n.operation, Q = o[n.bucket];
        let k = y(0);
        const L = (j, rt, tt) => {
          const P = _.append("rect").attr("width", X / G).attr("x", j * X / G).attr("y", k).attr("height", y(0) - k).style("fill", rt);
          return tt && P.on("click", tt), P;
        };
        if (n.total_start > n.proposed_start && 1 in f && (k = y(n.total_start - n.proposed_start), L(h[0], "var(--frepple-color-produced-confirmed, #113C5E)", function() {
          s.event.defaultPrevented || n.total_start == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${r}/data/input/manufacturingorder/?noautofilter&operation__name=${E(T)}&startdate__lt=${Q.enddate}&startdate__gte=${Q.startdate}`, s.event.stopPropagation());
        })), n.proposed_start > 0 && (0 in f || 1 in f)) {
          const j = y(n.total_start), rt = k;
          k = j, L(h[0], "var(--frepple-color-produced, #2B95EC)", function() {
            s.event.defaultPrevented || n.total_start == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${r}/data/input/manufacturingorder/?noautofilter&operation__name=${E(T)}&startdate__lt=${Q.enddate}&startdate__gte=${Q.startdate}`, s.event.stopPropagation());
          }).attr("height", rt - j);
        }
        if (k = y(0), n.total_production > n.proposed_production && 5 in f && (k = y(n.total_production - n.proposed_production), L(h[1], "#0C3B00", function() {
          s.event.defaultPrevented || n.total_production == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${r}/data/input/manufacturingorder/?noautofilter&operation__name=${E(T)}&startdate__${B ? "lte=" : "lt="}${Q.enddate}&enddate__${B ? "gt=" : "gte="}${Q.startdate}`, s.event.stopPropagation());
        })), n.proposed_production > 0 && (4 in f || 5 in f)) {
          const j = y(n.total_production), rt = k;
          k = j, L(h[1], "var(--frepple-color-inventory, #8BBA00)", function() {
            s.event.defaultPrevented || n.total_production == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${r}/data/input/manufacturingorder/?noautofilter&operation__name=${E(T)}&startdate__lt=${Q.enddate}&enddate__gt=${Q.startdate}`, s.event.stopPropagation());
          }).attr("height", rt - j);
        }
        if (k = y(0), n.total_end > n.proposed_end && 3 in f && (k = y(n.total_end - n.proposed_end), L(h[2], "var(--frepple-color-consumed-confirmed, #7B5E08)", function() {
          s.event.defaultPrevented || n.total_end == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${r}/data/input/manufacturingorder/?noautofilter&operation__name=${E(T)}&enddate__lte=${Q.enddate}&enddate__gt=${Q.startdate}`, s.event.stopPropagation());
        })), n.proposed_end > 0 && (2 in f || 3 in f)) {
          const j = y(n.total_end), rt = k;
          k = j, L(h[2], "var(--frepple-color-consumed, #F6BD0F)", function() {
            s.event.defaultPrevented || n.total_end == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${r}/data/input/manufacturingorder/?noautofilter&operation__name=${E(T)}&enddate__lte=${Q.enddate}&enddate__gt=${Q.startdate}`, s.event.stopPropagation());
          }).attr("height", rt - j);
        }
        _.append("rect").attr("height", O).attr("width", X).attr("fill-opacity", 0).on("click", function() {
          s.event.defaultPrevented || n.total_start == 0 || (s.select("#tooltip").style("display", "none"), window.location = `${r}/data/input/manufacturingorder/?noautofilter&operation__name=${E(T)}&startdate__lt=${Q.enddate}&enddate__gte=${Q.startdate}`, s.event.stopPropagation());
        }).on("mouseenter", function() {
          v && v.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + Q.name + "</div><table><tr><td>" + A(e("proposed starts")) + '</td><td style="text-align:center">' + D(n.proposed_start) + "</td></tr><tr><td>" + A(e("total starts")) + '</td><td style="text-align:center">' + D(n.total_start) + "</td></tr><tr><td>" + A(e("proposed ends")) + '</td><td style="text-align:center">' + D(n.proposed_end) + "</td></tr><tr><td>" + A(e("total ends")) + '</td><td style="text-align:center">' + D(n.total_end) + "</td></tr><tr><td>" + A(e("proposed production")) + '</td><td style="text-align:center">' + D(n.proposed_production) + "</td></tr><tr><td>" + A(e("total production")) + '</td><td style="text-align:center">' + D(n.total_production) + "</td></tr></table>"
          );
        }).on("mouseleave", () => v && v.hideTooltip()).on("mousemove", () => v && v.moveTooltip());
      });
      const l = s.svg.axis().scale(y).orient("left").tickFormat(s.format("s"));
      if (!c && v && v.miniAxis)
        Z.append("g").attr("class", "miniaxis").call(v.miniAxis.bind(l));
      else {
        Z.append("g").attr("class", "y axis").call(l);
        const n = Math.ceil(o.length / M * R * 10) || 1, _ = [];
        for (const j in o) j % n === 0 && _.push(o[j].name);
        const T = s.svg.axis().scale(z).tickValues(_).orient("bottom");
        Z.append("g").attr("class", "x axis").attr("transform", "translate(0," + O + ")").call(T);
        const Q = Z.append("g"), k = [
          [A(e("approved and confirmed starts")), "var(--frepple-color-produced-confirmed, #113C5E)"],
          [A(e("proposed starts")), "var(--frepple-color-produced, #2B95EC)"],
          [A(e("approved and confirmed ends")), "var(--frepple-color-consumed-confirmed, #7B5E08)"],
          [A(e("proposed ends")), "var(--frepple-color-consumed, #F6BD0F)"],
          [A(e("approved and confirmed production")), "#0C3B00"],
          [A(e("proposed production")), "var(--frepple-color-inventory, #8BBA00)"]
        ];
        let L = 0;
        for (const j of a)
          Q.append("rect").attr("x", M + 82).attr("width", 18).attr("height", 18).style("fill", k[j][1]).attr("transform", "translate(0," + (L * 20 + 10) + ")"), Q.append("text").attr("x", M + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(k[j][0]).attr("transform", "translate(0," + (L * 20 + 10) + ")"), L++;
      }
    });
  }
  function et(d, u) {
    _t(m, d, u, Y);
  }
  function U(d) {
    mt(m, d, Y);
  }
  function it(d) {
    gt(m, d);
  }
  function F(d) {
    ht(m, d);
  }
  const $ = xt();
  return { init: x, setMode: F, crosses: H, mount: et, update: U, destroy: it, singleSize: $ };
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
function Ft({ prefix: r = "", t: e = (o) => o, kind: B = "purchase", mode: S = "table", d3: W = null, graph: b = null } = {}) {
  const o = Bt[B] || Bt.purchase;
  let m = [];
  const a = ft(S);
  let f = [], x = {};
  function V(d, u, g) {
    f = u || [], m = g || [], x = {};
    for (const s of f) x[s] = 0;
  }
  function H(d) {
    let u = `${r}/data/input/${o.path}/?noautofilter`;
    return o.query.forEach((g, s) => {
      u += `&${g}=${E(d[o.idFields[s]])}`;
    }), u;
  }
  function Y(d, u, g) {
    let s = "";
    for (const v in f) {
      const N = f[v], t = u.colModel.startdate, c = u.colModel.enddate;
      let i = null;
      switch (N) {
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
        s += D(d[N]) + "<br>";
        continue;
      }
      d[N] != 0 ? s += D(d[N]) + `&nbsp;<a href="${H(g)}${i}"><span class="context cross fa fa-caret-right"></span></a><br>` : s += "0<br>";
    }
    return s;
  }
  function et(d, u = null) {
    u && (a.mountRoot = u);
    const g = u || a.mountRoot, s = W;
    if (!s) return;
    const v = b, N = window.jQuery;
    N("#curerror").html("");
    const t = { top: 0, right: 0, bottom: 0, left: 50 }, c = Math.max(ut(g, "#grid_graph") - t.left - t.right, 0), i = 80 - t.top - t.bottom, p = [];
    let M = 0;
    for (const z in m)
      p.push(m[z].name), M = Math.max(m[z].name.length, M);
    const O = s.scale.ordinal().domain(p).rangeRoundBands([0, c], 0), C = O.rangeBand();
    a.currentMode === "graph" && v && v.header && v.header(t.left, O);
    const R = s.scale.linear().rangeRound([i, 0]);
    N(g || "#grid").find(".graph").each(function(z) {
      N(this).html("");
      const X = s.select(this).append("svg").attr("class", "graphcell").attr("width", c + t.left + t.right).attr("height", i + t.top + t.bottom).append("g").attr("transform", "translate(" + t.left + "," + t.top + ")");
      let y = 0;
      const ot = [];
      for (const w in m) {
        const q = d.rows[z][m[w].name];
        ot.push({
          _row: d.rows[z],
          bucket: w,
          proposed_start: q[0],
          total_start: q[1],
          proposed_end: q[2],
          total_end: q[3],
          proposed_x: q[4],
          total_x: q[5]
        }), q[1] > y && 1 in x ? y = q[1] : q[0] > y && 0 in x && (y = q[0]), q[3] > y && 3 in x ? y = q[3] : q[2] > y && 2 in x && (y = q[2]), q[5] > y && 5 in x && (y = q[5]);
      }
      R.domain([0, y]);
      let I = 0;
      const K = [0, 1];
      if (0 in x || 1 in x ? I++ : K[1]--, (2 in x || 3 in x) && I++, X.selectAll("g").data(ot).enter().append("g").attr("transform", (w) => "translate(" + O(m[w.bucket].name) + ",0)").each(function(w) {
        const q = s.select(this), G = w._row, h = m[w.bucket], l = `${H(G)}&startdate__lt=${h.enddate}&startdate__gte=${h.startdate}`, n = `${H(G)}&enddate__lt=${h.enddate}&enddate__gte=${h.startdate}`;
        let _ = R(0);
        const T = (k, L, j) => {
          const rt = q.append("rect").attr("width", C / I).attr("x", k * C / I).attr("y", _).attr("height", R(0) - _).style("fill", L);
          return j && rt.on("click", j), rt;
        }, Q = (k) => function() {
          s.select("#tooltip").style("display", "none"), window.location = k, s.event.stopPropagation();
        };
        if (w.total_start > w.proposed_start && 1 in x && (_ = R(w.total_start - w.proposed_start), T(K[0], "var(--frepple-color-produced-confirmed, #113C5E)", Q(l))), w.proposed_start > 0 && (0 in x || 1 in x)) {
          const k = R(w.total_start), L = _;
          _ = k, T(K[0], "var(--frepple-color-produced, #2B95EC)", Q(l)).attr("height", L - k);
        }
        if (_ = R(0), w.total_end > w.proposed_end && 3 in x && (_ = R(w.total_end - w.proposed_end), T(K[1], "var(--frepple-color-consumed-confirmed, #7B5E08)", Q(n))), w.proposed_end > 0 && (2 in x || 3 in x)) {
          const k = R(w.total_end), L = _;
          _ = k, T(K[1], "var(--frepple-color-consumed, #F6BD0F)", Q(n)).attr("height", L - k);
        }
        q.append("rect").attr("height", i).attr("width", C).attr("fill-opacity", 0).on("click", Q(l)).on("mouseenter", function() {
          v && v.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + h.name + "</div><table><tr><td>" + A(e(o.labels[0])) + '</td><td style="text-align:center">' + D(w.proposed_start) + "</td></tr><tr><td>" + A(e(o.labels[1])) + '</td><td style="text-align:center">' + D(w.total_start) + "</td></tr><tr><td>" + A(e(o.labels[2])) + '</td><td style="text-align:center">' + D(w.proposed_end) + "</td></tr><tr><td>" + A(e(o.labels[3])) + '</td><td style="text-align:center">' + D(w.total_end) + "</td></tr><tr><td>" + A(e(o.labels[4])) + '</td><td style="text-align:center">' + D(w.proposed_x) + "</td></tr><tr><td>" + A(e(o.labels[5])) + '</td><td style="text-align:center">' + D(w.total_x) + "</td></tr></table>"
          );
        }).on("mouseleave", () => v && v.hideTooltip()).on("mousemove", () => v && v.moveTooltip());
      }), 5 in x) {
        const w = s.svg.line().x((q) => O(m[q.bucket].name) + C / 2).y((q) => R(q.total_x));
        X.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", w(ot));
      }
      const Z = s.svg.axis().scale(R).orient("left").tickFormat(s.format("s"));
      X.append("g").attr("class", "miniaxis").call(v.miniAxis.bind(Z));
    });
  }
  function U(d, u) {
    _t(a, d, u, et);
  }
  function it(d) {
    mt(a, d, et);
  }
  function F(d) {
    gt(a, d);
  }
  function $(d) {
    ht(a, d);
  }
  return { init: V, setMode: $, crosses: Y, mount: U, update: it, destroy: F };
}
function Qt(r, e, B) {
  let S;
  if (B.entity === "material") S = "input/buffer";
  else if (B.entity === "capacity") S = "input/resource";
  else if (B.entity === "forecast") {
    const W = B.owner.substring(0, B.owner.lastIndexOf(" - "));
    return r + '<a href="' + window.url_prefix + "/detail/forecast/forecast/" + window.admin_escape(W) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
  } else B.entity === "demand" ? S = "input/demand" : S = "input/operation";
  return window.jQuery.jgrid.htmlEncode(r) + '<a href="' + window.url_prefix + "/detail/" + S + "/" + window.admin_escape(r) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
}
function pt() {
  return { globals: { probfmt: Qt } };
}
function jt({ prefix: r = "", t: e = (B) => B } = {}) {
  function B(m) {
    let a = parseInt(m.color);
    if (m.inventory_item || m.leadtime) {
      if (!isNaN(a))
        return a >= 100 && a < 999999 ? "#008000" : a === 0 ? "#f00" : a === 999999 ? "white" : (a = Math.round(a / 100 * 255), "rgb(255," + a + ",0)");
    } else {
      const f = Math.round(parseInt(m.delay) / 8640) / 10;
      if (parseInt(m.criticality) === 999) return "#f00";
      if (f < 0 || f === 0) return "#008000";
      if (f > 0)
        return a > 100 || a < 0 ? "#f00" : "rgb(255," + Math.round(a / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function S(m) {
    return typeof m == "string" || m instanceof String ? m.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : m;
  }
  function W(m, a, f) {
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
      const N = Number($.x) || 0, t = Number(d.x) || 0;
      if (N !== t) return N - t;
      const c = Number($.w) || 0, i = Number(d.w) || 0;
      return c !== i ? c - i : String($.reference || "").localeCompare(String(d.reference || ""));
    }), F = [];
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
      let t = `<a href="${v ? `${r}/data/input/${v}/?reference=${encodeURIComponent(String($.reference || ""))}` : "#"}"><rect class="opplan" x="${d}" y="${-s * x.rowsize}" fill="${B($)}" width="${u}" height="${x.rowsize - 3}"`;
      $.status === "proposed" && (t += ' fill-opacity="0.5"');
      for (const [c, i] of Object.entries($))
        i != null && (c === "w" || c === "x" || (t += ` data-${c}="${S(String(i))}"`));
      t += "/></a>", F.push(t);
    }
    return F.push(
      `<line x1="${f.due}" y1="${x.rowsize}" x2="${f.due}" y2="-${U.length * x.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), F.push(
      `<line x1="${f.current}" y1="${x.rowsize}" x2="${f.current}" y2="-${U.length * x.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${x.rowsize * U.length + 3}px"><g class="transformer" transform="scale(${Y},1) translate(0, ${(U.length - 1) * x.rowsize + 3})" title="${U.length}">` + F.join(`
`) + "</g></svg>";
  }
  function b(m) {
    if (m === void 0 || m === "") return "";
    let a = "";
    for (const f in m)
      a += m[f] + `<a href="${r}/detail/input/resource/` + window.admin_escape(m[f]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return a;
  }
  function o() {
    const m = this, a = (U) => window.jQuery(m).attr("data-" + U), f = window.gettext || ((U) => U);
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
    globals: { ganttcell: W, reslistfmt: b, buildcolor: B, escapeAttribute: S, buildtooltip: o },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(m) {
      if (window.jQuery("#curerror").html(""), m.rows && m.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(e("This demand has not been planned"))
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
const st = At(Dt, "output"), ct = Pt(qt, "output"), zt = [
  // Cross-tabulation reports. Each route owns its D3 pivot renderer via
  // rendererFactory (the routes are the registry); the generic
  // PivotReportView only forwards it to <FrepplePivotGrid>.
  st("/buffer/", "output-buffer-list", "freppledb.output.views.buffer.OverviewReport", (r) => kt(r)),
  st("/buffer/:name(.+)/", "output-buffer-detail", "freppledb.output.views.buffer.OverviewReport", (r) => kt(r)),
  st("/buffer/item/:name(.+)/", "output-buffer-item", "freppledb.output.views.buffer.OverviewReport", (r) => kt(r)),
  // The demand report serves two Django renderers (with/without forecast);
  // the server picks via meta.renderer and the route honors it.
  st(
    "/demand/",
    "output-demand-list",
    "freppledb.output.views.demand.OverviewReport",
    (r, e) => e && e.renderer === "demand_forecast" ? Tt(r) : Ct(r)
  ),
  st("/distribution/", "output-distribution-list", "freppledb.output.views.operation.DistributionReport", (r) => Ft({ ...r, kind: "distribution" })),
  st("/operation/", "output-operation-list", "freppledb.output.views.operation.OverviewReport", (r) => Rt(r)),
  st("/operation/:name(.+)/", "output-operation-detail", "freppledb.output.views.operation.OverviewReport", (r) => Rt(r)),
  st("/purchase/", "output-purchase-list", "freppledb.output.views.operation.PurchaseReport", (r) => Ft({ ...r, kind: "purchase" })),
  // The resource report.
  st("/resource/", "output-resource", "freppledb.output.views.resource.OverviewReport", (r) => Mt(r)),
  st("/resource/:name(.+)/", "output-resource-detail", "freppledb.output.views.resource.OverviewReport", (r) => Mt(r)),
  // Problem and constraint reports. The routes own their cell formatters
  // via formatterFactory (the routes are the registry).
  ct("/problem/", "output-problem-list", "freppledb.output.views.problem.Report", () => pt()),
  ct("/constraint/", "output-constraint-list", "freppledb.output.views.constraint.BaseReport", () => pt()),
  ct("/constraintbuffer/:name(.+)/", "output-constraint-buffer", "freppledb.output.views.constraint.ReportByBuffer", () => pt()),
  ct("/constraintdemand/:name(.+)/", "output-constraint-demand", "freppledb.output.views.constraint.ReportByDemand", () => pt()),
  ct("/constraintoperation/:name(.+)/", "output-constraint-operation", "freppledb.output.views.constraint.ReportByOperation", () => pt()),
  ct("/constraintresource/:name(.+)/", "output-constraint-resource", "freppledb.output.views.constraint.ReportByResource", () => pt()),
  // The pegging tree. The route owns its tree renderer via treeFactory.
  ct("/demandpegging/:name(.+)/", "output-demandpegging", "freppledb.output.views.pegging.ReportByDemand", null, (r) => jt(r))
], It = "/spa/api/output/context/", Nt = { app: "output", routes: zt, contextPath: It };
export {
  It as contextPath,
  Nt as default,
  zt as routes
};
