import { ref as i, computed as N, watch as K, onMounted as A, openBlock as y, createElementBlock as w, createElementVNode as t, normalizeClass as W, toDisplayString as c, unref as o, createCommentVNode as x, withDirectives as k, vModelText as V, vModelCheckbox as X, createVNode as Y } from "vue";
import { useRoute as Z, useRouter as ee } from "vue-router";
import { useSpaStore as te, capfirst as n, t as r, FreppleGrid as ae, apiGet as P, apiFetch as L, fetchReportPreferences as oe, GridReportView as re } from "@spa";
const se = { class: "row form-group mb-0" }, ne = { class: "col-md-5" }, le = {
  key: 0,
  class: "row"
}, ie = { class: "col mt-2" }, ce = { class: "alert alert-danger" }, de = { id: "editreport" }, pe = { class: "row pt-2 pb-2" }, ue = { class: "col-form-label col-md-2 text-end" }, me = {
  class: "fw-bold",
  for: "id_name"
}, ve = { class: "controls col-md-10" }, fe = ["placeholder"], he = { class: "row pt-2 pb-2" }, _e = { class: "col-form-label col-md-2 text-end" }, ge = { for: "id_description" }, ye = { class: "controls col-md-10" }, we = ["placeholder"], be = { class: "row pt-2 pb-2" }, xe = { class: "form-check-label col-md-2 text-end" }, ke = { for: "id_public" }, Se = { class: "controls col-md-10" }, qe = { key: 0 }, Ce = { class: "row text-center" }, Re = { class: "col-md-12" }, Te = { style: { "table-layout": "fixed", width: "100%" } }, Me = { style: { "padding-right": "5px" } }, Ve = { class: "text-start" }, Pe = { style: { width: "28em", "padding-left": "5px", "padding-right": "10px" } }, Le = ["innerHTML"], Oe = {
  key: 1,
  class: "mt-3"
}, Ue = {
  __name: "ReportManagerView",
  setup(U) {
    const S = Z(), b = ee(), d = te(), u = i(null), f = i(""), h = i(""), v = i(!1), l = i(""), q = i(""), m = i(""), _ = i(!1), g = i(null), D = i(null), z = i(null);
    let C = !1;
    const p = N(() => S.params.id || ""), B = N(() => d.prefix + "/reportmanager/" + p.value + "/");
    function R(a) {
      return new URLSearchParams(a).toString();
    }
    async function F() {
      m.value = "", _.value = !1, C = !0;
      try {
        const a = p.value ? `/spa/api/reportmanager/?id=${encodeURIComponent(p.value)}` : "/spa/api/reportmanager/", e = await P(a, d);
        u.value = e.report, f.value = e.report && e.report.name || "", h.value = e.report && e.report.description || "", v.value = !!(e.report && e.report.public), l.value = e.report && e.report.sql || "";
      } catch {
        u.value = null;
      }
      C = !1, _.value = !1, await E(), await G();
    }
    async function E() {
      try {
        q.value = await P("/reportmanager/schema/", d);
      } catch {
        q.value = "";
      }
    }
    async function G() {
      if (g.value = null, !!p.value)
        try {
          const a = await P(`/reportmanager/${p.value}/?format=meta`, d);
          if (a && typeof a == "object") {
            const e = await oe(d, a.reportkey);
            g.value = {
              ...a,
              preferences: e,
              favorites: e.favorites || {}
            };
          }
        } catch {
          g.value = null;
        }
    }
    function H(a) {
      const e = a.target.closest("a.schemafield");
      if (!e) return;
      const s = e.querySelector("code"), T = s ? s.textContent : "";
      if (!T) return;
      const M = D.value;
      if (!M) {
        l.value += T + ", ";
        return;
      }
      const $ = M.selectionStart || 0, j = M.selectionEnd || 0;
      l.value = l.value.substring(0, $) + T + ", " + l.value.substring(j);
    }
    async function I() {
      const a = {
        sql: l.value,
        save: "true",
        name: f.value,
        public: v.value ? "true" : "false",
        description: h.value
      };
      p.value && (a.id = p.value);
      try {
        const e = await L(
          "/reportmanager/",
          {
            method: "POST",
            body: R(a),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          d
        ), s = typeof e == "string" ? JSON.parse(e) : e;
        s.status === "ok" ? (_.value = !1, b.push("/reportmanager/" + s.id + "/"), await F()) : m.value = n(r("Saving the report failed")) + " : " + s.status;
      } catch {
        m.value = n(r("Saving the report failed"));
      }
    }
    async function J() {
      try {
        const a = await L(
          "/reportmanager/",
          {
            method: "POST",
            body: R({ sql: l.value, format: "true" }),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          d
        ), e = typeof a == "string" ? JSON.parse(a) : a;
        e.formatted !== void 0 && (l.value = e.formatted);
      } catch {
      }
    }
    async function Q() {
      try {
        const a = await L(
          "/reportmanager/",
          {
            method: "POST",
            body: R({ id: p.value, delete: "true" }),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          d
        );
        a === "ok" || a === '"ok"' ? b.push("/data/reportmanager/sqlreport/") : m.value = n(r("Deleting the report failed"));
      } catch {
        m.value = n(r("Deleting the report failed"));
      }
    }
    return K([l, f, h, v], () => {
      C || (_.value = !0);
    }), A(F), (a, e) => (y(), w("div", null, [
      t("div", se, [
        t("div", ne, [
          t("button", {
            class: W(["btn", _.value ? "btn-danger" : "btn-primary"]),
            onClick: I
          }, c(o(n)(o(r)("save"))), 3),
          t("button", {
            class: "btn btn-primary",
            onClick: J
          }, c(o(n)(o(r)("format SQL query"))), 1),
          u.value && u.value.id ? (y(), w("button", {
            key: 0,
            class: "btn btn-primary",
            onClick: Q
          }, c(o(n)(o(r)("Delete"))), 1)) : x("", !0)
        ])
      ]),
      m.value ? (y(), w("div", le, [
        t("div", ie, [
          t("div", ce, c(m.value), 1)
        ])
      ])) : x("", !0),
      t("div", de, [
        t("div", pe, [
          t("div", ue, [
            t("label", me, c(o(n)(o(r)("name"))) + ":", 1)
          ]),
          t("div", ve, [
            k(t("input", {
              id: "id_name",
              "onUpdate:modelValue": e[0] || (e[0] = (s) => f.value = s),
              type: "text",
              class: "form-control vTextField",
              maxlength: "300",
              placeholder: o(n)(o(r)("name"))
            }, null, 8, fe), [
              [V, f.value]
            ])
          ])
        ]),
        t("div", he, [
          t("div", _e, [
            t("label", ge, c(o(n)(o(r)("description"))) + ":", 1)
          ]),
          t("div", ye, [
            k(t("input", {
              id: "id_description",
              "onUpdate:modelValue": e[1] || (e[1] = (s) => h.value = s),
              type: "text",
              class: "form-control vTextField",
              maxlength: "500",
              placeholder: o(n)(o(r)("description"))
            }, null, 8, we), [
              [V, h.value]
            ])
          ])
        ]),
        t("div", be, [
          t("div", xe, [
            t("label", ke, c(o(n)(o(r)("public"))) + ":", 1)
          ]),
          t("div", Se, [
            k(t("input", {
              id: "id_public",
              "onUpdate:modelValue": e[2] || (e[2] = (s) => v.value = s),
              class: "form-check-input",
              type: "checkbox",
              style: { transform: "scale(1.5)" }
            }, null, 512), [
              [X, v.value]
            ]),
            v.value && u.value && u.value.user ? (y(), w("span", qe, "    " + c(o(r)("owned by")) + " " + c(u.value.user.username), 1)) : x("", !0)
          ])
        ]),
        t("div", Ce, [
          t("div", Re, [
            t("table", Te, [
              t("tr", null, [
                t("td", Me, [
                  t("h5", Ve, c(o(n)(o(r)("SQL query"))), 1),
                  k(t("textarea", {
                    ref_key: "statements",
                    ref: D,
                    "onUpdate:modelValue": e[3] || (e[3] = (s) => l.value = s),
                    rows: "10",
                    class: "form-control w-100 font-monospace",
                    style: { height: "200px", resize: "none", "font-size": "1.25em", "font-family": "courier" }
                  }, null, 512), [
                    [V, l.value]
                  ])
                ]),
                t("td", Pe, [
                  t("h5", null, c(o(n)(o(r)("schema"))), 1),
                  t("div", {
                    ref_key: "schema",
                    ref: z,
                    style: { "overflow-y": "scroll", height: "200px" },
                    innerHTML: q.value,
                    onClick: H
                  }, null, 8, Le)
                ])
              ])
            ])
          ])
        ])
      ]),
      g.value ? (y(), w("div", Oe, [
        Y(o(ae), {
          meta: g.value,
          origin: B.value
        }, null, 8, ["meta", "origin"])
      ])) : x("", !0)
    ]));
  }
}, O = (U, S, b) => ({
  path: U,
  name: S,
  component: Ue,
  meta: { app: "reportmanager", reportKey: b }
}), De = [
  // The SQL editor: a new report, an existing report, and the classic
  // "add report" url (which opens the same editor on a blank report).
  O("/reportmanager/", "reportmanager", "freppledb.reportmanager.views.ReportManager"),
  O("/reportmanager/:id(.+)/", "reportmanager-detail", "freppledb.reportmanager.views.ReportManager"),
  O("/data/reportmanager/sqlreport/add/", "reportmanager-add", "freppledb.reportmanager.views.ReportManager"),
  // The list of saved SQL reports.
  { path: "/data/reportmanager/sqlreport/", name: "reportmanager-sqlreport-list", component: re, meta: { app: "reportmanager", reportKey: "freppledb.reportmanager.views.ReportList" } }
], Fe = "/spa/api/reportmanager/context/", Ee = { app: "reportmanager", routes: De, contextPath: Fe };
export {
  Fe as contextPath,
  Ee as default,
  De as routes
};
