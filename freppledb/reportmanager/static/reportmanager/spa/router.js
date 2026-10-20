import { ref as i, computed as U, watch as Q, onMounted as $, openBlock as g, createElementBlock as w, createElementVNode as t, normalizeClass as j, toDisplayString as c, unref as a, createCommentVNode as b, withDirectives as x, vModelText as R, vModelCheckbox as A, createVNode as W } from "vue";
import { useRoute as X, useRouter as Y } from "vue-router";
import { useSpaStore as Z, capfirst as n, t as r, FreppleGrid as ee, apiGet as V, fetchReportPreferences as te, apiFetch as M, GridReportView as oe } from "@spa";
const ae = { class: "row form-group mb-0" }, re = { class: "col-md-5" }, se = {
  key: 0,
  class: "row"
}, ne = { class: "col mt-2" }, le = { class: "alert alert-danger" }, ie = { id: "editreport" }, ce = { class: "row pt-2 pb-2" }, de = { class: "col-form-label col-md-2 text-end" }, pe = {
  class: "fw-bold",
  for: "id_name"
}, ue = { class: "controls col-md-10" }, me = ["placeholder"], ve = { class: "row pt-2 pb-2" }, fe = { class: "col-form-label col-md-2 text-end" }, he = { for: "id_description" }, _e = { class: "controls col-md-10" }, ye = ["placeholder"], ge = { class: "row pt-2 pb-2" }, we = { class: "form-check-label col-md-2 text-end" }, be = { for: "id_public" }, xe = { class: "controls col-md-10" }, ke = { key: 0 }, Se = { class: "row text-center" }, Ce = { class: "col-md-12" }, qe = { style: { "table-layout": "fixed", width: "100%" } }, Te = { style: { "padding-right": "5px" } }, Re = { class: "text-start" }, Ve = { style: { width: "28em", "padding-left": "5px", "padding-right": "10px" } }, Me = ["innerHTML"], Pe = {
  key: 1,
  class: "mt-3"
}, Le = {
  __name: "ReportManagerView",
  setup(De) {
    const D = X(), P = Y(), d = Z(), u = i(null), f = i(""), h = i(""), v = i(!1), l = i(""), k = i(""), m = i(""), _ = i(!1), y = i(null), L = i(null), F = i(null);
    let S = !1;
    const p = U(() => D.params.id || ""), N = U(() => d.prefix + "/reportmanager/" + p.value + "/");
    function C(o) {
      return new URLSearchParams(o).toString();
    }
    async function O() {
      m.value = "", _.value = !1, S = !0;
      try {
        const o = p.value ? `/spa/api/reportmanager/?id=${encodeURIComponent(p.value)}` : "/spa/api/reportmanager/", e = await V(o, d);
        u.value = e.report, f.value = e.report && e.report.name || "", h.value = e.report && e.report.description || "", v.value = !!(e.report && e.report.public), l.value = e.report && e.report.sql || "";
      } catch {
        u.value = null;
      }
      S = !1, _.value = !1, await z(), await B();
    }
    async function z() {
      try {
        k.value = await V("/reportmanager/schema/", d);
      } catch {
        k.value = "";
      }
    }
    async function B() {
      if (y.value = null, !!p.value)
        try {
          const o = await V(`/reportmanager/${p.value}/?format=meta`, d);
          if (o && typeof o == "object") {
            const e = await te(d, o.reportkey);
            y.value = {
              ...o,
              preferences: e,
              favorites: e.favorites || {}
            };
          }
        } catch {
          y.value = null;
        }
    }
    function E(o) {
      const e = o.target.closest("a.schemafield");
      if (!e) return;
      const s = e.querySelector("code"), q = s ? s.textContent : "";
      if (!q) return;
      const T = L.value;
      if (!T) {
        l.value += q + ", ";
        return;
      }
      const J = T.selectionStart || 0, K = T.selectionEnd || 0;
      l.value = l.value.substring(0, J) + q + ", " + l.value.substring(K);
    }
    async function G() {
      const o = {
        sql: l.value,
        save: "true",
        name: f.value,
        public: v.value ? "true" : "false",
        description: h.value
      };
      p.value && (o.id = p.value);
      try {
        const e = await M(
          "/reportmanager/",
          {
            method: "POST",
            body: C(o),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          d
        ), s = typeof e == "string" ? JSON.parse(e) : e;
        s.status === "ok" ? (_.value = !1, P.push("/reportmanager/" + s.id + "/"), await O()) : m.value = n(r("Saving the report failed")) + " : " + s.status;
      } catch {
        m.value = n(r("Saving the report failed"));
      }
    }
    async function H() {
      try {
        const o = await M(
          "/reportmanager/",
          {
            method: "POST",
            body: C({ sql: l.value, format: "true" }),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          d
        ), e = typeof o == "string" ? JSON.parse(o) : o;
        e.formatted !== void 0 && (l.value = e.formatted);
      } catch {
      }
    }
    async function I() {
      try {
        const o = await M(
          "/reportmanager/",
          {
            method: "POST",
            body: C({ id: p.value, delete: "true" }),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          d
        );
        o === "ok" || o === '"ok"' ? P.push("/data/reportmanager/sqlreport/") : m.value = n(r("Deleting the report failed"));
      } catch {
        m.value = n(r("Deleting the report failed"));
      }
    }
    return Q([l, f, h, v], () => {
      S || (_.value = !0);
    }), $(O), (o, e) => (g(), w("div", null, [
      t("div", ae, [
        t("div", re, [
          t("button", {
            class: j(["btn", _.value ? "btn-danger" : "btn-primary"]),
            onClick: G
          }, c(a(n)(a(r)("save"))), 3),
          t("button", {
            class: "btn btn-primary",
            onClick: H
          }, c(a(n)(a(r)("format SQL query"))), 1),
          u.value && u.value.id ? (g(), w("button", {
            key: 0,
            class: "btn btn-primary",
            onClick: I
          }, c(a(n)(a(r)("Delete"))), 1)) : b("", !0)
        ])
      ]),
      m.value ? (g(), w("div", se, [
        t("div", ne, [
          t("div", le, c(m.value), 1)
        ])
      ])) : b("", !0),
      t("div", ie, [
        t("div", ce, [
          t("div", de, [
            t("label", pe, c(a(n)(a(r)("name"))) + ":", 1)
          ]),
          t("div", ue, [
            x(t("input", {
              id: "id_name",
              "onUpdate:modelValue": e[0] || (e[0] = (s) => f.value = s),
              type: "text",
              class: "form-control vTextField",
              maxlength: "300",
              placeholder: a(n)(a(r)("name"))
            }, null, 8, me), [
              [R, f.value]
            ])
          ])
        ]),
        t("div", ve, [
          t("div", fe, [
            t("label", he, c(a(n)(a(r)("description"))) + ":", 1)
          ]),
          t("div", _e, [
            x(t("input", {
              id: "id_description",
              "onUpdate:modelValue": e[1] || (e[1] = (s) => h.value = s),
              type: "text",
              class: "form-control vTextField",
              maxlength: "500",
              placeholder: a(n)(a(r)("description"))
            }, null, 8, ye), [
              [R, h.value]
            ])
          ])
        ]),
        t("div", ge, [
          t("div", we, [
            t("label", be, c(a(n)(a(r)("public"))) + ":", 1)
          ]),
          t("div", xe, [
            x(t("input", {
              id: "id_public",
              "onUpdate:modelValue": e[2] || (e[2] = (s) => v.value = s),
              class: "form-check-input",
              type: "checkbox",
              style: { transform: "scale(1.5)" }
            }, null, 512), [
              [A, v.value]
            ]),
            v.value && u.value && u.value.user ? (g(), w("span", ke, "    " + c(a(r)("owned by")) + " " + c(u.value.user.username), 1)) : b("", !0)
          ])
        ]),
        t("div", Se, [
          t("div", Ce, [
            t("table", qe, [
              t("tr", null, [
                t("td", Te, [
                  t("h5", Re, c(a(n)(a(r)("SQL query"))), 1),
                  x(t("textarea", {
                    ref_key: "statements",
                    ref: L,
                    "onUpdate:modelValue": e[3] || (e[3] = (s) => l.value = s),
                    rows: "10",
                    class: "form-control w-100 font-monospace",
                    style: { height: "200px", resize: "none", "font-size": "1.25em", "font-family": "courier" }
                  }, null, 512), [
                    [R, l.value]
                  ])
                ]),
                t("td", Ve, [
                  t("h5", null, c(a(n)(a(r)("schema"))), 1),
                  t("div", {
                    ref_key: "schema",
                    ref: F,
                    style: { "overflow-y": "scroll", height: "200px" },
                    innerHTML: k.value,
                    onClick: E
                  }, null, 8, Me)
                ])
              ])
            ])
          ])
        ])
      ]),
      y.value ? (g(), w("div", Pe, [
        W(a(ee), {
          meta: y.value,
          origin: N.value
        }, null, 8, ["meta", "origin"])
      ])) : b("", !0)
    ]));
  }
}, Oe = [
  { path: "/reportmanager/:id?", name: "reportmanager", component: Le, meta: { app: "reportmanager", reportKey: "freppledb.reportmanager.views.ReportManager" } },
  // The list of saved SQL reports.
  { path: "/data/reportmanager/sqlreport/", name: "reportmanager-sqlreport-list", component: oe, meta: { app: "reportmanager", reportKey: "freppledb.reportmanager.views.ReportList" } }
], Ue = "/spa/api/reportmanager/context/", Be = { app: "reportmanager", routes: Oe, contextPath: Ue };
export {
  Ue as contextPath,
  Be as default,
  Oe as routes
};
