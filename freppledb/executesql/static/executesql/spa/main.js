import { ref as s, computed as J, onMounted as U, watch as G, onBeforeUnmount as H, openBlock as n, createElementBlock as l, Fragment as _, createVNode as I, unref as o, createElementVNode as t, toDisplayString as c, withDirectives as K, normalizeStyle as Q, vModelText as $, normalizeClass as j, createCommentVNode as B, renderList as k } from "vue";
import { useSpaStore as W, usePermissions as X, TitleRow as Z, t as m, capfirst as q, apiGet as ee, apiFetch as F } from "@spa";
const te = { key: 0 }, ne = { class: "row mb-3 form-group" }, le = { class: "col" }, se = ["disabled"], oe = ["disabled"], ae = { class: "row mb-3 formgroup" }, re = { class: "col" }, ie = {
  class: "row mb-3",
  style: { "text-align": "center" }
}, ue = { class: "col" }, ce = { class: "row mb-3 form-group" }, de = { class: "col" }, ve = {
  key: 1,
  style: { "padding-right": "10px", width: "100%", "overflow-x": "auto" }
}, me = {
  class: "table table-striped",
  style: { "background-color": "white" }
}, fe = {
  key: 1,
  class: "alert alert-danger mt-4",
  role: "alert"
}, pe = {
  __name: "ExecuteSqlView",
  setup(ge) {
    const w = W(), { isSuperuser: E } = X(), r = s(""), a = s(null), d = s([]), g = s([]), f = s(""), b = s(!0), i = s(!1), x = s(null);
    let u = null, S = null;
    const p = s(!1);
    let z = 0, C = 0;
    const M = J(() => ({
      height: a.value ? `${a.value}px` : null,
      resize: "none",
      fontSize: "1.25em",
      fontFamily: "courier"
    }));
    async function O() {
      try {
        const e = await ee("/spa/api/executesql/", w);
        r.value || (r.value = e.sql || ""), a.value = e.height || null;
      } catch {
      }
    }
    function D() {
      S && clearTimeout(S), S = setTimeout(() => {
        const e = { sql: r.value };
        a.value && (e.height = a.value), F(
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
    function L(e) {
      i.value = !1, e && e.status === "ok" ? (b.value = !0, f.value = "", d.value = e.columns || [], g.value = e.data || []) : (b.value = !1, f.value = e && e.status || m("Error"), d.value = [], g.value = []);
    }
    async function T() {
      if (!(i.value || !E.value)) {
        i.value = !0, u = new AbortController();
        try {
          const e = await F(
            "/executesql/",
            { method: "POST", body: r.value, signal: u.signal },
            w
          );
          L(typeof e == "string" ? JSON.parse(e) : e);
        } catch (e) {
          e && e.name === "AbortError" ? i.value = !1 : L({ status: e && e.detail || String(e) });
        } finally {
          u = null;
        }
      }
    }
    function Y() {
      u && u.abort(), i.value = !1;
    }
    function P(e) {
      e.code === "F5" && (e.preventDefault(), T());
    }
    function A(e) {
      p.value = !0, z = e.clientY, C = a.value || (x.value ? x.value.getBoundingClientRect().height : 0);
      try {
        e.target.setPointerCapture(e.pointerId);
      } catch {
      }
    }
    function R(e) {
      p.value && (a.value = Math.max(100, C + (e.clientY - z)));
    }
    function N() {
      p.value && (p.value = !1);
    }
    return U(() => {
      O(), window.addEventListener("keydown", P), window.addEventListener("pointermove", R), window.addEventListener("pointerup", N);
    }), G([r, a], D), H(() => {
      window.removeEventListener("keydown", P), window.removeEventListener("pointermove", R), window.removeEventListener("pointerup", N), u && u.abort();
    }), (e, h) => (n(), l(_, null, [
      I(o(Z), {
        title: o(m)("Execute SQL"),
        "help-url": "user-interface/executesql.html"
      }, null, 8, ["title"]),
      o(E) ? (n(), l("div", te, [
        t("div", ne, [
          t("div", le, [
            t("button", {
              class: "btn btn-primary me-1",
              disabled: i.value,
              onClick: T
            }, c(o(q)(o(m)("launch"))), 9, se),
            t("button", {
              class: "btn btn-primary",
              disabled: !i.value,
              onClick: Y
            }, c(o(q)(o(m)("Cancel"))), 9, oe)
          ])
        ]),
        t("div", ae, [
          t("div", re, [
            K(t("textarea", {
              ref_key: "statements",
              ref: x,
              "onUpdate:modelValue": h[0] || (h[0] = (v) => r.value = v),
              rows: "10",
              class: "w-100 form-control font-monospace",
              style: Q(M.value),
              spellcheck: "false"
            }, null, 4), [
              [$, r.value]
            ])
          ])
        ]),
        t("div", ie, [
          t("div", ue, [
            t("span", {
              class: "fa fa-bars handle",
              style: { display: "inline-block", "touch-action": "none", cursor: "ns-resize" },
              onPointerdown: A
            }, null, 32)
          ])
        ]),
        t("div", ce, [
          t("div", de, [
            f.value ? (n(), l("div", {
              key: 0,
              class: j(["alert", b.value ? "alert-success" : "alert-danger"])
            }, c(f.value), 3)) : B("", !0),
            d.value.length ? (n(), l("div", ve, [
              t("table", me, [
                t("thead", null, [
                  t("tr", null, [
                    h[1] || (h[1] = t("th", null, "#", -1)),
                    (n(!0), l(_, null, k(d.value, (v, y) => (n(), l("th", { key: y }, c(v), 1))), 128))
                  ])
                ]),
                t("tbody", null, [
                  (n(!0), l(_, null, k(g.value, (v, y) => (n(), l("tr", { key: y }, [
                    t("td", null, c(y + 1), 1),
                    (n(!0), l(_, null, k(d.value, (be, V) => (n(), l("td", { key: V }, c(v[String(V)]), 1))), 128))
                  ]))), 128))
                ])
              ])
            ])) : B("", !0)
          ])
        ])
      ])) : (n(), l("div", fe, [
        t("h2", null, c(o(q)(o(m)("Permission denied"))), 1)
      ]))
    ], 64));
  }
}, he = [
  {
    path: "/executesql/",
    name: "executesql",
    component: pe,
    // The backend dispatch (executesql/views.py) only serves superusers:
    // the global route guard keeps everyone else on permission-denied,
    // like the legacy 403 page. Non-superusers never even register this
    // route (requiresSuperuser above), this is defense in depth.
    meta: { app: "executesql", requiresSuperuser: !0 }
  }
], ye = "executesql", _e = 500, we = !0, ke = { app: ye, order: _e, routes: he, requiresSuperuser: we };
export {
  ye as app,
  ke as default,
  _e as order,
  we as requiresSuperuser,
  he as routes
};
