import { ref as n, computed as A, onMounted as H, watch as J, onBeforeUnmount as U, openBlock as l, createElementBlock as o, createElementVNode as t, toDisplayString as c, unref as h, withDirectives as G, normalizeStyle as I, vModelText as K, normalizeClass as $, createCommentVNode as B, Fragment as x, renderList as k } from "vue";
import { useSpaStore as j, capfirst as F, t as S, apiGet as Q, apiFetch as M } from "@spa";
const W = { class: "row mb-3 form-group" }, X = { class: "col" }, Z = ["disabled"], ee = ["disabled"], te = { class: "row mb-3 formgroup" }, ne = { class: "col" }, le = {
  class: "row mb-3",
  style: { "text-align": "center" }
}, oe = { class: "col" }, ae = { class: "row mb-3 form-group" }, se = { class: "col" }, re = {
  key: 1,
  style: { "padding-right": "10px", width: "100%", "overflow-x": "auto" }
}, ie = {
  class: "table table-striped",
  style: { "background-color": "white" }
}, ue = {
  __name: "ExecuteSqlView",
  setup(ve) {
    const w = j(), s = n(""), a = n(null), d = n([]), y = n([]), f = n(""), g = n(!0), r = n(!1), _ = n(null);
    let i = null, b = null;
    const m = n(!1);
    let q = 0, E = 0;
    const N = A(() => ({
      height: a.value ? `${a.value}px` : null,
      resize: "none",
      fontSize: "1.25em",
      fontFamily: "courier"
    }));
    async function O() {
      try {
        const e = await Q("/spa/api/executesql/", w);
        s.value || (s.value = e.sql || ""), a.value = e.height || null;
      } catch {
      }
    }
    function V() {
      b && clearTimeout(b), b = setTimeout(() => {
        const e = { sql: s.value };
        a.value && (e.height = a.value), M(
          "/settings/",
          {
            method: "POST",
            body: JSON.stringify({ "executesql.executesql": e })
          },
          w
        ).catch(() => {
        });
      }, 2e3);
    }
    function z(e) {
      r.value = !1, e && e.status === "ok" ? (g.value = !0, f.value = "", d.value = e.columns || [], y.value = e.data || []) : (g.value = !1, f.value = e && e.status || S("Error"), d.value = [], y.value = []);
    }
    async function C() {
      if (!r.value) {
        r.value = !0, i = new AbortController();
        try {
          const e = await M(
            "/executesql/",
            { method: "POST", body: s.value, signal: i.signal },
            w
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
      m.value = !0, q = e.clientY, E = a.value || (_.value ? _.value.getBoundingClientRect().height : 0);
      try {
        e.target.setPointerCapture(e.pointerId);
      } catch {
      }
    }
    function T(e) {
      if (!m.value) return;
      const u = Math.max(
        100,
        E + (e.clientY - q)
      );
      a.value = u;
    }
    function P() {
      m.value && (m.value = !1);
    }
    return H(() => {
      O(), window.addEventListener("keydown", L), window.addEventListener("pointermove", T), window.addEventListener("pointerup", P);
    }), J([s, a], V), U(() => {
      window.removeEventListener("keydown", L), window.removeEventListener("pointermove", T), window.removeEventListener("pointerup", P), i && i.abort();
    }), (e, u) => (l(), o("div", null, [
      t("div", W, [
        t("div", X, [
          t("button", {
            class: "btn btn-primary",
            disabled: r.value,
            onClick: C
          }, c(h(F)(h(S)("launch"))), 9, Z),
          t("button", {
            class: "btn btn-primary",
            disabled: !r.value,
            onClick: D
          }, c(h(F)(h(S)("Cancel"))), 9, ee)
        ])
      ]),
      t("div", te, [
        t("div", ne, [
          G(t("textarea", {
            ref_key: "statements",
            ref: _,
            "onUpdate:modelValue": u[0] || (u[0] = (v) => s.value = v),
            rows: "10",
            class: "w-100 form-control font-monospace",
            style: I(N.value),
            spellcheck: "false"
          }, null, 4), [
            [K, s.value]
          ])
        ])
      ]),
      t("div", le, [
        t("div", oe, [
          t("span", {
            class: "fa fa-bars handle",
            style: { display: "inline-block", "touch-action": "none", cursor: "ns-resize" },
            onPointerdown: Y
          }, null, 32)
        ])
      ]),
      t("div", ae, [
        t("div", se, [
          f.value ? (l(), o("div", {
            key: 0,
            class: $(["alert", g.value ? "alert-success" : "alert-danger"])
          }, c(f.value), 3)) : B("", !0),
          d.value.length ? (l(), o("div", re, [
            t("table", ie, [
              t("thead", null, [
                t("tr", null, [
                  u[1] || (u[1] = t("th", null, "#", -1)),
                  (l(!0), o(x, null, k(d.value, (v, p) => (l(), o("th", { key: p }, c(v), 1))), 128))
                ])
              ]),
              t("tbody", null, [
                (l(!0), o(x, null, k(y.value, (v, p) => (l(), o("tr", { key: p }, [
                  t("td", null, c(p + 1), 1),
                  (l(!0), o(x, null, k(d.value, (fe, R) => (l(), o("td", { key: R }, c(v[String(R)]), 1))), 128))
                ]))), 128))
              ])
            ])
          ])) : B("", !0)
        ])
      ])
    ]));
  }
}, ce = [
  {
    path: "/executesql/",
    name: "executesql",
    component: ue,
    meta: { app: "executesql" }
  }
], de = "/spa/api/executesql/context/", he = { app: "executesql", routes: ce, contextPath: de };
export {
  de as contextPath,
  he as default,
  ce as routes
};
