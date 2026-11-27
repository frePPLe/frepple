import { ref as Ne, onMounted as mt, onBeforeUnmount as gt, openBlock as ce, createBlock as je, unref as E, withCtx as X, createElementVNode as ve, normalizeStyle as Ct, provide as Ge, createElementBlock as Ae, createTextVNode as yt, toDisplayString as De, withModifiers as wt, createCommentVNode as bt, renderSlot as ne, normalizeProps as oe, guardReactiveProps as ae, withDirectives as jt, vShow as Ht } from "vue";
import { FreppleGrid as Mt, TreeCreatorKey as vt, useReportScreen as At, NotFound as Pt, t as Ve, FormatterCreatorKey as zt, GridReportView as Ze, useSpaStore as Nt, apiGet as Bt, fetchReportPreferences as Ot, callWidget as ut, publishPreferences as It, PivotRendererKey as Wt, PivotReportView as Lt } from "@spa";
import { useRoute as Et } from "vue-router";
const Qt = { style: { "text-align": "center" } }, Xe = 150, Dt = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(l) {
    const c = Ne(null);
    function y() {
      return typeof window > "u" ? 345 : Math.max(Xe, Math.min(345, window.innerHeight - 340));
    }
    function n() {
      return typeof window > "u" ? 1 / 0 : Math.max(Xe, window.innerHeight - 150);
    }
    const w = Ne(y());
    let x = !1, N = 0, h = 0;
    function u(b) {
      x = !0, N = b.clientY, h = w.value;
      try {
        b.target.setPointerCapture(b.pointerId);
      } catch {
      }
      b.preventDefault();
    }
    function f(b) {
      if (!x) return;
      const B = h + (b.clientY - N);
      w.value = Math.max(Xe, Math.min(n(), B));
    }
    function g() {
      x = !1;
    }
    function m() {
      w.value > n() && (w.value = n());
    }
    return mt(() => {
      window.addEventListener("pointermove", f), window.addEventListener("pointerup", g), window.addEventListener("resize", m);
    }), gt(() => {
      window.removeEventListener("pointermove", f), window.removeEventListener("pointerup", g), window.removeEventListener("resize", m);
    }), (b, B) => (ce(), je(E(Mt), {
      meta: l.meta,
      origin: l.origin,
      search: l.search
    }, {
      "before-table": X(() => [
        ve("div", {
          ref_key: "graphHost",
          ref: c,
          "data-d3-path": "",
          id: "svggraph",
          style: Ct({ clear: "both", height: w.value + "px", overflow: "hidden" })
        }, null, 4),
        ve("div", Qt, [
          ve("span", {
            id: "graph-resize-handle",
            class: "fa fa-bars handle",
            style: { "touch-action": "none" },
            onPointerdown: u
          }, null, 32)
        ]),
        B[0] || (B[0] = ve("div", {
          id: "buffer-tooltip",
          class: "card p-2"
        }, null, -1))
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
};
function Vt(l) {
  if (l)
    try {
      if (typeof l.matches == "function" && l.matches("#graph,[data-d3-single]"))
        return l;
      if (typeof l.querySelector == "function") {
        const c = l.querySelector("#graph,[data-d3-single]");
        if (c) return c;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function et() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function Gt(l, c, y) {
  const n = et();
  let w = 0, x = 0;
  if (l && (w = l.clientWidth || 0, x = l.clientHeight || 0), (!w || !x) && n)
    try {
      !w && c && (w = n(c).width() || 0), !x && y && (x = n(y).height() || 0);
    } catch {
    }
  return { width: w, height: x };
}
function Yt(l, c) {
  if (l && typeof l.querySelector == "function") {
    const n = l.querySelector(c);
    if (n && n.clientWidth) return n.clientWidth;
    if (l.clientWidth) return l.clientWidth;
  }
  const y = et();
  if (y)
    try {
      const n = y(c).width();
      if (n) return n;
    } catch {
    }
  return 0;
}
function Kt({ hostEl: l, singleEl: c, single: y }) {
  if (y) return c ? [c] : [];
  const n = et(), w = l || (typeof document < "u" ? document : null);
  if (n && w)
    try {
      if (w === document) return n("#grid").find(".graph").toArray();
      const x = n(w).find(".graph").toArray();
      if (x.length) return x;
    } catch {
    }
  return w && typeof w.querySelectorAll == "function" ? Array.from(w.querySelectorAll(".graph")) : [];
}
function _t(l) {
  const c = l || (typeof document < "u" ? document : null);
  if (!(!c || typeof c.querySelectorAll != "function"))
    try {
      c.querySelectorAll("svg").forEach((y) => y.remove());
    } catch {
    }
}
function Ut({
  prefix: l = "",
  t: c = (n) => n,
  d3: y = null
} = {}) {
  let n = [], w = [], x = {}, N = {}, h = {}, u = {}, f = 0, g = 0, m = 150, b = null, B = null, O = null, $ = null, Q = null, ue = null, M = null, P = null, U = { translate: [0, 0], scale: 1 }, ie = null, L = null, D = null, me = null, J = !1;
  const s = {}, _ = {}, R = {};
  let v = null;
  function q() {
    if (typeof document > "u" || document.getElementById("frepple-path-styles")) return;
    const e = document.createElement("style");
    e.id = "frepple-path-styles", e.textContent = `
#svggraph {
  background-color: var(--bs-card-bg);
  cursor: default;
  user-select: none;
}
#svggraph svg {
  cursor: move;
}
.collapse-control {
  cursor: pointer;
  pointer-events: all;
}
.collapse-control-icon {
  stroke: #475569;
  stroke-width: 1.8;
  stroke-linecap: round;
  pointer-events: all;
}
#buffer-tooltip {
  position: fixed;
  pointer-events: none;
  white-space: pre;
  z-index: 9999;
  display: none;
}
@keyframes path-node-shake {
  0%, 100% { transform: var(--node-translate) rotate(0deg); }
  15% { transform: var(--node-translate) rotate(-3deg); }
  30% { transform: var(--node-translate) rotate(3deg); }
  45% { transform: var(--node-translate) rotate(-2deg); }
  60% { transform: var(--node-translate) rotate(2deg); }
  75% { transform: var(--node-translate) rotate(-1deg); }
}
g.path-node-highlight rect.bg-rect,
g.path-node-highlight ellipse.bg-ellipse {
  stroke: #f59e0b !important;
  stroke-width: 3px !important;
  filter: url(#glowfilter) !important;
}
g.path-node-highlight {
  animation: path-node-shake 0.5s ease;
}
`, document.head.appendChild(e);
  }
  const z = () => {
    var e, o;
    if (v) {
      if ((e = v.matches) != null && e.call(v, "#svggraph,[data-d3-single]")) return v;
      const r = (o = v.querySelector) == null ? void 0 : o.call(v, "#svggraph,[data-d3-path]");
      return r || v;
    }
    return typeof document < "u" ? document.getElementById("svggraph") : null;
  };
  function fe(e) {
    return e && [
      "operation",
      "operation_alternate",
      "routing",
      "split",
      "alternate",
      "itemsupplier",
      "itemdistribution",
      "itemdistribution_alternate"
    ].includes(e.type);
  }
  function ge(e) {
    switch (e) {
      case "buffer":
        return "var(--frepple-color-inventory, #8BBA00)";
      case "resource":
        return "var(--frepple-color-capacity-load, #AFD8F8)";
      case "operation":
        return "var(--frepple-color-operation, #2563eb)";
      case "operation_alternate":
        return "var(--frepple-color-alternate-operation, #60a5fa)";
      case "itemsupplier":
        return "var(--frepple-color-itemsupplier, #0d9488)";
      case "itemdistribution":
        return "var(--frepple-color-itemdistribution, #0ea5e9)";
      case "itemdistribution_alternate":
        return "var(--frepple-color-alternate-itemdistribution, #06b6d4)";
      case "routing":
        return "var(--frepple-color-routing, #93c5fd)";
      case "alternate":
      case "split":
        return "var(--frepple-color-alternate, #0f172a)";
      default:
        return "var(--frepple-color-operation, #2563eb)";
    }
  }
  function se(e) {
    if (e === void 0 || e === "") return "";
    let o = "";
    for (const r in e) {
      const t = Array.isArray(e[r]) ? e[r][0] : e[r];
      o += t + `<a href="${l}/detail/input/resource/` + window.admin_escape(String(t)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    }
    return o;
  }
  function Be(e) {
    return e.type === "resource" ? "resource" : e.type === "buffer" ? "buffer" : "operation";
  }
  function we() {
    return typeof document > "u" ? null : document.getElementById("buffer-tooltip");
  }
  function Fe(e) {
    if (!e || !e.operation || typeof document > "u") return "";
    const o = document.createElement("div");
    return o.innerHTML = e.operation, (o.textContent || "").trim();
  }
  function F() {
    const e = typeof window < "u" ? window.jQuery : null;
    if (!e) return { jq: null, grid: null, ids: [] };
    const o = e("#grid");
    if (!o.length) return { jq: e, grid: null, ids: [] };
    try {
      return { jq: e, grid: o, ids: o.jqGrid("getDataIDs") || [] };
    } catch {
      return { jq: e, grid: null, ids: [] };
    }
  }
  function Oe() {
    const e = typeof window < "u" ? window.jQuery : null;
    e && e("#grid").find(".table-success").removeClass("table-success");
  }
  function Pe(e) {
    const { jq: o, grid: r, ids: t } = F();
    if (!o || !r) return;
    let i = null;
    for (const te of t) {
      const j = Fe(r.jqGrid("getRowData", te));
      if (j && e.indexOf(j) >= 0) {
        const re = r.find("#" + o.escapeSelector(String(te)));
        re.addClass("table-success"), i || (i = re);
      }
    }
    if (!i) return;
    const p = i.closest(".ui-jqgrid-bdiv");
    if (!p.length) return;
    const d = i[0].offsetTop, C = p.scrollTop(), A = p.height(), G = i.outerHeight();
    (d < C || d + G > C + A) && p.stop().animate({ scrollTop: d - A / 2 + G / 2 }, 200);
  }
  function qe(e) {
    const o = we();
    o && (o.textContent = e.tooltip ? e.tooltip.join(`
`) : e.name, o.style.display = "block"), Pe(e.operationNames || [e.name]);
  }
  function _e() {
    const e = we(), o = typeof window < "u" ? window.jQuery : null, r = y.event;
    if (!e || !o || !r) return;
    const t = o(e).outerWidth(), i = o(e).outerHeight();
    let p = r.clientX + 10, d = r.clientY - 32;
    p + t > window.innerWidth && (p = r.clientX - t - 10), d + i > window.innerHeight && (d = r.clientY - i - 8), d < 0 && (d = r.clientY + 16), e.style.left = p + "px", e.style.top = d + "px";
  }
  function Z() {
    const e = we();
    e && (e.style.display = "none"), Oe();
  }
  function tt(e) {
    if (!b || !M) return;
    const o = b.attr("viewBox");
    if (!o) return;
    const [r, t, i, p] = o.split(/[\s,]+/).map(Number), d = U.scale || 1, [C, A] = U.translate || [0, 0], G = e.x * d + C, te = e.y * d + A, j = 60;
    if (G > r + j && G < r + i - j && te > t + j && te < t + p - j)
      return;
    const re = r + i / 2 - e.x * d, pe = t + p / 2 - e.y * d;
    M.translate([re, pe]), U = { translate: [re, pe], scale: d };
    const Le = "translate(" + re + "," + pe + ") scale(" + d + ")";
    for (const Ee of [B, P])
      Ee && Ee.transition().duration(300).attr("transform", Le);
  }
  function be(e, o) {
    O && O.each(function(r) {
      if (!r || !(r.id === e.id || r.operationNames && r.operationNames.indexOf(o) >= 0)) return;
      const i = y.select(this);
      this.style.setProperty(
        "--node-translate",
        i.attr("transform") || "translate(0,0)"
      ), i.classed("path-node-highlight", !0);
    });
  }
  function xe() {
    O && y.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
  }
  function ke(e) {
    const o = typeof window < "u" ? window.jQuery : null;
    if (!o) return;
    const r = o("#grid").jqGrid("getRowData", o(e).attr("id")), t = Fe(r);
    if (!t || !(t in x)) return;
    const i = n[x[t]];
    i && (tt(i), be(i, t));
  }
  function V(e) {
    const o = e.currentTarget;
    D && clearTimeout(D), me = o, D = setTimeout(() => {
      D = null, me === o && ke(o);
    }, 1e3);
  }
  function Ye() {
    D && (clearTimeout(D), D = null), me = null, xe();
  }
  function ze() {
    const e = typeof window < "u" ? window.jQuery : null;
    !e || J || (e(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", V), e(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", Ye), J = !0);
  }
  function Ie() {
    const e = typeof window < "u" ? window.jQuery : null;
    !e || !J || (e(document).off("mouseenter.pathRenderer", "#grid tr.jqgrow"), e(document).off("mouseleave.pathRenderer", "#grid tr.jqgrow"), J = !1);
  }
  function $e() {
    const e = z();
    if (!e) return null;
    const o = typeof getComputedStyle == "function" ? getComputedStyle(e) : null, r = o ? (parseFloat(o.paddingLeft) || 0) + (parseFloat(o.paddingRight) || 0) : 0, t = o ? (parseFloat(o.paddingTop) || 0) + (parseFloat(o.paddingBottom) || 0) : 0;
    return {
      el: e,
      width: Math.max(200, (e.clientWidth || 800) - r),
      height: Math.max(150, (e.clientHeight || 400) - t)
    };
  }
  function We(e) {
    let o = e.halfW || 52, r = e.halfH || 14;
    return (e.type === "routing" || e.type === "alternate" || e.type === "split") && e.numsuboperations > 0 && (e.type === "alternate" || e.type === "split" ? r = 13 * (2 + e.numsuboperations) : r = 13 * 1.4), [o, r];
  }
  function k() {
    if (!b) return;
    const e = $e();
    if (!e) return;
    let o = 1 / 0, r = -1 / 0, t = 1 / 0, i = -1 / 0;
    for (const j of n) {
      if (!R[j.id]) continue;
      const [re, pe] = We(j);
      j.x - re < o && (o = j.x - re), j.x + re > r && (r = j.x + re), j.y - pe < t && (t = j.y - pe), j.y + pe > i && (i = j.y + pe);
    }
    if (!isFinite(o) || !isFinite(t)) return;
    t -= 50;
    const p = 40;
    let d = o - p, C = t - p, A = r - o + 2 * p, G = i - t + 2 * p;
    const te = e.width / e.height;
    if (A / G < te) {
      const j = G * te;
      d -= (j - A) / 2, A = j;
    } else {
      const j = A / te;
      C -= (j - G) / 2, G = j;
    }
    b.attr("width", e.width).attr("height", e.height).attr("viewBox", d + " " + C + " " + A + " " + G), e.el.scrollTop = 0, e.el.scrollLeft = 0;
  }
  function ee() {
    if (!b) return;
    const e = $e();
    e && (b.attr("width", e.width), k());
  }
  function T() {
    if (L && (clearTimeout(L), L = null), !!ie) {
      try {
        ie.disconnect();
      } catch {
      }
      ie = null;
    }
  }
  function he() {
    T();
    const e = z();
    !e || typeof ResizeObserver > "u" || (ie = new ResizeObserver(() => {
      L && clearTimeout(L), L = setTimeout(() => {
        L = null, ee();
      }, 120);
    }), ie.observe(e));
  }
  function I(e, o) {
    const r = {}, t = [e];
    for (r[e] = !0; t.length; ) {
      const i = t.pop();
      for (const p of w) {
        const d = p.source.id, C = p.target.id;
        let A = -1;
        o ? C === i && (A = d) : d === i && (A = C), A >= 0 && !r[A] && (r[A] = !0, t.push(A));
      }
    }
    return r;
  }
  function He(e) {
    const o = {};
    for (const r of n) r.level === e && (o[r.id] = !0);
    return o;
  }
  function ye(e, o) {
    let r = !0;
    for (; r; ) {
      r = !1;
      for (const t of n) {
        if (!e[t.id] || t.parent < 0) continue;
        const i = n[t.parent];
        if (!(!i || i.type !== "routing")) {
          e[i.id] || (e[i.id] = !0, r = !0);
          for (const p of n)
            if (p.parent === i.id) {
              e[p.id] || (e[p.id] = !0, r = !0);
              const d = I(p.id, o);
              for (const C in d)
                e[C] || (e[C] = !0, r = !0);
            }
        }
      }
    }
    return e;
  }
  function kt(e, o) {
    let r = !0;
    for (; r; ) {
      r = !1;
      for (const t of n) {
        if (!e[t.id] || t.parent < 0) continue;
        const i = n[t.parent];
        if (!i || i.type !== "routing") continue;
        const p = I(t.id, !0);
        for (const d in p) {
          const C = n[parseInt(d)];
          C && C.type === "buffer" && !o[d] && !e[d] && (e[d] = !0, r = !0);
        }
      }
    }
    return e;
  }
  function $t(e, o) {
    let r = !0;
    for (; r; ) {
      r = !1;
      for (const t of n) {
        if (!e[t.id] || !fe(t)) continue;
        const i = I(t.id, !0);
        for (const p in i)
          !o[p] && !e[p] && (e[p] = !0, r = !0);
      }
    }
    return e;
  }
  function rt(e, o) {
    for (const r of n) {
      if (r.type !== "resource" || o && o[r.id]) continue;
      let t = !0, i = !1;
      for (const p of w)
        if (p.type === "load" && p.target.id === r.id && (i = !0, !e[p.source.id])) {
          t = !1;
          break;
        }
      i && t && (e[r.id] = !0);
    }
    return e;
  }
  function nt(e, o) {
    let r = !0;
    for (; r; ) {
      r = !1;
      for (const t of n) {
        if (e[t.id] || o && o[t.id] || !fe(t)) continue;
        let i = !1, p = !0;
        for (const d of w) {
          if (d.type !== "flow") continue;
          let C = null;
          if (d.source.id === t.id && d.target.type === "buffer" ? C = d.target : d.target.id === t.id && d.source.type === "buffer" && (C = d.source), !!C && (i = !0, !e[C.id])) {
            p = !1;
            break;
          }
        }
        i && p && (e[t.id] = !0, r = !0);
      }
    }
    return e;
  }
  function ot(e, o) {
    for (const r of n) {
      if (r.type !== "buffer" || o[r.id]) continue;
      let t = !1, i = !0;
      for (const p of w)
        if (p.type === "flow" && p.target.id === r.id && fe(p.source) && (t = !0, !e[p.source.id])) {
          i = !1;
          break;
        }
      t && i && (e[r.id] = !0);
    }
    return e;
  }
  function at() {
    for (const t of n) R[t.id] = !0;
    const e = {};
    let o = null, r = null;
    for (const t in s)
      s[t] && (o === null || parseFloat(t) < o) && (o = parseFloat(t));
    for (const t in _)
      _[t] && (r === null || parseFloat(t) > r) && (r = parseFloat(t));
    if (o !== null) {
      let t = {};
      const i = He(o);
      for (const p in i) e[p] = !0;
      for (const p in i) {
        const d = I(parseInt(p), !0);
        for (const C in d) i[C] || (t[C] = !0);
      }
      t = ye(t, !0), t = ot(t, e), t = nt(t, e), t = rt(t, e);
      for (const p in t)
        e[p] || (R[p] = !1);
    }
    if (r !== null) {
      let t = {};
      const i = He(r), p = {};
      for (const d in i) {
        e[d] = !0;
        const C = I(parseInt(d), !0);
        for (const A in C) p[A] = !0;
      }
      for (const d in i) {
        const C = I(parseInt(d), !1);
        for (const A in C) i[A] || (t[A] = !0);
      }
      t = ye(t, !1), t = $t(t, p), t = kt(t, p), t = ot(t, e), t = nt(t, e), t = rt(t, e);
      for (const d in t)
        e[d] || (R[d] = !1);
    }
    O && O.style("display", (t) => R[t.id] ? null : "none"), $ && $.style(
      "display",
      (t) => R[t.source.id] && R[t.target.id] ? null : "none"
    ), Q && (Q.style("display", (t) => {
      for (const i in s)
        if (s[i] && t.level > parseFloat(i)) return "none";
      for (const i in _)
        if (_[i] && t.level < parseFloat(i)) return "none";
      return null;
    }), Q.selectAll("line.level-upstream-vertical").style(
      "display",
      (t) => t.show_upstream && !s[t.level] ? null : "none"
    ), Q.selectAll("line.level-downstream-vertical").style(
      "display",
      (t) => t.show_downstream && !_[t.level] ? null : "none"
    )), it();
  }
  function Rt(e, o) {
    const r = o === "upstream" ? s : _;
    if (r[e]) delete r[e];
    else {
      for (const t in r) r[t] && delete r[t];
      r[e] = !0;
    }
    at();
  }
  function Me(e, o) {
    y.event.stopPropagation(), Rt(e.level, o);
  }
  function Ft(e) {
    if (e.parent >= 0 && e.suboperindex >= 0) {
      const o = n[e.parent], r = o && o.halfW ? 2 * o.halfW : 105, t = o && o.numsuboperations > 0 ? o.numsuboperations : 1, i = 8, p = 4, d = (r - 2 * i) / t;
      e._subopW = d - 2 * p;
    }
    return "translate(" + e.x + " " + e.y + ")";
  }
  function qt(e) {
    const o = 2 * e.alpha / 10;
    O.attr("transform", (r) => {
      if ([
        "operation",
        "operation_alternate",
        "routing",
        "split",
        "alternate",
        "buffer",
        "itemsupplier",
        "itemdistribution",
        "itemdistribution_alternate"
      ].includes(r.type))
        if (r.parent >= 0)
          if (r.suboperindex < 0)
            r.x = n[r.parent].x, r.y = n[r.parent].y + (r.suboperindex + n[r.parent].numsuboperations + 1) * 30 - 5;
          else {
            const t = n[r.parent], i = t && t.halfW ? 2 * t.halfW : 105, p = i / 2, d = 8;
            r.y = n[r.parent].y, r.x = n[r.parent].x - p + d + (r.suboperindex - 0.5) * (i - 2 * d) / n[r.parent].numsuboperations;
          }
        else
          r.x = m * (0.5 + g - r.level), r.type !== "buffer" && (r.y += (1e3 - r.y) * o);
      else r.parent < 0 && (r.type !== "resource" && (r.x = m * (0.5 + g - r.level)), r.y += (1e3 - r.y) * o);
      return Ft(r);
    }), St();
  }
  function St() {
    $ && $.attr("d", function(e) {
      const o = e.source, r = e.target, t = (o.x + r.x) / 2;
      return `M${o.x},${o.y} C${t},${o.y} ${t},${r.y} ${r.x},${r.y}`;
    });
  }
  function it() {
    if (!Q) return;
    let e = 1 / 0;
    for (const r of n) {
      let t = r.y;
      r.type === "resource" ? t = r.y - (r.halfH || 14) : (r.type === "routing" || r.type === "alternate" || r.type === "split") && r.numsuboperations && (t = r.type === "routing" ? r.y - 40 : r.y - 13), t < e && (e = t);
    }
    isFinite(e) || (e = 60);
    const o = e - 40;
    Q.attr("transform", (r) => "translate(" + r.x + " " + o + ")");
  }
  function st(e) {
    const o = y, r = z();
    if (!o || !r) return;
    n = [], w = [], x = {}, N = {}, h = {}, u = {}, f = 0, g = 0;
    for (const a in s) delete s[a];
    for (const a in _) delete _[a];
    const t = e && e.rows || [];
    let i = -1;
    const p = {};
    for (const a of t) {
      const S = a.operation || a.item || a.id;
      if (!S || S in x && a.type !== "purchase") continue;
      const Y = parseInt(a.realdepth) || 0;
      u[Y] = !0, Y < f && (f = Y), Y > g && (g = Y);
      let Se = -1;
      a.parentoper != null && a.parentoper in x && (Se = x[a.parentoper]);
      let de = "operation";
      (a.alternate === "true" || a.alternate === !0) && (de = "operation_alternate"), ["alternate", "routing", "split"].includes(a.type) ? de = a.type : a.type === "purchase" ? de = "itemsupplier" : a.type === "distribution" && (de = a.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
      const Ke = a.numsuboperations != null ? Math.abs(parseInt(a.numsuboperations)) : 0;
      let K = -1;
      if (de === "itemsupplier" && Array.isArray(a.buffers)) {
        const H = a.buffers.map((W) => W[0]).sort().join("|");
        H && H in p && (K = p[H]);
      }
      if (K < 0)
        i += 1, K = n.push({
          id: i,
          level: Y,
          name: S,
          operationNames: [S],
          item: a.item || S,
          tooltip: a.type === "purchase" ? [S.replace(" from ", ` from:
`) + " (" + (a.priority || 1) + ")"] : [S],
          weight: 1,
          type: de,
          parent: Se,
          suboperindex: a.suboperation != null ? parseInt(a.suboperation) : 0,
          numsuboperations: Ke,
          halfW: 52,
          halfH: 13,
          y: 1e3 + i,
          charge: Se > -1 ? 0 : -200
        }) - 1;
      else if (de === "itemsupplier") {
        const H = S.split(" from "), W = (H.length > 1 ? H[1] : S) + " (" + (a.priority || 1) + ")", Re = n[K];
        Re.tooltip.indexOf(W) < 0 && Re.tooltip.push(W), Re.operationNames.indexOf(S) < 0 && Re.operationNames.push(S);
      }
      if (x[S] = n[K].id, Array.isArray(a.blockedby))
        for (const H of a.blockedby)
          H && H[0] in x && w.push({ source: n[x[H[0]]], target: n[K], type: "depends" });
      if (Array.isArray(a.blocking))
        for (const H of a.blocking)
          H && H[0] in x && w.push({ source: n[K], target: n[x[H[0]]], type: "depends" });
      if (Array.isArray(a.resources))
        for (const H of a.resources) {
          const W = H && H[0];
          W && (W in N || (i += 1, N[W] = n.push({
            id: i,
            level: Y,
            name: W,
            weight: 1,
            type: "resource",
            parent: -1,
            suboperindex: 0,
            numsuboperations: 0,
            halfW: 34,
            halfH: 14,
            y: 900 + i,
            charge: -200
          }) - 1), w.push({ source: n[K], target: n[N[W]], type: "load" }));
        }
      if (Array.isArray(a.buffers))
        for (const H of a.buffers) {
          const W = H && H[0];
          if (!W) continue;
          const Re = H[1] > 0, ct = H[2] === "infinite", Te = Re ? Y - 0.5 : Y + 0.5;
          if (Te < f && (f = Te), Te > g && (g = Te), W in h) {
            const Ue = n[h[W]];
            Ue.level < Te && (Ue.level = Te), ct && (Ue.infinite = !0), Re ? w.push({ source: n[K], target: n[h[W]], type: "flow" }) : w.push({ source: n[h[W]], target: n[K], type: "flow" });
          } else
            i += 1, h[W] = n.push({
              id: i,
              level: Te,
              name: W,
              weight: 1,
              type: "buffer",
              infinite: ct,
              parent: -1,
              suboperindex: 0,
              numsuboperations: 0,
              halfW: 30,
              halfH: 10,
              y: 1050,
              charge: -200
            }) - 1, Re ? w.push({ source: n[K], target: n[h[W]], type: "flow" }) : w.push({ source: n[h[W]], target: n[K], type: "flow" });
        }
    }
    if (!n.length) return;
    let d = !0, C = 50;
    for (; d && C-- > 0; ) {
      d = !1;
      for (const a of w) {
        if (a.type !== "flow" && a.type !== "depends") continue;
        const S = a.source, Y = a.target;
        if (a.type === "depends" && S.parent >= 0 && S.parent === Y.parent) continue;
        let Se = S.level;
        S.parent >= 0 && n[S.parent] && (Se = Math.max(Se, n[S.parent].level));
        let de = Y.level;
        if (Y.parent >= 0 && n[Y.parent] && (de = Math.max(de, n[Y.parent].level)), Se > de) continue;
        const Ke = S.type === "buffer" || Y.type === "buffer" ? 0.5 : 1, K = de + Ke;
        let H = S;
        S.parent >= 0 && n[S.parent] && (H = n[S.parent]), H.level < K && (H.level = K, K > g && (g = K), d = !0);
      }
    }
    const A = {};
    for (const a of n) A[a.level] = !0;
    const G = Object.keys(A).map(parseFloat).sort((a, S) => a - S), te = {};
    for (let a = 0; a < G.length; a++) te[G[a]] = a * 0.5;
    for (const a of n) a.level = te[a.level];
    const j = {};
    for (const a in u) {
      const S = parseFloat(a);
      te[S] !== void 0 && (j[te[S]] = !0);
    }
    u = j, f = G.length > 0 ? 0 : f, g = G.length > 0 ? (G.length - 1) * 0.5 : g, r.innerHTML = "", q();
    const re = $e(), pe = re ? re.width : r.clientWidth || 800, Le = 2e3;
    m = pe / (g - f + 1), m < 500 && (m = 500);
    for (const a of n) a.x = m * (0.5 + g - a.level);
    ue = o.layout.force().charge((a) => a.charge || -200).linkDistance(70).size([pe, Le]).nodes(n).links(w).start(), b = o.select(r).append("svg").attr("width", pe).attr("height", Le).attr("preserveAspectRatio", "xMinYMin meet"), B = b.append("g");
    const Ee = b.append("defs"), lt = (a, S) => {
      Ee.append("marker").attr("id", a).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", S);
    };
    lt("path-arrow", "#475569"), lt("path-arrow-load", "#94a3b8"), $ = B.selectAll("path.graphlink").data(w).enter().append("path").attr("class", (a) => "graphlink " + a.type).attr("fill", "none").attr(
      "stroke",
      (a) => a.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
    ).attr("stroke-width", (a) => a.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (a) => a.type === "load" ? "5,4" : null).attr(
      "marker-end",
      (a) => a.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
    ), O = B.selectAll("g.path-node").data(n).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(a) {
      o.event && o.event.defaultPrevented || (window.location.href = `${l}/detail/input/${Be(a)}/${window.admin_escape(a.name)}/`);
    }).on("mouseover", function(a) {
      qe(a);
    }).on("mousemove", function() {
      _e();
    }).on("mouseout", function() {
      const a = y.event;
      a && a.relatedTarget && this.contains(a.relatedTarget) || Z();
    }).call(ue.drag), O.filter((a) => a.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (a) => ge(a.type)), O.filter((a) => a.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (a) => ge(a.type)), O.filter((a) => a.type !== "resource" && a.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (a) => ge(a.type)), O.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text((a) => a.name && a.name.length > 16 ? a.name.slice(0, 15) + "…" : a.name), ue.on("tick", qt), Tt(), M = o.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
      U = {
        translate: [o.event.translate[0], o.event.translate[1]],
        scale: o.event.scale
      };
      const a = "translate(" + U.translate + ") scale(" + U.scale + ")";
      B.attr("transform", a), P && P.attr("transform", a);
    }), b.call(M).on("dblclick.zoom", null), at(), ze(), he(), k();
  }
  function Tt(e) {
    const o = [];
    for (const t in u) o.push(parseFloat(t));
    o.sort((t, i) => t - i);
    const r = [];
    for (let t = 0; t < o.length; t++)
      r.push({
        level: o[t],
        x: m * (0.5 + g - o[t]),
        y: 900,
        show_upstream: t < o.length - 1,
        show_downstream: t > 0
      });
    P = b.append("svg:g"), Q = P.selectAll("g.level-control").data(r).enter().append("svg:g").attr("class", "level-control").attr("transform", (t) => "translate(" + t.x + " " + t.y + ")"), Q.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (t) => t.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (t) => Me(t, "upstream")).append("svg:title").text(c("Collapse/expand upstream")), Q.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-horizontal").attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (t) => t.show_upstream ? null : "none").on("click", (t) => Me(t, "upstream")), Q.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-vertical").attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (t) => t.show_upstream ? null : "none").on("click", (t) => Me(t, "upstream")), Q.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (t) => t.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (t) => Me(t, "downstream")).append("svg:title").text(c("Collapse/expand downstream")), Q.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-horizontal").attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (t) => t.show_downstream ? null : "none").on("click", (t) => Me(t, "downstream")), Q.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-vertical").attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (t) => t.show_downstream ? null : "none").on("click", (t) => Me(t, "downstream")), it();
  }
  return {
    id: "path",
    globals: { reslistfmt: se },
    mount(e, o) {
      if (e && (v = e), o)
        try {
          st(o);
        } catch (r) {
          console.error("Failed to draw the supply path graph", r);
        }
    },
    update(e) {
      if (e)
        try {
          st(e);
        } catch (o) {
          console.error("Failed to draw the supply path graph", o);
        }
    },
    resize: ee,
    destroy(e = null) {
      if (Ie(), T(), D && (clearTimeout(D), D = null), me = null, Z(), xe(), ue && ue.stop(), b)
        try {
          b.remove();
        } catch {
        }
      try {
        _t(e || v);
      } catch {
      }
      O = null, $ = null, Q = null, P = null, b = null, B = null, U = { translate: [0, 0], scale: 1 }, (!e || e === v) && (v = null);
    }
  };
}
const Xt = {
  key: 0,
  class: "text-center mt-5"
}, Jt = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Zt = {
  __name: "PathReportView",
  setup(l) {
    Ge(vt, Ut);
    const { meta: c, loading: y, error: n, isNotFound: w, reload: x, origin: N, search: h } = At(["path"]);
    return (u, f) => (ce(), Ae("div", null, [
      E(y) ? (ce(), Ae("div", Xt, [...f[1] || (f[1] = [
        ve("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : E(w) ? (ce(), je(E(Pt), { key: 1 })) : E(n) ? (ce(), Ae("div", Jt, [
        yt(De(E(Ve)("Failed to load this report.")) + " ", 1),
        ve("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: f[0] || (f[0] = wt((...g) => E(x) && E(x)(...g), ["prevent"]))
        }, De(E(Ve)("Retry")), 1)
      ])) : E(c) ? (ce(), je(Dt, {
        key: 3,
        meta: E(c),
        origin: E(N),
        search: E(h)
      }, null, 8, ["meta", "origin", "search"])) : bt("", !0)
    ]));
  }
};
function ft(l) {
  return l ? String(l).replace(/_/g, "_5F").replace(/:/g, "_3A").replace(/\//g, "_2F").replace(/#/g, "_23").replace(/\?/g, "_3F").replace(/;/g, "_3B").replace(/@/g, "_40").replace(/&/g, "_26").replace(/=/g, "_3D").replace(/\+/g, "_2B").replace(/\$/g, "_24").replace(/,/g, "_2C").replace(/"/g, "_22").replace(/</g, "_3C").replace(/>/g, "_3E").replace(/%/g, "_25").replace(/\\/g, "_5C").replace(/\t/g, "%09") : "";
}
function pt(l) {
  return String(l ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function er({ prefix: l = "" } = {}) {
  function c(y, n, w) {
    let x;
    if (w.entity === "material") x = "input/buffer";
    else if (w.entity === "capacity") x = "input/resource";
    else if (w.entity === "forecast") {
      const N = w.owner.substring(0, w.owner.lastIndexOf(" - "));
      return pt(y) + '<a href="' + l + "/detail/forecast/forecast/" + ft(N) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
    } else w.entity === "demand" ? x = "input/demand" : x = "input/operation";
    return pt(y) + '<a href="' + l + "/detail/" + x + "/" + ft(y) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
  }
  return { globals: { probfmt: c } };
}
const tr = {
  __name: "ProblemReportView",
  setup(l) {
    return Ge(zt, er), (c, y) => (ce(), je(E(Ze), null, {
      save_undo_buttons: X((n) => [
        ne(c.$slots, "save_undo_buttons", oe(ae(n)))
      ]),
      toolicons: X((n) => [
        ne(c.$slots, "toolicons", oe(ae(n)))
      ]),
      "toolicons-extra": X((n) => [
        ne(c.$slots, "toolicons-extra", oe(ae(n)))
      ]),
      after_table: X((n) => [
        ne(c.$slots, "after_table", oe(ae(n)))
      ]),
      _: 3
    }));
  }
}, rr = {
  key: 0,
  class: "text-center mt-5"
}, nr = {
  key: 1,
  class: "alert alert-warning m-3",
  role: "alert"
}, or = "freppledb.forecast.planning", ar = "/static/forecast/main.js", ir = "/static/forecast/main.css", dt = {
  __name: "ForecastEditorView",
  setup(l) {
    const c = Et(), y = Nt(), n = Ne(null), w = Ne(!1), x = Ne(null);
    let N = !1;
    function h(m) {
      return new Promise((b, B) => {
        if (document.querySelector(`script[data-forecast-editor="${m}"]`)) {
          b();
          return;
        }
        const $ = document.createElement("script");
        $.type = "module", $.src = m, $.dataset.forecastEditor = m, $.onload = () => b(), $.onerror = () => B(new Error(`failed to load ${m}`)), document.head.appendChild($);
      });
    }
    function u(m) {
      if (document.querySelector(`link[data-forecast-editor="${m}"]`)) return;
      const b = document.createElement("link");
      b.rel = "stylesheet", b.href = m, b.dataset.forecastEditor = m, document.head.appendChild(b);
    }
    function f(m, b) {
      window.measures = m.measures || {}, window.bucketsperyear = m.bucketsperyear || [], window.currentbucket = m.currentbucket || "", window.currentdate = m.currentdate || "", window.language = y.language, window.service_token = m.token || "", window.service_url = m.proxied ? `/svc/${y.database}/` : `${location.protocol}//${m.port}/`, It({ preferences: b, favorites: b.favorites || {} });
    }
    async function g() {
      w.value = !0, x.value = null;
      try {
        u(ir);
        const [m, b] = await Promise.all([
          Bt(`${c.path}?format=json`, y),
          Ot(y, or),
          h(ar)
        ]);
        f(m, b), m.title && y.pushCrumb(m.title, c.fullPath), await ut("forecast:mount-request", "forecast:mounted", {
          target: n.value
        }), N = !0;
      } catch (m) {
        x.value = m, N = !1;
      } finally {
        w.value = !1;
      }
    }
    return mt(g), gt(() => {
      N && (N = !1, ut("forecast:unmount-request", "forecast:unmounted", {}, 2e3).catch(() => {
      }));
    }), (m, b) => (ce(), Ae("div", null, [
      w.value ? (ce(), Ae("div", rr, [...b[0] || (b[0] = [
        ve("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : x.value ? (ce(), Ae("div", nr, [
        yt(De(E(Ve)("The forecast editor could not be loaded.")) + " ", 1),
        ve("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: wt(g, ["prevent"])
        }, De(E(Ve)("Retry")), 1)
      ])) : bt("", !0),
      jt(ve("div", {
        ref_key: "host",
        ref: n
      }, null, 512), [
        [Ht, !x.value]
      ])
    ]));
  }
}, Ce = (l) => l && l.charAt(0).toUpperCase() + l.slice(1), Qe = (l, c) => window.grid.formatNumber(l, c), le = (l) => window.admin_escape(l);
function sr(l = "table") {
  return { mountRoot: null, currentMode: l || "table" };
}
function lr(l, c, y, n) {
  l.mountRoot = c || null, y && n(y, c);
}
function cr(l, c, y) {
  c && y(c, l.mountRoot);
}
function ur(l, c) {
  try {
    _t(c || l.mountRoot);
  } catch {
  }
  l.mountRoot = null;
}
function fr(l, c) {
  l.currentMode = c || "table";
}
function pr({ prefix: l = "", t: c = (h) => h, store: y = null, extra: n = {}, mode: w = "table", d3: x = null, graph: N = null } = {}) {
  let h = [];
  const u = sr(w);
  let f = [], g = [], m = ["", ""];
  const b = n && n.proxied ? `/svc/${y && y.database || "default"}/` : `${location.protocol}//${n.port}/`, B = n.token || "";
  function O(s, _, R) {
    f = s || [], g = _ || [], h = R || [];
    try {
      m = n.currency ? JSON.parse(n.currency) : ["", ""];
    } catch {
      m = ["", ""];
    }
    window.currency = m;
  }
  function $() {
    const s = window.jQuery, _ = window.event;
    if (!_ || !_.target) return;
    const R = s(_.target).offset().left, v = s("#grid_frozen").offset().left + s("#grid_frozen").width(), q = s("#gbox_grid").offset().left + s("#gbox_grid").width();
    if (R < v || R + s(_.target).width() > q) {
      const z = s(".ui-jqgrid-bdiv");
      z.scrollLeft(z.scrollLeft() + R - v - 3);
    }
  }
  function Q() {
    const s = window.jQuery, _ = [];
    return s(".dirty-cell").each(function() {
      const R = window.jQuery.jgrid.getCellIndex(s(this).closest("td,th")), v = s(this).closest("tr").attr("id"), q = s("#grid").jqGrid("getRowData", v), z = s("#grid").jqGrid("getGridParam", "colModel")[R], fe = s(this).attr("data-measure"), ge = s(this).attr("tabindex");
      _.push({
        id: v,
        item: q.item,
        location: q.location,
        customer: q.customer,
        startdate: z.startdate,
        enddate: z.enddate,
        [fe]: s(this).val() ? s(this).val() : f[g[ge]].defaultvalue
      });
    }), _;
  }
  function ue(s) {
    const _ = window.jQuery;
    _(s.target).addClass("dirty-cell"), window.upload.select();
  }
  function M(s, _) {
    const R = window.jQuery;
    R.ajax({
      url: b + "forecast/detail/",
      data: JSON.stringify(s),
      type: "POST",
      headers: { Authorization: "Bearer " + B },
      contentType: "application/json",
      success: function() {
        window.upload.undo(), R("#save i").addClass("hidden"), R(".ng-dirty").removeClass("ng-dirty"), typeof _ < "u" && _();
      },
      error: window.ajaxerror
    });
  }
  function P(s, _, R) {
    let v = "";
    for (const q in g) {
      const z = f[g[q]];
      if (s[0] == 1 && z.mode_past == "edit" || s[1] == 1 && z.mode_future == "edit")
        v += '<input type="number" class="w-100 smallpadding" data-measure="' + z.key + '" value="' + (s[g[q]] === null ? "" : s[g[q]]) + '" tabindex="' + q + '" oninput="onChange(event)" onclick="$(this).select();" onfocus="assureVisible()"/><br>';
      else if (s[0] == 1 && z.mode_past == "view" || s[1] == 1 && z.mode_future == "view") {
        const fe = z.key.includes("backlog") && s[g[q]] !== null && s[g[q]] > 0;
        switch (fe && (v += "<span class='red'>"), z.formatter == "currency" ? v += m[0] + Qe(s[g[q]], 2) + m[1] : v += Qe(s[g[q]]), fe && (v += "</span>"), z.key) {
          case "orderstotal":
          case "orderstotalvalue":
            s[g[q]] != 0 && (v += `<a href="${l}/forecast/demand/?noautofilter&item__name__ico=` + le(R.item) + "&location__name__ico=" + le(R.location) + "&customer__name__ico=" + le(R.customer) + "&o=5a&due__gte=" + _.colModel.startdate + "&due__lt=" + _.colModel.enddate + '">&nbsp;<span class="fa fa-caret-right"></span></a>'), s[2] && (v += '&nbsp;<span class="fa fa-warning text-danger" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="' + c("Demand outlier") + '"></span>');
            break;
          case "ordersopen":
          case "ordersopenvalue":
            s[g[q]] != 0 && (v += `<a href="${l}/forecast/demand/?noautofilter&item__name__ico=` + le(R.item) + "&location__name__ico=" + le(R.location) + "&customer__name__ico=" + le(R.customer) + "&o=5a&due__gte=" + _.colModel.startdate + "&due__lt=" + _.colModel.enddate + '&status=open" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "ordersplanned":
          case "ordersplannedvalue":
            s[1] === 1 && s[g[q]] != 0 && (v += `<a href="${l}/data/input/deliveryorder/?noautofilter&item=` + le(R.item) + "&location=" + le(R.location) + "&cust=" + le(R.customer) + "&o=5a&enddate__gte=" + _.colModel.startdate + "&enddate__lt=" + _.colModel.enddate + '&orders=True" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "forecastplanned":
          case "forecastplannedvalue":
            s[1] === 1 && s[g[q]] != 0 && R.hasForecastRecord == "True" && (v += `<a href="${l}/demandpegging/forecast/` + le(R.forecast) + "/?noautofilter&startdate=" + _.colModel.startdate + "&enddate=" + _.colModel.enddate + '" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
        }
        z.editable && (v += '<input type="number" style="width: 0; padding-left: 0 !important; padding-right: 0 !important;" class="invisible border-start-0 border-end-0 smallpadding"/>'), v += "<br>";
      } else
        z.editable ? v += '<input type="number" style="width: 0" class="invisible smallpadding"></input><br>' : v += '<span class="invisible">-</span><br>';
    }
    return v;
  }
  function U(s, _ = null) {
    _ && (u.mountRoot = _);
    const R = _ || u.mountRoot, v = x;
    if (!v) return;
    const q = N, z = window.jQuery;
    z("#curerror").html("");
    const fe = Vt(R), ge = !!fe, se = ge ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, Be = ge ? Gt(fe, "#graph", "#graph") : { width: Yt(R, "#grid_graph"), height: 80 }, we = Be.width - se.left - se.right, Fe = Be.height - se.top - se.bottom, F = {};
    for (const be of g) F[f[be].key] = 0;
    const Oe = [];
    let Pe = 0;
    for (const be in h)
      Oe.push(h[be].name), Pe = Math.max(h[be].name.length, Pe);
    const qe = v.scale.ordinal().domain(Oe).rangeRoundBands([0, we], 0), _e = qe.rangeBand();
    u.currentMode === "graph" && q && q.header && q.header(se.left, qe);
    const Z = v.scale.linear().rangeRound([Fe, 0]);
    Kt({ hostEl: R, singleEl: fe, single: ge }).forEach((be, xe) => {
      z(be).html("");
      const ke = v.select(be).append("svg").attr("class", "graphcell").attr("width", we + se.left + se.right).attr("height", Fe + se.top + se.bottom).append("g").attr("transform", "translate(" + se.left + "," + se.top + ")");
      let V = 0;
      const Ye = 0, ze = [];
      for (const k in h) {
        const ee = s.rows[xe][h[k].name], T = { forecast: s.rows[xe].forecast, bucket: k };
        for (const he in f) T[f[he].key] = ee[he];
        ze.push(T), T.forecastoverride > V && ("forecastoverride" in F || "forecastoverridevalue" in F) && (V = T.forecastoverride), T.forecasttotal > V && ("forecasttotal" in F || "forecasttotalvalue" in F) && (V = T.forecasttotal), T.orderstotal > V && ("orderstotal" in F || "orderstotalvalue" in F) && (V = T.orderstotal), T.ordersplanned + T.forecastplanned > V && ("ordersplanned" in F || "ordersplannedvalue" in F) && ("forecastplanned" in F || "forecastplannedvalue" in F) ? V = T.ordersplanned + T.forecastplanned : T.ordersplanned > V && ("ordersplanned" in F || "ordersplannedvalue" in F) ? V = T.ordersplanned : T.forecastplanned > V && ("forecastplanned" in F || "forecastplannedvalue" in F) && (V = T.forecastplanned), T.backlog > V && ("backlog" in F || "backlogvalue" in F) && (V = T.backlog);
      }
      Z.domain([Ye, V]);
      const Ie = Z(0);
      ke.selectAll("g").data(ze).enter().append("g").attr("transform", (k) => "translate(" + qe(h[k.bucket].name) + ",0)").each(function(k) {
        const ee = v.select(this);
        k.ordersopen > 0 && ("ordersopen" in F || "ordersopenvalue" in F) && ee.append("rect").attr("width", _e / 2).attr("height", Ie - Z(k.ordersopen)).attr("x", _e / 2).attr("y", Z(k.ordersopen)).style("fill", "var(--frepple-color-orders-open, #2B95EC)"), k.ordersplanned > 0 && ("ordersplanned" in F || "ordersplannedvalue" in F) && ee.append("rect").attr("width", _e / 2).attr("y", Z(k.ordersplanned)).attr("height", Ie - Z(k.ordersplanned)).style("fill", "var(--frepple-color-orders-planned, #7B5E08)"), k.forecastplanned > 0 && ("forecastplanned" in F || "forecastplannedvalue" in F) && ee.append("rect").attr("width", _e / 2).attr("y", Z(k.forecastplanned + k.ordersplanned)).attr("height", Z(k.ordersplanned) - Z(k.forecastplanned + k.ordersplanned)).style("fill", "var(--frepple-color-forecast-planned, #F6BD0F)"), ee.append("rect").attr("height", Fe).attr("width", _e).attr("fill-opacity", 0).on("click", function() {
          v.event.defaultPrevented || k.orderstotal === 0 || (v.select("#tooltip").style("display", "none"), window.location = `${l}/forecast/demand/?noautofilter&item__name__ico=` + le(s.rows[xe].item) + "&location__name__ico=" + le(s.rows[xe].location) + "&customer__name__ico=" + le(s.rows[xe].customer) + "&o=5a&due__gte=" + h[k.bucket].startdate + "&o=5a&due__lt=" + h[k.bucket].enddate, v.event.stopPropagation());
        }).on("mouseenter", function() {
          let T = '<div style="text-align:center; font-weight:bold">' + h[k.bucket].name + "</div><table>";
          for (const he of g) {
            const I = f[he];
            (k.future == 1 && I.mode_future != "hide" || k.past == 1 && I.mode_past != "hide") && (I.formatter == "currency" ? T += "<tr><td>" + I.name + '</td><td style="text-align:right">' + m[0] + Qe(k[I.key], 2) + m[1] + "</td></tr>" : T += "<tr><td>" + I.name + '</td><td style="text-align:right">' + Qe(k[I.key]) + "</td></tr>");
          }
          T += "</table>", q && q.showTooltip(T);
        }).on("mouseleave", () => q && q.hideTooltip()).on("mousemove", () => q && q.moveTooltip());
      });
      const $e = (k, ee, T) => {
        const he = v.svg.line().x((I) => qe(h[I.bucket].name) + _e / 2).y((I) => Z(ee(I)));
        ke.append("svg:path").attr("class", "graphline").attr("stroke", T).attr("d", he(ze));
      };
      ("orderstotal" in F || "orderstotalvalue" in F) && $e("orderstotal", (k) => k.orderstotal, "var(--frepple-color-orders-total, #8BBA00)"), ("forecasttotal" in F || "forecasttotalvalue" in F || "forecastoverride" in F || "forecastoverridevalue" in F) && ($e("forecasttotal", (k) => k.future == 1 ? k.forecasttotal : 0, "var(--frepple-color-forecast, #FF0000)"), $e("forecasttotal", (k) => k.future != 1 ? k.forecasttotal : 0, "var(--frepple-color-forecast-past, #FF7B00)")), ("backlog" in F || "backlogvalue" in F) && $e("backlog", (k) => k.backlog, "#090808");
      const We = v.svg.axis().scale(Z).orient("left").tickFormat(v.format("s"));
      if (!ge && q && q.miniAxis)
        ke.append("g").attr("class", "miniaxis").call(q.miniAxis.bind(We));
      else {
        ke.append("g").attr("class", "y axis").call(We);
        const k = Math.ceil(h.length / we * Pe * 10) || 1, ee = [];
        for (const ye in h) ye % k === 0 && ee.push(h[ye].name);
        const T = v.svg.axis().scale(qe).tickValues(ee).orient("bottom");
        ke.append("g").attr("class", "x axis").attr("transform", "translate(0," + Fe + ")").call(T);
        const he = ke.append("g"), I = [
          [Ce(c("open orders")), "var(--frepple-color-orders-open, #2B95EC)", "ordersopen"],
          [Ce(c("total orders")), "var(--frepple-color-orders-total, #8BBA00)", "orderstotal"],
          [Ce(c("forecast total")), "var(--frepple-color-forecast, #FF0000)", "forecasttotal"],
          [Ce(c("planned orders")), "var(--frepple-color-orders-planned, #7B5E08)", "ordersplanned"],
          [Ce(c("planned net forecast")), "var(--frepple-color-forecast-planned, #F6BD0F)", "forecastplanned"],
          [Ce(c("past forecast")), "var(--frepple-color-forecast-past, #FF7B00)", "forecasttotal"],
          [Ce(c("backlog")), "var(--frepple-color-backlog, #090808)", "backlog"]
        ];
        let He = 0;
        for (const ye of I)
          !(ye[2] in F) && !(ye[2] + "value" in F) || (he.append("rect").attr("x", we + 82).attr("width", 18).attr("height", 18).style("fill", ye[1]).attr("transform", "translate(0," + (He * 20 + 10) + ")"), he.append("text").attr("x", we + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(ye[0]).attr("transform", "translate(0," + (He * 20 + 10) + ")"), He += 1);
      }
    });
  }
  function ie(s, _) {
    lr(u, s, _, U);
  }
  function L(s) {
    cr(u, s, U);
  }
  function D(s) {
    ur(u, s);
  }
  function me(s) {
    fr(u, s);
  }
  function J() {
    if (typeof window > "u" || !window.jQuery) return null;
    const s = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 55,
      height: s > 800 || s < 580 ? 280 : s - 520
    };
  }
  return {
    init: O,
    setMode: me,
    crosses: P,
    mount: ie,
    update: L,
    destroy: D,
    singleSize: J,
    installGlobals() {
      window.assureVisible = $, window.getDirtyData = Q, window.onChange = ue, window.saveData = M;
    }
  };
}
const dr = {
  __name: "ForecastPivotView",
  setup(l) {
    return Ge(Wt, pr), (c, y) => (ce(), je(E(Lt), null, {
      toolicons: X((n) => [
        ne(c.$slots, "toolicons", oe(ae(n)))
      ]),
      "toolicons-extra": X((n) => [
        ne(c.$slots, "toolicons-extra", oe(ae(n)))
      ]),
      _: 3
    }));
  }
};
function hr({ prefix: l = "", t: c = (y) => y } = {}) {
  function y(h) {
    let u = parseInt(h.color);
    if (h.inventory_item || h.leadtime) {
      if (!isNaN(u))
        return u >= 100 && u < 999999 ? "#008000" : u === 0 ? "#f00" : u === 999999 ? "white" : (u = Math.round(u / 100 * 255), "rgb(255," + u + ",0)");
    } else {
      const f = Math.round(parseInt(h.delay) / 8640) / 10;
      if (parseInt(h.criticality) === 999) return "#f00";
      if (f < 0 || f === 0) return "#008000";
      if (f > 0)
        return u > 100 || u < 0 ? "#f00" : "rgb(255," + Math.round(u / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function n(h) {
    return typeof h == "string" || h instanceof String ? h.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : h;
  }
  function w(h, u, f) {
    const g = window.gantt, m = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, b = window.jQuery("#jqgh_grid_operationplans").width() || 1, B = b / 1e4, O = 1e4 / b * 0.5, $ = [], Q = (f.operationplans || []).slice().sort((M, P) => {
      const U = Number(M.start_ts ?? M.startdate ?? M.x ?? 0), ie = Number(P.start_ts ?? P.startdate ?? P.x ?? 0);
      if (U !== ie) return U - ie;
      const L = Number(M.end_ts ?? M.enddate ?? (M.x ?? 0) + (M.w ?? 0)), D = Number(P.end_ts ?? P.enddate ?? (P.x ?? 0) + (P.w ?? 0));
      if (L !== D) return L - D;
      const me = Number(M.x) || 0, J = Number(P.x) || 0;
      if (me !== J) return me - J;
      const s = Number(M.w) || 0, _ = Number(P.w) || 0;
      return s !== _ ? s - _ : String(M.reference || "").localeCompare(String(P.reference || ""));
    }), ue = [];
    for (const M of Q) {
      const P = Number(M.x) || 0, U = Math.max(Number(M.w) || 0, 1), ie = P + U;
      let L = 0;
      for (; L < $.length; ++L)
        if (P >= $[L] - O) {
          $[L] = ie;
          break;
        }
      L >= $.length && $.push(ie);
      const D = m[M.type] || "";
      let J = `<a href="${D ? `${l}/data/input/${D}/?reference=${encodeURIComponent(String(M.reference || ""))}` : "#"}"><rect class="opplan" x="${P}" y="${-L * g.rowsize}" fill="${y(M)}" width="${U}" height="${g.rowsize - 3}"`;
      M.status === "proposed" && (J += ' fill-opacity="0.5"');
      for (const [s, _] of Object.entries(M))
        _ != null && (s === "w" || s === "x" || (J += ` data-${s}="${n(String(_))}"`));
      J += "/></a>", ue.push(J);
    }
    return ue.push(
      `<line x1="${f.due}" y1="${g.rowsize}" x2="${f.due}" y2="-${$.length * g.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), ue.push(
      `<line x1="${f.current}" y1="${g.rowsize}" x2="${f.current}" y2="-${$.length * g.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${g.rowsize * $.length + 3}px"><g class="transformer" transform="scale(${B},1) translate(0, ${($.length - 1) * g.rowsize + 3})" title="${$.length}">` + ue.join(`
`) + "</g></svg>";
  }
  function x(h) {
    if (h === void 0 || h === "") return "";
    let u = "";
    for (const f in h)
      u += h[f] + `<a href="${l}/detail/input/resource/` + window.admin_escape(h[f]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return u;
  }
  function N() {
    const h = this, u = ($) => window.jQuery(h).attr("data-" + $), f = window.gettext || (($) => $);
    let g = "", m = Math.round(parseFloat(parseInt(u("delay"))) / 8640) / 10;
    m < 0.1 ? m = "" + -m + " days early" : m > 0.1 ? m = "" + m + " days late" : m = "on time", u("description") && (g += f("description") + ": " + u("description") + "<br>"), u("batch") && (g += f("batch") + ": " + u("batch") + "<br>");
    const b = u("type"), B = ($) => window.grid ? window.grid.formatNumber($) : $, O = ($) => f($) + "<br>" + (u("operation") ? u("operation") + "<br>" : "") + f("reference") + ": " + u("reference") + "<br>" + g + f("start") + ": " + u("startdate") + "<br>" + f("end") + ": " + u("enddate") + "<br>" + f("quantity") + ": " + B(parseFloat(u("quantity"))) + "<br>" + (u("required_quantity") != null ? f("required quantity") + ": " + B(parseFloat(u("required_quantity"))) + "<br>" : "") + f("criticality") + ": " + u("criticality") + "<br>" + f("delay") + ": " + m + "<br>" + f("status") + ": " + f(u("status")) + "<br>";
    return b === "MO" ? O("manufacturing order") : b === "WO" ? O("work order") : b === "PO" ? O("purchase order").replace(
      "<br>",
      " " + u("item") + " @ " + u("location") + "<br>" + (u("supplier") ? f("supplier") + ": " + u("supplier") + "<br>" : "")
    ) : b === "DO" ? O("distribution order").replace(
      "<br>",
      " " + u("item") + " @ " + u("location") + "<br>" + (u("origin") ? f("origin") + ": " + u("origin") + "<br>" : "")
    ) : b === "STCK" ? f("inventory") + "<br>" + u("item") + " @ " + u("location") + "<br>" + f("quantity") + ": " + B(parseFloat(u("quantity"))) + "<br>" : b === "DLVR" ? f("customer delivery") + "<br>" + g + u("item") + " @ " + u("location") + "<br>" + f("demand") + ": " + u("demand") + "<br>" + f("start") + ": " + u("startdate") + "<br>" + f("end") + ": " + u("enddate") + "<br>" + f("quantity") + ": " + B(parseFloat(u("quantity"))) + "<br>" + f("criticality") + ": " + u("criticality") + "<br>" + f("delay") + ": " + m + "<br>" + f("status") + ": " + f(u("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: { ganttcell: w, reslistfmt: x, buildcolor: y, escapeAttribute: n, buildtooltip: N },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(h) {
      if (window.jQuery("#curerror").html(""), h.rows && h.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(c("This demand has not been planned"))
        );
        return;
      }
      window.jQuery("#grid").jqGrid("gridResize", { shrinkToFit: !1 }), window.jQuery("svg rect").each(function() {
        window.bootstrap.Tooltip.getOrCreateInstance(this, {
          title: N,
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
const mr = {
  __name: "ForecastPeggingView",
  setup(l) {
    return Ge(vt, hr), (c, y) => (ce(), je(E(Ze), null, {
      save_undo_buttons: X((n) => [
        ne(c.$slots, "save_undo_buttons", oe(ae(n)))
      ]),
      toolicons: X((n) => [
        ne(c.$slots, "toolicons", oe(ae(n)))
      ]),
      "toolicons-extra": X((n) => [
        ne(c.$slots, "toolicons-extra", oe(ae(n)))
      ]),
      after_table: X((n) => [
        ne(c.$slots, "after_table", oe(ae(n)))
      ]),
      _: 3
    }));
  }
}, gr = {
  __name: "ForecastGridReportView",
  setup(l) {
    return (c, y) => (ce(), je(E(Ze), null, {
      save_undo_buttons: X((n) => [
        ne(c.$slots, "save_undo_buttons", oe(ae(n)))
      ]),
      toolicons: X((n) => [
        ne(c.$slots, "toolicons", oe(ae(n)))
      ]),
      "toolicons-extra": X((n) => [
        ne(c.$slots, "toolicons-extra", oe(ae(n)))
      ]),
      after_table: X((n) => [
        ne(c.$slots, "after_table", oe(ae(n)))
      ]),
      _: 3
    }));
  }
}, xt = (l) => (c, y, n) => ({
  path: c,
  name: y,
  component: l,
  meta: { app: "forecast", reportKey: n }
}), ht = xt(dr), Je = xt(gr), yr = [
  // The forecast report. ForecastPivotView imports the D3 pivot renderer.
  ht("/forecast/", "forecast-overview", "freppledb.forecast.views.OverviewReport"),
  ht("/forecast/:name(.+)/", "forecast-overview-detail", "freppledb.forecast.views.OverviewReport"),
  // The forecast editor. These are static routes, so they win over the
  // forecast report route above (exactly like the url patterns of
  // freppledb/forecast/urls.py, where forecast/editor/ comes first).
  {
    path: "/forecast/editor/",
    name: "forecast-editor",
    component: dt,
    meta: { app: "forecast" }
  },
  {
    path: "/forecast/editor/:item(.+)/",
    name: "forecast-editor-item",
    component: dt,
    meta: { app: "forecast" }
  },
  // Forecast master data and the demand forecast.
  Je("/data/forecast/forecast/", "forecast-list", "freppledb.forecast.views.ForecastList"),
  Je("/data/forecast/measure/", "forecast-measure-list", "freppledb.forecast.views.MeasureList"),
  Je("/forecast/demand/", "forecast-demand-list", "freppledb.forecast.views.OrderReport"),
  // The forecast constraint report inherits output's constraint rows.
  // Output's ProblemReportView installs the probfmt globals it needs.
  {
    path: "/constraintforecast/:name(.+)/",
    name: "forecast-constraint",
    component: tr,
    meta: { app: "forecast", reportKey: "freppledb.forecast.views.ConstraintReport" }
  },
  // The pegging tree of a forecast.
  {
    path: "/demandpegging/forecast/:name(.+)/",
    name: "forecast-demandpegging",
    component: mr,
    meta: { app: "forecast", reportKey: "freppledb.forecast.views.PeggingReport" }
  },
  // The supply path of a forecast. Owned by the input app, which owns the
  // tree renderer; the forecast app reuses the view for its supply path.
  {
    path: "/supplypath/forecast/:name(.+)/",
    name: "forecast-supplypath",
    component: Zt,
    meta: { app: "forecast", reportKey: "freppledb.forecast.views.UpstreamForecastPath" }
  }
], wr = "/spa/api/forecast/context/", xr = { app: "forecast", routes: yr, contextPath: wr };
export {
  wr as contextPath,
  xr as default,
  yr as routes
};
