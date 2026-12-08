import { ref as p, computed as I, watch as te, onMounted as oe, openBlock as b, createElementBlock as S, Fragment as ae, createElementVNode as e, toDisplayString as c, unref as o, normalizeClass as re, createCommentVNode as R, withDirectives as q, vModelText as $, vModelCheckbox as se, createVNode as ne, nextTick as le, provide as ie, createBlock as ce, withCtx as T, renderSlot as L, normalizeProps as M, guardReactiveProps as P } from "vue";
import { useRoute as de, useRouter as pe } from "vue-router";
import { useSpaStore as j, capfirst as l, t as n, FreppleGrid as ue, apiGet as U, apiFetch as N, fetchReportPreferences as me, FormatterCreatorKey as fe, GridReportView as ve } from "@spa";
const he = { class: "row mt-3" }, _e = { class: "col" }, ge = { class: "row form-group mb-0" }, be = { class: "col-md-5" }, ye = {
  key: 0,
  class: "row"
}, we = { class: "col mt-2" }, xe = { class: "alert alert-danger" }, ke = { id: "editreport" }, Se = { class: "row pt-2 pb-2" }, Ce = { class: "col-form-label col-md-2 text-end" }, Re = {
  class: "fw-bold",
  for: "id_name"
}, qe = { class: "controls col-md-10" }, Te = ["placeholder"], Le = { class: "row pt-2 pb-2" }, Me = { class: "col-form-label col-md-2 text-end" }, Pe = { for: "id_description" }, Ve = { class: "controls col-md-10" }, De = ["placeholder"], Fe = { class: "row pt-2 pb-2" }, Oe = { class: "form-check-label col-md-2 text-end" }, $e = { for: "id_public" }, Ue = { class: "controls col-md-10" }, Ne = { key: 0 }, ze = { class: "row text-center" }, Be = { class: "col-md-12" }, Ee = { style: { "table-layout": "fixed", width: "100%" } }, He = { style: { "padding-right": "5px" } }, Ge = { class: "text-start" }, Ie = { style: { width: "28em", "padding-left": "5px", "padding-right": "10px" } }, je = ["innerHTML"], Je = {
  key: 1,
  class: "mt-3"
}, Ke = {
  __name: "ReportManagerView",
  setup(V) {
    const C = de(), g = pe(), u = j(), m = p(null), i = p(""), h = p(""), s = p(!1), d = p(""), D = p(""), _ = p(""), y = p(!1), w = p(null), B = p(null), J = p(null);
    let F = !1;
    const f = I(() => C.params.id || ""), K = I(
      () => u.prefix + "/reportmanager/" + f.value + "/"
    );
    function O(a) {
      return new URLSearchParams(a).toString();
    }
    async function E() {
      _.value = "", y.value = !1, F = !0;
      try {
        const a = f.value ? `/spa/api/reportmanager/?id=${encodeURIComponent(f.value)}` : "/spa/api/reportmanager/", t = await U(a, u);
        m.value = t.report, i.value = t.report && t.report.name || "", h.value = t.report && t.report.description || "", s.value = !!(t.report && t.report.public), d.value = t.report && t.report.sql || "";
      } catch {
        m.value = null;
      }
      F = !1, y.value = !1, await Promise.all([Q(), A()]);
    }
    async function Q() {
      try {
        D.value = await U("/reportmanager/schema/", u);
      } catch {
        D.value = "";
      }
    }
    async function A() {
      if (w.value = null, !!f.value)
        try {
          const a = await U(
            `/reportmanager/${f.value}/?format=meta`,
            u
          );
          if (a && typeof a == "object") {
            const t = await me(u, a.reportkey);
            w.value = {
              ...a,
              preferences: t,
              favorites: t.favorites || {}
            };
          }
        } catch {
          w.value = null;
        }
    }
    async function W(a) {
      const t = a.target.closest(".schema-header");
      if (t) {
        const r = t.nextElementSibling;
        if (!(r != null && r.classList.contains("collapse"))) return;
        a.preventDefault();
        const x = r.classList.contains("show");
        window.bootstrap.Collapse.getOrCreateInstance(r, { toggle: !1 }).toggle();
        const v = t.querySelector("span.fa");
        v && (v.classList.toggle("fa-plus", x), v.classList.toggle("fa-minus", !x));
      } else {
        const r = a.target.closest("a.schemafield");
        if (!r) return;
        a.preventDefault();
        const x = r.querySelector("code"), v = x ? x.textContent : "";
        if (!v) return;
        const k = B.value;
        if (!k) {
          d.value += v + ", ";
          return;
        }
        const H = k.selectionStart || 0, ee = k.selectionEnd || 0;
        d.value = d.value.substring(0, H) + v + ", " + d.value.substring(ee);
        const G = H + v.length + 2;
        await le(), k.focus(), k.setSelectionRange(G, G);
      }
    }
    async function X() {
      const a = {
        sql: d.value,
        save: "true",
        name: i.value,
        public: s.value ? "true" : "false",
        description: h.value
      };
      f.value && (a.id = f.value);
      try {
        const t = await N(
          "/reportmanager/",
          {
            method: "POST",
            body: O(a),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          u
        ), r = typeof t == "string" ? JSON.parse(t) : t;
        r.status === "ok" ? (y.value = !1, g.push("/reportmanager/" + r.id + "/"), await E()) : _.value = l(n("Saving the report failed")) + " : " + r.status;
      } catch {
        _.value = l(n("Saving the report failed"));
      }
    }
    async function Y() {
      try {
        const a = await N(
          "/reportmanager/",
          {
            method: "POST",
            body: O({ sql: d.value, format: "true" }),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          u
        ), t = typeof a == "string" ? JSON.parse(a) : a;
        t.formatted !== void 0 && (d.value = t.formatted);
      } catch {
      }
    }
    async function Z() {
      try {
        const a = await N(
          "/reportmanager/",
          {
            method: "POST",
            body: O({ id: f.value, delete: "true" }),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          u
        );
        a === "ok" || a === '"ok"' ? g.push("/data/reportmanager/sqlreport/") : _.value = l(n("Deleting the report failed"));
      } catch {
        _.value = l(n("Deleting the report failed"));
      }
    }
    return te([d, i, h, s], () => {
      F || (y.value = !0);
    }), oe(E), (a, t) => (b(), S(ae, null, [
      e("div", he, [
        e("div", _e, [
          e("h1", null, c(o(l)(o(n)("Add custom report"))), 1)
        ]),
        t[4] || (t[4] = e("div", { class: "col-auto d-flex ms-auto align-items-top" }, [
          e("h1", null, [
            e("a", {
              class: "ms-1",
              href: "/static/doc/user-interface/report-manager.html",
              target: "_blank",
              "data-bs-toggle": "tooltip",
              "data-bs-placement": "top",
              "data-bs-offset": "0,7",
              "data-bs-title": "{{ capfirst(t('Help')) }} "
            }, [
              e("span", { class: "fa fa-question" })
            ])
          ])
        ], -1))
      ]),
      e("div", null, [
        e("div", ge, [
          e("div", be, [
            e("button", {
              class: re(["btn me-1", y.value ? "btn-danger" : "btn-primary"]),
              onClick: X
            }, c(o(l)(o(n)("save"))), 3),
            e("button", {
              class: "btn btn-primary",
              onClick: Y
            }, c(o(l)(o(n)("format SQL query"))), 1),
            m.value && m.value.id ? (b(), S("button", {
              key: 0,
              class: "btn btn-primary",
              onClick: Z
            }, c(o(l)(o(n)("Delete"))), 1)) : R("", !0)
          ])
        ]),
        _.value ? (b(), S("div", ye, [
          e("div", we, [
            e("div", xe, c(_.value), 1)
          ])
        ])) : R("", !0),
        e("div", ke, [
          e("div", Se, [
            e("div", Ce, [
              e("label", Re, c(o(l)(o(n)("name"))) + ":", 1)
            ]),
            e("div", qe, [
              q(e("input", {
                id: "id_name",
                "onUpdate:modelValue": t[0] || (t[0] = (r) => i.value = r),
                type: "text",
                class: "form-control vTextField",
                maxlength: "300",
                placeholder: o(l)(o(n)("name"))
              }, null, 8, Te), [
                [$, i.value]
              ])
            ])
          ]),
          e("div", Le, [
            e("div", Me, [
              e("label", Pe, c(o(l)(o(n)("description"))) + ":", 1)
            ]),
            e("div", Ve, [
              q(e("input", {
                id: "id_description",
                "onUpdate:modelValue": t[1] || (t[1] = (r) => h.value = r),
                type: "text",
                class: "form-control vTextField",
                maxlength: "500",
                placeholder: o(l)(o(n)("description"))
              }, null, 8, De), [
                [$, h.value]
              ])
            ])
          ]),
          e("div", Fe, [
            e("div", Oe, [
              e("label", $e, c(o(l)(o(n)("public"))) + ":", 1)
            ]),
            e("div", Ue, [
              q(e("input", {
                id: "id_public",
                "onUpdate:modelValue": t[2] || (t[2] = (r) => s.value = r),
                class: "form-check-input",
                type: "checkbox",
                style: { transform: "scale(1.5)" }
              }, null, 512), [
                [se, s.value]
              ]),
              s.value && m.value && m.value.user ? (b(), S("span", Ne, "    " + c(o(n)("owned by")) + " " + c(m.value.user.username), 1)) : R("", !0)
            ])
          ]),
          e("div", ze, [
            e("div", Be, [
              e("table", Ee, [
                e("tr", null, [
                  e("td", He, [
                    e("h5", Ge, c(o(l)(o(n)("SQL query"))), 1),
                    q(e("textarea", {
                      ref_key: "statements",
                      ref: B,
                      "onUpdate:modelValue": t[3] || (t[3] = (r) => d.value = r),
                      rows: "10",
                      class: "form-control w-100 font-monospace",
                      style: { height: "200px", resize: "none", "font-size": "1.25em", "font-family": "courier" }
                    }, null, 512), [
                      [$, d.value]
                    ])
                  ]),
                  e("td", Ie, [
                    e("h5", null, c(o(l)(o(n)("schema"))), 1),
                    e("div", {
                      ref_key: "schema",
                      ref: J,
                      style: { "overflow-y": "scroll", height: "200px" },
                      innerHTML: D.value,
                      onClick: W
                    }, null, 8, je)
                  ])
                ])
              ])
            ])
          ])
        ]),
        w.value ? (b(), S("div", Je, [
          ne(o(ue), {
            meta: w.value,
            origin: K.value
          }, null, 8, ["meta", "origin"])
        ])) : R("", !0)
      ])
    ], 64));
  }
}, Qe = {
  __name: "ReportListView",
  setup(V) {
    const g = j().prefix || "";
    function u(i, h, s) {
      return '<a href="' + g + "/reportmanager/" + s.id + '/">' + i + '<span class="ps-2 fa fa-caret-right"></span></a><br>';
    }
    function m() {
      return {
        globals: { reportlink: u, dont_show_related_objects_for_deletion: !0 }
      };
    }
    return ie(fe, m), (i, h) => (b(), ce(o(ve), null, {
      save_undo_buttons: T((s) => [
        L(i.$slots, "save_undo_buttons", M(P(s)))
      ]),
      toolicons: T((s) => [
        L(i.$slots, "toolicons", M(P(s)))
      ]),
      "toolicons-extra": T((s) => [
        L(i.$slots, "toolicons-extra", M(P(s)))
      ]),
      after_table: T((s) => [
        L(i.$slots, "after_table", M(P(s)))
      ]),
      _: 3
    }));
  }
}, z = (V, C, g) => ({
  path: V,
  name: C,
  component: Ke,
  meta: { app: "reportmanager", reportKey: g }
}), Ae = [
  // The SQL editor: a new report, an existing report, and the classic
  // "add report" url (which opens the same editor on a blank report).
  z(
    "/reportmanager/",
    "reportmanager",
    "freppledb.reportmanager.views.ReportManager"
  ),
  z(
    "/reportmanager/:id(.+)/",
    "reportmanager-detail",
    "freppledb.reportmanager.views.ReportManager"
  ),
  z(
    "/data/reportmanager/sqlreport/add/",
    "reportmanager-add",
    "freppledb.reportmanager.views.ReportManager"
  ),
  // The list of saved SQL reports. ReportListView owns its formatters.
  {
    path: "/data/reportmanager/sqlreport/",
    name: "reportmanager-sqlreport-list",
    component: Qe,
    meta: {
      app: "reportmanager",
      reportKey: "freppledb.reportmanager.views.ReportList"
    }
  }
], We = "reportmanager", Xe = 600, tt = { app: We, order: Xe, routes: Ae };
export {
  We as app,
  tt as default,
  Xe as order,
  Ae as routes
};
