import { ref as d, computed as E, watch as Z, onMounted as ee, openBlock as g, createElementBlock as w, createElementVNode as t, normalizeClass as te, toDisplayString as p, unref as a, createCommentVNode as k, withDirectives as S, vModelText as O, vModelCheckbox as oe, createVNode as ae, provide as re, createBlock as se, withCtx as R, renderSlot as C, normalizeProps as q, guardReactiveProps as T } from "vue";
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
    const v = E(() => x.params.id || ""), j = E(() => u.prefix + "/reportmanager/" + v.value + "/");
    function F(o) {
      return new URLSearchParams(o).toString();
    }
    async function B() {
      _.value = "", y.value = !1, V = !0;
      try {
        const o = v.value ? `/spa/api/reportmanager/?id=${encodeURIComponent(v.value)}` : "/spa/api/reportmanager/", e = await U(o, u);
        m.value = e.report, i.value = e.report && e.report.name || "", f.value = e.report && e.report.description || "", r.value = !!(e.report && e.report.public), c.value = e.report && e.report.sql || "";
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
          const o = await U(`/reportmanager/${v.value}/?format=meta`, u);
          if (o && typeof o == "object") {
            const e = await ce(u, o.reportkey);
            b.value = {
              ...o,
              preferences: e,
              favorites: e.favorites || {}
            };
          }
        } catch {
          b.value = null;
        }
    }
    function K(o) {
      const e = o.target.closest("a.schemafield");
      if (!e) return;
      const n = e.querySelector("code"), L = n ? n.textContent : "";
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
      const o = {
        sql: c.value,
        save: "true",
        name: i.value,
        public: r.value ? "true" : "false",
        description: f.value
      };
      v.value && (o.id = v.value);
      try {
        const e = await D(
          "/reportmanager/",
          {
            method: "POST",
            body: F(o),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          u
        ), n = typeof e == "string" ? JSON.parse(e) : e;
        n.status === "ok" ? (y.value = !1, h.push("/reportmanager/" + n.id + "/"), await B()) : _.value = l(s("Saving the report failed")) + " : " + n.status;
      } catch {
        _.value = l(s("Saving the report failed"));
      }
    }
    async function A() {
      try {
        const o = await D(
          "/reportmanager/",
          {
            method: "POST",
            body: F({ sql: c.value, format: "true" }),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          u
        ), e = typeof o == "string" ? JSON.parse(o) : o;
        e.formatted !== void 0 && (c.value = e.formatted);
      } catch {
      }
    }
    async function W() {
      try {
        const o = await D(
          "/reportmanager/",
          {
            method: "POST",
            body: F({ id: v.value, delete: "true" }),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          u
        );
        o === "ok" || o === '"ok"' ? h.push("/data/reportmanager/sqlreport/") : _.value = l(s("Deleting the report failed"));
      } catch {
        _.value = l(s("Deleting the report failed"));
      }
    }
    return Z([c, i, f, r], () => {
      V || (y.value = !0);
    }), ee(B), (o, e) => (g(), w("div", null, [
      t("div", ue, [
        t("div", me, [
          t("button", {
            class: te(["btn", y.value ? "btn-danger" : "btn-primary"]),
            onClick: Q
          }, p(a(l)(a(s)("save"))), 3),
          t("button", {
            class: "btn btn-primary",
            onClick: A
          }, p(a(l)(a(s)("format SQL query"))), 1),
          m.value && m.value.id ? (g(), w("button", {
            key: 0,
            class: "btn btn-primary",
            onClick: W
          }, p(a(l)(a(s)("Delete"))), 1)) : k("", !0)
        ])
      ]),
      _.value ? (g(), w("div", ve, [
        t("div", fe, [
          t("div", _e, p(_.value), 1)
        ])
      ])) : k("", !0),
      t("div", he, [
        t("div", ge, [
          t("div", ye, [
            t("label", be, p(a(l)(a(s)("name"))) + ":", 1)
          ]),
          t("div", we, [
            S(t("input", {
              id: "id_name",
              "onUpdate:modelValue": e[0] || (e[0] = (n) => i.value = n),
              type: "text",
              class: "form-control vTextField",
              maxlength: "300",
              placeholder: a(l)(a(s)("name"))
            }, null, 8, xe), [
              [O, i.value]
            ])
          ])
        ]),
        t("div", ke, [
          t("div", Se, [
            t("label", Re, p(a(l)(a(s)("description"))) + ":", 1)
          ]),
          t("div", Ce, [
            S(t("input", {
              id: "id_description",
              "onUpdate:modelValue": e[1] || (e[1] = (n) => f.value = n),
              type: "text",
              class: "form-control vTextField",
              maxlength: "500",
              placeholder: a(l)(a(s)("description"))
            }, null, 8, qe), [
              [O, f.value]
            ])
          ])
        ]),
        t("div", Te, [
          t("div", Me, [
            t("label", Pe, p(a(l)(a(s)("public"))) + ":", 1)
          ]),
          t("div", Ve, [
            S(t("input", {
              id: "id_public",
              "onUpdate:modelValue": e[2] || (e[2] = (n) => r.value = n),
              class: "form-check-input",
              type: "checkbox",
              style: { transform: "scale(1.5)" }
            }, null, 512), [
              [oe, r.value]
            ]),
            r.value && m.value && m.value.user ? (g(), w("span", Fe, "    " + p(a(s)("owned by")) + " " + p(m.value.user.username), 1)) : k("", !0)
          ])
        ]),
        t("div", Le, [
          t("div", $e, [
            t("table", Oe, [
              t("tr", null, [
                t("td", Ue, [
                  t("h5", De, p(a(l)(a(s)("SQL query"))), 1),
                  S(t("textarea", {
                    ref_key: "statements",
                    ref: z,
                    "onUpdate:modelValue": e[3] || (e[3] = (n) => c.value = n),
                    rows: "10",
                    class: "form-control w-100 font-monospace",
                    style: { height: "200px", resize: "none", "font-size": "1.25em", "font-family": "courier" }
                  }, null, 512), [
                    [O, c.value]
                  ])
                ]),
                t("td", Ne, [
                  t("h5", null, p(a(l)(a(s)("schema"))), 1),
                  t("div", {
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
        ae(a(ie), {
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
      return { globals: { reportlink: u, dont_show_related_objects_for_deletion: !0 } };
    }
    return re(de, m), (i, f) => (g(), se(a(pe), null, {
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
  N("/reportmanager/", "reportmanager", "freppledb.reportmanager.views.ReportManager"),
  N("/reportmanager/:id(.+)/", "reportmanager-detail", "freppledb.reportmanager.views.ReportManager"),
  N("/data/reportmanager/sqlreport/add/", "reportmanager-add", "freppledb.reportmanager.views.ReportManager"),
  // The list of saved SQL reports. ReportListView owns its formatters.
  { path: "/data/reportmanager/sqlreport/", name: "reportmanager-sqlreport-list", component: Ge, meta: { app: "reportmanager", reportKey: "freppledb.reportmanager.views.ReportList" } }
], je = "/spa/api/reportmanager/context/", Qe = { app: "reportmanager", routes: He, contextPath: je };
export {
  je as contextPath,
  Qe as default,
  He as routes
};
