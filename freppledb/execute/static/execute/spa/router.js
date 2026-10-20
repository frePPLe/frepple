import { ref as v, reactive as I, onMounted as P, onBeforeUnmount as Q, resolveDirective as $, openBlock as t, createElementBlock as n, unref as e, createElementVNode as o, createBlock as q, createTextVNode as z, toDisplayString as i, withModifiers as b, Fragment as _, withDirectives as C, normalizeClass as K, createVNode as U, renderList as F, createCommentVNode as N, vShow as Y } from "vue";
import { useSpaStore as A, useReportScreen as J, NotFound as O, t as c, capfirst as g, FreppleGrid as W, apiFetch as X } from "@spa";
const Z = {
  key: 0,
  class: "text-center mt-5"
}, ee = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, te = { class: "d-flex justify-content-end mb-1" }, oe = {
  class: "row",
  id: "tasks"
}, ne = { class: "col" }, se = {
  key: 0,
  class: "row mb-2",
  id: "commandlist"
}, ae = { class: "col-12" }, le = {
  key: 1,
  class: "row mb-2",
  id: "commandlist"
}, re = ["data-widget"], ie = ["onClick"], ce = { class: "fs-5 me-auto card-title" }, ue = ["onClick"], de = ["data-task", "innerHTML"], me = {
  __name: "ExecuteView",
  setup(he) {
    const R = A(), { meta: k, loading: S, error: V, isNotFound: B, reload: y, origin: M, search: T } = J(["grid"]), r = v({ column1: [], column2: [] }), u = I({}), d = v(!0), w = v(!1);
    let m = null;
    async function j() {
      try {
        const s = await X("/spa/api/execute/", {}, R);
        r.value = { column1: s.column1 || [], column2: s.column2 || [] }, w.value = r.value.column1.length === 0 && r.value.column2.length === 0;
        for (const l of ["column1", "column2"])
          for (const p of r.value[l]) u[p.name] = !!p.collapsed;
      } catch {
      }
    }
    function D(s) {
      u[s.name] = !u[s.name];
    }
    function E(s) {
      window.open("/static/doc/" + s);
    }
    function G() {
      window.jQuery("#grid").length && window.jQuery("#grid").trigger("reloadGrid", [{ current: !0 }]);
    }
    function x() {
      h(), m = setInterval(G, 5e3), d.value = !0;
    }
    function h() {
      m && clearInterval(m), m = null, d.value = !1;
    }
    function H() {
      d.value ? h() : x();
    }
    return P(async () => {
      await j(), x();
    }), Q(h), (s, l) => {
      const p = $("tooltip");
      return t(), n("div", null, [
        e(S) ? (t(), n("div", Z, [...l[1] || (l[1] = [
          o("div", {
            class: "spinner-border",
            role: "status",
            "aria-hidden": "true"
          }, null, -1)
        ])])) : e(B) ? (t(), q(e(O), { key: 1 })) : e(V) ? (t(), n("div", ee, [
          z(i(e(c)("Failed to load this report.")) + " ", 1),
          o("a", {
            href: "",
            class: "text-decoration-underline ms-2",
            onClick: l[0] || (l[0] = b((...f) => e(y) && e(y)(...f), ["prevent"]))
          }, i(e(c)("Retry")), 1)
        ])) : e(k) ? (t(), n(_, { key: 3 }, [
          o("div", te, [
            C((t(), n("button", {
              class: "btn btn-sm btn-primary",
              id: "autorefresh",
              type: "button",
              onClick: H
            }, [
              o("span", {
                class: K(["fa", d.value ? "fa-pause" : "fa-refresh"])
              }, null, 2)
            ])), [
              [p, e(g)(e(c)("autorefresh"))]
            ])
          ]),
          U(e(W), {
            meta: e(k),
            origin: e(M),
            search: e(T)
          }, null, 8, ["meta", "origin", "search"]),
          o("div", oe, [
            o("div", ne, [
              o("h1", null, i(e(g)(e(c)("launch tasks"))), 1)
            ])
          ]),
          w.value ? (t(), n("div", se, [
            o("div", ae, i(e(c)("Sorry, You don't have any execute permissions...")), 1)
          ])) : (t(), n("div", le, [
            (t(), n(_, null, F(["column1", "column2"], (f) => o("div", {
              key: f,
              class: "col-lg-6 col-12 widget-list"
            }, [
              (t(!0), n(_, null, F(r.value[f], (a) => (t(), n("div", {
                key: a.name,
                class: "card mb-2 widget",
                "data-widget": a.name
              }, [
                o("div", {
                  class: "card-header d-flex align-items-center",
                  role: "button",
                  onClick: (L) => D(a)
                }, [
                  o("h5", ce, i(e(g)(a.title)), 1),
                  a.help_url ? (t(), n("span", {
                    key: 0,
                    class: "fa fa-question align-middle w-auto me-2",
                    onClick: b((L) => E(a.help_url), ["stop"])
                  }, null, 8, ue)) : N("", !0)
                ], 8, ie),
                C(o("div", {
                  class: "card-body collapse show",
                  "data-task": "#" + a.name,
                  innerHTML: a.html
                }, null, 8, de), [
                  [Y, !u[a.name]]
                ])
              ], 8, re))), 128))
            ])), 64))
          ]))
        ], 64)) : N("", !0)
      ]);
    };
  }
}, pe = [
  { path: "/execute/", name: "execute", component: me, meta: { app: "execute", reportKey: "freppledb.execute.views.TaskReport" } }
], fe = "/spa/api/execute/context/", ge = { app: "execute", routes: pe, contextPath: fe };
export {
  fe as contextPath,
  ge as default,
  pe as routes
};
