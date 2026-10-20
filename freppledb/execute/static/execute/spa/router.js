import { computed as g, ref as w, reactive as $, onMounted as q, watch as z, onBeforeUnmount as U, resolveDirective as Y, openBlock as n, createElementBlock as s, unref as e, createElementVNode as o, createTextVNode as A, toDisplayString as i, withModifiers as F, Fragment as k, withDirectives as M, normalizeClass as J, createVNode as K, renderList as V, createCommentVNode as B, vShow as O } from "vue";
import { useRoute as W } from "vue-router";
import { useBootstrapStore as X, useReportMeta as Z, t as c, capfirst as y, FreppleGrid as ee, apiFetch as te } from "@spa";
const oe = {
  key: 0,
  class: "text-center mt-5"
}, ne = {
  key: 1,
  class: "alert alert-danger m-3",
  role: "alert"
}, se = { class: "d-flex justify-content-end mb-1" }, ae = {
  class: "row",
  id: "tasks"
}, le = { class: "col" }, re = {
  key: 0,
  class: "row mb-2",
  id: "commandlist"
}, ie = { class: "col-12" }, ce = {
  key: 1,
  class: "row mb-2",
  id: "commandlist"
}, ue = ["data-widget"], de = ["onClick"], me = { class: "fs-5 me-auto card-title" }, he = ["onClick"], pe = ["data-task", "innerHTML"], fe = {
  __name: "ExecuteView",
  setup(ge) {
    const u = W(), d = X(), N = g(() => u.fullPath), { meta: x, loading: P, error: S, htmlFallback: j, reload: b } = Z(d, N), D = g(() => d.prefix + u.path), E = g(() => u.fullPath.slice(u.path.length)), r = w({ column1: [], column2: [] }), m = $({}), h = w(!0), C = w(!1);
    let p = null;
    async function G() {
      try {
        const t = await te("/spa/api/execute/", {}, d);
        r.value = { column1: t.column1 || [], column2: t.column2 || [] }, C.value = r.value.column1.length === 0 && r.value.column2.length === 0;
        for (const l of ["column1", "column2"])
          for (const f of r.value[l]) m[f.name] = !!f.collapsed;
      } catch {
      }
    }
    function H(t) {
      m[t.name] = !m[t.name];
    }
    function L(t) {
      window.open("/static/doc/" + t);
    }
    function T() {
      window.jQuery("#grid").length && window.jQuery("#grid").trigger("reloadGrid", [{ current: !0 }]);
    }
    function R() {
      _(), p = setInterval(T, 5e3), h.value = !0;
    }
    function _() {
      p && clearInterval(p), p = null, h.value = !1;
    }
    function I() {
      h.value ? _() : R();
    }
    return q(async () => {
      await G(), R();
    }), z(j, (t) => {
      t && (window.location.href = d.prefix + t);
    }), U(_), (t, l) => {
      const f = Y("tooltip");
      return n(), s("div", null, [
        e(P) ? (n(), s("div", oe, [...l[1] || (l[1] = [
          o("div", {
            class: "spinner-border",
            role: "status",
            "aria-hidden": "true"
          }, null, -1)
        ])])) : e(S) ? (n(), s("div", ne, [
          A(i(e(c)("Failed to load this report.")) + " ", 1),
          o("a", {
            href: "",
            class: "text-decoration-underline ms-2",
            onClick: l[0] || (l[0] = F((...v) => e(b) && e(b)(...v), ["prevent"]))
          }, i(e(c)("Retry")), 1)
        ])) : e(x) ? (n(), s(k, { key: 2 }, [
          o("div", se, [
            M((n(), s("button", {
              class: "btn btn-sm btn-primary",
              id: "autorefresh",
              type: "button",
              onClick: I
            }, [
              o("span", {
                class: J(["fa", h.value ? "fa-pause" : "fa-refresh"])
              }, null, 2)
            ])), [
              [f, e(y)(e(c)("autorefresh"))]
            ])
          ]),
          K(e(ee), {
            meta: e(x),
            origin: D.value,
            search: E.value
          }, null, 8, ["meta", "origin", "search"]),
          o("div", ae, [
            o("div", le, [
              o("h1", null, i(e(y)(e(c)("launch tasks"))), 1)
            ])
          ]),
          C.value ? (n(), s("div", re, [
            o("div", ie, i(e(c)("Sorry, You don't have any execute permissions...")), 1)
          ])) : (n(), s("div", ce, [
            (n(), s(k, null, V(["column1", "column2"], (v) => o("div", {
              key: v,
              class: "col-lg-6 col-12 widget-list"
            }, [
              (n(!0), s(k, null, V(r.value[v], (a) => (n(), s("div", {
                key: a.name,
                class: "card mb-2 widget",
                "data-widget": a.name
              }, [
                o("div", {
                  class: "card-header d-flex align-items-center",
                  role: "button",
                  onClick: (Q) => H(a)
                }, [
                  o("h5", me, i(e(y)(a.title)), 1),
                  a.help_url ? (n(), s("span", {
                    key: 0,
                    class: "fa fa-question align-middle w-auto me-2",
                    onClick: F((Q) => L(a.help_url), ["stop"])
                  }, null, 8, he)) : B("", !0)
                ], 8, de),
                M(o("div", {
                  class: "card-body collapse show",
                  "data-task": "#" + a.name,
                  innerHTML: a.html
                }, null, 8, pe), [
                  [O, !m[a.name]]
                ])
              ], 8, ue))), 128))
            ])), 64))
          ]))
        ], 64)) : B("", !0)
      ]);
    };
  }
}, ve = [
  { path: "/execute/", name: "execute", component: fe, meta: { app: "execute" } }
], _e = "/spa/api/execute/context/", xe = { app: "execute", routes: ve, contextPath: _e };
export {
  _e as contextPath,
  xe as default,
  ve as routes
};
