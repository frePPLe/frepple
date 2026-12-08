import { ref as l, computed as Y, onMounted as A, watch as J, onBeforeUnmount as U, openBlock as n, createElementBlock as s, Fragment as g, createElementVNode as t, toDisplayString as c, unref as d, withDirectives as G, normalizeStyle as I, vModelText as K, normalizeClass as Q, createCommentVNode as M, renderList as S } from "vue";
import { useSpaStore as $, capfirst as q, t as w, apiGet as j, apiFetch as N } from "@spa";
const W = { class: "row mt-3" }, X = { class: "col" }, Z = { class: "row mb-3 form-group" }, ee = { class: "col" }, te = ["disabled"], le = ["disabled"], ne = { class: "row mb-3 formgroup" }, se = { class: "col" }, ae = {
  class: "row mb-3",
  style: { "text-align": "center" }
}, oe = { class: "col" }, ie = { class: "row mb-3 form-group" }, re = { class: "col" }, ue = {
  key: 1,
  style: { "padding-right": "10px", width: "100%", "overflow-x": "auto" }
}, ce = {
  class: "table table-striped",
  style: { "background-color": "white" }
}, de = {
  __name: "ExecuteSqlView",
  setup(he) {
    const b = $(), i = l(""), a = l(null), v = l([]), y = l([]), m = l(""), _ = l(!0), r = l(!1), x = l(null);
    let u = null, k = null;
    const p = l(!1);
    let E = 0, z = 0;
    const O = Y(() => ({
      height: a.value ? `${a.value}px` : null,
      resize: "none",
      fontSize: "1.25em",
      fontFamily: "courier"
    }));
    async function P() {
      try {
        const e = await j("/spa/api/executesql/", b);
        i.value || (i.value = e.sql || ""), a.value = e.height || null;
      } catch {
      }
    }
    function V() {
      k && clearTimeout(k), k = setTimeout(() => {
        const e = { sql: i.value };
        a.value && (e.height = a.value), N(
          "/settings/",
          {
            method: "POST",
            body: JSON.stringify({ "executesql.executesql": e })
          },
          b
        ).catch(() => {
        });
      }, 2e3);
    }
    function C(e) {
      r.value = !1, e && e.status === "ok" ? (_.value = !0, m.value = "", v.value = e.columns || [], y.value = e.data || []) : (_.value = !1, m.value = e && e.status || w("Error"), v.value = [], y.value = []);
    }
    async function L() {
      if (!r.value) {
        r.value = !0, u = new AbortController();
        try {
          const e = await N(
            "/executesql/",
            { method: "POST", body: i.value, signal: u.signal },
            b
          );
          C(typeof e == "string" ? JSON.parse(e) : e);
        } catch (e) {
          e && e.name === "AbortError" ? r.value = !1 : C({ status: e && e.detail || String(e) });
        } finally {
          u = null;
        }
      }
    }
    function D() {
      u && u.abort(), r.value = !1;
    }
    function T(e) {
      e.code === "F5" && (e.preventDefault(), L());
    }
    function H(e) {
      p.value = !0, E = e.clientY, z = a.value || (x.value ? x.value.getBoundingClientRect().height : 0);
      try {
        e.target.setPointerCapture(e.pointerId);
      } catch {
      }
    }
    function R(e) {
      if (!p.value) return;
      const o = Math.max(
        100,
        z + (e.clientY - E)
      );
      a.value = o;
    }
    function B() {
      p.value && (p.value = !1);
    }
    return A(() => {
      P(), window.addEventListener("keydown", T), window.addEventListener("pointermove", R), window.addEventListener("pointerup", B);
    }), J([i, a], V), U(() => {
      window.removeEventListener("keydown", T), window.removeEventListener("pointermove", R), window.removeEventListener("pointerup", B), u && u.abort();
    }), (e, o) => (n(), s(g, null, [
      t("div", W, [
        t("div", X, [
          t("h1", null, c(d(q)(d(w)("Execute SQL"))), 1)
        ]),
        o[1] || (o[1] = t("div", { class: "col-auto d-flex ms-auto align-items-top" }, [
          t("h1", null, [
            t("a", {
              class: "ms-1",
              href: "/static/doc/user-interface/executesql.html",
              target: "_blank",
              "data-bs-toggle": "tooltip",
              "data-bs-placement": "top",
              "data-bs-offset": "0,7",
              "data-bs-title": "{{ capfirst(t('Help')) }} "
            }, [
              t("span", { class: "fa fa-question" })
            ])
          ])
        ], -1))
      ]),
      t("div", null, [
        t("div", Z, [
          t("div", ee, [
            t("button", {
              class: "btn btn-primary me-1",
              disabled: r.value,
              onClick: L
            }, c(d(q)(d(w)("launch"))), 9, te),
            t("button", {
              class: "btn btn-primary",
              disabled: !r.value,
              onClick: D
            }, c(d(q)(d(w)("Cancel"))), 9, le)
          ])
        ]),
        t("div", ne, [
          t("div", se, [
            G(t("textarea", {
              ref_key: "statements",
              ref: x,
              "onUpdate:modelValue": o[0] || (o[0] = (f) => i.value = f),
              rows: "10",
              class: "w-100 form-control font-monospace",
              style: I(O.value),
              spellcheck: "false"
            }, null, 4), [
              [K, i.value]
            ])
          ])
        ]),
        t("div", ae, [
          t("div", oe, [
            t("span", {
              class: "fa fa-bars handle",
              style: { display: "inline-block", "touch-action": "none", cursor: "ns-resize" },
              onPointerdown: H
            }, null, 32)
          ])
        ]),
        t("div", ie, [
          t("div", re, [
            m.value ? (n(), s("div", {
              key: 0,
              class: Q(["alert", _.value ? "alert-success" : "alert-danger"])
            }, c(m.value), 3)) : M("", !0),
            v.value.length ? (n(), s("div", ue, [
              t("table", ce, [
                t("thead", null, [
                  t("tr", null, [
                    o[2] || (o[2] = t("th", null, "#", -1)),
                    (n(!0), s(g, null, S(v.value, (f, h) => (n(), s("th", { key: h }, c(f), 1))), 128))
                  ])
                ]),
                t("tbody", null, [
                  (n(!0), s(g, null, S(y.value, (f, h) => (n(), s("tr", { key: h }, [
                    t("td", null, c(h + 1), 1),
                    (n(!0), s(g, null, S(v.value, (ge, F) => (n(), s("td", { key: F }, c(f[String(F)]), 1))), 128))
                  ]))), 128))
                ])
              ])
            ])) : M("", !0)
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
], fe = "executesql", me = 500, pe = !0, ye = { app: fe, order: me, routes: ve, requiresSuperuser: pe };
export {
  fe as app,
  ye as default,
  me as order,
  pe as requiresSuperuser,
  ve as routes
};
