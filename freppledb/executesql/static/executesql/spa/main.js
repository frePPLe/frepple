import { ref as s, computed as K, onMounted as Q, watch as G, onBeforeUnmount as I, openBlock as n, createElementBlock as l, Fragment as y, createVNode as J, unref as o, createElementVNode as t, toDisplayString as c, withDirectives as O, normalizeStyle as X, vModelText as $, normalizeClass as j, createCommentVNode as B, renderList as k } from "vue";
import { useSpaStore as W, usePermissions as Z, TitleRow as ee, t as m, capfirst as S, apiGet as te, preferenceVersionHeaders as ne, applyPreferenceEnvelope as le, apiPost as F } from "@spa";
const se = { key: 0 }, oe = { class: "row mb-3 form-group" }, ae = { class: "col" }, re = ["disabled"], ie = ["disabled"], ue = { class: "row formgroup" }, ce = { class: "col" }, de = {
  class: "row mb-3",
  style: { "text-align": "center" }
}, ve = { class: "col" }, fe = { class: "row mb-3 form-group" }, pe = { class: "col" }, me = {
  key: 1,
  style: { "padding-right": "10px", width: "100%", "overflow-x": "auto" }
}, he = {
  class: "table table-striped",
  style: { "background-color": "white" }
}, _e = {
  key: 1,
  class: "alert alert-danger mt-4",
  role: "alert"
}, M = "executesql.executesql", we = {
  __name: "ExecuteSqlView",
  setup(Ee) {
    const v = W(), { isSuperuser: q } = Z(), r = s(""), a = s(null), f = s([]), g = s([]), h = s(""), b = s(!0), i = s(!1), x = s(null);
    let u = null, E = null;
    const _ = s(!1);
    let z = 0, C = 0;
    const Y = K(() => ({
      height: a.value ? `${a.value}px` : null,
      resize: "none",
      fontSize: "1.25em",
      fontFamily: "courier"
    }));
    async function D() {
      try {
        const e = await te("/spa/api/executesql/", v, {
          headers: ne(v, M)
        });
        le(v, M, e), r.value || (r.value = e.sql || ""), a.value = e.height || null;
      } catch {
      }
    }
    function H() {
      E && clearTimeout(E), E = setTimeout(() => {
        const e = { sql: r.value };
        a.value && (e.height = a.value), F(
          "/settings/",
          { "executesql.executesql": e },
          v
        ).catch(() => {
        });
      }, 2e3);
    }
    function L(e) {
      i.value = !1, e && e.status === "ok" ? (b.value = !0, h.value = "", f.value = e.columns || [], g.value = e.data || []) : (b.value = !1, h.value = e && e.status || m("Error"), f.value = [], g.value = []);
    }
    async function R() {
      if (!(i.value || !q.value)) {
        i.value = !0, u = new AbortController();
        try {
          const e = await F(
            "/executesql/",
            { body: r.value, signal: u.signal },
            v
          );
          L(typeof e == "string" ? JSON.parse(e) : e);
        } catch (e) {
          e && e.name === "AbortError" ? i.value = !1 : L({ status: e && e.detail || String(e) });
        } finally {
          u = null;
        }
      }
    }
    function U() {
      u && u.abort(), i.value = !1;
    }
    function P(e) {
      e.code === "F5" && (e.preventDefault(), R());
    }
    function A(e) {
      _.value = !0, z = e.clientY, C = a.value || (x.value ? x.value.getBoundingClientRect().height : 0);
      try {
        e.target.setPointerCapture(e.pointerId);
      } catch {
      }
    }
    function T(e) {
      if (!_.value) return;
      const d = Math.max(
        100,
        C + (e.clientY - z)
      );
      a.value = d;
    }
    function V() {
      _.value && (_.value = !1);
    }
    return Q(() => {
      D(), window.addEventListener("keydown", P), window.addEventListener("pointermove", T), window.addEventListener("pointerup", V);
    }), G([r, a], H), I(() => {
      window.removeEventListener("keydown", P), window.removeEventListener("pointermove", T), window.removeEventListener("pointerup", V), u && u.abort();
    }), (e, d) => (n(), l(y, null, [
      J(o(ee), {
        title: o(m)("Execute SQL"),
        "help-url": "user-interface/executesql.html"
      }, null, 8, ["title"]),
      o(q) ? (n(), l("div", se, [
        t("div", oe, [
          t("div", ae, [
            t("button", {
              class: "btn btn-primary me-1",
              disabled: i.value,
              onClick: R
            }, c(o(S)(o(m)("launch"))), 9, re),
            t("button", {
              class: "btn btn-primary",
              disabled: !i.value,
              onClick: U
            }, c(o(S)(o(m)("Cancel"))), 9, ie)
          ])
        ]),
        t("div", ue, [
          t("div", ce, [
            O(t("textarea", {
              ref_key: "statements",
              ref: x,
              "onUpdate:modelValue": d[0] || (d[0] = (p) => r.value = p),
              rows: "10",
              class: "w-100 form-control font-monospace",
              style: X(Y.value),
              spellcheck: "false"
            }, null, 4), [
              [$, r.value]
            ])
          ])
        ]),
        t("div", de, [
          t("div", ve, [
            t("span", {
              class: "fa fa-bars handle",
              style: { display: "inline-block", "touch-action": "none", cursor: "ns-resize" },
              onPointerdown: A
            }, null, 32)
          ])
        ]),
        t("div", fe, [
          t("div", pe, [
            h.value ? (n(), l("div", {
              key: 0,
              class: j(["alert", b.value ? "alert-success" : "alert-danger"])
            }, c(h.value), 3)) : B("", !0),
            f.value.length ? (n(), l("div", me, [
              t("table", he, [
                t("thead", null, [
                  t("tr", null, [
                    d[1] || (d[1] = t("th", null, "#", -1)),
                    (n(!0), l(y, null, k(f.value, (p, w) => (n(), l("th", { key: w }, c(p), 1))), 128))
                  ])
                ]),
                t("tbody", null, [
                  (n(!0), l(y, null, k(g.value, (p, w) => (n(), l("tr", { key: w }, [
                    t("td", null, c(w + 1), 1),
                    (n(!0), l(y, null, k(f.value, (ke, N) => (n(), l("td", { key: N }, c(p[String(N)]), 1))), 128))
                  ]))), 128))
                ])
              ])
            ])) : B("", !0)
          ])
        ])
      ])) : (n(), l("div", _e, [
        t("h2", null, c(o(S)(o(m)("Permission denied"))), 1)
      ]))
    ], 64));
  }
}, ye = [
  {
    path: "/executesql/",
    name: "executesql",
    component: we,
    // The backend dispatch (executesql/views.py) only serves superusers:
    // the global route guard keeps everyone else on permission-denied,
    // like the legacy 403 page. Non-superusers never even register this
    // route (requiresSuperuser above), this is defense in depth.
    meta: { app: "executesql", requiresSuperuser: !0 }
  }
], ge = "executesql", be = 500, xe = !0, ze = { app: ge, order: be, routes: ye, requiresSuperuser: xe };
export {
  ge as app,
  ze as default,
  be as order,
  xe as requiresSuperuser,
  ye as routes
};
