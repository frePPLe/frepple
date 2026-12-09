import { ref as s, computed as J, onMounted as O, watch as U, onBeforeUnmount as G, openBlock as n, createElementBlock as l, Fragment as w, createVNode as I, unref as o, createElementVNode as t, toDisplayString as c, withDirectives as K, normalizeStyle as Q, vModelText as $, normalizeClass as j, createCommentVNode as B, renderList as S } from "vue";
import { useSpaStore as W, usePermissions as X, TitleRow as Z, t as m, capfirst as q, apiGet as ee, apiPost as M } from "@spa";
const te = { key: 0 }, ne = { class: "row mb-3 form-group" }, le = { class: "col" }, se = ["disabled"], oe = ["disabled"], ae = { class: "row formgroup" }, re = { class: "col" }, ie = {
  class: "row mb-3",
  style: { "text-align": "center" }
}, ue = { class: "col" }, ce = { class: "row mb-3 form-group" }, de = { class: "col" }, ve = {
  key: 1,
  style: { "padding-right": "10px", width: "100%", "overflow-x": "auto" }
}, fe = {
  class: "table table-striped",
  style: { "background-color": "white" }
}, me = {
  key: 1,
  class: "alert alert-danger mt-4",
  role: "alert"
}, pe = {
  __name: "ExecuteSqlView",
  setup(ge) {
    const _ = W(), { isSuperuser: E } = X(), r = s(""), a = s(null), v = s([]), g = s([]), p = s(""), b = s(!0), i = s(!1), x = s(null);
    let u = null, k = null;
    const h = s(!1);
    let z = 0, C = 0;
    const D = J(() => ({
      height: a.value ? `${a.value}px` : null,
      resize: "none",
      fontSize: "1.25em",
      fontFamily: "courier"
    }));
    async function F() {
      try {
        const e = await ee("/spa/api/executesql/", _);
        r.value || (r.value = e.sql || ""), a.value = e.height || null;
      } catch {
      }
    }
    function Y() {
      k && clearTimeout(k), k = setTimeout(() => {
        const e = { sql: r.value };
        a.value && (e.height = a.value), M(
          "/settings/",
          {
            body: JSON.stringify({ "executesql.executesql": e })
          },
          _
        ).catch(() => {
        });
      }, 2e3);
    }
    function L(e) {
      i.value = !1, e && e.status === "ok" ? (b.value = !0, p.value = "", v.value = e.columns || [], g.value = e.data || []) : (b.value = !1, p.value = e && e.status || m("Error"), v.value = [], g.value = []);
    }
    async function R() {
      if (!(i.value || !E.value)) {
        i.value = !0, u = new AbortController();
        try {
          const e = await M(
            "/executesql/",
            { body: r.value, signal: u.signal },
            _
          );
          L(typeof e == "string" ? JSON.parse(e) : e);
        } catch (e) {
          e && e.name === "AbortError" ? i.value = !1 : L({ status: e && e.detail || String(e) });
        } finally {
          u = null;
        }
      }
    }
    function A() {
      u && u.abort(), i.value = !1;
    }
    function N(e) {
      e.code === "F5" && (e.preventDefault(), R());
    }
    function H(e) {
      h.value = !0, z = e.clientY, C = a.value || (x.value ? x.value.getBoundingClientRect().height : 0);
      try {
        e.target.setPointerCapture(e.pointerId);
      } catch {
      }
    }
    function P(e) {
      if (!h.value) return;
      const d = Math.max(
        100,
        C + (e.clientY - z)
      );
      a.value = d;
    }
    function T() {
      h.value && (h.value = !1);
    }
    return O(() => {
      F(), window.addEventListener("keydown", N), window.addEventListener("pointermove", P), window.addEventListener("pointerup", T);
    }), U([r, a], Y), G(() => {
      window.removeEventListener("keydown", N), window.removeEventListener("pointermove", P), window.removeEventListener("pointerup", T), u && u.abort();
    }), (e, d) => (n(), l(w, null, [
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
              onClick: R
            }, c(o(q)(o(m)("launch"))), 9, se),
            t("button", {
              class: "btn btn-primary",
              disabled: !i.value,
              onClick: A
            }, c(o(q)(o(m)("Cancel"))), 9, oe)
          ])
        ]),
        t("div", ae, [
          t("div", re, [
            K(t("textarea", {
              ref_key: "statements",
              ref: x,
              "onUpdate:modelValue": d[0] || (d[0] = (f) => r.value = f),
              rows: "10",
              class: "w-100 form-control font-monospace",
              style: Q(D.value),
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
              onPointerdown: H
            }, null, 32)
          ])
        ]),
        t("div", ce, [
          t("div", de, [
            p.value ? (n(), l("div", {
              key: 0,
              class: j(["alert", b.value ? "alert-success" : "alert-danger"])
            }, c(p.value), 3)) : B("", !0),
            v.value.length ? (n(), l("div", ve, [
              t("table", fe, [
                t("thead", null, [
                  t("tr", null, [
                    d[1] || (d[1] = t("th", null, "#", -1)),
                    (n(!0), l(w, null, S(v.value, (f, y) => (n(), l("th", { key: y }, c(f), 1))), 128))
                  ])
                ]),
                t("tbody", null, [
                  (n(!0), l(w, null, S(g.value, (f, y) => (n(), l("tr", { key: y }, [
                    t("td", null, c(y + 1), 1),
                    (n(!0), l(w, null, S(v.value, (be, V) => (n(), l("td", { key: V }, c(f[String(V)]), 1))), 128))
                  ]))), 128))
                ])
              ])
            ])) : B("", !0)
          ])
        ])
      ])) : (n(), l("div", me, [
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
], ye = "executesql", we = 500, _e = !0, Se = { app: ye, order: we, routes: he, requiresSuperuser: _e };
export {
  ye as app,
  Se as default,
  we as order,
  _e as requiresSuperuser,
  he as routes
};
