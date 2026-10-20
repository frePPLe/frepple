import { ref as i, computed as D, watch as $, onMounted as j, openBlock as g, createElementBlock as b, createElementVNode as e, normalizeClass as A, toDisplayString as c, unref as a, createCommentVNode as w, withDirectives as x, vModelText as V, vModelCheckbox as K, createVNode as W } from "vue";
import { useRoute as X, useRouter as Y } from "vue-router";
import { useBootstrapStore as Z, capfirst as l, t as r, FreppleGrid as ee, apiGet as M, apiFetch as P } from "@spa";
const te = { class: "row form-group mb-0" }, oe = { class: "col-md-5" }, ae = {
  key: 0,
  class: "row"
}, re = { class: "col mt-2" }, se = { class: "alert alert-danger" }, le = { id: "editreport" }, ne = { class: "row pt-2 pb-2" }, ie = { class: "col-form-label col-md-2 text-end" }, ce = {
  class: "fw-bold",
  for: "id_name"
}, de = { class: "controls col-md-10" }, ue = ["placeholder"], pe = { class: "row pt-2 pb-2" }, me = { class: "col-form-label col-md-2 text-end" }, ve = { for: "id_description" }, fe = { class: "controls col-md-10" }, he = ["placeholder"], _e = { class: "row pt-2 pb-2" }, ye = { class: "form-check-label col-md-2 text-end" }, ge = { for: "id_public" }, be = { class: "controls col-md-10" }, we = { key: 0 }, xe = { class: "row text-center" }, ke = { class: "col-md-12" }, Se = { style: { "table-layout": "fixed", width: "100%" } }, Ce = { style: { "padding-right": "5px" } }, Te = { class: "text-start" }, qe = { style: { width: "28em", "padding-left": "5px", "padding-right": "10px" } }, Ve = ["innerHTML"], Me = {
  key: 1,
  class: "mt-3"
}, Pe = {
  __name: "ReportManagerView",
  setup(Ue) {
    const F = X(), O = Y(), u = Z(), p = i(null), f = i(""), h = i(""), v = i(!1), n = i(""), k = i(""), m = i(""), _ = i(!1), y = i(null), R = i(null), L = i(null);
    let S = !1;
    const d = D(() => F.params.id || ""), N = D(() => u.prefix + "/reportmanager/" + d.value + "/");
    function C(o) {
      return new URLSearchParams(o).toString();
    }
    async function U() {
      m.value = "", _.value = !1, S = !0;
      try {
        const o = d.value ? `/spa/api/reportmanager/?id=${encodeURIComponent(d.value)}` : "/spa/api/reportmanager/", t = await M(o, u);
        p.value = t.report, f.value = t.report && t.report.name || "", h.value = t.report && t.report.description || "", v.value = !!(t.report && t.report.public), n.value = t.report && t.report.sql || "";
      } catch {
        p.value = null;
      }
      S = !1, _.value = !1, await B(), await z();
    }
    async function B() {
      try {
        k.value = await M("/reportmanager/schema/", u);
      } catch {
        k.value = "";
      }
    }
    async function z() {
      if (y.value = null, !!d.value)
        try {
          const o = await M(`/reportmanager/${d.value}/?format=meta`, u);
          o && typeof o == "object" && (y.value = o);
        } catch {
          y.value = null;
        }
    }
    function E(o) {
      const t = o.target.closest("a.schemafield");
      if (!t) return;
      const s = t.querySelector("code"), T = s ? s.textContent : "";
      if (!T) return;
      const q = R.value;
      if (!q) {
        n.value += T + ", ";
        return;
      }
      const J = q.selectionStart || 0, Q = q.selectionEnd || 0;
      n.value = n.value.substring(0, J) + T + ", " + n.value.substring(Q);
    }
    async function H() {
      const o = {
        sql: n.value,
        save: "true",
        name: f.value,
        public: v.value ? "true" : "false",
        description: h.value
      };
      d.value && (o.id = d.value);
      try {
        const t = await P(
          "/reportmanager/",
          {
            method: "POST",
            body: C(o),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          u
        ), s = typeof t == "string" ? JSON.parse(t) : t;
        s.status === "ok" ? (_.value = !1, O.push("/reportmanager/" + s.id + "/"), await U()) : m.value = l(r("Saving the report failed")) + " : " + s.status;
      } catch {
        m.value = l(r("Saving the report failed"));
      }
    }
    async function G() {
      try {
        const o = await P(
          "/reportmanager/",
          {
            method: "POST",
            body: C({ sql: n.value, format: "true" }),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          u
        ), t = typeof o == "string" ? JSON.parse(o) : o;
        t.formatted !== void 0 && (n.value = t.formatted);
      } catch {
      }
    }
    async function I() {
      try {
        const o = await P(
          "/reportmanager/",
          {
            method: "POST",
            body: C({ id: d.value, delete: "true" }),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
          },
          u
        );
        o === "ok" || o === '"ok"' ? O.push("/data/reportmanager/sqlreport/") : m.value = l(r("Deleting the report failed"));
      } catch {
        m.value = l(r("Deleting the report failed"));
      }
    }
    return $([n, f, h, v], () => {
      S || (_.value = !0);
    }), j(U), (o, t) => (g(), b("div", null, [
      e("div", te, [
        e("div", oe, [
          e("button", {
            class: A(["btn", _.value ? "btn-danger" : "btn-primary"]),
            onClick: H
          }, c(a(l)(a(r)("save"))), 3),
          e("button", {
            class: "btn btn-primary",
            onClick: G
          }, c(a(l)(a(r)("format SQL query"))), 1),
          p.value && p.value.id ? (g(), b("button", {
            key: 0,
            class: "btn btn-primary",
            onClick: I
          }, c(a(l)(a(r)("Delete"))), 1)) : w("", !0)
        ])
      ]),
      m.value ? (g(), b("div", ae, [
        e("div", re, [
          e("div", se, c(m.value), 1)
        ])
      ])) : w("", !0),
      e("div", le, [
        e("div", ne, [
          e("div", ie, [
            e("label", ce, c(a(l)(a(r)("name"))) + ":", 1)
          ]),
          e("div", de, [
            x(e("input", {
              id: "id_name",
              "onUpdate:modelValue": t[0] || (t[0] = (s) => f.value = s),
              type: "text",
              class: "form-control vTextField",
              maxlength: "300",
              placeholder: a(l)(a(r)("name"))
            }, null, 8, ue), [
              [V, f.value]
            ])
          ])
        ]),
        e("div", pe, [
          e("div", me, [
            e("label", ve, c(a(l)(a(r)("description"))) + ":", 1)
          ]),
          e("div", fe, [
            x(e("input", {
              id: "id_description",
              "onUpdate:modelValue": t[1] || (t[1] = (s) => h.value = s),
              type: "text",
              class: "form-control vTextField",
              maxlength: "500",
              placeholder: a(l)(a(r)("description"))
            }, null, 8, he), [
              [V, h.value]
            ])
          ])
        ]),
        e("div", _e, [
          e("div", ye, [
            e("label", ge, c(a(l)(a(r)("public"))) + ":", 1)
          ]),
          e("div", be, [
            x(e("input", {
              id: "id_public",
              "onUpdate:modelValue": t[2] || (t[2] = (s) => v.value = s),
              class: "form-check-input",
              type: "checkbox",
              style: { transform: "scale(1.5)" }
            }, null, 512), [
              [K, v.value]
            ]),
            v.value && p.value && p.value.user ? (g(), b("span", we, "    " + c(a(r)("owned by")) + " " + c(p.value.user.username), 1)) : w("", !0)
          ])
        ]),
        e("div", xe, [
          e("div", ke, [
            e("table", Se, [
              e("tr", null, [
                e("td", Ce, [
                  e("h5", Te, c(a(l)(a(r)("SQL query"))), 1),
                  x(e("textarea", {
                    ref_key: "statements",
                    ref: R,
                    "onUpdate:modelValue": t[3] || (t[3] = (s) => n.value = s),
                    rows: "10",
                    class: "form-control w-100 font-monospace",
                    style: { height: "200px", resize: "none", "font-size": "1.25em", "font-family": "courier" }
                  }, null, 512), [
                    [V, n.value]
                  ])
                ]),
                e("td", qe, [
                  e("h5", null, c(a(l)(a(r)("schema"))), 1),
                  e("div", {
                    ref_key: "schema",
                    ref: L,
                    style: { "overflow-y": "scroll", height: "200px" },
                    innerHTML: k.value,
                    onClick: E
                  }, null, 8, Ve)
                ])
              ])
            ])
          ])
        ])
      ]),
      y.value ? (g(), b("div", Me, [
        W(a(ee), {
          meta: y.value,
          origin: N.value
        }, null, 8, ["meta", "origin"])
      ])) : w("", !0)
    ]));
  }
}, Oe = [
  { path: "/reportmanager/:id?", name: "reportmanager", component: Pe, meta: { app: "reportmanager" } }
], Re = "/spa/api/reportmanager/context/", Ne = { app: "reportmanager", routes: Oe, contextPath: Re };
export {
  Re as contextPath,
  Ne as default,
  Oe as routes
};
