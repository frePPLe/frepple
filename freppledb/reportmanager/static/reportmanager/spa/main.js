import { ref as c, computed as D, watch as W, onMounted as ce, onBeforeUnmount as pe, openBlock as h, createElementBlock as _, Fragment as X, createVNode as Q, unref as o, createElementVNode as e, toDisplayString as i, normalizeClass as me, createCommentVNode as w, withDirectives as L, vModelText as I, vModelCheckbox as ve, vShow as fe, nextTick as he, provide as ge, resolveComponent as _e, createBlock as ye, withCtx as S, createTextVNode as T, renderSlot as P, normalizeProps as E, guardReactiveProps as U } from "vue";
import { useRoute as be, useRouter as we } from "vue-router";
import { useSpaStore as Z, t as l, TitleRow as xe, capfirst as u, FreppleGrid as ke, apiGet as Y, apiPost as G, fetchReportPreferences as Se, FormatterCreatorKey as Ce, GridReportView as Re } from "@spa";
const qe = {
  key: 0,
  class: "row"
}, Le = { class: "col mt-2" }, Te = { class: "alert alert-danger" }, Ve = { class: "row form-group mb-0" }, Me = { class: "col-md-5" }, De = ["title"], Pe = {
  key: 0,
  class: "row"
}, Ee = { class: "col mt-2" }, Ue = { class: "alert alert-danger" }, $e = { id: "editreport" }, Fe = { class: "row pt-2 pb-2" }, Be = { class: "col-form-label col-md-2 text-end" }, Ne = {
  class: "fw-bold",
  for: "id_name"
}, Oe = { class: "controls col-md-10" }, ze = ["placeholder", "readonly"], Ie = { class: "row pt-2 pb-2" }, Ye = { class: "col-form-label col-md-2 text-end" }, Ge = { for: "id_description" }, He = { class: "controls col-md-10" }, Qe = ["placeholder", "readonly"], je = { class: "row pt-2 pb-2" }, Ae = { class: "form-check-label col-md-2 text-end" }, Je = { for: "id_public" }, Ke = { class: "controls col-md-10" }, We = ["disabled"], Xe = { key: 0 }, Ze = { class: "row text-center" }, et = { class: "col-md-12" }, tt = { style: { "table-layout": "fixed", width: "100%" } }, ot = { style: { "padding-right": "5px" } }, rt = { class: "text-start" }, at = ["readonly"], lt = { style: { width: "28em", "padding-left": "5px", "padding-right": "10px" } }, nt = ["innerHTML"], st = {
  key: 1,
  class: "mt-3"
}, it = {
  __name: "ReportManagerView",
  setup($) {
    const V = be(), x = we(), m = Z(), p = c(null), v = c(""), a = c(""), g = c(!1), s = c(""), d = c(!1), F = c(!1), B = c(""), b = c(""), k = c(!1), C = c(null), j = c(null), ee = c(null), M = c(!0), te = D(
      () => p.value && p.value.name ? p.value.name : l("Add custom report")
    ), oe = D(() => {
      if (!g.value || !p.value || !p.value.user) return !1;
      const r = p.value.user.username, t = m.user && m.user.username;
      return !!r && r !== t;
    });
    let N = !1;
    const f = D(() => V.params.id || ""), re = D(
      () => m.prefix + "/reportmanager/" + f.value + "/"
    );
    function O(r) {
      return new URLSearchParams(r).toString();
    }
    async function z() {
      b.value = "", k.value = !1, F.value = !1, N = !0;
      try {
        const r = f.value ? `/spa/api/reportmanager/?id=${encodeURIComponent(f.value)}` : "/spa/api/reportmanager/", t = await Y(r, m);
        p.value = t.report, d.value = !!t.can_edit, v.value = t.report && t.report.name || "", a.value = t.report && t.report.description || "", g.value = !!(t.report && t.report.public), s.value = t.report && t.report.sql || "";
      } catch {
        p.value = null, d.value = !1, F.value = !0;
      }
      M.value = !f.value, N = !1, k.value = !1, await Promise.all([ae(), le()]);
    }
    async function ae() {
      try {
        B.value = await Y("/reportmanager/schema/", m);
      } catch {
        B.value = "";
      }
    }
    async function le() {
      if (C.value = null, !!f.value)
        try {
          const r = await Y(
            `/reportmanager/${f.value}/?format=meta`,
            m
          );
          if (r && typeof r == "object") {
            const t = await Se(m, r.reportkey);
            C.value = {
              ...r,
              preferences: t,
              favorites: t.favorites || {}
            };
          }
        } catch {
          C.value = null;
        }
    }
    async function ne(r) {
      if (!d.value) return;
      const t = r.target.closest(".schema-header");
      if (t) {
        const n = t.nextElementSibling;
        if (!(n != null && n.classList.contains("collapse"))) return;
        r.preventDefault();
        const R = n.classList.contains("show");
        window.bootstrap.Collapse.getOrCreateInstance(n, {
          toggle: !1
        }).toggle();
        const y = t.querySelector("span.fa");
        y && (y.classList.toggle("fa-plus", R), y.classList.toggle("fa-minus", !R));
      } else {
        const n = r.target.closest("a.schemafield");
        if (!n) return;
        r.preventDefault();
        const R = n.querySelector("code"), y = R ? R.textContent : "";
        if (!y) return;
        const q = j.value;
        if (!q) {
          s.value += y + ", ";
          return;
        }
        const J = q.selectionStart || 0, de = q.selectionEnd || 0;
        s.value = s.value.substring(0, J) + y + ", " + s.value.substring(de);
        const K = J + y.length + 2;
        await he(), q.focus(), q.setSelectionRange(K, K);
      }
    }
    async function se() {
      if (!d.value) return;
      const r = {
        sql: s.value,
        save: "true",
        name: v.value,
        public: g.value ? "true" : "false",
        description: a.value
      };
      f.value && (r.id = f.value);
      try {
        const t = await G(
          "/reportmanager/",
          {
            body: O(r),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          m
        ), n = typeof t == "string" ? JSON.parse(t) : t;
        n.status === "ok" ? (k.value = !1, x.push("/reportmanager/" + n.id + "/"), await z()) : b.value = u(l("Saving the report failed")) + " : " + n.status;
      } catch {
        b.value = u(l("Saving the report failed"));
      }
    }
    async function ie() {
      if (d.value)
        try {
          const r = await G(
            "/reportmanager/",
            {
              body: O({ sql: s.value, format: "true" }),
              headers: { "Content-Type": "application/x-www-form-urlencoded" }
            },
            m
          ), t = typeof r == "string" ? JSON.parse(r) : r;
          t.formatted !== void 0 && (s.value = t.formatted);
        } catch {
        }
    }
    async function ue() {
      if (d.value)
        try {
          const r = await G(
            "/reportmanager/",
            {
              body: O({ id: f.value, delete: "true" }),
              headers: { "Content-Type": "application/x-www-form-urlencoded" }
            },
            m
          );
          r === "ok" || r === '"ok"' ? x.push("/data/reportmanager/sqlreport/") : b.value = u(l("Deleting the report failed"));
        } catch {
          b.value = u(l("Deleting the report failed"));
        }
    }
    W([s, v, a, g], () => {
      !N && d.value && (k.value = !0);
    });
    function A(r) {
      k.value && r.preventDefault();
    }
    return W(f, z), ce(() => {
      window.addEventListener("beforeunload", A), z();
    }), pe(() => {
      window.removeEventListener("beforeunload", A);
    }), (r, t) => (h(), _(X, null, [
      Q(o(xe), {
        title: te.value,
        "help-url": "user-interface/report-manager.html"
      }, null, 8, ["title"]),
      e("div", null, [
        F.value ? (h(), _("div", qe, [
          e("div", Le, [
            e("div", Te, i(o(u)(o(l)("Permission denied"))), 1)
          ])
        ])) : (h(), _(X, { key: 1 }, [
          e("div", Ve, [
            e("div", Me, [
              d.value ? (h(), _("button", {
                key: 0,
                class: me(["btn me-1", k.value ? "btn-danger" : "btn-primary"]),
                onClick: se
              }, i(o(u)(o(l)("save"))), 3)) : w("", !0),
              d.value ? (h(), _("button", {
                key: 1,
                class: "btn btn-primary",
                onClick: ie
              }, i(o(u)(o(l)("format SQL query"))), 1)) : w("", !0),
              d.value && p.value && p.value.id ? (h(), _("button", {
                key: 2,
                class: "btn btn-primary",
                onClick: ue
              }, i(o(u)(o(l)("Delete"))), 1)) : w("", !0),
              f.value ? (h(), _("button", {
                key: 3,
                class: "btn btn-primary",
                onClick: t[0] || (t[0] = (n) => M.value = !M.value),
                title: o(u)(o(l)("edit"))
              }, [...t[5] || (t[5] = [
                e("span", { class: "fa fa-pencil" }, null, -1)
              ])], 8, De)) : w("", !0)
            ])
          ]),
          b.value ? (h(), _("div", Pe, [
            e("div", Ee, [
              e("div", Ue, i(b.value), 1)
            ])
          ])) : w("", !0),
          L(e("div", $e, [
            e("div", Fe, [
              e("div", Be, [
                e("label", Ne, i(o(u)(o(l)("name"))) + ":", 1)
              ]),
              e("div", Oe, [
                L(e("input", {
                  id: "id_name",
                  "onUpdate:modelValue": t[1] || (t[1] = (n) => v.value = n),
                  type: "text",
                  class: "form-control vTextField",
                  maxlength: "300",
                  placeholder: o(u)(o(l)("name")),
                  readonly: !d.value
                }, null, 8, ze), [
                  [I, v.value]
                ])
              ])
            ]),
            e("div", Ie, [
              e("div", Ye, [
                e("label", Ge, i(o(u)(o(l)("description"))) + ":", 1)
              ]),
              e("div", He, [
                L(e("input", {
                  id: "id_description",
                  "onUpdate:modelValue": t[2] || (t[2] = (n) => a.value = n),
                  type: "text",
                  class: "form-control vTextField",
                  maxlength: "500",
                  placeholder: o(u)(o(l)("description")),
                  readonly: !d.value
                }, null, 8, Qe), [
                  [I, a.value]
                ])
              ])
            ]),
            e("div", je, [
              e("div", Ae, [
                e("label", Je, i(o(u)(o(l)("public"))) + ":", 1)
              ]),
              e("div", Ke, [
                L(e("input", {
                  id: "id_public",
                  "onUpdate:modelValue": t[3] || (t[3] = (n) => g.value = n),
                  class: "form-check-input",
                  type: "checkbox",
                  style: { transform: "scale(1.5)" },
                  disabled: !d.value
                }, null, 8, We), [
                  [ve, g.value]
                ]),
                oe.value ? (h(), _("span", Xe, "    " + i(o(l)("owned by")) + " " + i(p.value.user.username), 1)) : w("", !0)
              ])
            ]),
            e("div", Ze, [
              e("div", et, [
                e("table", tt, [
                  e("tr", null, [
                    e("td", ot, [
                      e("h5", rt, i(o(u)(o(l)("SQL query"))), 1),
                      L(e("textarea", {
                        ref_key: "statements",
                        ref: j,
                        "onUpdate:modelValue": t[4] || (t[4] = (n) => s.value = n),
                        rows: "10",
                        class: "form-control w-100 font-monospace",
                        style: { height: "200px", resize: "vertical", "font-size": "1.25em", "font-family": "courier" },
                        readonly: !d.value
                      }, null, 8, at), [
                        [I, s.value]
                      ])
                    ]),
                    e("td", lt, [
                      e("h5", null, i(o(u)(o(l)("schema"))), 1),
                      e("div", {
                        ref_key: "schema",
                        ref: ee,
                        style: { "overflow-y": "scroll", height: "200px" },
                        innerHTML: B.value,
                        onClick: ne
                      }, null, 8, nt)
                    ])
                  ])
                ])
              ])
            ])
          ], 512), [
            [fe, M.value]
          ]),
          C.value ? (h(), _("div", st, [
            Q(o(ke), {
              meta: C.value,
              origin: re.value
            }, null, 8, ["meta", "origin"])
          ])) : w("", !0)
        ], 64))
      ])
    ], 64));
  }
}, ut = {
  __name: "ReportListView",
  setup($) {
    const x = Z().prefix || "";
    function m(v, a, g) {
      return '<a href="' + x + "/reportmanager/" + g.id + '/">' + v + '<span class="ps-2 fa fa-caret-right"></span></a><br>';
    }
    function p() {
      return {
        globals: { reportlink: m, dont_show_related_objects_for_deletion: !0 }
      };
    }
    return ge(Ce, p), (v, a) => {
      const g = _e("router-link");
      return h(), ye(o(Re), {
        title: o(l)("my reports"),
        "help-url": "user-interface/report-manager.html"
      }, {
        save_undo_buttons: S((s) => [
          P(v.$slots, "save_undo_buttons", E(U(s)))
        ]),
        toolicons: S((s) => [
          P(v.$slots, "toolicons", E(U(s)))
        ]),
        "toolicons-extra": S((s) => [
          P(v.$slots, "toolicons-extra", E(U(s)))
        ]),
        after_table: S((s) => [
          P(v.$slots, "after_table", E(U(s)))
        ]),
        "empty-message": S(() => [
          e("h3", null, i(o(l)("You didn't find the exact report you need? Do not despair!")), 1),
          a[0] || (a[0] = e("br", null, null, -1)),
          T(" " + i(o(l)("You can add custom reports by writing a SQL query.")), 1),
          a[1] || (a[1] = e("br", null, null, -1)),
          a[2] || (a[2] = e("br", null, null, -1)),
          T(" " + i(o(l)("Your custom report will show up in the navigation menu.")), 1),
          a[3] || (a[3] = e("br", null, null, -1)),
          T(" " + i(o(l)(
            "It will have the same filter, sort and export functionalities as all other reports."
          )), 1),
          a[4] || (a[4] = e("br", null, null, -1)),
          T(" " + i(o(l)(
            "You can choose to keep the report private or share it with other users."
          )), 1),
          a[5] || (a[5] = e("br", null, null, -1)),
          a[6] || (a[6] = e("br", null, null, -1)),
          a[7] || (a[7] = e("br", null, null, -1)),
          Q(g, {
            class: "btn btn-primary",
            to: "/data/reportmanager/sqlreport/add/"
          }, {
            default: S(() => [
              T(i(o(l)("Add custom report")), 1)
            ]),
            _: 1
          }),
          a[8] || (a[8] = e("br", null, null, -1))
        ]),
        _: 3
      }, 8, ["title"]);
    };
  }
}, H = ($, V, x) => ({
  path: $,
  name: V,
  component: it,
  meta: { app: "reportmanager", reportKey: x }
}), dt = [
  // The SQL editor: a new report, an existing report, and the classic
  // "add report" url (which opens the same editor on a blank report).
  H(
    "/reportmanager/",
    "reportmanager",
    "freppledb.reportmanager.views.ReportManager"
  ),
  H(
    "/reportmanager/:id(.+)/",
    "reportmanager-detail",
    "freppledb.reportmanager.views.ReportManager"
  ),
  H(
    "/data/reportmanager/sqlreport/add/",
    "reportmanager-add",
    "freppledb.reportmanager.views.ReportManager"
  ),
  // The list of saved SQL reports. ReportListView owns its formatters.
  {
    path: "/data/reportmanager/sqlreport/",
    name: "reportmanager-sqlreport-list",
    component: ut,
    meta: {
      app: "reportmanager",
      reportKey: "freppledb.reportmanager.views.ReportList"
    }
  }
], ct = "reportmanager", pt = 600, ht = { app: ct, order: pt, routes: dt };
export {
  ct as app,
  ht as default,
  pt as order,
  dt as routes
};
