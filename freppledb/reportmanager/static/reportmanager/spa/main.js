import { ref as c, computed as J, watch as se, onMounted as le, openBlock as v, createElementBlock as _, Fragment as K, createVNode as Q, unref as a, createElementVNode as t, toDisplayString as u, normalizeClass as ne, createCommentVNode as x, withDirectives as T, vModelText as E, vModelCheckbox as ie, nextTick as ce, provide as de, createBlock as ue, withCtx as L, renderSlot as P, normalizeProps as M, guardReactiveProps as V } from "vue";
import { useRoute as pe, useRouter as me } from "vue-router";
import { useSpaStore as A, TitleRow as ve, t as s, capfirst as n, FreppleGrid as fe, apiGet as N, apiFetch as z, fetchReportPreferences as _e, FormatterCreatorKey as he, GridReportView as ge } from "@spa";
const ye = {
  key: 0,
  class: "row"
}, be = { class: "col mt-2" }, we = { class: "alert alert-danger" }, xe = { class: "row form-group mb-0" }, ke = { class: "col-md-5" }, Se = {
  key: 0,
  class: "row"
}, Ce = { class: "col mt-2" }, Re = { class: "alert alert-danger" }, qe = { id: "editreport" }, Te = { class: "row pt-2 pb-2" }, Le = { class: "col-form-label col-md-2 text-end" }, Pe = {
  class: "fw-bold",
  for: "id_name"
}, Me = { class: "controls col-md-10" }, Ve = ["placeholder", "readonly"], Fe = { class: "row pt-2 pb-2" }, De = { class: "col-form-label col-md-2 text-end" }, Oe = { for: "id_description" }, $e = { class: "controls col-md-10" }, Ue = ["placeholder", "readonly"], Ee = { class: "row pt-2 pb-2" }, Ne = { class: "form-check-label col-md-2 text-end" }, ze = { for: "id_public" }, Be = { class: "controls col-md-10" }, Ge = ["disabled"], He = { key: 0 }, Ie = { class: "row text-center" }, je = { class: "col-md-12" }, Je = { style: { "table-layout": "fixed", width: "100%" } }, Ke = { style: { "padding-right": "5px" } }, Qe = { class: "text-start" }, Ae = ["readonly"], We = { style: { width: "28em", "padding-left": "5px", "padding-right": "10px" } }, Xe = ["innerHTML"], Ye = {
  key: 1,
  class: "mt-3"
}, Ze = {
  __name: "ReportManagerView",
  setup(F) {
    const q = pe(), w = me(), m = A(), f = c(null), d = c(""), y = c(""), l = c(!1), p = c(""), i = c(!1), D = c(!1), O = c(""), b = c(""), k = c(!1), S = c(null), G = c(null), W = c(null);
    let $ = !1;
    const h = J(() => q.params.id || ""), X = J(
      () => m.prefix + "/reportmanager/" + h.value + "/"
    );
    function U(o) {
      return new URLSearchParams(o).toString();
    }
    async function H() {
      b.value = "", k.value = !1, D.value = !1, $ = !0;
      try {
        const o = h.value ? `/spa/api/reportmanager/?id=${encodeURIComponent(h.value)}` : "/spa/api/reportmanager/", e = await N(o, m);
        f.value = e.report, i.value = !!e.can_edit, d.value = e.report && e.report.name || "", y.value = e.report && e.report.description || "", l.value = !!(e.report && e.report.public), p.value = e.report && e.report.sql || "";
      } catch {
        f.value = null, i.value = !1, D.value = !0;
      }
      $ = !1, k.value = !1, await Promise.all([Y(), Z()]);
    }
    async function Y() {
      try {
        O.value = await N("/reportmanager/schema/", m);
      } catch {
        O.value = "";
      }
    }
    async function Z() {
      if (S.value = null, !!h.value)
        try {
          const o = await N(
            `/reportmanager/${h.value}/?format=meta`,
            m
          );
          if (o && typeof o == "object") {
            const e = await _e(m, o.reportkey);
            S.value = {
              ...o,
              preferences: e,
              favorites: e.favorites || {}
            };
          }
        } catch {
          S.value = null;
        }
    }
    async function ee(o) {
      if (!i.value) return;
      const e = o.target.closest(".schema-header");
      if (e) {
        const r = e.nextElementSibling;
        if (!(r != null && r.classList.contains("collapse"))) return;
        o.preventDefault();
        const C = r.classList.contains("show");
        window.bootstrap.Collapse.getOrCreateInstance(r, {
          toggle: !1
        }).toggle();
        const g = e.querySelector("span.fa");
        g && (g.classList.toggle("fa-plus", C), g.classList.toggle("fa-minus", !C));
      } else {
        const r = o.target.closest("a.schemafield");
        if (!r) return;
        o.preventDefault();
        const C = r.querySelector("code"), g = C ? C.textContent : "";
        if (!g) return;
        const R = G.value;
        if (!R) {
          p.value += g + ", ";
          return;
        }
        const I = R.selectionStart || 0, re = R.selectionEnd || 0;
        p.value = p.value.substring(0, I) + g + ", " + p.value.substring(re);
        const j = I + g.length + 2;
        await ce(), R.focus(), R.setSelectionRange(j, j);
      }
    }
    async function te() {
      if (!i.value) return;
      const o = {
        sql: p.value,
        save: "true",
        name: d.value,
        public: l.value ? "true" : "false",
        description: y.value
      };
      h.value && (o.id = h.value);
      try {
        const e = await z(
          "/reportmanager/",
          {
            method: "POST",
            body: U(o),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          m
        ), r = typeof e == "string" ? JSON.parse(e) : e;
        r.status === "ok" ? (k.value = !1, w.push("/reportmanager/" + r.id + "/"), await H()) : b.value = n(s("Saving the report failed")) + " : " + r.status;
      } catch {
        b.value = n(s("Saving the report failed"));
      }
    }
    async function ae() {
      if (i.value)
        try {
          const o = await z(
            "/reportmanager/",
            {
              method: "POST",
              body: U({ sql: p.value, format: "true" }),
              headers: { "Content-Type": "application/x-www-form-urlencoded" }
            },
            m
          ), e = typeof o == "string" ? JSON.parse(o) : o;
          e.formatted !== void 0 && (p.value = e.formatted);
        } catch {
        }
    }
    async function oe() {
      if (i.value)
        try {
          const o = await z(
            "/reportmanager/",
            {
              method: "POST",
              body: U({ id: h.value, delete: "true" }),
              headers: { "Content-Type": "application/x-www-form-urlencoded" }
            },
            m
          );
          o === "ok" || o === '"ok"' ? w.push("/data/reportmanager/sqlreport/") : b.value = n(s("Deleting the report failed"));
        } catch {
          b.value = n(s("Deleting the report failed"));
        }
    }
    return se([p, d, y, l], () => {
      !$ && i.value && (k.value = !0);
    }), le(H), (o, e) => (v(), _(K, null, [
      Q(a(ve), {
        title: a(s)("Add custom report"),
        "help-url": "user-interface/report-manager.html"
      }, null, 8, ["title"]),
      t("div", null, [
        D.value ? (v(), _("div", ye, [
          t("div", be, [
            t("div", we, u(a(n)(a(s)("Permission denied"))), 1)
          ])
        ])) : (v(), _(K, { key: 1 }, [
          t("div", xe, [
            t("div", ke, [
              i.value ? (v(), _("button", {
                key: 0,
                class: ne(["btn me-1", k.value ? "btn-danger" : "btn-primary"]),
                onClick: te
              }, u(a(n)(a(s)("save"))), 3)) : x("", !0),
              i.value ? (v(), _("button", {
                key: 1,
                class: "btn btn-primary",
                onClick: ae
              }, u(a(n)(a(s)("format SQL query"))), 1)) : x("", !0),
              i.value && f.value && f.value.id ? (v(), _("button", {
                key: 2,
                class: "btn btn-primary",
                onClick: oe
              }, u(a(n)(a(s)("Delete"))), 1)) : x("", !0)
            ])
          ]),
          b.value ? (v(), _("div", Se, [
            t("div", Ce, [
              t("div", Re, u(b.value), 1)
            ])
          ])) : x("", !0),
          t("div", qe, [
            t("div", Te, [
              t("div", Le, [
                t("label", Pe, u(a(n)(a(s)("name"))) + ":", 1)
              ]),
              t("div", Me, [
                T(t("input", {
                  id: "id_name",
                  "onUpdate:modelValue": e[0] || (e[0] = (r) => d.value = r),
                  type: "text",
                  class: "form-control vTextField",
                  maxlength: "300",
                  placeholder: a(n)(a(s)("name")),
                  readonly: !i.value
                }, null, 8, Ve), [
                  [E, d.value]
                ])
              ])
            ]),
            t("div", Fe, [
              t("div", De, [
                t("label", Oe, u(a(n)(a(s)("description"))) + ":", 1)
              ]),
              t("div", $e, [
                T(t("input", {
                  id: "id_description",
                  "onUpdate:modelValue": e[1] || (e[1] = (r) => y.value = r),
                  type: "text",
                  class: "form-control vTextField",
                  maxlength: "500",
                  placeholder: a(n)(a(s)("description")),
                  readonly: !i.value
                }, null, 8, Ue), [
                  [E, y.value]
                ])
              ])
            ]),
            t("div", Ee, [
              t("div", Ne, [
                t("label", ze, u(a(n)(a(s)("public"))) + ":", 1)
              ]),
              t("div", Be, [
                T(t("input", {
                  id: "id_public",
                  "onUpdate:modelValue": e[2] || (e[2] = (r) => l.value = r),
                  class: "form-check-input",
                  type: "checkbox",
                  style: { transform: "scale(1.5)" },
                  disabled: !i.value
                }, null, 8, Ge), [
                  [ie, l.value]
                ]),
                l.value && f.value && f.value.user ? (v(), _("span", He, "    " + u(a(s)("owned by")) + " " + u(f.value.user.username), 1)) : x("", !0)
              ])
            ]),
            t("div", Ie, [
              t("div", je, [
                t("table", Je, [
                  t("tr", null, [
                    t("td", Ke, [
                      t("h5", Qe, u(a(n)(a(s)("SQL query"))), 1),
                      T(t("textarea", {
                        ref_key: "statements",
                        ref: G,
                        "onUpdate:modelValue": e[3] || (e[3] = (r) => p.value = r),
                        rows: "10",
                        class: "form-control w-100 font-monospace",
                        style: { height: "200px", resize: "none", "font-size": "1.25em", "font-family": "courier" },
                        readonly: !i.value
                      }, null, 8, Ae), [
                        [E, p.value]
                      ])
                    ]),
                    t("td", We, [
                      t("h5", null, u(a(n)(a(s)("schema"))), 1),
                      t("div", {
                        ref_key: "schema",
                        ref: W,
                        style: { "overflow-y": "scroll", height: "200px" },
                        innerHTML: O.value,
                        onClick: ee
                      }, null, 8, Xe)
                    ])
                  ])
                ])
              ])
            ])
          ]),
          S.value ? (v(), _("div", Ye, [
            Q(a(fe), {
              meta: S.value,
              origin: X.value
            }, null, 8, ["meta", "origin"])
          ])) : x("", !0)
        ], 64))
      ])
    ], 64));
  }
}, et = {
  __name: "ReportListView",
  setup(F) {
    const w = A().prefix || "";
    function m(d, y, l) {
      return '<a href="' + w + "/reportmanager/" + l.id + '/">' + d + '<span class="ps-2 fa fa-caret-right"></span></a><br>';
    }
    function f() {
      return {
        globals: { reportlink: m, dont_show_related_objects_for_deletion: !0 }
      };
    }
    return de(he, f), (d, y) => (v(), ue(a(ge), null, {
      save_undo_buttons: L((l) => [
        P(d.$slots, "save_undo_buttons", M(V(l)))
      ]),
      toolicons: L((l) => [
        P(d.$slots, "toolicons", M(V(l)))
      ]),
      "toolicons-extra": L((l) => [
        P(d.$slots, "toolicons-extra", M(V(l)))
      ]),
      after_table: L((l) => [
        P(d.$slots, "after_table", M(V(l)))
      ]),
      _: 3
    }));
  }
}, B = (F, q, w) => ({
  path: F,
  name: q,
  component: Ze,
  meta: { app: "reportmanager", reportKey: w }
}), tt = [
  // The SQL editor: a new report, an existing report, and the classic
  // "add report" url (which opens the same editor on a blank report).
  B(
    "/reportmanager/",
    "reportmanager",
    "freppledb.reportmanager.views.ReportManager"
  ),
  B(
    "/reportmanager/:id(.+)/",
    "reportmanager-detail",
    "freppledb.reportmanager.views.ReportManager"
  ),
  B(
    "/data/reportmanager/sqlreport/add/",
    "reportmanager-add",
    "freppledb.reportmanager.views.ReportManager"
  ),
  // The list of saved SQL reports. ReportListView owns its formatters.
  {
    path: "/data/reportmanager/sqlreport/",
    name: "reportmanager-sqlreport-list",
    component: et,
    meta: {
      app: "reportmanager",
      reportKey: "freppledb.reportmanager.views.ReportList"
    }
  }
], at = "reportmanager", ot = 600, nt = { app: at, order: ot, routes: tt };
export {
  at as app,
  nt as default,
  ot as order,
  tt as routes
};
