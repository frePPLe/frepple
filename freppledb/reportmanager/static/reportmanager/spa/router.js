import { ref as d, computed as E, watch as Z, onMounted as ee, openBlock as g, createElementBlock as w, createElementVNode as e, normalizeClass as te, toDisplayString as p, unref as o, createCommentVNode as k, withDirectives as S, vModelText as O, vModelCheckbox as oe, createVNode as ae, provide as re, createBlock as se, withCtx as R, renderSlot as C, normalizeProps as q, guardReactiveProps as T } from "vue";
import { useRoute as ne, useRouter as le } from "vue-router";
import { useSpaStore as G, capfirst as l, t as s, FreppleGrid as ie, apiGet as U, apiFetch as D, fetchReportPreferences as ce, FormatterCreatorKey as de, GridReportView as pe } from "@spa";
const ue = { class: "row form-group mb-0" }, me = { class: "col-md-5" }, ve = {
  key: 0,
  class: "row"
}, fe = { class: "col mt-2" }, _e = { class: "alert alert-danger" }, he = { id: "editreport" }, ge = { class: "row pt-2 pb-2" }, ye = { class: "col-form-label col-md-2 text-end" }, be = {
  class: "fw-bold",
  for: "id_name"
}, we = { class: "controls col-md-10" }, xe = ["placeholder"], ke = { class: "row pt-2 pb-2" }, Se = { class: "col-form-label col-md-2 text-end" }, Re = { for: "id_description" }, Ce = { class: "controls col-md-10" }, qe = ["placeholder"], Te = { class: "row pt-2 pb-2" }, Me = { class: "form-check-label col-md-2 text-end" }, Pe = { for: "id_public" }, Ve = { class: "controls col-md-10" }, Fe = { key: 0 }, Le = { class: "row text-center" }, $e = { class: "col-md-12" }, Oe = { style: { "table-layout": "fixed", width: "100%" } }, Ue = { style: { "padding-right": "5px" } }, De = { class: "text-start" }, Ne = { style: { width: "28em", "padding-left": "5px", "padding-right": "10px" } }, ze = ["innerHTML"], Be = {
  key: 1,
  class: "mt-3"
}, Ee = {
  __name: "ReportManagerView",
  setup(M) {
    const x = ne(), h = le(), u = G(), m = d(null), i = d(""), f = d(""), r = d(!1), c = d(""), P = d(""), _ = d(""), y = d(!1), b = d(null), z = d(null), H = d(null);
    let V = !1;
    const v = E(() => x.params.id || ""), j = E(
      () => u.prefix + "/reportmanager/" + v.value + "/"
    );
    function F(a) {
      return new URLSearchParams(a).toString();
    }
    async function B() {
      _.value = "", y.value = !1, V = !0;
      try {
        const a = v.value ? `/spa/api/reportmanager/?id=${encodeURIComponent(v.value)}` : "/spa/api/reportmanager/", t = await U(a, u);
        m.value = t.report, i.value = t.report && t.report.name || "", f.value = t.report && t.report.description || "", r.value = !!(t.report && t.report.public), c.value = t.report && t.report.sql || "";
      } catch {
        m.value = null;
      }
      V = !1, y.value = !1, await I(), await J();
    }
    async function I() {
      try {
        P.value = await U("/reportmanager/schema/", u);
      } catch {
        P.value = "";
      }
    }
    async function J() {
      if (b.value = null, !!v.value)
        try {
          const a = await U(
            `/reportmanager/${v.value}/?format=meta`,
            u
          );
          if (a && typeof a == "object") {
            const t = await ce(u, a.reportkey);
            b.value = {
              ...a,
              preferences: t,
              favorites: t.favorites || {}
            };
          }
        } catch {
          b.value = null;
        }
    }
    function K(a) {
      const t = a.target.closest("a.schemafield");
      if (!t) return;
      const n = t.querySelector("code"), L = n ? n.textContent : "";
      if (!L) return;
      const $ = z.value;
      if (!$) {
        c.value += L + ", ";
        return;
      }
      const X = $.selectionStart || 0, Y = $.selectionEnd || 0;
      c.value = c.value.substring(0, X) + L + ", " + c.value.substring(Y);
    }
    async function Q() {
      const a = {
        sql: c.value,
        save: "true",
        name: i.value,
        public: r.value ? "true" : "false",
        description: f.value
      };
      v.value && (a.id = v.value);
      try {
        const t = await D(
          "/reportmanager/",
          {
            method: "POST",
            body: F(a),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          u
        ), n = typeof t == "string" ? JSON.parse(t) : t;
        n.status === "ok" ? (y.value = !1, h.push("/reportmanager/" + n.id + "/"), await B()) : _.value = l(s("Saving the report failed")) + " : " + n.status;
      } catch {
        _.value = l(s("Saving the report failed"));
      }
    }
    async function A() {
      try {
        const a = await D(
          "/reportmanager/",
          {
            method: "POST",
            body: F({ sql: c.value, format: "true" }),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          u
        ), t = typeof a == "string" ? JSON.parse(a) : a;
        t.formatted !== void 0 && (c.value = t.formatted);
      } catch {
      }
    }
    async function W() {
      try {
        const a = await D(
          "/reportmanager/",
          {
            method: "POST",
            body: F({ id: v.value, delete: "true" }),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          u
        );
        a === "ok" || a === '"ok"' ? h.push("/data/reportmanager/sqlreport/") : _.value = l(s("Deleting the report failed"));
      } catch {
        _.value = l(s("Deleting the report failed"));
      }
    }
    return Z([c, i, f, r], () => {
      V || (y.value = !0);
    }), ee(B), (a, t) => (g(), w("div", null, [
      e("div", ue, [
        e("div", me, [
          e("button", {
            class: te(["btn", y.value ? "btn-danger" : "btn-primary"]),
            onClick: Q
          }, p(o(l)(o(s)("save"))), 3),
          e("button", {
            class: "btn btn-primary",
            onClick: A
          }, p(o(l)(o(s)("format SQL query"))), 1),
          m.value && m.value.id ? (g(), w("button", {
            key: 0,
            class: "btn btn-primary",
            onClick: W
          }, p(o(l)(o(s)("Delete"))), 1)) : k("", !0)
        ])
      ]),
      _.value ? (g(), w("div", ve, [
        e("div", fe, [
          e("div", _e, p(_.value), 1)
        ])
      ])) : k("", !0),
      e("div", he, [
        e("div", ge, [
          e("div", ye, [
            e("label", be, p(o(l)(o(s)("name"))) + ":", 1)
          ]),
          e("div", we, [
            S(e("input", {
              id: "id_name",
              "onUpdate:modelValue": t[0] || (t[0] = (n) => i.value = n),
              type: "text",
              class: "form-control vTextField",
              maxlength: "300",
              placeholder: o(l)(o(s)("name"))
            }, null, 8, xe), [
              [O, i.value]
            ])
          ])
        ]),
        e("div", ke, [
          e("div", Se, [
            e("label", Re, p(o(l)(o(s)("description"))) + ":", 1)
          ]),
          e("div", Ce, [
            S(e("input", {
              id: "id_description",
              "onUpdate:modelValue": t[1] || (t[1] = (n) => f.value = n),
              type: "text",
              class: "form-control vTextField",
              maxlength: "500",
              placeholder: o(l)(o(s)("description"))
            }, null, 8, qe), [
              [O, f.value]
            ])
          ])
        ]),
        e("div", Te, [
          e("div", Me, [
            e("label", Pe, p(o(l)(o(s)("public"))) + ":", 1)
          ]),
          e("div", Ve, [
            S(e("input", {
              id: "id_public",
              "onUpdate:modelValue": t[2] || (t[2] = (n) => r.value = n),
              class: "form-check-input",
              type: "checkbox",
              style: { transform: "scale(1.5)" }
            }, null, 512), [
              [oe, r.value]
            ]),
            r.value && m.value && m.value.user ? (g(), w("span", Fe, "    " + p(o(s)("owned by")) + " " + p(m.value.user.username), 1)) : k("", !0)
          ])
        ]),
        e("div", Le, [
          e("div", $e, [
            e("table", Oe, [
              e("tr", null, [
                e("td", Ue, [
                  e("h5", De, p(o(l)(o(s)("SQL query"))), 1),
                  S(e("textarea", {
                    ref_key: "statements",
                    ref: z,
                    "onUpdate:modelValue": t[3] || (t[3] = (n) => c.value = n),
                    rows: "10",
                    class: "form-control w-100 font-monospace",
                    style: { height: "200px", resize: "none", "font-size": "1.25em", "font-family": "courier" }
                  }, null, 512), [
                    [O, c.value]
                  ])
                ]),
                e("td", Ne, [
                  e("h5", null, p(o(l)(o(s)("schema"))), 1),
                  e("div", {
                    ref_key: "schema",
                    ref: H,
                    style: { "overflow-y": "scroll", height: "200px" },
                    innerHTML: P.value,
                    onClick: K
                  }, null, 8, ze)
                ])
              ])
            ])
          ])
        ])
      ]),
      b.value ? (g(), w("div", Be, [
        ae(o(ie), {
          meta: b.value,
          origin: j.value
        }, null, 8, ["meta", "origin"])
      ])) : k("", !0)
    ]));
  }
}, Ge = {
  __name: "ReportListView",
  setup(M) {
    const h = G().prefix || "";
    function u(i, f, r) {
      return '<a href="' + h + "/reportmanager/" + r.id + '/">' + i + '<span class="ps-2 fa fa-caret-right"></span></a><br>';
    }
    function m() {
      return {
        globals: { reportlink: u, dont_show_related_objects_for_deletion: !0 }
      };
    }
    return re(de, m), (i, f) => (g(), se(o(pe), null, {
      save_undo_buttons: R((r) => [
        C(i.$slots, "save_undo_buttons", q(T(r)))
      ]),
      toolicons: R((r) => [
        C(i.$slots, "toolicons", q(T(r)))
      ]),
      "toolicons-extra": R((r) => [
        C(i.$slots, "toolicons-extra", q(T(r)))
      ]),
      after_table: R((r) => [
        C(i.$slots, "after_table", q(T(r)))
      ]),
      _: 3
    }));
  }
}, N = (M, x, h) => ({
  path: M,
  name: x,
  component: Ee,
  meta: { app: "reportmanager", reportKey: h }
}), He = [
  // The SQL editor: a new report, an existing report, and the classic
  // "add report" url (which opens the same editor on a blank report).
  N(
    "/reportmanager/",
    "reportmanager",
    "freppledb.reportmanager.views.ReportManager"
  ),
  N(
    "/reportmanager/:id(.+)/",
    "reportmanager-detail",
    "freppledb.reportmanager.views.ReportManager"
  ),
  N(
    "/data/reportmanager/sqlreport/add/",
    "reportmanager-add",
    "freppledb.reportmanager.views.ReportManager"
  ),
  // The list of saved SQL reports. ReportListView owns its formatters.
  {
    path: "/data/reportmanager/sqlreport/",
    name: "reportmanager-sqlreport-list",
    component: Ge,
    meta: {
      app: "reportmanager",
      reportKey: "freppledb.reportmanager.views.ReportList"
    }
  }
], je = "/spa/api/reportmanager/context/", Qe = { app: "reportmanager", routes: He, contextPath: je };
export {
  je as contextPath,
  Qe as default,
  He as routes
};
