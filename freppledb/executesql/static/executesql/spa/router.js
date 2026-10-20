import { ref as o, computed as D, onMounted as L, watch as P, onBeforeUnmount as A, openBlock as l, createElementBlock as n, createElementVNode as t, toDisplayString as i, unref as p, withDirectives as J, normalizeStyle as M, vModelText as U, normalizeClass as G, createCommentVNode as C, Fragment as _, renderList as w } from "vue";
import { useBootstrapStore as K, capfirst as T, t as x, apiGet as $, apiFetch as z } from "@spa";
const j = { class: "row mb-3 form-group" }, H = { class: "col" }, I = ["disabled"], Q = ["disabled"], R = { class: "row mb-3 formgroup" }, W = { class: "col" }, X = { class: "row mb-3 form-group" }, Y = { class: "col" }, Z = {
  key: 1,
  style: { "padding-right": "10px", width: "100%", "overflow-x": "auto" }
}, ee = {
  class: "table table-striped",
  style: { "background-color": "white" }
}, te = {
  __name: "ExecuteSqlView",
  setup(oe) {
    const h = K(), u = o(""), r = o(null), d = o([]), y = o([]), f = o(""), b = o(!0), a = o(!1), B = o(null);
    let s = null, g = null;
    const F = D(() => ({
      height: r.value ? `${r.value}px` : null,
      resize: "none",
      fontSize: "1.25em",
      fontFamily: "courier"
    }));
    async function N() {
      try {
        const e = await $("/spa/api/executesql/", h);
        u.value = e.sql || "", r.value = e.height || null;
      } catch {
      }
    }
    function O() {
      g && clearTimeout(g), g = setTimeout(() => {
        const e = { sql: u.value };
        r.value && (e.height = r.value), z(
          "/settings/",
          {
            method: "POST",
            body: JSON.stringify({ "executesql.executesql": e })
          },
          h
        ).catch(() => {
        });
      }, 2e3);
    }
    function k(e) {
      a.value = !1, e && e.status === "ok" ? (b.value = !0, f.value = "", d.value = e.columns || [], y.value = e.data || []) : (b.value = !1, f.value = e && e.status || x("Error"), d.value = [], y.value = []);
    }
    async function q() {
      if (!a.value) {
        a.value = !0, s = new AbortController();
        try {
          const e = await z(
            "/executesql/",
            { method: "POST", body: u.value, signal: s.signal },
            h
          );
          k(typeof e == "string" ? JSON.parse(e) : e);
        } catch (e) {
          e && e.name === "AbortError" ? a.value = !1 : k({ status: e && e.detail || String(e) });
        } finally {
          s = null;
        }
      }
    }
    function V() {
      s && s.abort(), a.value = !1;
    }
    function S(e) {
      e.code === "F5" && (e.preventDefault(), q());
    }
    return L(() => {
      N(), window.addEventListener("keydown", S);
    }), P([u, r], O), A(() => {
      window.removeEventListener("keydown", S), s && s.abort();
    }), (e, c) => (l(), n("div", null, [
      t("div", j, [
        t("div", H, [
          t("button", {
            class: "btn btn-primary",
            disabled: a.value,
            onClick: q
          }, i(p(T)(p(x)("launch"))), 9, I),
          t("button", {
            class: "btn btn-primary",
            disabled: !a.value,
            onClick: V
          }, i(p(T)(p(x)("Cancel"))), 9, Q)
        ])
      ]),
      t("div", R, [
        t("div", W, [
          J(t("textarea", {
            ref_key: "statements",
            ref: B,
            "onUpdate:modelValue": c[0] || (c[0] = (v) => u.value = v),
            rows: "10",
            class: "w-100 form-control font-monospace",
            style: M(F.value),
            spellcheck: "false"
          }, null, 4), [
            [U, u.value]
          ])
        ]),
        c[1] || (c[1] = t("span", {
          class: "fa fa-bars handle",
          style: { display: "inline-block", "touch-action": "none" }
        }, null, -1))
      ]),
      t("div", X, [
        t("div", Y, [
          f.value ? (l(), n("div", {
            key: 0,
            class: G(["alert", b.value ? "alert-success" : "alert-danger"])
          }, i(f.value), 3)) : C("", !0),
          d.value.length ? (l(), n("div", Z, [
            t("table", ee, [
              t("thead", null, [
                t("tr", null, [
                  c[2] || (c[2] = t("th", null, "#", -1)),
                  (l(!0), n(_, null, w(d.value, (v, m) => (l(), n("th", { key: m }, i(v), 1))), 128))
                ])
              ]),
              t("tbody", null, [
                (l(!0), n(_, null, w(y.value, (v, m) => (l(), n("tr", { key: m }, [
                  t("td", null, i(m + 1), 1),
                  (l(!0), n(_, null, w(d.value, (ae, E) => (l(), n("td", { key: E }, i(v[String(E)]), 1))), 128))
                ]))), 128))
              ])
            ])
          ])) : C("", !0)
        ])
      ])
    ]));
  }
}, le = [
  { path: "/executesql/", name: "executesql", component: te, meta: { app: "executesql" } }
], ne = "/spa/api/executesql/context/", re = { app: "executesql", routes: le, contextPath: ne };
export {
  ne as contextPath,
  re as default,
  le as routes
};
