import { ref as Ee, onMounted as kt, onBeforeUnmount as $t, openBlock as pe, createBlock as Ae, unref as G, withCtx as re, createElementVNode as ke, normalizeStyle as Ot, provide as Ue, createElementBlock as We, createTextVNode as Rt, toDisplayString as Ye, withModifiers as Ft, createCommentVNode as qt, renderSlot as ie, normalizeProps as se, guardReactiveProps as le, withDirectives as It, vShow as Wt } from "vue";
import { FreppleGrid as Lt, TreeCreatorKey as St, useReportScreen as Et, NotFound as Qt, t as Ke, FormatterCreatorKey as Dt, GridReportView as nt, useSpaStore as Vt, apiGet as Gt, fetchReportPreferences as Yt, callWidget as wt, publishPreferences as Kt, PivotRendererKey as Ut, PivotReportView as Xt } from "@spa";
import { useRoute as Jt } from "vue-router";
const Zt = { style: { "text-align": "center" } }, tt = 150, er = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(u) {
    const m = Ee(null);
    function g() {
      return typeof window > "u" ? 345 : Math.max(tt, Math.min(345, window.innerHeight - 340));
    }
    function p() {
      return typeof window > "u" ? 1 / 0 : Math.max(tt, window.innerHeight - 150);
    }
    const y = Ee(g());
    let j = !1, O = 0, _ = 0;
    function c(o) {
      j = !0, O = o.clientY, _ = y.value;
      try {
        o.target.setPointerCapture(o.pointerId);
      } catch {
      }
      o.preventDefault();
    }
    function l(o) {
      if (!j) return;
      const x = _ + (o.clientY - O);
      y.value = Math.max(tt, Math.min(p(), x));
    }
    function R() {
      j = !1;
    }
    function h() {
      y.value > p() && (y.value = p());
    }
    return kt(() => {
      window.addEventListener("pointermove", l), window.addEventListener("pointerup", R), window.addEventListener("resize", h);
    }), $t(() => {
      window.removeEventListener("pointermove", l), window.removeEventListener("pointerup", R), window.removeEventListener("resize", h);
    }), (o, x) => (pe(), Ae(G(Lt), {
      meta: u.meta,
      origin: u.origin,
      search: u.search
    }, {
      "before-table": re(() => [
        ke("div", {
          ref_key: "graphHost",
          ref: m,
          "data-d3-path": "",
          id: "svggraph",
          style: Ot({ clear: "both", height: y.value + "px", overflow: "hidden" })
        }, null, 4),
        ke("div", Zt, [
          ke("span", {
            id: "graph-resize-handle",
            class: "fa fa-bars handle",
            style: { "touch-action": "none" },
            onPointerdown: c
          }, null, 32)
        ]),
        x[0] || (x[0] = ke("div", {
          id: "buffer-tooltip",
          class: "card p-2"
        }, null, -1))
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
};
function tr(u) {
  if (u)
    try {
      if (typeof u.matches == "function" && u.matches("#graph,[data-d3-single]"))
        return u;
      if (typeof u.querySelector == "function") {
        const m = u.querySelector("#graph,[data-d3-single]");
        if (m) return m;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function ot() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function rr(u, m, g) {
  const p = ot();
  let y = 0, j = 0;
  if (u && (y = u.clientWidth || 0, j = u.clientHeight || 0), (!y || !j) && p)
    try {
      !y && m && (y = p(m).width() || 0), !j && g && (j = p(g).height() || 0);
    } catch {
    }
  return { width: y, height: j };
}
function nr(u, m) {
  if (u && typeof u.querySelector == "function") {
    const p = u.querySelector(m);
    if (p && p.clientWidth) return p.clientWidth;
    if (u.clientWidth) return u.clientWidth;
  }
  const g = ot();
  if (g)
    try {
      const p = g(m).width();
      if (p) return p;
    } catch {
    }
  return 0;
}
function or({ hostEl: u, singleEl: m, single: g }) {
  if (g) return m ? [m] : [];
  const p = ot(), y = u || (typeof document < "u" ? document : null);
  if (p && y)
    try {
      if (y === document) return p("#grid").find(".graph").toArray();
      const j = p(y).find(".graph").toArray();
      if (j.length) return j;
    } catch {
    }
  return y && typeof y.querySelectorAll == "function" ? Array.from(y.querySelectorAll(".graph")) : [];
}
function Tt(u) {
  const m = u || (typeof document < "u" ? document : null);
  if (!(!m || typeof m.querySelectorAll != "function"))
    try {
      m.querySelectorAll("svg").forEach((g) => g.remove());
    } catch {
    }
}
const ar = {
  key: 0,
  class: "text-center mt-5"
}, ir = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, sr = {
  __name: "PathReportView",
  setup(u) {
    function m({ prefix: l = "", t: R = (o) => o, d3: h = null } = {}) {
      let o = [], x = [], W = {}, F = {}, de = {}, he = {}, H = 0, S = 0, J = 150, I = null, D = null, L = null, me = null, N = null, ne = null, ge = null, s = null, k = { translate: [0, 0], scale: 1 }, q = null, w = null, b = null, B = null, ce = !1;
      const Z = {}, E = {}, ve = {};
      let V = null;
      function Pe() {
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
      const $ = () => {
        var e, n;
        if (V) {
          if ((e = V.matches) != null && e.call(V, "#svggraph,[data-d3-single]")) return V;
          const r = (n = V.querySelector) == null ? void 0 : n.call(V, "#svggraph,[data-d3-path]");
          return r || V;
        }
        return typeof document < "u" ? document.getElementById("svggraph") : null;
      };
      function ze(e) {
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
      function qe(e) {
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
      function Se(e) {
        if (e === void 0 || e === "") return "";
        let n = "";
        for (const r in e) {
          const t = Array.isArray(e[r]) ? e[r][0] : e[r];
          n += t + `<a href="${l}/detail/input/resource/` + window.admin_escape(String(t)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
        }
        return n;
      }
      function $e(e) {
        return e.type === "resource" ? "resource" : e.type === "buffer" ? "buffer" : "operation";
      }
      function ee() {
        return typeof document > "u" ? null : document.getElementById("buffer-tooltip");
      }
      function Xe(e) {
        if (!e || !e.operation || typeof document > "u") return "";
        const n = document.createElement("div");
        return n.innerHTML = e.operation, (n.textContent || "").trim();
      }
      function _e() {
        const e = typeof window < "u" ? window.jQuery : null;
        if (!e) return { jq: null, grid: null, ids: [] };
        const n = e("#grid");
        if (!n.length) return { jq: e, grid: null, ids: [] };
        try {
          return { jq: e, grid: n, ids: n.jqGrid("getDataIDs") || [] };
        } catch {
          return { jq: e, grid: null, ids: [] };
        }
      }
      function Te() {
        const e = typeof window < "u" ? window.jQuery : null;
        e && e("#grid").find(".table-success").removeClass("table-success");
      }
      function Re(e) {
        const { jq: n, grid: r, ids: t } = _e();
        if (!n || !r) return;
        let i = null;
        for (const oe of t) {
          const A = Xe(r.jqGrid("getRowData", oe));
          if (A && e.indexOf(A) >= 0) {
            const ae = r.find("#" + n.escapeSelector(String(oe)));
            ae.addClass("table-success"), i || (i = ae);
          }
        }
        if (!i) return;
        const f = i.closest(".ui-jqgrid-bdiv");
        if (!f.length) return;
        const d = i[0].offsetTop, C = f.scrollTop(), z = f.height(), K = i.outerHeight();
        (d < C || d + K > C + z) && f.stop().animate({ scrollTop: d - z / 2 + K / 2 }, 200);
      }
      function Y(e) {
        const n = ee();
        n && (n.textContent = e.tooltip ? e.tooltip.join(`
`) : e.name, n.style.display = "block"), Re(e.operationNames || [e.name]);
      }
      function Je() {
        const e = ee(), n = typeof window < "u" ? window.jQuery : null, r = h.event;
        if (!e || !n || !r) return;
        const t = n(e).outerWidth(), i = n(e).outerHeight();
        let f = r.clientX + 10, d = r.clientY - 32;
        f + t > window.innerWidth && (f = r.clientX - t - 10), d + i > window.innerHeight && (d = r.clientY - i - 8), d < 0 && (d = r.clientY + 16), e.style.left = f + "px", e.style.top = d + "px";
      }
      function Ne() {
        const e = ee();
        e && (e.style.display = "none"), Te();
      }
      function Qe(e) {
        if (!I || !ge) return;
        const n = I.attr("viewBox");
        if (!n) return;
        const [r, t, i, f] = n.split(/[\s,]+/).map(Number), d = k.scale || 1, [C, z] = k.translate || [0, 0], K = e.x * d + C, oe = e.y * d + z, A = 60;
        if (K > r + A && K < r + i - A && oe > t + A && oe < t + f - A)
          return;
        const ae = r + i / 2 - e.x * d, ye = t + f / 2 - e.y * d;
        ge.translate([ae, ye]), k = { translate: [ae, ye], scale: d };
        const De = "translate(" + ae + "," + ye + ") scale(" + d + ")";
        for (const Ve of [D, s])
          Ve && Ve.transition().duration(300).attr("transform", De);
      }
      function Be(e, n) {
        L && L.each(function(r) {
          if (!r || !(r.id === e.id || r.operationNames && r.operationNames.indexOf(n) >= 0)) return;
          const i = h.select(this);
          this.style.setProperty("--node-translate", i.attr("transform") || "translate(0,0)"), i.classed("path-node-highlight", !0);
        });
      }
      function Le() {
        L && h.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
      }
      function v(e) {
        const n = typeof window < "u" ? window.jQuery : null;
        if (!n) return;
        const r = n("#grid").jqGrid("getRowData", n(e).attr("id")), t = Xe(r);
        if (!t || !(t in W)) return;
        const i = o[W[t]];
        i && (Qe(i), Be(i, t));
      }
      function ue(e) {
        const n = e.currentTarget;
        b && clearTimeout(b), B = n, b = setTimeout(() => {
          b = null, B === n && v(n);
        }, 1e3);
      }
      function M() {
        b && (clearTimeout(b), b = null), B = null, Le();
      }
      function be() {
        const e = typeof window < "u" ? window.jQuery : null;
        !e || ce || (e(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", ue), e(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", M), ce = !0);
      }
      function te() {
        const e = typeof window < "u" ? window.jQuery : null;
        !e || !ce || (e(document).off("mouseenter.pathRenderer", "#grid tr.jqgrow"), e(document).off("mouseleave.pathRenderer", "#grid tr.jqgrow"), ce = !1);
      }
      function Ce() {
        const e = $();
        if (!e) return null;
        const n = typeof getComputedStyle == "function" ? getComputedStyle(e) : null, r = n ? (parseFloat(n.paddingLeft) || 0) + (parseFloat(n.paddingRight) || 0) : 0, t = n ? (parseFloat(n.paddingTop) || 0) + (parseFloat(n.paddingBottom) || 0) : 0;
        return {
          el: e,
          width: Math.max(200, (e.clientWidth || 800) - r),
          height: Math.max(150, (e.clientHeight || 400) - t)
        };
      }
      function xe(e) {
        let n = e.halfW || 52, r = e.halfH || 14;
        return (e.type === "routing" || e.type === "alternate" || e.type === "split") && e.numsuboperations > 0 && (e.type === "alternate" || e.type === "split" ? r = 13 * (2 + e.numsuboperations) : r = 13 * 1.4), [n, r];
      }
      function at() {
        if (!I) return;
        const e = Ce();
        if (!e) return;
        let n = 1 / 0, r = -1 / 0, t = 1 / 0, i = -1 / 0;
        for (const A of o) {
          if (!ve[A.id]) continue;
          const [ae, ye] = xe(A);
          A.x - ae < n && (n = A.x - ae), A.x + ae > r && (r = A.x + ae), A.y - ye < t && (t = A.y - ye), A.y + ye > i && (i = A.y + ye);
        }
        if (!isFinite(n) || !isFinite(t)) return;
        t -= 50;
        const f = 40;
        let d = n - f, C = t - f, z = r - n + 2 * f, K = i - t + 2 * f;
        const oe = e.width / e.height;
        if (z / K < oe) {
          const A = K * oe;
          d -= (A - z) / 2, z = A;
        } else {
          const A = z / oe;
          C -= (A - K) / 2, K = A;
        }
        I.attr("width", e.width).attr("height", e.height).attr("viewBox", d + " " + C + " " + z + " " + K), e.el.scrollTop = 0, e.el.scrollLeft = 0;
      }
      function it() {
        if (!I) return;
        const e = Ce();
        e && (I.attr("width", e.width), at());
      }
      function st() {
        if (w && (clearTimeout(w), w = null), !!q) {
          try {
            q.disconnect();
          } catch {
          }
          q = null;
        }
      }
      function jt() {
        st();
        const e = $();
        !e || typeof ResizeObserver > "u" || (q = new ResizeObserver(() => {
          w && clearTimeout(w), w = setTimeout(() => {
            w = null, it();
          }, 120);
        }), q.observe(e));
      }
      function Oe(e, n) {
        const r = {}, t = [e];
        for (r[e] = !0; t.length; ) {
          const i = t.pop();
          for (const f of x) {
            const d = f.source.id, C = f.target.id;
            let z = -1;
            n ? C === i && (z = d) : d === i && (z = C), z >= 0 && !r[z] && (r[z] = !0, t.push(z));
          }
        }
        return r;
      }
      function lt(e) {
        const n = {};
        for (const r of o) r.level === e && (n[r.id] = !0);
        return n;
      }
      function ct(e, n) {
        let r = !0;
        for (; r; ) {
          r = !1;
          for (const t of o) {
            if (!e[t.id] || t.parent < 0) continue;
            const i = o[t.parent];
            if (!(!i || i.type !== "routing")) {
              e[i.id] || (e[i.id] = !0, r = !0);
              for (const f of o)
                if (f.parent === i.id) {
                  e[f.id] || (e[f.id] = !0, r = !0);
                  const d = Oe(f.id, n);
                  for (const C in d)
                    e[C] || (e[C] = !0, r = !0);
                }
            }
          }
        }
        return e;
      }
      function Ht(e, n) {
        let r = !0;
        for (; r; ) {
          r = !1;
          for (const t of o) {
            if (!e[t.id] || t.parent < 0) continue;
            const i = o[t.parent];
            if (!i || i.type !== "routing") continue;
            const f = Oe(t.id, !0);
            for (const d in f) {
              const C = o[parseInt(d)];
              C && C.type === "buffer" && !n[d] && !e[d] && (e[d] = !0, r = !0);
            }
          }
        }
        return e;
      }
      function Mt(e, n) {
        let r = !0;
        for (; r; ) {
          r = !1;
          for (const t of o) {
            if (!e[t.id] || !ze(t)) continue;
            const i = Oe(t.id, !0);
            for (const f in i)
              !n[f] && !e[f] && (e[f] = !0, r = !0);
          }
        }
        return e;
      }
      function ut(e, n) {
        for (const r of o) {
          if (r.type !== "resource" || n && n[r.id]) continue;
          let t = !0, i = !1;
          for (const f of x)
            if (f.type === "load" && f.target.id === r.id && (i = !0, !e[f.source.id])) {
              t = !1;
              break;
            }
          i && t && (e[r.id] = !0);
        }
        return e;
      }
      function ft(e, n) {
        let r = !0;
        for (; r; ) {
          r = !1;
          for (const t of o) {
            if (e[t.id] || n && n[t.id] || !ze(t)) continue;
            let i = !1, f = !0;
            for (const d of x) {
              if (d.type !== "flow") continue;
              let C = null;
              if (d.source.id === t.id && d.target.type === "buffer" ? C = d.target : d.target.id === t.id && d.source.type === "buffer" && (C = d.source), !!C && (i = !0, !e[C.id])) {
                f = !1;
                break;
              }
            }
            i && f && (e[t.id] = !0, r = !0);
          }
        }
        return e;
      }
      function pt(e, n) {
        for (const r of o) {
          if (r.type !== "buffer" || n[r.id]) continue;
          let t = !1, i = !0;
          for (const f of x)
            if (f.type === "flow" && f.target.id === r.id && ze(f.source) && (t = !0, !e[f.source.id])) {
              i = !1;
              break;
            }
          t && i && (e[r.id] = !0);
        }
        return e;
      }
      function dt() {
        for (const t of o) ve[t.id] = !0;
        const e = {};
        let n = null, r = null;
        for (const t in Z)
          Z[t] && (n === null || parseFloat(t) < n) && (n = parseFloat(t));
        for (const t in E)
          E[t] && (r === null || parseFloat(t) > r) && (r = parseFloat(t));
        if (n !== null) {
          let t = {};
          const i = lt(n);
          for (const f in i) e[f] = !0;
          for (const f in i) {
            const d = Oe(parseInt(f), !0);
            for (const C in d) i[C] || (t[C] = !0);
          }
          t = ct(t, !0), t = pt(t, e), t = ft(t, e), t = ut(t, e);
          for (const f in t) e[f] || (ve[f] = !1);
        }
        if (r !== null) {
          let t = {};
          const i = lt(r), f = {};
          for (const d in i) {
            e[d] = !0;
            const C = Oe(parseInt(d), !0);
            for (const z in C) f[z] = !0;
          }
          for (const d in i) {
            const C = Oe(parseInt(d), !1);
            for (const z in C) i[z] || (t[z] = !0);
          }
          t = ct(t, !1), t = Mt(t, f), t = Ht(
            t,
            f
          ), t = pt(t, e), t = ft(t, e), t = ut(t, e);
          for (const d in t) e[d] || (ve[d] = !1);
        }
        L && L.style("display", (t) => ve[t.id] ? null : "none"), me && me.style(
          "display",
          (t) => ve[t.source.id] && ve[t.target.id] ? null : "none"
        ), N && (N.style("display", (t) => {
          for (const i in Z)
            if (Z[i] && t.level > parseFloat(i)) return "none";
          for (const i in E)
            if (E[i] && t.level < parseFloat(i)) return "none";
          return null;
        }), N.selectAll("line.level-upstream-vertical").style("display", (t) => t.show_upstream && !Z[t.level] ? null : "none"), N.selectAll("line.level-downstream-vertical").style(
          "display",
          (t) => t.show_downstream && !E[t.level] ? null : "none"
        )), ht();
      }
      function At(e, n) {
        const r = n === "upstream" ? Z : E;
        if (r[e]) delete r[e];
        else {
          for (const t in r) r[t] && delete r[t];
          r[e] = !0;
        }
        dt();
      }
      function Ie(e, n) {
        h.event.stopPropagation(), At(e.level, n);
      }
      function Pt(e) {
        if (e.parent >= 0 && e.suboperindex >= 0) {
          const n = o[e.parent], r = n && n.halfW ? 2 * n.halfW : 105, t = n && n.numsuboperations > 0 ? n.numsuboperations : 1, i = 8, f = 4, d = (r - 2 * i) / t;
          e._subopW = d - 2 * f;
        }
        return "translate(" + e.x + " " + e.y + ")";
      }
      function zt(e) {
        const n = 2 * e.alpha / 10;
        L.attr("transform", (r) => {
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
                r.x = o[r.parent].x, r.y = o[r.parent].y + (r.suboperindex + o[r.parent].numsuboperations + 1) * 30 - 5;
              else {
                const t = o[r.parent], i = t && t.halfW ? 2 * t.halfW : 105, f = i / 2, d = 8;
                r.y = o[r.parent].y, r.x = o[r.parent].x - f + d + (r.suboperindex - 0.5) * (i - 2 * d) / o[r.parent].numsuboperations;
              }
            else
              r.x = J * (0.5 + S - r.level), r.type !== "buffer" && (r.y += (1e3 - r.y) * n);
          else r.parent < 0 && (r.type !== "resource" && (r.x = J * (0.5 + S - r.level)), r.y += (1e3 - r.y) * n);
          return Pt(r);
        }), Nt();
      }
      function Nt() {
        me && me.attr("d", function(e) {
          const n = e.source, r = e.target, t = (n.x + r.x) / 2;
          return `M${n.x},${n.y} C${t},${n.y} ${t},${r.y} ${r.x},${r.y}`;
        });
      }
      function ht() {
        if (!N) return;
        let e = 1 / 0;
        for (const r of o) {
          let t = r.y;
          r.type === "resource" ? t = r.y - (r.halfH || 14) : (r.type === "routing" || r.type === "alternate" || r.type === "split") && r.numsuboperations && (t = r.type === "routing" ? r.y - 40 : r.y - 13), t < e && (e = t);
        }
        isFinite(e) || (e = 60);
        const n = e - 40;
        N.attr("transform", (r) => "translate(" + r.x + " " + n + ")");
      }
      function mt(e) {
        const n = h, r = $();
        if (!n || !r) return;
        o = [], x = [], W = {}, F = {}, de = {}, he = {}, H = 0, S = 0;
        for (const a in Z) delete Z[a];
        for (const a in E) delete E[a];
        const t = e && e.rows || [];
        let i = -1;
        const f = {};
        for (const a of t) {
          const T = a.operation || a.item || a.id;
          if (!T || T in W && a.type !== "purchase") continue;
          const U = parseInt(a.realdepth) || 0;
          he[U] = !0, U < H && (H = U), U > S && (S = U);
          let je = -1;
          a.parentoper != null && a.parentoper in W && (je = W[a.parentoper]);
          let we = "operation";
          (a.alternate === "true" || a.alternate === !0) && (we = "operation_alternate"), ["alternate", "routing", "split"].includes(a.type) ? we = a.type : a.type === "purchase" ? we = "itemsupplier" : a.type === "distribution" && (we = a.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
          const Ze = a.numsuboperations != null ? Math.abs(parseInt(a.numsuboperations)) : 0;
          let X = -1;
          if (we === "itemsupplier" && Array.isArray(a.buffers)) {
            const P = a.buffers.map((Q) => Q[0]).sort().join("|");
            P && P in f && (X = f[P]);
          }
          if (X < 0)
            i += 1, X = o.push({
              id: i,
              level: U,
              name: T,
              operationNames: [T],
              item: a.item || T,
              tooltip: a.type === "purchase" ? [T.replace(" from ", ` from:
`) + " (" + (a.priority || 1) + ")"] : [T],
              weight: 1,
              type: we,
              parent: je,
              suboperindex: a.suboperation != null ? parseInt(a.suboperation) : 0,
              numsuboperations: Ze,
              halfW: 52,
              halfH: 13,
              y: 1e3 + i,
              charge: je > -1 ? 0 : -200
            }) - 1;
          else if (we === "itemsupplier") {
            const P = T.split(" from "), Q = (P.length > 1 ? P[1] : T) + " (" + (a.priority || 1) + ")", Fe = o[X];
            Fe.tooltip.indexOf(Q) < 0 && Fe.tooltip.push(Q), Fe.operationNames.indexOf(T) < 0 && Fe.operationNames.push(T);
          }
          if (W[T] = o[X].id, Array.isArray(a.blockedby))
            for (const P of a.blockedby)
              P && P[0] in W && x.push({
                source: o[W[P[0]]],
                target: o[X],
                type: "depends"
              });
          if (Array.isArray(a.blocking))
            for (const P of a.blocking)
              P && P[0] in W && x.push({
                source: o[X],
                target: o[W[P[0]]],
                type: "depends"
              });
          if (Array.isArray(a.resources))
            for (const P of a.resources) {
              const Q = P && P[0];
              Q && (Q in F || (i += 1, F[Q] = o.push({
                id: i,
                level: U,
                name: Q,
                weight: 1,
                type: "resource",
                parent: -1,
                suboperindex: 0,
                numsuboperations: 0,
                halfW: 34,
                halfH: 14,
                y: 900 + i,
                charge: -200
              }) - 1), x.push({ source: o[X], target: o[F[Q]], type: "load" }));
            }
          if (Array.isArray(a.buffers))
            for (const P of a.buffers) {
              const Q = P && P[0];
              if (!Q) continue;
              const Fe = P[1] > 0, yt = P[2] === "infinite", He = Fe ? U - 0.5 : U + 0.5;
              if (He < H && (H = He), He > S && (S = He), Q in de) {
                const et = o[de[Q]];
                et.level < He && (et.level = He), yt && (et.infinite = !0), Fe ? x.push({ source: o[X], target: o[de[Q]], type: "flow" }) : x.push({ source: o[de[Q]], target: o[X], type: "flow" });
              } else
                i += 1, de[Q] = o.push({
                  id: i,
                  level: He,
                  name: Q,
                  weight: 1,
                  type: "buffer",
                  infinite: yt,
                  parent: -1,
                  suboperindex: 0,
                  numsuboperations: 0,
                  halfW: 30,
                  halfH: 10,
                  y: 1050,
                  charge: -200
                }) - 1, Fe ? x.push({ source: o[X], target: o[de[Q]], type: "flow" }) : x.push({ source: o[de[Q]], target: o[X], type: "flow" });
            }
        }
        if (!o.length) return;
        let d = !0, C = 50;
        for (; d && C-- > 0; ) {
          d = !1;
          for (const a of x) {
            if (a.type !== "flow" && a.type !== "depends") continue;
            const T = a.source, U = a.target;
            if (a.type === "depends" && T.parent >= 0 && T.parent === U.parent) continue;
            let je = T.level;
            T.parent >= 0 && o[T.parent] && (je = Math.max(je, o[T.parent].level));
            let we = U.level;
            if (U.parent >= 0 && o[U.parent] && (we = Math.max(we, o[U.parent].level)), je > we) continue;
            const Ze = T.type === "buffer" || U.type === "buffer" ? 0.5 : 1, X = we + Ze;
            let P = T;
            T.parent >= 0 && o[T.parent] && (P = o[T.parent]), P.level < X && (P.level = X, X > S && (S = X), d = !0);
          }
        }
        const z = {};
        for (const a of o) z[a.level] = !0;
        const K = Object.keys(z).map(parseFloat).sort((a, T) => a - T), oe = {};
        for (let a = 0; a < K.length; a++) oe[K[a]] = a * 0.5;
        for (const a of o) a.level = oe[a.level];
        const A = {};
        for (const a in he) {
          const T = parseFloat(a);
          oe[T] !== void 0 && (A[oe[T]] = !0);
        }
        he = A, H = K.length > 0 ? 0 : H, S = K.length > 0 ? (K.length - 1) * 0.5 : S, r.innerHTML = "", Pe();
        const ae = Ce(), ye = ae ? ae.width : r.clientWidth || 800, De = 2e3;
        J = ye / (S - H + 1), J < 500 && (J = 500);
        for (const a of o) a.x = J * (0.5 + S - a.level);
        ne = n.layout.force().charge((a) => a.charge || -200).linkDistance(70).size([ye, De]).nodes(o).links(x).start(), I = n.select(r).append("svg").attr("width", ye).attr("height", De).attr("preserveAspectRatio", "xMinYMin meet"), D = I.append("g");
        const Ve = I.append("defs"), gt = (a, T) => {
          Ve.append("marker").attr("id", a).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", T);
        };
        gt("path-arrow", "#475569"), gt("path-arrow-load", "#94a3b8"), me = D.selectAll("path.graphlink").data(x).enter().append("path").attr("class", (a) => "graphlink " + a.type).attr("fill", "none").attr(
          "stroke",
          (a) => a.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
        ).attr("stroke-width", (a) => a.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (a) => a.type === "load" ? "5,4" : null).attr(
          "marker-end",
          (a) => a.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
        ), L = D.selectAll("g.path-node").data(o).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(a) {
          n.event && n.event.defaultPrevented || (window.location.href = `${l}/detail/input/${$e(a)}/${window.admin_escape(a.name)}/`);
        }).on("mouseover", function(a) {
          Y(a);
        }).on("mousemove", function() {
          Je();
        }).on("mouseout", function() {
          const a = h.event;
          a && a.relatedTarget && this.contains(a.relatedTarget) || Ne();
        }).call(ne.drag), L.filter((a) => a.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (a) => qe(a.type)), L.filter((a) => a.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (a) => qe(a.type)), L.filter((a) => a.type !== "resource" && a.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (a) => qe(a.type)), L.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text((a) => a.name && a.name.length > 16 ? a.name.slice(0, 15) + "…" : a.name), ne.on("tick", zt), Bt(), ge = n.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
          k = {
            translate: [n.event.translate[0], n.event.translate[1]],
            scale: n.event.scale
          };
          const a = "translate(" + k.translate + ") scale(" + k.scale + ")";
          D.attr("transform", a), s && s.attr("transform", a);
        }), I.call(ge).on("dblclick.zoom", null), dt(), be(), jt(), at();
      }
      function Bt(e) {
        const n = [];
        for (const t in he) n.push(parseFloat(t));
        n.sort((t, i) => t - i);
        const r = [];
        for (let t = 0; t < n.length; t++)
          r.push({
            level: n[t],
            x: J * (0.5 + S - n[t]),
            y: 900,
            show_upstream: t < n.length - 1,
            show_downstream: t > 0
          });
        s = I.append("svg:g"), N = s.selectAll("g.level-control").data(r).enter().append("svg:g").attr("class", "level-control").attr("transform", (t) => "translate(" + t.x + " " + t.y + ")"), N.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (t) => t.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (t) => Ie(t, "upstream")).append("svg:title").text(R("Collapse/expand upstream")), N.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-horizontal").attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (t) => t.show_upstream ? null : "none").on("click", (t) => Ie(t, "upstream")), N.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-vertical").attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (t) => t.show_upstream ? null : "none").on("click", (t) => Ie(t, "upstream")), N.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (t) => t.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (t) => Ie(t, "downstream")).append("svg:title").text(R("Collapse/expand downstream")), N.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-horizontal").attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (t) => t.show_downstream ? null : "none").on("click", (t) => Ie(t, "downstream")), N.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-vertical").attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (t) => t.show_downstream ? null : "none").on("click", (t) => Ie(t, "downstream")), ht();
      }
      return {
        id: "path",
        globals: { reslistfmt: Se },
        mount(e, n) {
          if (e && (V = e), n)
            try {
              mt(n);
            } catch (r) {
              console.error("Failed to draw the supply path graph", r);
            }
        },
        update(e) {
          if (e)
            try {
              mt(e);
            } catch (n) {
              console.error("Failed to draw the supply path graph", n);
            }
        },
        resize: it,
        destroy(e = null) {
          if (te(), st(), b && (clearTimeout(b), b = null), B = null, Ne(), Le(), ne && ne.stop(), I)
            try {
              I.remove();
            } catch {
            }
          try {
            Tt(e || V);
          } catch {
          }
          L = null, me = null, N = null, s = null, I = null, D = null, k = { translate: [0, 0], scale: 1 }, (!e || e === V) && (V = null);
        }
      };
    }
    Ue(St, m);
    const { meta: g, loading: p, error: y, isNotFound: j, reload: O, origin: _, search: c } = Et(["path"]);
    return (l, R) => (pe(), We("div", null, [
      G(p) ? (pe(), We("div", ar, [...R[1] || (R[1] = [
        ke("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : G(j) ? (pe(), Ae(G(Qt), { key: 1 })) : G(y) ? (pe(), We("div", ir, [
        Rt(Ye(G(Ke)("Failed to load this report.")) + " ", 1),
        ke("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: R[0] || (R[0] = Ft((...h) => G(O) && G(O)(...h), ["prevent"]))
        }, Ye(G(Ke)("Retry")), 1)
      ])) : G(g) ? (pe(), Ae(er, {
        key: 3,
        meta: G(g),
        origin: G(_),
        search: G(c)
      }, null, 8, ["meta", "origin", "search"])) : qt("", !0)
    ]));
  }
};
function bt(u) {
  return u ? String(u).replace(/_/g, "_5F").replace(/:/g, "_3A").replace(/\//g, "_2F").replace(/#/g, "_23").replace(/\?/g, "_3F").replace(/;/g, "_3B").replace(/@/g, "_40").replace(/&/g, "_26").replace(/=/g, "_3D").replace(/\+/g, "_2B").replace(/\$/g, "_24").replace(/,/g, "_2C").replace(/"/g, "_22").replace(/</g, "_3C").replace(/>/g, "_3E").replace(/%/g, "_25").replace(/\\/g, "_5C").replace(/\t/g, "%09") : "";
}
function vt(u) {
  return String(u ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
const lr = {
  __name: "ProblemReportView",
  setup(u) {
    function m({ prefix: g = "" } = {}) {
      function p(y, j, O) {
        let _;
        if (O.entity === "material") _ = "input/buffer";
        else if (O.entity === "capacity") _ = "input/resource";
        else if (O.entity === "forecast") {
          const c = O.owner.substring(0, O.owner.lastIndexOf(" - "));
          return vt(y) + '<a href="' + g + "/detail/forecast/forecast/" + bt(c) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
        } else O.entity === "demand" ? _ = "input/demand" : _ = "input/operation";
        return vt(y) + '<a href="' + g + "/detail/" + _ + "/" + bt(y) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
      }
      return { globals: { probfmt: p } };
    }
    return Ue(Dt, m), (g, p) => (pe(), Ae(G(nt), null, {
      save_undo_buttons: re((y) => [
        ie(g.$slots, "save_undo_buttons", se(le(y)))
      ]),
      toolicons: re((y) => [
        ie(g.$slots, "toolicons", se(le(y)))
      ]),
      "toolicons-extra": re((y) => [
        ie(g.$slots, "toolicons-extra", se(le(y)))
      ]),
      after_table: re((y) => [
        ie(g.$slots, "after_table", se(le(y)))
      ]),
      _: 3
    }));
  }
}, cr = {
  key: 0,
  class: "text-center mt-5"
}, ur = {
  key: 1,
  class: "alert alert-warning m-3",
  role: "alert"
}, fr = "freppledb.forecast.planning", pr = "/static/forecast/main.js", dr = "/static/forecast/main.css", _t = {
  __name: "ForecastEditorView",
  setup(u) {
    const m = Jt(), g = Vt(), p = Ee(null), y = Ee(!1), j = Ee(null);
    let O = !1;
    function _(h) {
      return new Promise((o, x) => {
        if (document.querySelector(`script[data-forecast-editor="${h}"]`)) {
          o();
          return;
        }
        const F = document.createElement("script");
        F.type = "module", F.src = h, F.dataset.forecastEditor = h, F.onload = () => o(), F.onerror = () => x(new Error(`failed to load ${h}`)), document.head.appendChild(F);
      });
    }
    function c(h) {
      if (document.querySelector(`link[data-forecast-editor="${h}"]`)) return;
      const o = document.createElement("link");
      o.rel = "stylesheet", o.href = h, o.dataset.forecastEditor = h, document.head.appendChild(o);
    }
    function l(h, o) {
      window.measures = h.measures || {}, window.bucketsperyear = h.bucketsperyear || [], window.currentbucket = h.currentbucket || "", window.currentdate = h.currentdate || "", window.language = g.language, window.service_token = h.token || "", window.service_url = h.proxied ? `/svc/${g.database}/` : `${location.protocol}//${h.port}/`, Kt({ preferences: o, favorites: o.favorites || {} });
    }
    async function R() {
      y.value = !0, j.value = null;
      try {
        c(dr);
        const [h, o] = await Promise.all([
          Gt(`${m.path}?format=json`, g),
          Yt(g, fr),
          _(pr)
        ]);
        l(h, o), h.title && g.pushCrumb(h.title, m.fullPath), await wt("forecast:mount-request", "forecast:mounted", {
          target: p.value
        }), O = !0;
      } catch (h) {
        j.value = h, O = !1;
      } finally {
        y.value = !1;
      }
    }
    return kt(R), $t(() => {
      O && (O = !1, wt("forecast:unmount-request", "forecast:unmounted", {}, 2e3).catch(() => {
      }));
    }), (h, o) => (pe(), We("div", null, [
      y.value ? (pe(), We("div", cr, [...o[0] || (o[0] = [
        ke("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : j.value ? (pe(), We("div", ur, [
        Rt(Ye(G(Ke)("The forecast editor could not be loaded.")) + " ", 1),
        ke("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: Ft(R, ["prevent"])
        }, Ye(G(Ke)("Retry")), 1)
      ])) : qt("", !0),
      It(ke("div", {
        ref_key: "host",
        ref: p
      }, null, 512), [
        [Wt, !j.value]
      ])
    ]));
  }
}, Me = (u) => u && u.charAt(0).toUpperCase() + u.slice(1), Ge = (u, m) => window.grid.formatNumber(u, m), fe = (u) => window.admin_escape(u);
function hr(u = "table") {
  return { mountRoot: null, currentMode: u || "table" };
}
function mr(u, m, g, p) {
  u.mountRoot = m || null, g && p(g, m);
}
function gr(u, m, g) {
  m && g(m, u.mountRoot);
}
function yr(u, m) {
  try {
    Tt(m || u.mountRoot);
  } catch {
  }
  u.mountRoot = null;
}
function wr(u, m) {
  u.currentMode = m || "table";
}
const br = {
  __name: "ForecastPivotView",
  setup(u) {
    function m({
      prefix: g = "",
      t: p = (l) => l,
      store: y = null,
      extra: j = {},
      mode: O = "table",
      d3: _ = null,
      graph: c = null
    } = {}) {
      let l = [];
      const R = hr(O);
      let h = [], o = [], x = ["", ""];
      const W = j && j.proxied ? `/svc/${y && y.database || "default"}/` : `${location.protocol}//${j.port}/`, F = j.token || "";
      function de(s, k, q) {
        h = s || [], o = k || [], l = q || [];
        try {
          x = j.currency ? JSON.parse(j.currency) : ["", ""];
        } catch {
          x = ["", ""];
        }
        window.currency = x;
      }
      function he() {
        const s = window.jQuery, k = window.event;
        if (!k || !k.target) return;
        const q = s(k.target).offset().left, w = s("#grid_frozen").offset().left + s("#grid_frozen").width(), b = s("#gbox_grid").offset().left + s("#gbox_grid").width();
        if (q < w || q + s(k.target).width() > b) {
          const B = s(".ui-jqgrid-bdiv");
          B.scrollLeft(B.scrollLeft() + q - w - 3);
        }
      }
      function H() {
        const s = window.jQuery, k = [];
        return s(".dirty-cell").each(function() {
          const q = window.jQuery.jgrid.getCellIndex(s(this).closest("td,th")), w = s(this).closest("tr").attr("id"), b = s("#grid").jqGrid("getRowData", w), B = s("#grid").jqGrid("getGridParam", "colModel")[q], ce = s(this).attr("data-measure"), Z = s(this).attr("tabindex");
          k.push({
            id: w,
            item: b.item,
            location: b.location,
            customer: b.customer,
            startdate: B.startdate,
            enddate: B.enddate,
            [ce]: s(this).val() ? s(this).val() : h[o[Z]].defaultvalue
          });
        }), k;
      }
      function S(s) {
        const k = window.jQuery;
        k(s.target).addClass("dirty-cell"), window.upload.select();
      }
      function J(s, k) {
        const q = window.jQuery;
        q.ajax({
          url: W + "forecast/detail/",
          data: JSON.stringify(s),
          type: "POST",
          headers: { Authorization: "Bearer " + F },
          contentType: "application/json",
          success: function() {
            window.upload.undo(), q("#save i").addClass("hidden"), q(".ng-dirty").removeClass("ng-dirty"), typeof k < "u" && k();
          },
          error: window.ajaxerror
        });
      }
      function I(s, k, q) {
        let w = "";
        for (const b in o) {
          const B = h[o[b]];
          if (s[0] == 1 && B.mode_past == "edit" || s[1] == 1 && B.mode_future == "edit")
            w += '<input type="number" class="w-100 smallpadding" data-measure="' + B.key + '" value="' + (s[o[b]] === null ? "" : s[o[b]]) + '" tabindex="' + b + '" oninput="onChange(event)" onclick="$(this).select();" onfocus="assureVisible()"/><br>';
          else if (s[0] == 1 && B.mode_past == "view" || s[1] == 1 && B.mode_future == "view") {
            const ce = B.key.includes("backlog") && s[o[b]] !== null && s[o[b]] > 0;
            switch (ce && (w += "<span class='red'>"), B.formatter == "currency" ? w += x[0] + Ge(s[o[b]], 2) + x[1] : w += Ge(s[o[b]]), ce && (w += "</span>"), B.key) {
              case "orderstotal":
              case "orderstotalvalue":
                s[o[b]] != 0 && (w += `<a href="${g}/forecast/demand/?noautofilter&item__name__ico=` + fe(q.item) + "&location__name__ico=" + fe(q.location) + "&customer__name__ico=" + fe(q.customer) + "&o=5a&due__gte=" + k.colModel.startdate + "&due__lt=" + k.colModel.enddate + '">&nbsp;<span class="fa fa-caret-right"></span></a>'), s[2] && (w += '&nbsp;<span class="fa fa-warning text-danger" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="' + p("Demand outlier") + '"></span>');
                break;
              case "ordersopen":
              case "ordersopenvalue":
                s[o[b]] != 0 && (w += `<a href="${g}/forecast/demand/?noautofilter&item__name__ico=` + fe(q.item) + "&location__name__ico=" + fe(q.location) + "&customer__name__ico=" + fe(q.customer) + "&o=5a&due__gte=" + k.colModel.startdate + "&due__lt=" + k.colModel.enddate + '&status=open" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
                break;
              case "ordersplanned":
              case "ordersplannedvalue":
                s[1] === 1 && s[o[b]] != 0 && (w += `<a href="${g}/data/input/deliveryorder/?noautofilter&item=` + fe(q.item) + "&location=" + fe(q.location) + "&cust=" + fe(q.customer) + "&o=5a&enddate__gte=" + k.colModel.startdate + "&enddate__lt=" + k.colModel.enddate + '&orders=True" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
                break;
              case "forecastplanned":
              case "forecastplannedvalue":
                s[1] === 1 && s[o[b]] != 0 && q.hasForecastRecord == "True" && (w += `<a href="${g}/demandpegging/forecast/` + fe(q.forecast) + "/?noautofilter&startdate=" + k.colModel.startdate + "&enddate=" + k.colModel.enddate + '" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
                break;
            }
            B.editable && (w += '<input type="number" style="width: 0; padding-left: 0 !important; padding-right: 0 !important;" class="invisible border-start-0 border-end-0 smallpadding"/>'), w += "<br>";
          } else
            B.editable ? w += '<input type="number" style="width: 0" class="invisible smallpadding"></input><br>' : w += '<span class="invisible">-</span><br>';
        }
        return w;
      }
      function D(s, k = null) {
        k && (R.mountRoot = k);
        const q = k || R.mountRoot, w = _;
        if (!w) return;
        const b = c, B = window.jQuery;
        B("#curerror").html("");
        const ce = tr(q), Z = !!ce, E = Z ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, ve = Z ? rr(ce, "#graph", "#graph") : { width: nr(q, "#grid_graph"), height: 80 }, V = ve.width - E.left - E.right, Pe = ve.height - E.top - E.bottom, $ = {};
        for (const _e of o) $[h[_e].key] = 0;
        const ze = [];
        let qe = 0;
        for (const _e in l)
          ze.push(l[_e].name), qe = Math.max(l[_e].name.length, qe);
        const Se = w.scale.ordinal().domain(ze).rangeRoundBands([0, V], 0), $e = Se.rangeBand();
        R.currentMode === "graph" && b && b.header && b.header(E.left, Se);
        const ee = w.scale.linear().rangeRound([Pe, 0]);
        or({ hostEl: q, singleEl: ce, single: Z }).forEach((_e, Te) => {
          B(_e).html("");
          const Re = w.select(_e).append("svg").attr("class", "graphcell").attr("width", V + E.left + E.right).attr("height", Pe + E.top + E.bottom).append("g").attr("transform", "translate(" + E.left + "," + E.top + ")");
          let Y = 0;
          const Je = 0, Ne = [];
          for (const v in l) {
            const ue = s.rows[Te][l[v].name], M = { forecast: s.rows[Te].forecast, bucket: v };
            for (const be in h) M[h[be].key] = ue[be];
            Ne.push(M), M.forecastoverride > Y && ("forecastoverride" in $ || "forecastoverridevalue" in $) && (Y = M.forecastoverride), M.forecasttotal > Y && ("forecasttotal" in $ || "forecasttotalvalue" in $) && (Y = M.forecasttotal), M.orderstotal > Y && ("orderstotal" in $ || "orderstotalvalue" in $) && (Y = M.orderstotal), M.ordersplanned + M.forecastplanned > Y && ("ordersplanned" in $ || "ordersplannedvalue" in $) && ("forecastplanned" in $ || "forecastplannedvalue" in $) ? Y = M.ordersplanned + M.forecastplanned : M.ordersplanned > Y && ("ordersplanned" in $ || "ordersplannedvalue" in $) ? Y = M.ordersplanned : M.forecastplanned > Y && ("forecastplanned" in $ || "forecastplannedvalue" in $) && (Y = M.forecastplanned), M.backlog > Y && ("backlog" in $ || "backlogvalue" in $) && (Y = M.backlog);
          }
          ee.domain([Je, Y]);
          const Qe = ee(0);
          Re.selectAll("g").data(Ne).enter().append("g").attr("transform", (v) => "translate(" + Se(l[v.bucket].name) + ",0)").each(function(v) {
            const ue = w.select(this);
            v.ordersopen > 0 && ("ordersopen" in $ || "ordersopenvalue" in $) && ue.append("rect").attr("width", $e / 2).attr("height", Qe - ee(v.ordersopen)).attr("x", $e / 2).attr("y", ee(v.ordersopen)).style("fill", "var(--frepple-color-orders-open, #2B95EC)"), v.ordersplanned > 0 && ("ordersplanned" in $ || "ordersplannedvalue" in $) && ue.append("rect").attr("width", $e / 2).attr("y", ee(v.ordersplanned)).attr("height", Qe - ee(v.ordersplanned)).style("fill", "var(--frepple-color-orders-planned, #7B5E08)"), v.forecastplanned > 0 && ("forecastplanned" in $ || "forecastplannedvalue" in $) && ue.append("rect").attr("width", $e / 2).attr("y", ee(v.forecastplanned + v.ordersplanned)).attr("height", ee(v.ordersplanned) - ee(v.forecastplanned + v.ordersplanned)).style("fill", "var(--frepple-color-forecast-planned, #F6BD0F)"), ue.append("rect").attr("height", Pe).attr("width", $e).attr("fill-opacity", 0).on("click", function() {
              w.event.defaultPrevented || v.orderstotal === 0 || (w.select("#tooltip").style("display", "none"), window.location = `${g}/forecast/demand/?noautofilter&item__name__ico=` + fe(s.rows[Te].item) + "&location__name__ico=" + fe(s.rows[Te].location) + "&customer__name__ico=" + fe(s.rows[Te].customer) + "&o=5a&due__gte=" + l[v.bucket].startdate + "&o=5a&due__lt=" + l[v.bucket].enddate, w.event.stopPropagation());
            }).on("mouseenter", function() {
              let M = '<div style="text-align:center; font-weight:bold">' + l[v.bucket].name + "</div><table>";
              for (const be of o) {
                const te = h[be];
                (v.future == 1 && te.mode_future != "hide" || v.past == 1 && te.mode_past != "hide") && (te.formatter == "currency" ? M += "<tr><td>" + te.name + '</td><td style="text-align:right">' + x[0] + Ge(v[te.key], 2) + x[1] + "</td></tr>" : M += "<tr><td>" + te.name + '</td><td style="text-align:right">' + Ge(v[te.key]) + "</td></tr>");
              }
              M += "</table>", b && b.showTooltip(M);
            }).on("mouseleave", () => b && b.hideTooltip()).on("mousemove", () => b && b.moveTooltip());
          });
          const Be = (v, ue, M) => {
            const be = w.svg.line().x((te) => Se(l[te.bucket].name) + $e / 2).y((te) => ee(ue(te)));
            Re.append("svg:path").attr("class", "graphline").attr("stroke", M).attr("d", be(Ne));
          };
          ("orderstotal" in $ || "orderstotalvalue" in $) && Be("orderstotal", (v) => v.orderstotal, "var(--frepple-color-orders-total, #8BBA00)"), ("forecasttotal" in $ || "forecasttotalvalue" in $ || "forecastoverride" in $ || "forecastoverridevalue" in $) && (Be(
            "forecasttotal",
            (v) => v.future == 1 ? v.forecasttotal : 0,
            "var(--frepple-color-forecast, #FF0000)"
          ), Be(
            "forecasttotal",
            (v) => v.future != 1 ? v.forecasttotal : 0,
            "var(--frepple-color-forecast-past, #FF7B00)"
          )), ("backlog" in $ || "backlogvalue" in $) && Be("backlog", (v) => v.backlog, "#090808");
          const Le = w.svg.axis().scale(ee).orient("left").tickFormat(w.format("s"));
          if (!Z && b && b.miniAxis)
            Re.append("g").attr("class", "miniaxis").call(b.miniAxis.bind(Le));
          else {
            Re.append("g").attr("class", "y axis").call(Le);
            const v = Math.ceil(l.length / V * qe * 10) || 1, ue = [];
            for (const xe in l) xe % v === 0 && ue.push(l[xe].name);
            const M = w.svg.axis().scale(Se).tickValues(ue).orient("bottom");
            Re.append("g").attr("class", "x axis").attr("transform", "translate(0," + Pe + ")").call(M);
            const be = Re.append("g"), te = [
              [Me(p("open orders")), "var(--frepple-color-orders-open, #2B95EC)", "ordersopen"],
              [Me(p("total orders")), "var(--frepple-color-orders-total, #8BBA00)", "orderstotal"],
              [Me(p("forecast total")), "var(--frepple-color-forecast, #FF0000)", "forecasttotal"],
              [
                Me(p("planned orders")),
                "var(--frepple-color-orders-planned, #7B5E08)",
                "ordersplanned"
              ],
              [
                Me(p("planned net forecast")),
                "var(--frepple-color-forecast-planned, #F6BD0F)",
                "forecastplanned"
              ],
              [Me(p("past forecast")), "var(--frepple-color-forecast-past, #FF7B00)", "forecasttotal"],
              [Me(p("backlog")), "var(--frepple-color-backlog, #090808)", "backlog"]
            ];
            let Ce = 0;
            for (const xe of te)
              !(xe[2] in $) && !(xe[2] + "value" in $) || (be.append("rect").attr("x", V + 82).attr("width", 18).attr("height", 18).style("fill", xe[1]).attr("transform", "translate(0," + (Ce * 20 + 10) + ")"), be.append("text").attr("x", V + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(xe[0]).attr("transform", "translate(0," + (Ce * 20 + 10) + ")"), Ce += 1);
          }
        });
      }
      function L(s, k) {
        mr(R, s, k, D);
      }
      function me(s) {
        gr(R, s, D);
      }
      function N(s) {
        yr(R, s);
      }
      function ne(s) {
        wr(R, s);
      }
      function ge() {
        if (typeof window > "u" || !window.jQuery) return null;
        const s = window.jQuery(window).height();
        return {
          width: window.jQuery(window).width() - 55,
          height: s > 800 || s < 580 ? 280 : s - 520
        };
      }
      return {
        init: de,
        setMode: ne,
        crosses: I,
        mount: L,
        update: me,
        destroy: N,
        singleSize: ge,
        installGlobals() {
          window.assureVisible = he, window.getDirtyData = H, window.onChange = S, window.saveData = J;
        }
      };
    }
    return Ue(Ut, m), (g, p) => (pe(), Ae(G(Xt), null, {
      toolicons: re((y) => [
        ie(g.$slots, "toolicons", se(le(y)))
      ]),
      "toolicons-extra": re((y) => [
        ie(g.$slots, "toolicons-extra", se(le(y)))
      ]),
      _: 3
    }));
  }
};
function vr({ prefix: u = "", t: m = (g) => g } = {}) {
  function g(_) {
    let c = parseInt(_.color);
    if (_.inventory_item || _.leadtime) {
      if (!isNaN(c))
        return c >= 100 && c < 999999 ? "#008000" : c === 0 ? "#f00" : c === 999999 ? "white" : (c = Math.round(c / 100 * 255), "rgb(255," + c + ",0)");
    } else {
      const l = Math.round(parseInt(_.delay) / 8640) / 10;
      if (parseInt(_.criticality) === 999) return "#f00";
      if (l < 0 || l === 0) return "#008000";
      if (l > 0)
        return c > 100 || c < 0 ? "#f00" : "rgb(255," + Math.round(c / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function p(_) {
    return typeof _ == "string" || _ instanceof String ? _.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : _;
  }
  function y(_, c, l) {
    const R = window.gantt, h = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, o = window.jQuery("#jqgh_grid_operationplans").width() || 1, x = o / 1e4, W = 1e4 / o * 0.5, F = [], de = (l.operationplans || []).slice().sort((H, S) => {
      const J = Number(H.start_ts ?? H.startdate ?? H.x ?? 0), I = Number(S.start_ts ?? S.startdate ?? S.x ?? 0);
      if (J !== I) return J - I;
      const D = Number(H.end_ts ?? H.enddate ?? (H.x ?? 0) + (H.w ?? 0)), L = Number(S.end_ts ?? S.enddate ?? (S.x ?? 0) + (S.w ?? 0));
      if (D !== L) return D - L;
      const me = Number(H.x) || 0, N = Number(S.x) || 0;
      if (me !== N) return me - N;
      const ne = Number(H.w) || 0, ge = Number(S.w) || 0;
      return ne !== ge ? ne - ge : String(H.reference || "").localeCompare(String(S.reference || ""));
    }), he = [];
    for (const H of de) {
      const S = Number(H.x) || 0, J = Math.max(Number(H.w) || 0, 1), I = S + J;
      let D = 0;
      for (; D < F.length; ++D)
        if (S >= F[D] - W) {
          F[D] = I;
          break;
        }
      D >= F.length && F.push(I);
      const L = h[H.type] || "";
      let N = `<a href="${L ? `${u}/data/input/${L}/?reference=${encodeURIComponent(String(H.reference || ""))}` : "#"}"><rect class="opplan" x="${S}" y="${-D * R.rowsize}" fill="${g(H)}" width="${J}" height="${R.rowsize - 3}"`;
      H.status === "proposed" && (N += ' fill-opacity="0.5"');
      for (const [ne, ge] of Object.entries(H))
        ge != null && (ne === "w" || ne === "x" || (N += ` data-${ne}="${p(String(ge))}"`));
      N += "/></a>", he.push(N);
    }
    return he.push(
      `<line x1="${l.due}" y1="${R.rowsize}" x2="${l.due}" y2="-${F.length * R.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), he.push(
      `<line x1="${l.current}" y1="${R.rowsize}" x2="${l.current}" y2="-${F.length * R.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${R.rowsize * F.length + 3}px"><g class="transformer" transform="scale(${x},1) translate(0, ${(F.length - 1) * R.rowsize + 3})" title="${F.length}">` + he.join(`
`) + "</g></svg>";
  }
  function j(_) {
    if (_ === void 0 || _ === "") return "";
    let c = "";
    for (const l in _)
      c += _[l] + `<a href="${u}/detail/input/resource/` + window.admin_escape(_[l]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return c;
  }
  function O() {
    const _ = this, c = (F) => window.jQuery(_).attr("data-" + F), l = window.gettext || ((F) => F);
    let R = "", h = Math.round(parseFloat(parseInt(c("delay"))) / 8640) / 10;
    h < 0.1 ? h = "" + -h + " days early" : h > 0.1 ? h = "" + h + " days late" : h = "on time", c("description") && (R += l("description") + ": " + c("description") + "<br>"), c("batch") && (R += l("batch") + ": " + c("batch") + "<br>");
    const o = c("type"), x = (F) => window.grid ? window.grid.formatNumber(F) : F, W = (F) => l(F) + "<br>" + (c("operation") ? c("operation") + "<br>" : "") + l("reference") + ": " + c("reference") + "<br>" + R + l("start") + ": " + c("startdate") + "<br>" + l("end") + ": " + c("enddate") + "<br>" + l("quantity") + ": " + x(parseFloat(c("quantity"))) + "<br>" + (c("required_quantity") != null ? l("required quantity") + ": " + x(parseFloat(c("required_quantity"))) + "<br>" : "") + l("criticality") + ": " + c("criticality") + "<br>" + l("delay") + ": " + h + "<br>" + l("status") + ": " + l(c("status")) + "<br>";
    return o === "MO" ? W("manufacturing order") : o === "WO" ? W("work order") : o === "PO" ? W("purchase order").replace(
      "<br>",
      " " + c("item") + " @ " + c("location") + "<br>" + (c("supplier") ? l("supplier") + ": " + c("supplier") + "<br>" : "")
    ) : o === "DO" ? W("distribution order").replace(
      "<br>",
      " " + c("item") + " @ " + c("location") + "<br>" + (c("origin") ? l("origin") + ": " + c("origin") + "<br>" : "")
    ) : o === "STCK" ? l("inventory") + "<br>" + c("item") + " @ " + c("location") + "<br>" + l("quantity") + ": " + x(parseFloat(c("quantity"))) + "<br>" : o === "DLVR" ? l("customer delivery") + "<br>" + R + c("item") + " @ " + c("location") + "<br>" + l("demand") + ": " + c("demand") + "<br>" + l("start") + ": " + c("startdate") + "<br>" + l("end") + ": " + c("enddate") + "<br>" + l("quantity") + ": " + x(parseFloat(c("quantity"))) + "<br>" + l("criticality") + ": " + c("criticality") + "<br>" + l("delay") + ": " + h + "<br>" + l("status") + ": " + l(c("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: {
      ganttcell: y,
      reslistfmt: j,
      buildcolor: g,
      escapeAttribute: p,
      buildtooltip: O
    },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(_) {
      if (window.jQuery("#curerror").html(""), _.rows && _.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(m("This demand has not been planned"))
        );
        return;
      }
      window.jQuery("#grid").jqGrid("gridResize", { shrinkToFit: !1 }), window.jQuery("svg rect").each(function() {
        window.bootstrap.Tooltip.getOrCreateInstance(this, {
          title: O,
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
const _r = {
  __name: "ForecastPeggingView",
  setup(u) {
    return Ue(St, vr), (m, g) => (pe(), Ae(G(nt), null, {
      save_undo_buttons: re((p) => [
        ie(m.$slots, "save_undo_buttons", se(le(p)))
      ]),
      toolicons: re((p) => [
        ie(m.$slots, "toolicons", se(le(p)))
      ]),
      "toolicons-extra": re((p) => [
        ie(m.$slots, "toolicons-extra", se(le(p)))
      ]),
      after_table: re((p) => [
        ie(m.$slots, "after_table", se(le(p)))
      ]),
      _: 3
    }));
  }
}, xr = {
  __name: "ForecastGridReportView",
  setup(u) {
    return (m, g) => (pe(), Ae(G(nt), null, {
      save_undo_buttons: re((p) => [
        ie(m.$slots, "save_undo_buttons", se(le(p)))
      ]),
      toolicons: re((p) => [
        ie(m.$slots, "toolicons", se(le(p)))
      ]),
      "toolicons-extra": re((p) => [
        ie(m.$slots, "toolicons-extra", se(le(p)))
      ]),
      after_table: re((p) => [
        ie(m.$slots, "after_table", se(le(p)))
      ]),
      _: 3
    }));
  }
}, Ct = (u) => (m, g, p) => ({
  path: m,
  name: g,
  component: u,
  meta: { app: "forecast", reportKey: p }
}), xt = Ct(br), rt = Ct(xr), kr = [
  // The forecast report. ForecastPivotView imports the D3 pivot renderer.
  xt("/forecast/", "forecast-overview", "freppledb.forecast.views.OverviewReport"),
  xt(
    "/forecast/:name(.+)/",
    "forecast-overview-detail",
    "freppledb.forecast.views.OverviewReport"
  ),
  // The forecast editor. These are static routes, so they win over the
  // forecast report route above (exactly like the url patterns of
  // freppledb/forecast/urls.py, where forecast/editor/ comes first).
  {
    path: "/forecast/editor/",
    name: "forecast-editor",
    component: _t,
    meta: { app: "forecast" }
  },
  {
    path: "/forecast/editor/:item(.+)/",
    name: "forecast-editor-item",
    component: _t,
    meta: { app: "forecast" }
  },
  // Forecast master data and the demand forecast.
  rt("/data/forecast/forecast/", "forecast-list", "freppledb.forecast.views.ForecastList"),
  rt("/data/forecast/measure/", "forecast-measure-list", "freppledb.forecast.views.MeasureList"),
  rt("/forecast/demand/", "forecast-demand-list", "freppledb.forecast.views.OrderReport"),
  // The forecast constraint report inherits output's constraint rows.
  // Output's ProblemReportView installs the probfmt globals it needs.
  {
    path: "/constraintforecast/:name(.+)/",
    name: "forecast-constraint",
    component: lr,
    meta: { app: "forecast", reportKey: "freppledb.forecast.views.ConstraintReport" }
  },
  // The pegging tree of a forecast.
  {
    path: "/demandpegging/forecast/:name(.+)/",
    name: "forecast-demandpegging",
    component: _r,
    meta: { app: "forecast", reportKey: "freppledb.forecast.views.PeggingReport" }
  },
  // The supply path of a forecast. Owned by the input app, which owns the
  // tree renderer; the forecast app reuses the view for its supply path.
  {
    path: "/supplypath/forecast/:name(.+)/",
    name: "forecast-supplypath",
    component: sr,
    meta: { app: "forecast", reportKey: "freppledb.forecast.views.UpstreamForecastPath" }
  }
], $r = "/spa/api/forecast/context/", Sr = { app: "forecast", routes: kr, contextPath: $r };
export {
  $r as contextPath,
  Sr as default,
  kr as routes
};
