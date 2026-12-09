import { ref as n, computed as A, onMounted as H, watch as J, onBeforeUnmount as U, openBlock as l, createElementBlock as o, Fragment as w, createVNode as G, unref as c, createElementVNode as t, toDisplayString as d, withDirectives as I, normalizeStyle as K, vModelText as Q, normalizeClass as $, createCommentVNode as V, renderList as k } from "vue";
import { useSpaStore as j, TitleRow as W, t as y, capfirst as B, apiGet as X, apiFetch as F } from "@spa";
const Z = { class: "row mb-3 form-group" }, ee = { class: "col" }, te = ["disabled"], ne = ["disabled"], le = { class: "row mb-3 formgroup" }, oe = { class: "col" }, se = {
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
    let i = null, S = null;
    const p = n(!1);
    let q = 0, E = 0;
    const M = A(() => ({
      height: s.value ? `${s.value}px` : null,
      resize: "none",
      fontSize: "1.25em",
      fontFamily: "courier"
    }));
    async function O() {
      try {
        const e = await X("/spa/api/executesql/", g);
        a.value || (a.value = e.sql || ""), s.value = e.height || null;
      } catch {
      }
    }
    function P() {
      S && clearTimeout(S), S = setTimeout(() => {
        const e = { sql: a.value };
        s.value && (e.height = s.value), F(
          "/settings/",
          {
            method: "POST",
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
          const e = await F(
            "/executesql/",
            { method: "POST", body: a.value, signal: i.signal },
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
    function D() {
      i && i.abort(), r.value = !1;
    }
    function L(e) {
      e.code === "F5" && (e.preventDefault(), C());
    }
    function Y(e) {
      p.value = !0, q = e.clientY, E = s.value || (x.value ? x.value.getBoundingClientRect().height : 0);
      try {
        e.target.setPointerCapture(e.pointerId);
      } catch {
      }
    }
    function T(e) {
      if (!p.value) return;
      const u = Math.max(
        100,
        E + (e.clientY - q)
      );
      s.value = u;
    }
    function R() {
      p.value && (p.value = !1);
    }
    return H(() => {
      O(), window.addEventListener("keydown", L), window.addEventListener("pointermove", T), window.addEventListener("pointerup", R);
    }), J([a, s], P), U(() => {
      window.removeEventListener("keydown", L), window.removeEventListener("pointermove", T), window.removeEventListener("pointerup", R), i && i.abort();
    }), (e, u) => (l(), o(w, null, [
      G(c(W), {
        title: c(y)("Execute SQL"),
        "help-url": "user-interface/executesql.html"
      }, null, 8, ["title"]),
      t("div", null, [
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
              onClick: D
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
              style: K(M.value),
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
              onPointerdown: Y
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
                    (l(!0), o(w, null, k(v.value, (f, h) => (l(), o("th", { key: h }, d(f), 1))), 128))
                  ])
                ]),
                t("tbody", null, [
                  (l(!0), o(w, null, k(_.value, (f, h) => (l(), o("tr", { key: h }, [
                    t("td", null, d(h + 1), 1),
                    (l(!0), o(w, null, k(v.value, (we, N) => (l(), o("td", { key: N }, d(f[String(N)]), 1))), 128))
                  ]))), 128))
                ])
              ])
            ])) : V("", !0)
          ])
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
