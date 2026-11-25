import { ref as i, computed as N, watch as K, onMounted as A, openBlock as w, createElementBlock as b, createElementVNode as t, normalizeClass as W, toDisplayString as c, unref as o, createCommentVNode as S, withDirectives as R, vModelText as P, vModelCheckbox as X, createVNode as Y } from "vue";
import { useRoute as Z, useRouter as ee } from "vue-router";
import { useSpaStore as te, capfirst as s, t as r, FreppleGrid as ae, apiGet as F, apiFetch as L, fetchReportPreferences as oe, GridReportView as re } from "@spa";
const ne = { class: "row form-group mb-0" }, se = { class: "col-md-5" }, le = {
  key: 0,
  class: "row"
}, ie = { class: "col mt-2" }, ce = { class: "alert alert-danger" }, de = { id: "editreport" }, pe = { class: "row pt-2 pb-2" }, ue = { class: "col-form-label col-md-2 text-end" }, me = {
  class: "fw-bold",
  for: "id_name"
}, ve = { class: "controls col-md-10" }, fe = ["placeholder"], he = { class: "row pt-2 pb-2" }, _e = { class: "col-form-label col-md-2 text-end" }, ge = { for: "id_description" }, ye = { class: "controls col-md-10" }, we = ["placeholder"], be = { class: "row pt-2 pb-2" }, xe = { class: "form-check-label col-md-2 text-end" }, ke = { for: "id_public" }, Se = { class: "controls col-md-10" }, Re = { key: 0 }, qe = { class: "row text-center" }, Ce = { class: "col-md-12" }, Te = { style: { "table-layout": "fixed", width: "100%" } }, Me = { style: { "padding-right": "5px" } }, Ve = { class: "text-start" }, Pe = { style: { width: "28em", "padding-left": "5px", "padding-right": "10px" } }, Fe = ["innerHTML"], Le = {
  key: 1,
  class: "mt-3"
}, Oe = {
  __name: "ReportManagerView",
  setup(x) {
    const k = Z(), v = ee(), d = te(), u = i(null), h = i(""), _ = i(""), f = i(!1), l = i(""), q = i(""), m = i(""), g = i(!1), y = i(null), U = i(null), z = i(null);
    let C = !1;
    const p = N(() => k.params.id || ""), B = N(() => d.prefix + "/reportmanager/" + p.value + "/");
    function T(a) {
      return new URLSearchParams(a).toString();
    }
    async function D() {
      m.value = "", g.value = !1, C = !0;
      try {
        const a = p.value ? `/spa/api/reportmanager/?id=${encodeURIComponent(p.value)}` : "/spa/api/reportmanager/", e = await F(a, d);
        u.value = e.report, h.value = e.report && e.report.name || "", _.value = e.report && e.report.description || "", f.value = !!(e.report && e.report.public), l.value = e.report && e.report.sql || "";
      } catch {
        u.value = null;
      }
      C = !1, g.value = !1, await E(), await G();
    }
    async function E() {
      try {
        q.value = await F("/reportmanager/schema/", d);
      } catch {
        q.value = "";
      }
    }
    async function G() {
      if (y.value = null, !!p.value)
        try {
          const a = await F(`/reportmanager/${p.value}/?format=meta`, d);
          if (a && typeof a == "object") {
            const e = await oe(d, a.reportkey);
            y.value = {
              ...a,
              preferences: e,
              favorites: e.favorites || {}
            };
          }
        } catch {
          y.value = null;
        }
    }
    function H(a) {
      const e = a.target.closest("a.schemafield");
      if (!e) return;
      const n = e.querySelector("code"), M = n ? n.textContent : "";
      if (!M) return;
      const V = U.value;
      if (!V) {
        l.value += M + ", ";
        return;
      }
      const Q = V.selectionStart || 0, $ = V.selectionEnd || 0;
      l.value = l.value.substring(0, Q) + M + ", " + l.value.substring($);
    }
    async function j() {
      const a = {
        sql: l.value,
        save: "true",
        name: h.value,
        public: f.value ? "true" : "false",
        description: _.value
      };
      p.value && (a.id = p.value);
      try {
        const e = await L(
          "/reportmanager/",
          {
            method: "POST",
            body: T(a),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          d
        ), n = typeof e == "string" ? JSON.parse(e) : e;
        n.status === "ok" ? (g.value = !1, v.push("/reportmanager/" + n.id + "/"), await D()) : m.value = s(r("Saving the report failed")) + " : " + n.status;
      } catch {
        m.value = s(r("Saving the report failed"));
      }
    }
    async function I() {
      try {
        const a = await L(
          "/reportmanager/",
          {
            method: "POST",
            body: T({ sql: l.value, format: "true" }),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          d
        ), e = typeof a == "string" ? JSON.parse(a) : a;
        e.formatted !== void 0 && (l.value = e.formatted);
      } catch {
      }
    }
    async function J() {
      try {
        const a = await L(
          "/reportmanager/",
          {
            method: "POST",
            body: T({ id: p.value, delete: "true" }),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          d
        );
        a === "ok" || a === '"ok"' ? v.push("/data/reportmanager/sqlreport/") : m.value = s(r("Deleting the report failed"));
      } catch {
        m.value = s(r("Deleting the report failed"));
      }
    }
    return K([l, h, _, f], () => {
      C || (g.value = !0);
    }), A(D), (a, e) => (w(), b("div", null, [
      t("div", ne, [
        t("div", se, [
          t("button", {
            class: W(["btn", g.value ? "btn-danger" : "btn-primary"]),
            onClick: j
          }, c(o(s)(o(r)("save"))), 3),
          t("button", {
            class: "btn btn-primary",
            onClick: I
          }, c(o(s)(o(r)("format SQL query"))), 1),
          u.value && u.value.id ? (w(), b("button", {
            key: 0,
            class: "btn btn-primary",
            onClick: J
          }, c(o(s)(o(r)("Delete"))), 1)) : S("", !0)
        ])
      ]),
      m.value ? (w(), b("div", le, [
        t("div", ie, [
          t("div", ce, c(m.value), 1)
        ])
      ])) : S("", !0),
      t("div", de, [
        t("div", pe, [
          t("div", ue, [
            t("label", me, c(o(s)(o(r)("name"))) + ":", 1)
          ]),
          t("div", ve, [
            R(t("input", {
              id: "id_name",
              "onUpdate:modelValue": e[0] || (e[0] = (n) => h.value = n),
              type: "text",
              class: "form-control vTextField",
              maxlength: "300",
              placeholder: o(s)(o(r)("name"))
            }, null, 8, fe), [
              [P, h.value]
            ])
          ])
        ]),
        t("div", he, [
          t("div", _e, [
            t("label", ge, c(o(s)(o(r)("description"))) + ":", 1)
          ]),
          t("div", ye, [
            R(t("input", {
              id: "id_description",
              "onUpdate:modelValue": e[1] || (e[1] = (n) => _.value = n),
              type: "text",
              class: "form-control vTextField",
              maxlength: "500",
              placeholder: o(s)(o(r)("description"))
            }, null, 8, we), [
              [P, _.value]
            ])
          ])
        ]),
        t("div", be, [
          t("div", xe, [
            t("label", ke, c(o(s)(o(r)("public"))) + ":", 1)
          ]),
          t("div", Se, [
            R(t("input", {
              id: "id_public",
              "onUpdate:modelValue": e[2] || (e[2] = (n) => f.value = n),
              class: "form-check-input",
              type: "checkbox",
              style: { transform: "scale(1.5)" }
            }, null, 512), [
              [X, f.value]
            ]),
            f.value && u.value && u.value.user ? (w(), b("span", Re, "    " + c(o(r)("owned by")) + " " + c(u.value.user.username), 1)) : S("", !0)
          ])
        ]),
        t("div", qe, [
          t("div", Ce, [
            t("table", Te, [
              t("tr", null, [
                t("td", Me, [
                  t("h5", Ve, c(o(s)(o(r)("SQL query"))), 1),
                  R(t("textarea", {
                    ref_key: "statements",
                    ref: U,
                    "onUpdate:modelValue": e[3] || (e[3] = (n) => l.value = n),
                    rows: "10",
                    class: "form-control w-100 font-monospace",
                    style: { height: "200px", resize: "none", "font-size": "1.25em", "font-family": "courier" }
                  }, null, 512), [
                    [P, l.value]
                  ])
                ]),
                t("td", Pe, [
                  t("h5", null, c(o(s)(o(r)("schema"))), 1),
                  t("div", {
                    ref_key: "schema",
                    ref: z,
                    style: { "overflow-y": "scroll", height: "200px" },
                    innerHTML: q.value,
                    onClick: H
                  }, null, 8, Fe)
                ])
              ])
            ])
          ])
        ])
      ]),
      y.value ? (w(), b("div", Le, [
        Y(o(ae), {
          meta: y.value,
          origin: B.value
        }, null, 8, ["meta", "origin"])
      ])) : S("", !0)
    ]));
  }
};
function Ue(x, k, v) {
  return '<a href="' + window.url_prefix + "/reportmanager/" + v.id + '/">' + x + '<span class="ps-2 fa fa-caret-right"></span></a><br>';
}
function De() {
  return { globals: { reportlink: Ue, dont_show_related_objects_for_deletion: !0 } };
}
const O = (x, k, v) => ({
  path: x,
  name: k,
  component: Oe,
  meta: { app: "reportmanager", reportKey: v }
}), Ne = [
  // The SQL editor: a new report, an existing report, and the classic
  // "add report" url (which opens the same editor on a blank report).
  O("/reportmanager/", "reportmanager", "freppledb.reportmanager.views.ReportManager"),
  O("/reportmanager/:id(.+)/", "reportmanager-detail", "freppledb.reportmanager.views.ReportManager"),
  O("/data/reportmanager/sqlreport/add/", "reportmanager-add", "freppledb.reportmanager.views.ReportManager"),
  // The list of saved SQL reports.
  { path: "/data/reportmanager/sqlreport/", name: "reportmanager-sqlreport-list", component: re, props: { formatterFactory: () => De() }, meta: { app: "reportmanager", reportKey: "freppledb.reportmanager.views.ReportList" } }
], ze = "/spa/api/reportmanager/context/", He = { app: "reportmanager", routes: Ne, contextPath: ze };
export {
  ze as contextPath,
  He as default,
  Ne as routes
};
