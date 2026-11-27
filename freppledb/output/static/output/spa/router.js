import { provide as ft, openBlock as _t, createBlock as mt, unref as gt, withCtx as rt, renderSlot as at, normalizeProps as it, guardReactiveProps as st } from "vue";
import { PivotRendererKey as Mt, PivotReportView as Rt, FormatterCreatorKey as Nt, GridReportView as It, TreeCreatorKey as Vt } from "@spa";
function Bt(c) {
  if (c)
    try {
      if (typeof c.matches == "function" && c.matches("#graph,[data-d3-single]"))
        return c;
      if (typeof c.querySelector == "function") {
        const e = c.querySelector("#graph,[data-d3-single]");
        if (e) return e;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function St() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function Ft(c, e, x) {
  const b = St();
  let C = 0, g = 0;
  if (c && (C = c.clientWidth || 0, g = c.clientHeight || 0), (!C || !g) && b)
    try {
      !C && e && (C = b(e).width() || 0), !g && x && (g = b(x).height() || 0);
    } catch {
    }
  return { width: C, height: g };
}
function yt(c, e) {
  if (c && typeof c.querySelector == "function") {
    const b = c.querySelector(e);
    if (b && b.clientWidth) return b.clientWidth;
    if (c.clientWidth) return c.clientWidth;
  }
  const x = St();
  if (x)
    try {
      const b = x(e).width();
      if (b) return b;
    } catch {
    }
  return 0;
}
function Dt({ hostEl: c, singleEl: e, single: x }) {
  if (x) return e ? [e] : [];
  const b = St(), C = c || (typeof document < "u" ? document : null);
  if (b && C)
    try {
      if (C === document) return b("#grid").find(".graph").toArray();
      const g = b(C).find(".graph").toArray();
      if (g.length) return g;
    } catch {
    }
  return C && typeof C.querySelectorAll == "function" ? Array.from(C.querySelectorAll(".graph")) : [];
}
function Wt(c) {
  const e = c || (typeof document < "u" ? document : null);
  if (!(!e || typeof e.querySelectorAll != "function"))
    try {
      e.querySelectorAll("svg").forEach((x) => x.remove());
    } catch {
    }
}
const S = (c) => c && c.charAt(0).toUpperCase() + c.slice(1), P = (c, e) => window.grid.formatNumber(c, e), N = (c) => window.admin_escape(c);
function wt(c = "table") {
  return { mountRoot: null, currentMode: c || "table" };
}
function vt(c, e, x, b) {
  c.mountRoot = e || null, x && b(x, e);
}
function xt(c, e, x) {
  e && x(e, c.mountRoot);
}
function $t(c, e) {
  try {
    Wt(e || c.mountRoot);
  } catch {
  }
  c.mountRoot = null;
}
function kt(c, e) {
  c.currentMode = e || "table";
}
function ut(c) {
  return `&nbsp;<a href="${c}"><span class="context cross fa fa-caret-right"></span></a>`;
}
function Pt({ high: c = 800, low: e = 550, tall: x = 360, short: b = 450 } = {}) {
  return function() {
    if (typeof window > "u" || !window.jQuery) return null;
    const g = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 60,
      height: g > c || g < e ? x : g - b
    };
  };
}
const dt = {
  inventory: "var(--frepple-color-inventory, #8BBA00)",
  safetystock: "var(--frepple-color-safetystock, #FF0000)",
  consumed: "var(--frepple-color-consumed, #F6BD0F)",
  consumedConfirmed: "var(--frepple-color-consumed-confirmed, #7B5E08)",
  produced: "var(--frepple-color-produced, #2B95EC)",
  producedConfirmed: "var(--frepple-color-produced-confirmed, #113C5E)",
  backlog: "var(--frepple-color-backlog, #000000)"
};
function Gt({ prefix: c = "", t: e = (g) => g, mode: x = "table", d3: b = null, graph: C = null } = {}) {
  const g = {}, o = {};
  let m = [];
  const r = wt(x);
  let f = [], k = [];
  function L(t, d, a) {
    f = t || [], k = d || [], m = a || [];
    for (const p in g) delete g[p];
    for (const p in o) delete o[p];
    for (let p = 0; p < f.length; p++)
      g[p] = f[p].key, o[f[p].key] = p;
  }
  function Z(t, d, a) {
    return `${c}/data/input/operationplanmaterial/buffer/${N(t.buffer)}/?flowdate__gte=${d.colModel.startdate}&flowdate__lt=${d.colModel.enddate}` + (a ? `&${a}` : "") + "&noautofilter";
  }
  function X(t) {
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
  function U(t, d, a) {
    if (t === "consumedSO" || t === "consumedFcst") {
      const p = t === "consumedSO";
      return `${c}/data/input/deliveryorder/consumed/${N(d.item)}/${N(d.location)}/${a.colModel.startdate}/${a.colModel.enddate}/?noautofilter${X(d)}&orders=${p ? "True" : "False"}`;
    }
    if (t.startsWith("work_in_progress_mo")) {
      let p = "";
      return t === "work_in_progress_mo_confirmed" ? p = "&operationplan__status__in=confirmed,approved,completed&noautofilter" : t === "work_in_progress_mo_proposed" && (p = "&operationplan__status=proposed&noautofilter"), `${c}/data/input/manufacturingorder/operationplanmaterial/${N(d.item)}/${N(d.location)}/${a.colModel.enddate}/?noautofilter${X(d)}${p}`;
    }
    if (t.startsWith("on_order_po") || t === "proposed_ordering") {
      if (t === "proposed_ordering")
        return `${c}/data/input/purchaseorder/?noautofilter&item=${N(d.item)}&location=${N(d.location)}&startdate__lt=${a.colModel.enddate}&startdate__gte=${a.colModel.startdate}&status=proposed${X(d)}`;
      let p = "";
      return t === "on_order_po_confirmed" ? p = "&operationplan__status__in=confirmed,approved,completed" : t === "on_order_po_proposed" && (p = "&operationplan__status=proposed"), `${c}/data/input/purchaseorder/operationplanmaterial/${N(d.item)}/${N(d.location)}/${a.colModel.enddate}/?noautofilter${X(d)}${p}`;
    }
    if (t.startsWith("in_transit_do")) {
      let p = "";
      return t === "in_transit_do_confirmed" ? p = "&operationplan__status__in=confirmed,approved,completed" : t === "in_transit_do_proposed" && (p = "&operationplan__status=proposed"), `${c}/data/input/distributionorder/operationplanmaterial/${N(d.item)}/${N(d.location)}/${a.colModel.enddate}/?noautofilter${X(d)}${p}`;
    }
    if (t === "open_orders" || t === "total_demand") {
      const p = t === "open_orders" ? "due__" : "demand__due__", B = a.colModel.startdate;
      return `${c}/data/input/demand/?noautofilter&item=${N(d.item)}&location=${N(d.location)}&${p}gte=${B}&${p}${a.colModel.enddate ? "lt" : "lte"}=${a.colModel.enddate}${X(d)}`;
    }
    if (t === "net_forecast")
      return `${c}/forecast/?noautofilter&item=${N(d.item)}&location=${N(d.location)}`;
    if (t === "order_backlog" || t === "forecast_backlog" || t === "total_backlog") {
      const p = t === "forecast_backlog" ? "orders=False&" : "";
      return `${c}/data/input/deliveryorder/?noautofilter&item=${N(d.item)}&location=${N(d.location)}&${p}duedate__lt=${a.colModel.enddate}&enddate__gte=${a.colModel.enddate}${X(d)}`;
    }
    return et[t] ? Z(d, a, et[t]) : null;
  }
  function lt(t, d, a) {
    const p = t[o.startoh], B = t[o.safetystock];
    let R;
    p < 0 && !d.colModel.history ? R = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">' : p >= B || B === 0 || d.colModel.history ? R = "<div>" : R = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' + Math.round(p / B * 165) + ",0,0.2) 40%, rgba(255," + Math.round(p / B * 165) + ',0,0.2) 60%, white 100%)">';
    for (const T in k) {
      const F = g[k[T]];
      switch (F) {
        case "startohdoc":
          d.colModel.history || (R += t[k[T]]), R += "<br>";
          break;
        case "startoh":
          t[k[T]] !== null && (p < 0 || !(p >= B || B === 0) ? R += '<span style="color: red; font-weight: bold">' + P(t[k[T]]) + "</span>" : R += P(t[k[T]])), R += "<br>";
          break;
        case "safetystock":
          t[k[T]] !== null && (R += P(t[k[T]])), R += "<br>";
          break;
        case "color":
          d.colModel.history ? R += "<br>" : t[o.color] !== 0 ? R += P(
            a.is_ip_buffer === "True" ? t[o.color] : Math.abs(t[o.color])
          ) + (a.is_ip_buffer === "True" ? " %" : " days " + (t[o.color] < 0 ? "early" : "late")) + "<br>" : R += "0" + (a.is_ip_buffer === "True" ? " %" : "") + "<br>";
          break;
        default: {
          const E = f[k[T]];
          if (d.colModel.history) {
            R += "<br>";
            break;
          }
          if (E && E.hidden) {
            R += "<br>";
            break;
          }
          const J = t[o[F]];
          if (J !== 0 && J !== null && J !== void 0) {
            const w = U(F, a, d);
            R += P(J) + (w ? ut(w) : "") + "<br>";
          } else R += "0<br>";
        }
      }
    }
    return R += "</div>", R;
  }
  function D(t, d = null) {
    d && (r.mountRoot = d);
    const a = d || r.mountRoot, p = b;
    if (!p) return;
    const B = C;
    window.jQuery("#curerror").html("");
    const R = Bt(a), T = !!R, F = T ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, E = T ? R : null, J = T ? Ft(R, "#graph", "#graph") : { width: yt(a, "#grid_graph"), height: 80 }, w = Math.max(J.width - F.left - F.right, 0), ot = J.height - F.top - F.bottom, I = /* @__PURE__ */ new Set();
    for (const l of k) I.add(f[l].key);
    const K = [];
    let Y = 0;
    for (const l in m)
      K.push(m[l].name), Y = Math.max(m[l].name.length, Y);
    const v = p.scale.ordinal().domain(K).rangeRoundBands([0, w], 0), q = v.rangeBand();
    !T && r.currentMode === "graph" && B && B.header && B.header(F.left, v);
    const W = p.scale.linear().rangeRound([ot, 0]);
    (T ? [E] : Dt({ hostEl: a, singleEl: R, single: T })).forEach((l, n) => {
      window.jQuery(l).html("");
      const _ = p.select(l).append("svg").attr("class", "graphcell").attr("width", w + F.left + F.right).attr("height", ot + F.top + F.bottom).append("g").attr("transform", "translate(" + F.left + "," + F.top + ")");
      let Q = 0, z = 0;
      const M = [];
      for (const tt in m) {
        const A = t.rows[n][m[tt].name];
        M.push({
          buffer: t.rows[n].buffer,
          bucket: tt,
          startinv: A[o.startoh],
          startohdoc: A[o.startohdoc],
          safetystock: A[o.safetystock],
          consumed: A[o.consumed],
          consumed_proposed: A[o.consumed_proposed],
          consumed_confirmed: A[o.consumed_confirmed],
          consumedMO: A[o.consumedMO],
          consumedDO: A[o.consumedDO],
          consumedMO_confirmed: A[o.consumedMO_confirmed],
          consumedMO_proposed: A[o.consumedMO_proposed],
          consumedDO_confirmed: A[o.consumedDO_confirmed],
          consumedDO_proposed: A[o.consumedDO_proposed],
          consumedSO: A[o.consumedSO],
          consumedFcst: A[o.consumedFcst],
          produced: A[o.produced],
          produced_confirmed: A[o.produced_confirmed],
          produced_proposed: A[o.produced_proposed],
          producedMO: A[o.producedMO],
          producedDO: A[o.producedDO],
          producedPO: A[o.producedPO],
          producedMO_proposed: A[o.producedMO_proposed],
          producedDO_proposed: A[o.producedDO_proposed],
          producedPO_proposed: A[o.producedPO_proposed],
          producedMO_confirmed: A[o.producedMO_confirmed],
          producedDO_confirmed: A[o.producedDO_confirmed],
          producedPO_confirmed: A[o.producedPO_confirmed],
          endinv: A[o.endoh],
          total_in_progress: A[o.total_in_progress],
          work_in_progress_mo: A[o.work_in_progress_mo],
          on_order_po: A[o.on_order_po],
          in_transit_do: A[o.in_transit_do],
          total_demand: A[o.total_demand],
          total_backlog: A[o.total_backlog],
          reasons: A[o.reasons]
        });
        for (const H of k) {
          const nt = g[H];
          if (nt === "startoh" || nt === "safetystock" || nt === "consumed" || nt === "produced" || nt === "endoh" || nt === "total_backlog") {
            const pt = A[H];
            pt < z && (z = pt), pt > Q && (Q = pt);
          }
        }
      }
      W.domain([z, Q]);
      const G = W(0);
      let j;
      _.selectAll("g").data(M).enter().append("g").attr("transform", (tt) => "translate(" + v(m[tt.bucket].name) + ",0)").each(function(tt) {
        const A = p.select(this);
        if (tt.produced > 0 && I.has("produced")) {
          j = W(tt.produced);
          const H = W(tt.produced_confirmed);
          tt.produced_confirmed > 0 && A.append("rect").attr("width", q / 2).attr("height", G - H).attr("x", q / 2).attr("y", H).style("fill", dt.producedConfirmed), tt.produced_proposed > 0 && A.append("rect").attr("width", q / 2).attr("height", H - j).attr("x", q / 2).attr("y", j).style("fill", dt.produced);
        }
        if (tt.consumed > 0 && I.has("consumed")) {
          j = W(tt.consumed);
          const H = W(tt.consumed_confirmed);
          tt.consumed_confirmed > 0 && A.append("rect").attr("width", q / 2).attr("height", G - H).attr("y", H).style("fill", dt.consumedConfirmed), tt.consumed_proposed > 0 && A.append("rect").attr("width", q / 2).attr("height", H - j).attr("y", j).style("fill", dt.consumed);
        }
        A.append("rect").attr("height", ot).attr("width", q).attr(
          "fill-opacity",
          (H) => H.startinv >= 0 && (H.startinv >= H.safetystock || H.safetystock === 0) ? 0 : 0.2
        ).attr("fill", (H) => H.startinv < 0 ? "url(#gradient_0)" : H.startinv >= H.safetystock || H.safetystock === 0 ? null : "url(#gradient_undefined)").on("click", function(H) {
          p.event.defaultPrevented || H.produced === 0 && H.consumed === 0 || (window.location = `${c}/data/input/operationplanmaterial/buffer/${N(H.buffer)}/?noautofilter&flowdate__gte=${m[H.bucket].startdate}&flowdate__lt=${m[H.bucket].enddate}`, p.event.stopPropagation());
        }).on("mouseenter", function(H) {
          const nt = s(H, m[H.bucket]);
          B && B.showTooltip && B.showTooltip(nt);
        }).on("mouseleave", () => B && B.hideTooltip()).on("mousemove", () => B && B.moveTooltip());
      }), O(_, M, I, "total_backlog", "total_backlog", dt.backlog, v, W, q), O(_, M, I, "safetystock", "safetystock", dt.safetystock, v, W, q), I.has("startoh") ? O(_, M, I, "startoh", "startinv", dt.inventory, v, W, q) : I.has("endoh") && O(_, M, I, "endoh", "endinv", dt.inventory, v, W, q);
      const ct = p.svg.axis().scale(W).orient("left").tickFormat(p.format("s"));
      if (!T && B && B.miniAxis)
        _.append("g").attr("class", "miniaxis").call(B.miniAxis.bind(ct));
      else {
        _.append("g").attr("class", "y axis").call(ct), z < 0 && Q > 0 && _.append("line").attr("x1", 0).attr("x2", w).attr("y1", W(0)).attr("y2", W(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
        const tt = Math.ceil(m.length / w * Y * 10) || 1, A = [];
        for (const Ot in m) Ot % tt === 0 && A.push(m[Ot].name);
        const H = p.svg.axis().scale(v).tickValues(A).orient("bottom");
        _.append("g").attr("class", "x axis").attr("transform", "translate(0," + ot + ")").call(H);
        const nt = [];
        k.includes(parseInt(o.startoh)) ? nt.push([e("start inventory"), dt.inventory]) : k.includes(parseInt(o.endoh)) && nt.push([e("end inventory"), dt.inventory]), k.includes(parseInt(o.safetystock)) && nt.push([e("safety stock"), dt.safetystock]), nt.push([e("consumed"), dt.consumed]), nt.push([e("consumed confirmed"), dt.consumedConfirmed]), nt.push([e("produced"), dt.produced]), nt.push([e("produced confirmed"), dt.producedConfirmed]), k.includes(parseInt(o.total_backlog)) && nt.push([e("total backlog"), dt.backlog]);
        const pt = _.append("g");
        let qt = 0;
        for (const Ot of nt)
          pt.append("rect").attr("x", w + 82).attr("width", 18).attr("height", 18).style("fill", Ot[1]).attr("transform", "translate(0," + (qt * 20 + 10) + ")"), pt.append("text").attr("x", w + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(Ot[0]).attr("transform", "translate(0," + (qt * 20 + 10) + ")"), ++qt;
      }
    });
  }
  function O(t, d, a, p, B, R, T, F, E) {
    if (!a.has(p)) return;
    const J = b;
    if (!J) return;
    const w = J.svg.line().x((ot) => T(m[ot.bucket].name) + E / 2).y((ot) => F(ot[B]));
    t.append("svg:path").attr("class", "graphline").attr("stroke", R).attr("d", w(d));
  }
  function s(t, d) {
    const a = P;
    if (d.history)
      return '<div style="text-align:center; font-style:italic">' + e("Archived") + " " + d.name + "</div><table><tr><td>" + e("start inventory") + '</td><td class="text-end">' + a(t.startinv) + "</td></tr><tr><td>" + e("safety stock") + '</td><td class="text-end">' + a(t.safetystock) + "</td></tr></table>";
    let p = '<div style="text-align:center; font-weight:bold">' + d.name + "</div><table><tr><td>" + e("start inventory days of cover") + '</td><td class="text-end">' + t.startohdoc + " " + e("days") + "</td></tr><tr><td>" + e("start inventory") + '</td><td class="text-end">' + a(t.startinv);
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
    for (const [R, T, F] of B)
      T && (p += `</td></tr><tr><td>${e(R)}</td><td class="text-end">${F} ${a(T)}`);
    if (p += "</td></tr><tr><td>" + e("end inventory") + '</td><td class="text-end">= ' + a(t.startinv + t.produced - t.consumed), t.safetystock && (p += "</td></tr><tr><td>" + e("safety stock") + '</td><td class="text-end">' + a(t.safetystock)), t.total_in_progress && (p += "</td></tr><tr><td>" + e("total in progress") + '</td><td class="text-end">' + a(t.total_in_progress)), t.work_in_progress_mo && (p += "</td></tr><tr><td>" + e("work in progress MO") + '</td><td class="text-end">' + a(t.work_in_progress_mo)), t.on_order_po && (p += "</td></tr><tr><td>" + e("on order PO") + '</td><td class="text-end">' + a(t.on_order_po)), t.in_transit_do && (p += "</td></tr><tr><td>" + e("in transit DO") + '</td><td class="text-end">' + a(t.in_transit_do)), t.total_demand && (p += "</td></tr><tr><td>" + e("total demand") + '</td><td class="text-end">' + a(t.total_demand)), t.total_backlog && (p += "</td></tr><tr><td>" + e("total backlog") + '</td><td class="text-end">' + a(t.total_backlog)), p += "</td></tr></table>", t.reasons) {
      p += '<div style="text-align:center; font-weight:bold">' + e("constraints") + '</div><table style="white-space:nowrap">';
      for (const R of t.reasons) p += "<tr><td>" + R[0] + "</td><td>" + R[1] + "</td></tr>";
      p += "</table>";
    }
    return p;
  }
  function u(t, d) {
    vt(r, t, d, D);
  }
  function h(t) {
    xt(r, t, D);
  }
  function i(t) {
    $t(r, t);
  }
  function $(t) {
    kt(r, t);
  }
  function V(t) {
    if (typeof window > "u" || !window.jQuery) return null;
    const d = window.jQuery;
    let p = d(window).height() - d(t).offset().top - k.length * 21 - 145;
    return p > 350 ? p = 350 : p < 200 && (p = 200), { width: d(window).width() - 60, height: p };
  }
  return { init: L, setMode: $, crosses: lt, mount: u, update: h, destroy: i, singleSize: V, id_by_field: o, field_by_id: g };
}
const Lt = {
  __name: "BufferReportView",
  setup(c) {
    return ft(Mt, Gt), (e, x) => (_t(), mt(gt(Rt), null, {
      toolicons: rt((b) => [
        at(e.$slots, "toolicons", it(st(b)))
      ]),
      "toolicons-extra": rt((b) => [
        at(e.$slots, "toolicons-extra", it(st(b)))
      ]),
      _: 3
    }));
  }
};
function Ut({
  prefix: c = "",
  t: e = (g) => g,
  mode: x = "table",
  d3: b = null,
  graph: C = null
} = {}) {
  let g = [];
  const o = wt(x);
  let m = [], r = {};
  function f(D, O, s) {
    m = O || [], g = s || [], r = {};
    for (const u of m) r[u] = 0;
  }
  function k(D, O, s) {
    let u = "";
    for (const h in m)
      switch (m[h]) {
        case 0:
          D[m[h]] != 0 ? u += P(D[m[h]]) + `<a href="${c}/data/input/demand/?noautofilter&due__gte=` + O.colModel.startdate + "&due__lt=" + O.colModel.enddate + "&item__name__ico=" + N(s.item) + "&status__in=" + N("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : u += "0<br>";
          break;
        case 2:
          D[m[h]] != 0 ? u += P(D[m[h]]) + `<a href="${c}/data/input/demand/?noautofilter&deliverydate__gte=` + O.colModel.enddate + "&due__lt=" + O.colModel.enddate + "&item__name__ico=" + N(s.item) + "&status__in=" + N("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : u += "0<br>";
          break;
        default:
          u += P(D[m[h]]) + "<br>";
      }
    return u;
  }
  function L(D, O = null) {
    O && (o.mountRoot = O);
    const s = O || o.mountRoot, u = b;
    if (!u) return;
    const h = C, i = window.jQuery;
    i("#curerror").html("");
    const $ = Bt(s), V = !!$, t = V ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, d = V ? Ft($, "#graph", "#graph") : { width: yt(s, "#grid_graph"), height: 80 }, a = Math.max(d.width - t.left - t.right, 0), p = d.height - t.top - t.bottom, B = [];
    let R = 0;
    for (const w in g)
      B.push(g[w].name), R = Math.max(g[w].name.length, R);
    const T = u.scale.ordinal().domain(B).rangeRoundBands([0, a], 0), F = T.rangeBand();
    !V && o.currentMode === "graph" && h && h.header && h.header(t.left, T);
    const E = u.scale.linear().rangeRound([p, 0]);
    Dt({ hostEl: s, singleEl: $, single: V }).forEach((w, ot) => {
      i(w).html("");
      const I = u.select(w).append("svg").attr("class", "graphcell").attr("width", a + t.left + t.right).attr("height", p + t.top + t.bottom).append("g").attr("transform", "translate(" + t.left + "," + t.top + ")");
      let K = 0, Y = 0;
      const v = [];
      for (const y in g) {
        const l = D.rows[ot][g[y].name];
        v.push({
          item: D.rows[ot].item,
          bucket: y,
          demand: l[0],
          supply: l[1],
          backlog: l[2],
          reasons: l[3]
        }), l[2] < Y && 2 in r && (Y = l[2]), l[0] > K && 0 in r && (K = l[0]), l[1] > K && 1 in r && (K = l[1]), l[2] > K && 2 in r && (K = l[2]);
      }
      E.domain([Y, K]);
      const q = E(0);
      if (I.selectAll("g").data(v).enter().append("g").attr(
        "transform",
        (y) => "translate(" + T(g[y.bucket].name) + ",0)"
      ).each(function(y) {
        const l = u.select(this);
        y.demand > 0 && 0 in r && l.append("rect").attr("width", F / 2).attr("height", q - E(y.demand)).attr("x", F / 2).attr("y", E(y.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), y.supply > 0 && 1 in r && l.append("rect").attr("width", F / 2).attr("height", q - E(y.supply)).attr("y", E(y.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), l.append("rect").attr("height", p).attr("width", F).attr("fill-opacity", 0).on("click", function(n) {
          u.event.defaultPrevented || n.demand == 0 && n.backlog == 0 || (u.select("#tooltip").style("display", "none"), window.location = `${c}/data/input/demand/?noautofilter&deliverydate__gte=${g[n.bucket].startdate}&due__lt=${g[n.bucket].enddate}&item__name=${N(n.item)}&status__in=open,quote`, u.event.stopPropagation());
        }).on("mouseenter", function(n) {
          let _ = '<div style="text-align:center; font-weight:bold">' + g[n.bucket].name + "</div><table><tr><td>" + S(e("sales orders")) + '</td><td style="text-align:center">' + P(n.demand) + "</td></tr><tr><td>" + S(e("supply")) + '</td><td style="text-align:center">' + P(n.supply) + "</td></tr><tr><td>" + S(e("backlog")) + '</td><td style="text-align:center">' + P(n.backlog) + "</td></tr></table>";
          if (n.reasons) {
            _ += '<div style="text-align:center; font-weight:bold">' + S(e("constraints")) + '</div><table style="white-space:nowrap">';
            for (const Q of n.reasons)
              _ += "<tr><td>" + Q[0] + "</td><td>" + Q[1] + "</td></tr>";
            _ += "</table>";
          }
          h && h.showTooltip(_);
        }).on("mouseleave", () => h && h.hideTooltip()).on("mousemove", () => h && h.moveTooltip());
      }), 2 in r) {
        const y = u.svg.line().x((l) => T(g[l.bucket].name) + F / 2).y((l) => E(l.backlog));
        I.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", y(v));
      }
      const W = u.svg.axis().scale(E).orient("left").tickFormat(u.format("s"));
      if (!V && h && h.miniAxis)
        I.append("g").attr("class", "miniaxis").call(h.miniAxis.bind(W));
      else {
        I.append("g").attr("class", "y axis").call(W);
        const y = Math.ceil(g.length / a * R * 10) || 1, l = [];
        for (const M in g)
          M % y === 0 && l.push(g[M].name);
        const n = u.svg.axis().scale(T).tickValues(l).orient("bottom");
        I.append("g").attr("class", "x axis").attr("transform", "translate(0," + p + ")").call(n);
        const _ = I.append("g"), Q = [
          [1, S(e("sales orders")), "var(--frepple-color-consumed, #F6BD0F)"],
          [2, S(e("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [3, S(e("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let z = 0;
        for (const M of Q)
          M[0] in r && (_.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", M[2]).attr("transform", "translate(0," + (z * 20 + 10) + ")"), _.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(M[1]).attr("transform", "translate(0," + (z * 20 + 10) + ")"), z += 1);
      }
    });
  }
  function Z(D, O) {
    vt(o, D, O, L);
  }
  function X(D) {
    xt(o, D, L);
  }
  function et(D) {
    $t(o, D);
  }
  function U(D) {
    kt(o, D);
  }
  const lt = Pt();
  return { init: f, setMode: U, crosses: k, mount: Z, update: X, destroy: et, singleSize: lt };
}
function Kt({ prefix: c = "", t: e = (g) => g, mode: x = "table", d3: b = null, graph: C = null } = {}) {
  let g = [];
  const o = wt(x);
  let m = [], r = {};
  function f(D, O, s) {
    m = O || [], g = s || [], r = {};
    for (const u of m) r[u] = 0;
  }
  function k(D, O, s) {
    let u = "";
    for (const h in m)
      switch (m[h]) {
        case 1:
          D[m[h]] != 0 ? u += P(D[m[h]]) + `<a href="${c}/data/input/demand/?noautofilter&due__gte=` + O.colModel.startdate + "&due__lt=" + O.colModel.enddate + "&item__name=" + N(s.item) + "&status_in=" + N("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : u += "0<br>";
          break;
        case 4:
          D[m[h]] != 0 ? u += P(D[m[h]]) + `<a href="${c}/data/input/demand/?noautofilter&item__name=` + N(s.item) + "&deliverydate__gte=" + O.colModel.enddate + "&due__lt=" + O.colModel.enddate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : u += "0<br>";
          break;
        default:
          u += P(D[m[h]]) + "<br>";
      }
    return u;
  }
  function L(D, O = null) {
    O && (o.mountRoot = O);
    const s = O || o.mountRoot, u = b;
    if (!u) return;
    const h = C, i = window.jQuery;
    i("#curerror").html("");
    const $ = Bt(s), V = !!$, t = V ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, d = V ? Ft($, "#graph", "#graph") : { width: yt(s, "#grid_graph"), height: 80 }, a = Math.max(d.width - t.left - t.right, 0), p = d.height - t.top - t.bottom, B = [];
    let R = 0;
    for (const w in g)
      B.push(g[w].name), R = Math.max(g[w].name.length, R);
    const T = u.scale.ordinal().domain(B).rangeRoundBands([0, a], 0), F = T.rangeBand();
    !V && o.currentMode === "graph" && h && h.header && h.header(t.left, T);
    const E = u.scale.linear().rangeRound([p, 0]);
    Dt({ hostEl: s, singleEl: $, single: V }).forEach((w, ot) => {
      i(w).html("");
      const I = u.select(w).append("svg").attr("class", "graphcell").attr("width", a + t.left + t.right).attr("height", p + t.top + t.bottom).append("g").attr("transform", "translate(" + t.left + "," + t.top + ")");
      let K = 0, Y = 0;
      const v = [];
      for (const y in g) {
        const l = D.rows[ot][g[y].name];
        v.push({
          item: D.rows[ot].item,
          bucket: y,
          forecast: l[0],
          orders: l[1],
          demand: l[2],
          supply: l[3],
          backlog_o: l[4],
          backlog_f: l[5],
          backlog: l[6],
          reasons: l[7]
        }), l[6] < Y && 6 in r && (Y = l[6]), l[2] > K && 2 in r && (K = l[2]), l[3] > K && 3 in r && (K = l[3]), l[6] > K && 6 in r && (K = l[6]);
      }
      E.domain([Y, K]);
      const q = E(0);
      if (I.selectAll("g").data(v).enter().append("g").attr("transform", (y) => "translate(" + T(g[y.bucket].name) + ",0)").on("click", function(y) {
        u.event.defaultPrevented || y.orders == 0 && y.backlog_o == 0 || (u.select("#tooltip").style("display", "none"), window.location = `${c}/data/input/demand/?noautofilter&item__name=${N(y.item)}&deliverydate__gte=${g[y.bucket].startdate}&due__lt=${g[y.bucket].enddate}&status__in=open,quote`, u.event.stopPropagation());
      }).each(function(y) {
        const l = u.select(this);
        y.demand > 0 && 2 in r && l.append("rect").attr("width", F / 2).attr("height", q - E(y.demand)).attr("x", F / 2).attr("y", E(y.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), y.supply > 0 && 3 in r && l.append("rect").attr("width", F / 2).attr("height", q - E(y.supply)).attr("y", E(y.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), l.append("rect").attr("height", p).attr("width", F).attr("fill-opacity", 0).on("mouseenter", function() {
          let n = '<div style="text-align:center; font-weight:bold">' + g[y.bucket].name + "</div><table>";
          if (y.forecast != 0 && (n += "<tr><td>" + S(e("net forecast")) + '</td><td style="text-align:center">' + P(y.forecast) + "</td></tr>"), y.orders != 0 && (n += "<tr><td>" + S(e("sales orders")) + '</td><td style="text-align:center">' + P(y.orders) + "</td></tr>"), y.demand == 0 && (n += "<tr><td>" + S(e("demand")) + '</td><td style="text-align:center">0</td></tr>'), n += "</td></tr><tr><td>" + S(e("supply")) + '</td><td style="text-align:center">' + P(y.supply) + "</td></tr>", y.backlog_o != 0 && (n += "<tr><td>" + S(e("sales order backlog")) + '</td><td style="text-align:center">' + P(y.backlog_o) + "</td></tr>"), y.backlog_f != 0 && (n += "<tr><td>" + S(e("forecast backlog")) + '</td><td style="text-align:center">' + P(y.backlog_f) + "</td></tr>"), y.backlog == 0 && (n += "<tr><td>" + S(e("backlog")) + '</td><td style="text-align:center">0</td></tr>'), n += "</table>", y.reasons) {
            n += '<div style="text-align:center; font-weight:bold">' + S(e("constraints")) + '</div><table style="white-space:nowrap">';
            for (const _ of y.reasons) n += "<tr><td>" + _[0] + "</td><td>" + _[1] + "</td></tr>";
            n += "</table>";
          }
          h && h.showTooltip(n);
        }).on("mouseleave", () => h && h.hideTooltip()).on("mousemove", () => h && h.moveTooltip());
      }), 6 in r || 4 in r || 5 in r) {
        const y = u.svg.line().x((l) => T(g[l.bucket].name) + F / 2).y((l) => E(l.backlog));
        I.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", y(v));
      }
      const W = u.svg.axis().scale(E).orient("left").tickFormat(u.format("s"));
      if (!V && h && h.miniAxis)
        I.append("g").attr("class", "miniaxis").call(h.miniAxis.bind(W));
      else {
        I.append("g").attr("class", "y axis").call(W);
        const y = Math.ceil(g.length / a * R * 10) || 1, l = [];
        for (const M in g) M % y === 0 && l.push(g[M].name);
        const n = u.svg.axis().scale(T).tickValues(l).orient("bottom");
        I.append("g").attr("class", "x axis").attr("transform", "translate(0," + p + ")").call(n);
        const _ = I.append("g"), Q = [
          [2, S(e("demand")), "var(--frepple-color-consumed, #F6BD0F)"],
          [3, S(e("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [6, S(e("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let z = 0;
        for (const M of Q)
          M[0] in r && (_.append("rect").attr("x", a + 82).attr("width", 18).attr("height", 18).style("fill", M[2]).attr("transform", "translate(0," + (z * 20 + 10) + ")"), _.append("text").attr("x", a + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(M[1]).attr("transform", "translate(0," + (z * 20 + 10) + ")"), z += 1);
      }
    });
  }
  function Z(D, O) {
    vt(o, D, O, L);
  }
  function X(D) {
    xt(o, D, L);
  }
  function et(D) {
    $t(o, D);
  }
  function U(D) {
    kt(o, D);
  }
  const lt = Pt({ low: 480, tall: 400, short: 420 });
  return { init: f, setMode: U, crosses: k, mount: Z, update: X, destroy: et, singleSize: lt };
}
const Ht = {
  __name: "DemandReportView",
  setup(c) {
    function e(x, b) {
      return b && b.renderer === "demand_forecast" ? Kt(x) : Ut(x);
    }
    return ft(Mt, e), (x, b) => (_t(), mt(gt(Rt), null, {
      toolicons: rt((C) => [
        at(x.$slots, "toolicons", it(st(C)))
      ]),
      "toolicons-extra": rt((C) => [
        at(x.$slots, "toolicons-extra", it(st(C)))
      ]),
      _: 3
    }));
  }
};
function Jt({ prefix: c = "", t: e = (o) => o, dateStyleWithHours: x = !1, mode: b = "table", d3: C = null, graph: g = null } = {}) {
  let o = [];
  const m = wt(b);
  let r = [], f = {};
  function k(s, u, h) {
    r = u || [], o = h || [], f = {};
    for (const i of r) f[i] = 0;
  }
  const L = (s, u) => `${c}/data/input/manufacturingorder/?noautofilter&operation__name=${N(s)}${u}`;
  function Z(s, u, h) {
    let i = "";
    for (const $ in r) {
      const V = r[$], t = h.operation, d = u.colModel.startdate, a = u.colModel.enddate, p = x ? "lte=" : "lt=", B = x ? "gt=" : "gte=";
      switch (V) {
        case 0:
          s[0] != 0 ? i += P(s[0]) + ut(L(t, `&startdate__gte=${d}&startdate__lt=${a}&status=proposed`)) : i += "0";
          break;
        case 1:
          s[1] != 0 ? i += P(s[1]) + ut(L(t, `&startdate__gte=${d}&startdate__lt=${a}`)) : i += "0";
          break;
        case 2:
          s[2] != 0 ? i += P(s[2]) + ut(L(t, `&enddate__gte=${d}&enddate__lt=${a}&status=proposed`)) : i += "0";
          break;
        case 3:
          s[3] != 0 ? i += P(s[3]) + ut(L(t, `&enddate__gte=${d}&enddate__lt=${a}`)) : i += "0";
          break;
        case 4:
          s[4] != 0 ? i += P(s[4]) + ut(L(t, `&startdate__${p}${a}&enddate__${B}${d}&status=proposed`)) : i += "0";
          break;
        case 5:
          s[5] != 0 ? i += P(s[5]) + ut(L(t, `&startdate__${p}${a}&enddate__${B}${d}`)) : i += "0";
          break;
        default:
          i += P(s[V]);
      }
      i += "<br>";
    }
    return i;
  }
  function X(s, u = null) {
    u && (m.mountRoot = u);
    const h = u || m.mountRoot, i = C;
    if (!i) return;
    const $ = g, V = window.jQuery;
    V("#curerror").html("");
    const t = Bt(h), d = !!t, a = d ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, p = d ? Ft(t, "#graph", "#graph") : { width: yt(h, "#grid_graph"), height: 80 }, B = Math.max(p.width - a.left - a.right, 0), R = p.height - a.top - a.bottom, T = [];
    let F = 0;
    for (const I in o)
      T.push(o[I].name), F = Math.max(o[I].name.length, F);
    const E = i.scale.ordinal().domain(T).rangeRoundBands([0, B], 0), J = E.rangeBand();
    !d && m.currentMode === "graph" && $ && $.header && $.header(a.left, E);
    const w = i.scale.linear().rangeRound([R, 0]);
    Dt({ hostEl: h, singleEl: t, single: d }).forEach((I, K) => {
      V(I).html("");
      const Y = i.select(I).append("svg").attr("class", "graphcell").attr("width", B + a.left + a.right).attr("height", R + a.top + a.bottom).append("g").attr("transform", "translate(" + a.left + "," + a.top + ")");
      let v = 0;
      const q = [];
      for (const n in o) {
        const _ = s.rows[K][o[n].name];
        q.push({
          operation: s.rows[K].operation,
          bucket: n,
          proposed_start: _[0],
          total_start: _[1],
          proposed_end: _[2],
          total_end: _[3],
          proposed_production: _[4],
          total_production: _[5]
        }), _[1] > v && 1 in f ? v = _[1] : _[0] > v && 0 in f && (v = _[0]), _[3] > v && 3 in f ? v = _[3] : _[2] > v && 2 in f && (v = _[2]), _[5] > v && 5 in f ? v = _[5] : _[4] > v && 4 in f && (v = _[4]);
      }
      w.domain([0, v]);
      let W = 0;
      const y = [0, 1, 2];
      0 in f || 1 in f ? W++ : (y[1]--, y[2]--), 2 in f || 3 in f ? W++ : y[2]--, (4 in f || 5 in f) && W++, Y.selectAll("g").data(q).enter().append("g").attr("transform", (n) => "translate(" + E(o[n.bucket].name) + ",0)").each(function(n) {
        const _ = i.select(this), Q = n.operation, z = o[n.bucket];
        let M = w(0);
        const G = (j, ct, tt) => {
          const A = _.append("rect").attr("width", J / W).attr("x", j * J / W).attr("y", M).attr("height", w(0) - M).style("fill", ct);
          return tt && A.on("click", tt), A;
        };
        if (n.total_start > n.proposed_start && 1 in f && (M = w(n.total_start - n.proposed_start), G(y[0], "var(--frepple-color-produced-confirmed, #113C5E)", function() {
          i.event.defaultPrevented || n.total_start == 0 || (i.select("#tooltip").style("display", "none"), window.location = `${c}/data/input/manufacturingorder/?noautofilter&operation__name=${N(Q)}&startdate__lt=${z.enddate}&startdate__gte=${z.startdate}`, i.event.stopPropagation());
        })), n.proposed_start > 0 && (0 in f || 1 in f)) {
          const j = w(n.total_start), ct = M;
          M = j, G(y[0], "var(--frepple-color-produced, #2B95EC)", function() {
            i.event.defaultPrevented || n.total_start == 0 || (i.select("#tooltip").style("display", "none"), window.location = `${c}/data/input/manufacturingorder/?noautofilter&operation__name=${N(Q)}&startdate__lt=${z.enddate}&startdate__gte=${z.startdate}`, i.event.stopPropagation());
          }).attr("height", ct - j);
        }
        if (M = w(0), n.total_production > n.proposed_production && 5 in f && (M = w(n.total_production - n.proposed_production), G(y[1], "#0C3B00", function() {
          i.event.defaultPrevented || n.total_production == 0 || (i.select("#tooltip").style("display", "none"), window.location = `${c}/data/input/manufacturingorder/?noautofilter&operation__name=${N(Q)}&startdate__${x ? "lte=" : "lt="}${z.enddate}&enddate__${x ? "gt=" : "gte="}${z.startdate}`, i.event.stopPropagation());
        })), n.proposed_production > 0 && (4 in f || 5 in f)) {
          const j = w(n.total_production), ct = M;
          M = j, G(y[1], "var(--frepple-color-inventory, #8BBA00)", function() {
            i.event.defaultPrevented || n.total_production == 0 || (i.select("#tooltip").style("display", "none"), window.location = `${c}/data/input/manufacturingorder/?noautofilter&operation__name=${N(Q)}&startdate__lt=${z.enddate}&enddate__gt=${z.startdate}`, i.event.stopPropagation());
          }).attr("height", ct - j);
        }
        if (M = w(0), n.total_end > n.proposed_end && 3 in f && (M = w(n.total_end - n.proposed_end), G(y[2], "var(--frepple-color-consumed-confirmed, #7B5E08)", function() {
          i.event.defaultPrevented || n.total_end == 0 || (i.select("#tooltip").style("display", "none"), window.location = `${c}/data/input/manufacturingorder/?noautofilter&operation__name=${N(Q)}&enddate__lte=${z.enddate}&enddate__gt=${z.startdate}`, i.event.stopPropagation());
        })), n.proposed_end > 0 && (2 in f || 3 in f)) {
          const j = w(n.total_end), ct = M;
          M = j, G(y[2], "var(--frepple-color-consumed, #F6BD0F)", function() {
            i.event.defaultPrevented || n.total_end == 0 || (i.select("#tooltip").style("display", "none"), window.location = `${c}/data/input/manufacturingorder/?noautofilter&operation__name=${N(Q)}&enddate__lte=${z.enddate}&enddate__gt=${z.startdate}`, i.event.stopPropagation());
          }).attr("height", ct - j);
        }
        _.append("rect").attr("height", R).attr("width", J).attr("fill-opacity", 0).on("click", function() {
          i.event.defaultPrevented || n.total_start == 0 || (i.select("#tooltip").style("display", "none"), window.location = `${c}/data/input/manufacturingorder/?noautofilter&operation__name=${N(Q)}&startdate__lt=${z.enddate}&enddate__gte=${z.startdate}`, i.event.stopPropagation());
        }).on("mouseenter", function() {
          $ && $.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + z.name + "</div><table><tr><td>" + S(e("proposed starts")) + '</td><td style="text-align:center">' + P(n.proposed_start) + "</td></tr><tr><td>" + S(e("total starts")) + '</td><td style="text-align:center">' + P(n.total_start) + "</td></tr><tr><td>" + S(e("proposed ends")) + '</td><td style="text-align:center">' + P(n.proposed_end) + "</td></tr><tr><td>" + S(e("total ends")) + '</td><td style="text-align:center">' + P(n.total_end) + "</td></tr><tr><td>" + S(e("proposed production")) + '</td><td style="text-align:center">' + P(n.proposed_production) + "</td></tr><tr><td>" + S(e("total production")) + '</td><td style="text-align:center">' + P(n.total_production) + "</td></tr></table>"
          );
        }).on("mouseleave", () => $ && $.hideTooltip()).on("mousemove", () => $ && $.moveTooltip());
      });
      const l = i.svg.axis().scale(w).orient("left").tickFormat(i.format("s"));
      if (!d && $ && $.miniAxis)
        Y.append("g").attr("class", "miniaxis").call($.miniAxis.bind(l));
      else {
        Y.append("g").attr("class", "y axis").call(l);
        const n = Math.ceil(o.length / B * F * 10) || 1, _ = [];
        for (const j in o) j % n === 0 && _.push(o[j].name);
        const Q = i.svg.axis().scale(E).tickValues(_).orient("bottom");
        Y.append("g").attr("class", "x axis").attr("transform", "translate(0," + R + ")").call(Q);
        const z = Y.append("g"), M = [
          [S(e("approved and confirmed starts")), "var(--frepple-color-produced-confirmed, #113C5E)"],
          [S(e("proposed starts")), "var(--frepple-color-produced, #2B95EC)"],
          [S(e("approved and confirmed ends")), "var(--frepple-color-consumed-confirmed, #7B5E08)"],
          [S(e("proposed ends")), "var(--frepple-color-consumed, #F6BD0F)"],
          [S(e("approved and confirmed production")), "#0C3B00"],
          [S(e("proposed production")), "var(--frepple-color-inventory, #8BBA00)"]
        ];
        let G = 0;
        for (const j of r)
          z.append("rect").attr("x", B + 82).attr("width", 18).attr("height", 18).style("fill", M[j][1]).attr("transform", "translate(0," + (G * 20 + 10) + ")"), z.append("text").attr("x", B + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(M[j][0]).attr("transform", "translate(0," + (G * 20 + 10) + ")"), G++;
      }
    });
  }
  function et(s, u) {
    vt(m, s, u, X);
  }
  function U(s) {
    xt(m, s, X);
  }
  function lt(s) {
    $t(m, s);
  }
  function D(s) {
    kt(m, s);
  }
  const O = Pt();
  return { init: k, setMode: D, crosses: Z, mount: et, update: U, destroy: lt, singleSize: O };
}
const Xt = {
  __name: "OperationReportView",
  setup(c) {
    return ft(Mt, Jt), (e, x) => (_t(), mt(gt(Rt), null, {
      toolicons: rt((b) => [
        at(e.$slots, "toolicons", it(st(b)))
      ]),
      "toolicons-extra": rt((b) => [
        at(e.$slots, "toolicons-extra", it(st(b)))
      ]),
      _: 3
    }));
  }
}, Ct = {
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
function Yt({ prefix: c = "", t: e = (o) => o, kind: x = "purchase", mode: b = "table", d3: C = null, graph: g = null } = {}) {
  const o = Ct[x] || Ct.purchase;
  let m = [];
  const r = wt(b);
  let f = [], k = {};
  function L(s, u, h) {
    f = u || [], m = h || [], k = {};
    for (const i of f) k[i] = 0;
  }
  function Z(s) {
    let u = `${c}/data/input/${o.path}/?noautofilter`;
    return o.query.forEach((h, i) => {
      u += `&${h}=${N(s[o.idFields[i]])}`;
    }), u;
  }
  function X(s, u, h) {
    let i = "";
    for (const $ in f) {
      const V = f[$], t = u.colModel.startdate, d = u.colModel.enddate;
      let a = null;
      switch (V) {
        case 0:
          a = `&startdate__gte=${t}&startdate__lt=${d}&status=proposed`;
          break;
        case 1:
          a = `&startdate__gte=${t}&startdate__lt=${d}`;
          break;
        case 2:
          a = `&enddate__gte=${t}&enddate__lt=${d}&status=proposed`;
          break;
        case 3:
          a = `&enddate__gte=${t}&enddate__lt=${d}`;
          break;
        case 4:
          a = `&startdate__lt=${d}&enddate__gte=${d}&status=proposed`;
          break;
        case 5:
          a = `&startdate__lt=${d}&enddate__gte=${d}`;
          break;
        default:
          a = null;
      }
      if (a === null) {
        i += P(s[V]) + "<br>";
        continue;
      }
      s[V] != 0 ? i += P(s[V]) + `&nbsp;<a href="${Z(h)}${a}"><span class="context cross fa fa-caret-right"></span></a><br>` : i += "0<br>";
    }
    return i;
  }
  function et(s, u = null) {
    u && (r.mountRoot = u);
    const h = u || r.mountRoot, i = C;
    if (!i) return;
    const $ = g, V = window.jQuery;
    V("#curerror").html("");
    const t = { top: 0, right: 0, bottom: 0, left: 50 }, d = Math.max(yt(h, "#grid_graph") - t.left - t.right, 0), a = 80 - t.top - t.bottom, p = [];
    let B = 0;
    for (const E in m)
      p.push(m[E].name), B = Math.max(m[E].name.length, B);
    const R = i.scale.ordinal().domain(p).rangeRoundBands([0, d], 0), T = R.rangeBand();
    r.currentMode === "graph" && $ && $.header && $.header(t.left, R);
    const F = i.scale.linear().rangeRound([a, 0]);
    V(h || "#grid").find(".graph").each(function(E) {
      V(this).html("");
      const J = i.select(this).append("svg").attr("class", "graphcell").attr("width", d + t.left + t.right).attr("height", a + t.top + t.bottom).append("g").attr("transform", "translate(" + t.left + "," + t.top + ")");
      let w = 0;
      const ot = [];
      for (const v in m) {
        const q = s.rows[E][m[v].name];
        ot.push({
          _row: s.rows[E],
          bucket: v,
          proposed_start: q[0],
          total_start: q[1],
          proposed_end: q[2],
          total_end: q[3],
          proposed_x: q[4],
          total_x: q[5]
        }), q[1] > w && 1 in k ? w = q[1] : q[0] > w && 0 in k && (w = q[0]), q[3] > w && 3 in k ? w = q[3] : q[2] > w && 2 in k && (w = q[2]), q[5] > w && 5 in k && (w = q[5]);
      }
      F.domain([0, w]);
      let I = 0;
      const K = [0, 1];
      if (0 in k || 1 in k ? I++ : K[1]--, (2 in k || 3 in k) && I++, J.selectAll("g").data(ot).enter().append("g").attr("transform", (v) => "translate(" + R(m[v.bucket].name) + ",0)").each(function(v) {
        const q = i.select(this), W = v._row, y = m[v.bucket], l = `${Z(W)}&startdate__lt=${y.enddate}&startdate__gte=${y.startdate}`, n = `${Z(W)}&enddate__lt=${y.enddate}&enddate__gte=${y.startdate}`;
        let _ = F(0);
        const Q = (M, G, j) => {
          const ct = q.append("rect").attr("width", T / I).attr("x", M * T / I).attr("y", _).attr("height", F(0) - _).style("fill", G);
          return j && ct.on("click", j), ct;
        }, z = (M) => function() {
          i.select("#tooltip").style("display", "none"), window.location = M, i.event.stopPropagation();
        };
        if (v.total_start > v.proposed_start && 1 in k && (_ = F(v.total_start - v.proposed_start), Q(K[0], "var(--frepple-color-produced-confirmed, #113C5E)", z(l))), v.proposed_start > 0 && (0 in k || 1 in k)) {
          const M = F(v.total_start), G = _;
          _ = M, Q(K[0], "var(--frepple-color-produced, #2B95EC)", z(l)).attr("height", G - M);
        }
        if (_ = F(0), v.total_end > v.proposed_end && 3 in k && (_ = F(v.total_end - v.proposed_end), Q(K[1], "var(--frepple-color-consumed-confirmed, #7B5E08)", z(n))), v.proposed_end > 0 && (2 in k || 3 in k)) {
          const M = F(v.total_end), G = _;
          _ = M, Q(K[1], "var(--frepple-color-consumed, #F6BD0F)", z(n)).attr("height", G - M);
        }
        q.append("rect").attr("height", a).attr("width", T).attr("fill-opacity", 0).on("click", z(l)).on("mouseenter", function() {
          $ && $.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + y.name + "</div><table><tr><td>" + S(e(o.labels[0])) + '</td><td style="text-align:center">' + P(v.proposed_start) + "</td></tr><tr><td>" + S(e(o.labels[1])) + '</td><td style="text-align:center">' + P(v.total_start) + "</td></tr><tr><td>" + S(e(o.labels[2])) + '</td><td style="text-align:center">' + P(v.proposed_end) + "</td></tr><tr><td>" + S(e(o.labels[3])) + '</td><td style="text-align:center">' + P(v.total_end) + "</td></tr><tr><td>" + S(e(o.labels[4])) + '</td><td style="text-align:center">' + P(v.proposed_x) + "</td></tr><tr><td>" + S(e(o.labels[5])) + '</td><td style="text-align:center">' + P(v.total_x) + "</td></tr></table>"
          );
        }).on("mouseleave", () => $ && $.hideTooltip()).on("mousemove", () => $ && $.moveTooltip());
      }), 5 in k) {
        const v = i.svg.line().x((q) => R(m[q.bucket].name) + T / 2).y((q) => F(q.total_x));
        J.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", v(ot));
      }
      const Y = i.svg.axis().scale(F).orient("left").tickFormat(i.format("s"));
      J.append("g").attr("class", "miniaxis").call($.miniAxis.bind(Y));
    });
  }
  function U(s, u) {
    vt(r, s, u, et);
  }
  function lt(s) {
    xt(r, s, et);
  }
  function D(s) {
    $t(r, s);
  }
  function O(s) {
    kt(r, s);
  }
  return { init: L, setMode: O, crosses: X, mount: U, update: lt, destroy: D };
}
const Zt = {
  __name: "OrderSummaryReportView",
  props: {
    kind: { type: String, default: "purchase" }
  },
  setup(c) {
    const e = c;
    return ft(
      Mt,
      (x) => Yt({ ...x, kind: e.kind })
    ), (x, b) => (_t(), mt(gt(Rt), null, {
      toolicons: rt((C) => [
        at(x.$slots, "toolicons", it(st(C)))
      ]),
      "toolicons-extra": rt((C) => [
        at(x.$slots, "toolicons-extra", it(st(C)))
      ]),
      _: 3
    }));
  }
};
function te({ prefix: c = "", t: e = (o) => o, dateStyleWithHours: x = !1, mode: b = "table", d3: C = null, graph: g = null } = {}) {
  let o = [], m = [], r = {};
  const f = wt(b);
  function k(s, u, h) {
    m = u || [], o = h || [], r = {};
    for (const i of m) r[i] = 0;
  }
  const L = () => x;
  function Z(s, u, h) {
    let i = "";
    for (const $ in m)
      switch (m[$]) {
        case 3:
          if (s[3] != 0) {
            const t = h.type, a = typeof t < "u" && String(t).includes("bucket") ? "&operationplan__startdate__gte=" : L() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
            i += P(s[3]) + `<a href="${c}/data/input/operationplanresource/resource/${N(h.resource)}/?noautofilter&operationplan__startdate__lt=` + u.colModel.enddate + a + u.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
          } else i += "0<br>";
          break;
        case 4:
          s[4] > 95 ? i += '<span class="highutil">' + s[4] + "%</span><br>" : i += s[4] + "%<br>";
          break;
        default:
          i += P(s[m[$]]) + "<br>";
      }
    return i;
  }
  function X(s, u = null) {
    u && (f.mountRoot = u);
    const h = u || f.mountRoot, i = C;
    if (!i) return;
    const $ = g, V = window.jQuery;
    V("#curerror").html("");
    const t = Bt(h), d = !!t, a = d ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, p = d ? Ft(t, "#graph", "#graph") : { width: yt(h, "#grid_graph"), height: 80 }, B = Math.max(p.width - a.left - a.right, 0), R = p.height - a.top - a.bottom, T = [];
    let F = 0;
    for (const I in o)
      T.push(o[I].name), F = Math.max(o[I].name.length, F);
    const E = i.scale.ordinal().domain(T).rangeRoundBands([0, B], 0), J = E.rangeBand();
    !d && f.currentMode === "graph" && $ && $.header && $.header(a.left, E);
    const w = i.scale.linear().rangeRound([R, 0]);
    Dt({ hostEl: h, singleEl: t, single: d }).forEach((I, K) => {
      V(I).html("");
      const Y = i.select(I).append("svg").attr("class", "graphcell").attr("width", B + a.left + a.right).attr("height", R + a.top + a.bottom).append("g").attr("transform", "translate(" + a.left + "," + a.top + ")");
      let v = 0;
      const q = [], W = [];
      for (const l in o) {
        const n = s.rows[K][o[l].name];
        q.push({
          resource: s.rows[K].resource,
          type: s.rows[K].type,
          bucket: l,
          available: n[0],
          unavailable: n[1],
          setup: n[2],
          load: n[3],
          perc: n[4],
          load_confirmed: n[5]
        }), 1 in r ? (n[0] + n[1] > v && (v = n[0] + n[1]), n[1] + n[2] + n[3] > v && (v = n[1] + n[2] + n[3])) : (n[0] > v && (v = n[0]), n[2] + n[3] > v && (v = n[2] + n[3]));
      }
      if (w.domain([0, v]), Y.selectAll("g").data(q).enter().append("g").attr("transform", (l) => "translate(" + E(o[l.bucket].name) + ",0)").each(function(l) {
        const n = i.select(this);
        let _ = 0, Q = 0, z = l.load, M = l.available - l.setup - z, G = 0;
        if (M < 0 && (G = -M, M = 0, z = l.available - l.setup), l.unavailable > 0 && 1 in r && (_ = Q + l.unavailable, n.append("rect").attr("width", J).attr("y", w(_)).attr("height", w(Q) - w(_)).style("fill", "var(--frepple-color-capacity-unavailable, #F6BD0F)"), Q = _), l.setup > 0 && 2 in r && (_ = Q + l.setup, n.append("rect").attr("width", J).attr("y", w(_)).attr("height", w(Q) - w(_)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), Q = _), l.load_confirmed > 0 && 5 in r && (_ = Q + l.load_confirmed, n.append("rect").attr("width", J).attr("y", w(_)).attr("height", w(Q) - w(_)).style("fill", "var(--frepple-color-capacity-confirmed, #113C5E)"), Q = _), z > 0 && 3 in r && (_ = Q + z, 5 in r && (_ -= l.load_confirmed), n.append("rect").attr("width", J).attr("y", w(_)).attr("height", w(Q) - w(_)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), Q = _), G > 0 && (_ = Q + G, n.append("rect").attr("width", J).attr("y", w(_)).attr("height", w(Q) - w(_)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in r) {
          const j = 1 in r ? l.available + l.unavailable : l.available;
          W.push([E(o[l.bucket].name), w(j)]), W.push([E(o[l.bucket].name) + J, w(j)]);
        }
        n.append("rect").attr("height", R).attr("width", J).attr("fill-opacity", 0).on("click", function(j) {
          if (i.event.defaultPrevented || j.load + j.setup == 0) return;
          i.select("#tooltip").style("display", "none");
          const ct = j.type, tt = typeof ct < "u" && String(ct).includes("bucket");
          window.location = `${c}/data/input/operationplanresource/resource/${N(j.resource)}/?noautofilter&operationplan__startdate__lt=${o[j.bucket].enddate}` + (tt ? "&operationplan__startdate__gte=" : L() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + o[j.bucket].startdate, i.event.stopPropagation();
        }).on("mouseenter", function(j) {
          $ && $.showTooltip && $.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + o[j.bucket].name + "&nbsp;" + j.perc + "%</div><table><tr><td>" + S(e("available")) + '</td><td style="text-align:center">' + P(j.available) + "</td></tr><tr><td>" + S(e("unavailable")) + '</td><td style="text-align:center">' + P(j.unavailable) + "</td></tr><tr><td>" + S(e("setup")) + '</td><td style="text-align:center">' + P(j.setup) + "</td></tr><tr><td>" + S(e("load")) + '</td><td style="text-align:center">' + P(j.load) + "</td></tr><tr><td>" + S(e("load confirmed")) + '</td><td style="text-align:center">' + P(j.load_confirmed) + "</td></tr></table>"
          );
        }).on("mouseleave", () => $ && $.hideTooltip()).on("mousemove", () => $ && $.moveTooltip());
      }), 0 in r) {
        const l = i.svg.line().x((n) => n[0]).y((n) => n[1]);
        Y.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", l(W));
      }
      const y = i.svg.axis().scale(w).orient("left").tickFormat(i.format("s"));
      if (!d)
        $ && $.miniAxis && Y.append("g").attr("class", "miniaxis").call($.miniAxis.bind(y));
      else {
        Y.append("g").attr("class", "y axis").call(y);
        const l = Math.ceil(o.length / B * F * 10) || 1, n = [];
        for (const G in o) G % l === 0 && n.push(o[G].name);
        const _ = i.svg.axis().scale(E).tickValues(n).orient("bottom");
        Y.append("g").attr("class", "x axis").attr("transform", "translate(0," + R + ")").call(_);
        const Q = Y.append("g"), z = [
          [S(e("available")), "var(--frepple-color-capacity-available, #8BBA00)", 0],
          [S(e("unavailable")), "var(--frepple-color-capacity-unavailable, #F6BD0F)", 1],
          [S(e("setup")), "var(--frepple-color-capacity-setup, #2B95EC)", 2],
          [S(e("load")), "var(--frepple-color-capacity-load, #AFD8F8)", 3],
          [S(e("load confirmed")), "var(--frepple-color-capacity-confirmed, #113C5E)", 4],
          [S(e("overload")), "var(--frepple-color-capacity-overload, #FF0000)", -2]
        ];
        let M = 0;
        for (const G of z)
          G[2] !== -1 && (G[2] >= 0 && !(G[2] in r) || (Q.append("rect").attr("x", B + 82).attr("width", 18).attr("height", 18).style("fill", G[1]).attr("transform", "translate(0," + (M * 20 + 10) + ")"), Q.append("text").attr("x", B + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(G[0]).attr("transform", "translate(0," + (M * 20 + 10) + ")"), M += 1));
      }
    });
  }
  function et(s, u) {
    vt(f, s, u, X);
  }
  function U(s) {
    xt(f, s, X);
  }
  function lt(s) {
    $t(f, s);
  }
  function D(s) {
    kt(f, s);
  }
  const O = Pt();
  return { init: k, setMode: D, crosses: Z, mount: et, update: U, destroy: lt, singleSize: O };
}
const ee = {
  __name: "ResourceReportView",
  setup(c) {
    return ft(Mt, te), (e, x) => (_t(), mt(gt(Rt), null, {
      toolicons: rt((b) => [
        at(e.$slots, "toolicons", it(st(b)))
      ]),
      "toolicons-extra": rt((b) => [
        at(e.$slots, "toolicons-extra", it(st(b)))
      ]),
      _: 3
    }));
  }
};
function Tt(c) {
  return c ? String(c).replace(/_/g, "_5F").replace(/:/g, "_3A").replace(/\//g, "_2F").replace(/#/g, "_23").replace(/\?/g, "_3F").replace(/;/g, "_3B").replace(/@/g, "_40").replace(/&/g, "_26").replace(/=/g, "_3D").replace(/\+/g, "_2B").replace(/\$/g, "_24").replace(/,/g, "_2C").replace(/"/g, "_22").replace(/</g, "_3C").replace(/>/g, "_3E").replace(/%/g, "_25").replace(/\\/g, "_5C").replace(/\t/g, "%09") : "";
}
function Qt(c) {
  return String(c ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function oe({ prefix: c = "" } = {}) {
  function e(x, b, C) {
    let g;
    if (C.entity === "material") g = "input/buffer";
    else if (C.entity === "capacity") g = "input/resource";
    else if (C.entity === "forecast") {
      const o = C.owner.substring(0, C.owner.lastIndexOf(" - "));
      return Qt(x) + '<a href="' + c + "/detail/forecast/forecast/" + Tt(o) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
    } else C.entity === "demand" ? g = "input/demand" : g = "input/operation";
    return Qt(x) + '<a href="' + c + "/detail/" + g + "/" + Tt(x) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
  }
  return { globals: { probfmt: e } };
}
const ne = {
  __name: "ProblemReportView",
  setup(c) {
    return ft(Nt, oe), (e, x) => (_t(), mt(gt(It), null, {
      save_undo_buttons: rt((b) => [
        at(e.$slots, "save_undo_buttons", it(st(b)))
      ]),
      toolicons: rt((b) => [
        at(e.$slots, "toolicons", it(st(b)))
      ]),
      "toolicons-extra": rt((b) => [
        at(e.$slots, "toolicons-extra", it(st(b)))
      ]),
      after_table: rt((b) => [
        at(e.$slots, "after_table", it(st(b)))
      ]),
      _: 3
    }));
  }
};
function re({ prefix: c = "", t: e = (x) => x } = {}) {
  function x(m) {
    let r = parseInt(m.color);
    if (m.inventory_item || m.leadtime) {
      if (!isNaN(r))
        return r >= 100 && r < 999999 ? "#008000" : r === 0 ? "#f00" : r === 999999 ? "white" : (r = Math.round(r / 100 * 255), "rgb(255," + r + ",0)");
    } else {
      const f = Math.round(parseInt(m.delay) / 8640) / 10;
      if (parseInt(m.criticality) === 999) return "#f00";
      if (f < 0 || f === 0) return "#008000";
      if (f > 0)
        return r > 100 || r < 0 ? "#f00" : "rgb(255," + Math.round(r / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function b(m) {
    return typeof m == "string" || m instanceof String ? m.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : m;
  }
  function C(m, r, f) {
    const k = window.gantt, L = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, Z = window.jQuery("#jqgh_grid_operationplans").width() || 1, X = Z / 1e4, et = 1e4 / Z * 0.5, U = [], lt = (f.operationplans || []).slice().sort((O, s) => {
      const u = Number(O.start_ts ?? O.startdate ?? O.x ?? 0), h = Number(s.start_ts ?? s.startdate ?? s.x ?? 0);
      if (u !== h) return u - h;
      const i = Number(O.end_ts ?? O.enddate ?? (O.x ?? 0) + (O.w ?? 0)), $ = Number(s.end_ts ?? s.enddate ?? (s.x ?? 0) + (s.w ?? 0));
      if (i !== $) return i - $;
      const V = Number(O.x) || 0, t = Number(s.x) || 0;
      if (V !== t) return V - t;
      const d = Number(O.w) || 0, a = Number(s.w) || 0;
      return d !== a ? d - a : String(O.reference || "").localeCompare(String(s.reference || ""));
    }), D = [];
    for (const O of lt) {
      const s = Number(O.x) || 0, u = Math.max(Number(O.w) || 0, 1), h = s + u;
      let i = 0;
      for (; i < U.length; ++i)
        if (s >= U[i] - et) {
          U[i] = h;
          break;
        }
      i >= U.length && U.push(h);
      const $ = L[O.type] || "";
      let t = `<a href="${$ ? `${c}/data/input/${$}/?reference=${encodeURIComponent(String(O.reference || ""))}` : "#"}"><rect class="opplan" x="${s}" y="${-i * k.rowsize}" fill="${x(O)}" width="${u}" height="${k.rowsize - 3}"`;
      O.status === "proposed" && (t += ' fill-opacity="0.5"');
      for (const [d, a] of Object.entries(O))
        a != null && (d === "w" || d === "x" || (t += ` data-${d}="${b(String(a))}"`));
      t += "/></a>", D.push(t);
    }
    return D.push(
      `<line x1="${f.due}" y1="${k.rowsize}" x2="${f.due}" y2="-${U.length * k.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), D.push(
      `<line x1="${f.current}" y1="${k.rowsize}" x2="${f.current}" y2="-${U.length * k.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${k.rowsize * U.length + 3}px"><g class="transformer" transform="scale(${X},1) translate(0, ${(U.length - 1) * k.rowsize + 3})" title="${U.length}">` + D.join(`
`) + "</g></svg>";
  }
  function g(m) {
    if (m === void 0 || m === "") return "";
    let r = "";
    for (const f in m)
      r += m[f] + `<a href="${c}/detail/input/resource/` + window.admin_escape(m[f]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return r;
  }
  function o() {
    const m = this, r = (U) => window.jQuery(m).attr("data-" + U), f = window.gettext || ((U) => U);
    let k = "", L = Math.round(parseFloat(parseInt(r("delay"))) / 8640) / 10;
    L < 0.1 ? L = "" + -L + " days early" : L > 0.1 ? L = "" + L + " days late" : L = "on time", r("description") && (k += f("description") + ": " + r("description") + "<br>"), r("batch") && (k += f("batch") + ": " + r("batch") + "<br>");
    const Z = r("type"), X = (U) => window.grid ? window.grid.formatNumber(U) : U, et = (U) => f(U) + "<br>" + (r("operation") ? r("operation") + "<br>" : "") + f("reference") + ": " + r("reference") + "<br>" + k + f("start") + ": " + r("startdate") + "<br>" + f("end") + ": " + r("enddate") + "<br>" + f("quantity") + ": " + X(parseFloat(r("quantity"))) + "<br>" + (r("required_quantity") != null ? f("required quantity") + ": " + X(parseFloat(r("required_quantity"))) + "<br>" : "") + f("criticality") + ": " + r("criticality") + "<br>" + f("delay") + ": " + L + "<br>" + f("status") + ": " + f(r("status")) + "<br>";
    return Z === "MO" ? et("manufacturing order") : Z === "WO" ? et("work order") : Z === "PO" ? et("purchase order").replace(
      "<br>",
      " " + r("item") + " @ " + r("location") + "<br>" + (r("supplier") ? f("supplier") + ": " + r("supplier") + "<br>" : "")
    ) : Z === "DO" ? et("distribution order").replace(
      "<br>",
      " " + r("item") + " @ " + r("location") + "<br>" + (r("origin") ? f("origin") + ": " + r("origin") + "<br>" : "")
    ) : Z === "STCK" ? f("inventory") + "<br>" + r("item") + " @ " + r("location") + "<br>" + f("quantity") + ": " + X(parseFloat(r("quantity"))) + "<br>" : Z === "DLVR" ? f("customer delivery") + "<br>" + k + r("item") + " @ " + r("location") + "<br>" + f("demand") + ": " + r("demand") + "<br>" + f("start") + ": " + r("startdate") + "<br>" + f("end") + ": " + r("enddate") + "<br>" + f("quantity") + ": " + X(parseFloat(r("quantity"))) + "<br>" + f("criticality") + ": " + r("criticality") + "<br>" + f("delay") + ": " + L + "<br>" + f("status") + ": " + f(r("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: { ganttcell: C, reslistfmt: g, buildcolor: x, escapeAttribute: b, buildtooltip: o },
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
const ae = {
  __name: "PeggingReportView",
  setup(c) {
    return ft(Vt, re), (e, x) => (_t(), mt(gt(It), null, {
      save_undo_buttons: rt((b) => [
        at(e.$slots, "save_undo_buttons", it(st(b)))
      ]),
      toolicons: rt((b) => [
        at(e.$slots, "toolicons", it(st(b)))
      ]),
      "toolicons-extra": rt((b) => [
        at(e.$slots, "toolicons-extra", it(st(b)))
      ]),
      after_table: rt((b) => [
        at(e.$slots, "after_table", it(st(b)))
      ]),
      _: 3
    }));
  }
}, ht = (c, e = "output") => (x, b, C, g) => ({
  path: x,
  name: b,
  component: c,
  ...g !== void 0 ? { props: g } : {},
  meta: { app: e, reportKey: C }
}), At = ht(Lt), ie = ht(Ht), zt = ht(Xt), jt = ht(Zt), Et = ht(ee), bt = ht(ne), se = ht(ae), ce = [
  // Cross-tabulation reports. Each view imports its own D3 pivot renderer.
  At("/buffer/", "output-buffer-list", "freppledb.output.views.buffer.OverviewReport"),
  At("/buffer/:name(.+)/", "output-buffer-detail", "freppledb.output.views.buffer.OverviewReport"),
  At("/buffer/item/:name(.+)/", "output-buffer-item", "freppledb.output.views.buffer.OverviewReport"),
  // The demand report serves two Django renderers (with/without forecast);
  // DemandReportView honors the server's meta.renderer choice.
  ie("/demand/", "output-demand-list", "freppledb.output.views.demand.OverviewReport"),
  jt("/distribution/", "output-distribution-list", "freppledb.output.views.operation.DistributionReport", { kind: "distribution" }),
  zt("/operation/", "output-operation-list", "freppledb.output.views.operation.OverviewReport"),
  zt("/operation/:name(.+)/", "output-operation-detail", "freppledb.output.views.operation.OverviewReport"),
  jt("/purchase/", "output-purchase-list", "freppledb.output.views.operation.PurchaseReport", { kind: "purchase" }),
  // The resource report.
  Et("/resource/", "output-resource", "freppledb.output.views.resource.OverviewReport"),
  Et("/resource/:name(.+)/", "output-resource-detail", "freppledb.output.views.resource.OverviewReport"),
  // Problem and constraint reports. ProblemReportView imports the cell
  // formatters shared by all of them.
  bt("/problem/", "output-problem-list", "freppledb.output.views.problem.Report"),
  bt("/constraint/", "output-constraint-list", "freppledb.output.views.constraint.BaseReport"),
  bt("/constraintbuffer/:name(.+)/", "output-constraint-buffer", "freppledb.output.views.constraint.ReportByBuffer"),
  bt("/constraintdemand/:name(.+)/", "output-constraint-demand", "freppledb.output.views.constraint.ReportByDemand"),
  bt("/constraintoperation/:name(.+)/", "output-constraint-operation", "freppledb.output.views.constraint.ReportByOperation"),
  bt("/constraintresource/:name(.+)/", "output-constraint-resource", "freppledb.output.views.constraint.ReportByResource"),
  // The pegging tree. PeggingReportView imports the tree renderer.
  se("/demandpegging/:name(.+)/", "output-demandpegging", "freppledb.output.views.pegging.ReportByDemand")
], de = "/spa/api/output/context/", ue = { app: "output", routes: ce, contextPath: de };
export {
  de as contextPath,
  ue as default,
  ce as routes
};
