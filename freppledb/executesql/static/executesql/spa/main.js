import { ref as n, computed as H, onMounted as J, watch as O, onBeforeUnmount as U, openBlock as l, createElementBlock as o, Fragment as w, createVNode as G, unref as c, createElementVNode as t, toDisplayString as d, withDirectives as I, normalizeStyle as K, vModelText as Q, normalizeClass as $, createCommentVNode as V, renderList as S } from "vue";
import { useSpaStore as j, TitleRow as W, t as y, capfirst as B, apiGet as X, apiPost as M } from "@spa";
const Z = { class: "row mb-3 form-group" }, ee = { class: "col" }, te = ["disabled"], ne = ["disabled"], le = { class: "row formgroup" }, oe = { class: "col" }, se = {
  class: "row mb-3",
  style: { "text-align": "center" }
}, ae = { class: "col" }, re = { class: "row mb-3 form-group" }, ie = { class: "col" }, ue = {
  key: 1,
  style: { "padding-right": "10px", width: "100%", "overflow-x": "auto" }
}, ce = {
  class: "table table-striped",
  style: { "background-color": "white" }
}, de = {
  __name: "ExecuteSqlView",
  setup(he) {
    const g = j(), a = n(""), s = n(null), v = n([]), _ = n([]), m = n(""), b = n(!0), r = n(!1), x = n(null);
    let i = null, k = null;
    const p = n(!1);
    let q = 0, E = 0;
    const D = H(() => ({
      height: s.value ? `${s.value}px` : null,
      resize: "none",
      fontSize: "1.25em",
      fontFamily: "courier"
    }));
    async function F() {
      try {
        const e = await X("/spa/api/executesql/", g);
        a.value || (a.value = e.sql || ""), s.value = e.height || null;
      } catch {
      }
    }
    function P() {
      k && clearTimeout(k), k = setTimeout(() => {
        const e = { sql: a.value };
        s.value && (e.height = s.value), M(
          "/settings/",
          {
            body: JSON.stringify({ "executesql.executesql": e })
          },
          g
        ).catch(() => {
        });
      }, 2e3);
    }
    function z(e) {
      r.value = !1, e && e.status === "ok" ? (b.value = !0, m.value = "", v.value = e.columns || [], _.value = e.data || []) : (b.value = !1, m.value = e && e.status || y("Error"), v.value = [], _.value = []);
    }
    async function C() {
      if (!r.value) {
        r.value = !0, i = new AbortController();
        try {
          const e = await M(
            "/executesql/",
            { body: a.value, signal: i.signal },
            g
          );
          z(typeof e == "string" ? JSON.parse(e) : e);
        } catch (e) {
          e && e.name === "AbortError" ? r.value = !1 : z({ status: e && e.detail || String(e) });
        } finally {
          i = null;
        }
      }
    }
    function Y() {
      i && i.abort(), r.value = !1;
    }
    function L(e) {
      e.code === "F5" && (e.preventDefault(), C());
    }
    function A(e) {
      p.value = !0, q = e.clientY, E = s.value || (x.value ? x.value.getBoundingClientRect().height : 0);
      try {
        e.target.setPointerCapture(e.pointerId);
      } catch {
      }
    }
    function R(e) {
      if (!p.value) return;
      const u = Math.max(
        100,
        E + (e.clientY - q)
      );
      s.value = u;
    }
    function N() {
      p.value && (p.value = !1);
    }
    return J(() => {
      F(), window.addEventListener("keydown", L), window.addEventListener("pointermove", R), window.addEventListener("pointerup", N);
    }), O([a, s], P), U(() => {
      window.removeEventListener("keydown", L), window.removeEventListener("pointermove", R), window.removeEventListener("pointerup", N), i && i.abort();
    }), (e, u) => (l(), o(w, null, [
      G(c(W), {
        title: c(y)("Execute SQL"),
        "help-url": "user-interface/executesql.html"
      }, null, 8, ["title"]),
      t("div", Z, [
        t("div", ee, [
          t("button", {
            class: "btn btn-primary me-1",
            disabled: r.value,
            onClick: C
          }, d(c(B)(c(y)("launch"))), 9, te),
          t("button", {
            class: "btn btn-primary",
            disabled: !r.value,
            onClick: Y
          }, d(c(B)(c(y)("Cancel"))), 9, ne)
        ])
      ]),
      t("div", le, [
        t("div", oe, [
          I(t("textarea", {
            ref_key: "statements",
            ref: x,
            "onUpdate:modelValue": u[0] || (u[0] = (f) => a.value = f),
            rows: "10",
            class: "w-100 form-control font-monospace",
            style: K(D.value),
            spellcheck: "false"
          }, null, 4), [
            [Q, a.value]
          ])
        ])
      ]),
      t("div", se, [
        t("div", ae, [
          t("span", {
            class: "fa fa-bars handle",
            style: { display: "inline-block", "touch-action": "none", cursor: "ns-resize" },
            onPointerdown: A
          }, null, 32)
        ])
      ]),
      t("div", re, [
        t("div", ie, [
          m.value ? (l(), o("div", {
            key: 0,
            class: $(["alert", b.value ? "alert-success" : "alert-danger"])
          }, d(m.value), 3)) : V("", !0),
          v.value.length ? (l(), o("div", ue, [
            t("table", ce, [
              t("thead", null, [
                t("tr", null, [
                  u[1] || (u[1] = t("th", null, "#", -1)),
                  (l(!0), o(w, null, S(v.value, (f, h) => (l(), o("th", { key: h }, d(f), 1))), 128))
                ])
              ]),
              t("tbody", null, [
                (l(!0), o(w, null, S(_.value, (f, h) => (l(), o("tr", { key: h }, [
                  t("td", null, d(h + 1), 1),
                  (l(!0), o(w, null, S(v.value, (we, T) => (l(), o("td", { key: T }, d(f[String(T)]), 1))), 128))
                ]))), 128))
              ])
            ])
          ])) : V("", !0)
        ])
      ])
    ], 64));
  }
}, ve = [
  {
    path: "/executesql/",
    name: "executesql",
    component: de,
    meta: { app: "executesql" }
  }
], fe = "executesql", me = 500, pe = !0, _e = { app: fe, order: me, routes: ve, requiresSuperuser: pe };
export {
  fe as app,
  _e as default,
  me as order,
  pe as requiresSuperuser,
  ve as routes
};
