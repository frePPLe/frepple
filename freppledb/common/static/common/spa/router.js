import { ref as _, onMounted as J, onBeforeUnmount as et, resolveDirective as G, openBlock as n, createElementBlock as a, createElementVNode as t, createTextVNode as y, toDisplayString as r, unref as i, withModifiers as I, Fragment as z, renderList as A, withDirectives as j, createCommentVNode as T, normalizeClass as U, nextTick as F, computed as Y, createBlock as Q, reactive as st } from "vue";
import { useBootstrapStore as K, t as u, capfirst as h, apiFetch as N, apiPost as nt, apiGet as q } from "@spa";
const at = (c, p) => {
  const d = c.__vccOpts || c;
  for (const [m, k] of p)
    d[m] = k;
  return d;
}, ot = { class: "container-fluid" }, lt = {
  key: 0,
  class: "text-center mt-5"
}, it = {
  key: 1,
  class: "alert alert-danger m-3",
  role: "alert"
}, rt = {
  key: 2,
  id: "dashboard",
  class: "mb-3"
}, ct = ["data-cockpit-row"], ut = { class: "row mt-3" }, dt = { class: "col-auto" }, pt = { class: "widget-title float-start text-capitalize" }, mt = { class: "col-auto ms-auto" }, ft = { class: "mb-0" }, vt = ["onClick"], _t = {
  key: 1,
  href: "/static/doc/user-interface/cockpit.html",
  target: "_blank",
  class: "ms-2"
}, ht = { class: "row cockpitcolumn widget-list g-3" }, bt = { class: "row g-3" }, yt = ["data-cockpit-widget"], gt = { class: "card-header d-flex align-items-center" }, kt = ["href"], wt = {
  key: 1,
  class: "cursor-default"
}, $t = ["href"], xt = ["aria-label", "onClick"], Ct = ["innerHTML"], St = {
  key: 0,
  class: "card my-2"
}, Mt = { class: "card-body" }, Tt = { class: "d-flex align-items-center mb-2" }, Bt = {
  key: 0,
  class: "text-muted mb-0"
}, Pt = {
  key: 1,
  class: "list-group"
}, Ut = ["onClick"], zt = {
  __name: "CockpitView",
  setup(c) {
    const p = K(), d = _([]), m = _([]), k = _(!0), w = _(null), $ = _(-1), P = [];
    let x = !0;
    function O(o) {
      return `col-12 col-md-${o || 12}`;
    }
    function g(o) {
      return `col-12 col-md-${{ xl: 12, lg: 6, md: 4, sm: 3 }[o] || 4}`;
    }
    function f(o) {
      o && new Function(o)();
    }
    async function C(o) {
      if (o.asynchronous)
        try {
          o.html = await q(`/widget/${o.name}/${o.args || ""}`, p);
        } catch {
          o.html = h(u("failed"));
        }
      if (x && (await F(), !!x)) {
        try {
          f(o.javascript);
        } catch (s) {
          console.error(`widget ${o.name} script failed`, s);
        }
        if (o.asynchronous && o.repeat) {
          const s = setInterval(async () => {
            if (x)
              try {
                const e = await q(`/widget/${o.name}/${o.args || ""}`, p);
                if (!x || (f(o.javascript_before_repeat), o.html = e, await F(), !x)) return;
                f(o.javascript_after_repeat);
              } catch {
              }
          }, 5e3);
          P.push(s);
        }
      }
    }
    async function B() {
      const o = d.value.flatMap((s) => s.cols.flatMap((e) => e.widgets));
      await Promise.all(o.map((s) => C(s)));
    }
    async function S() {
      k.value = !0, w.value = null;
      try {
        const o = await N("/spa/api/cockpit/", {}, p);
        if (!x) return;
        d.value = o.rows || [], m.value = o.hidden || [], typeof o.currency < "u" && (window.currency = o.currency), k.value = !1, await F(), await B();
      } catch (o) {
        w.value = o, k.value = !1;
      }
    }
    function L() {
      return {
        rows: d.value.map((o) => ({
          rowname: o.rowname,
          cols: o.cols.map((s) => ({
            width: s.width,
            widgets: s.widgets.map((e) => [e.name, e.options || {}])
          }))
        }))
      };
    }
    async function R() {
      try {
        await nt("/spa/api/cockpit/", L(), p);
      } catch {
      }
    }
    async function D(o, s, e) {
      const [b] = s.widgets.splice(e, 1);
      b && (m.value.push({ name: b.name, title: b.title }), m.value.sort((l, v) => h(l.title).localeCompare(h(v.title)))), await R();
    }
    async function H(o, s) {
      const e = { ...s, title: s.title, size: "md", options: {}, html: "", asynchronous: !0 };
      o.cols.push({ width: 12, widgets: [e] }), m.value = m.value.filter((b) => b.name !== s.name), $.value = -1;
      try {
        const l = (await N("/spa/api/cockpit/", {}, p)).rows.flatMap((v) => v.cols.flatMap((V) => V.widgets)).find((v) => v.name === s.name);
        l && (Object.assign(e, l), await F(), await C(e));
      } catch {
      }
      await R();
    }
    function E() {
      window.grid && typeof window.grid.showBucket == "function" && window.grid.showBucket();
    }
    return J(S), et(() => {
      for (x = !1; P.length; ) clearInterval(P.pop());
    }), (o, s) => {
      const e = G("tooltip");
      return n(), a("div", ot, [
        k.value ? (n(), a("div", lt, [...s[1] || (s[1] = [
          t("div", {
            class: "spinner-border",
            role: "status",
            "aria-hidden": "true"
          }, null, -1)
        ])])) : w.value ? (n(), a("div", it, [
          y(r(i(u)("Failed to load the dashboard.")) + " ", 1),
          t("a", {
            href: "",
            class: "text-decoration-underline ms-2",
            onClick: I(S, ["prevent"])
          }, r(i(u)("Retry")), 1)
        ])) : (n(), a("div", rt, [
          (n(!0), a(z, null, A(d.value, (b, l) => (n(), a("div", {
            key: b.rowname + l,
            "data-cockpit-row": b.rowname
          }, [
            t("div", ut, [
              t("div", dt, [
                t("h1", pt, r(i(h)(b.rowname)), 1)
              ]),
              t("div", mt, [
                t("h1", ft, [
                  l === 0 ? j((n(), a("button", {
                    key: 0,
                    class: "btn btn-sm btn-primary",
                    type: "button",
                    onClick: E
                  }, [...s[2] || (s[2] = [
                    t("span", { class: "fa fa-clock-o" }, null, -1)
                  ])])), [
                    [e, i(h)(i(u)("set time horizon"))]
                  ]) : T("", !0),
                  j((n(), a("button", {
                    class: "btn btn-sm btn-primary ms-1",
                    type: "button",
                    onClick: (v) => $.value = l
                  }, [...s[3] || (s[3] = [
                    t("span", { class: "fa fa-wrench" }, null, -1)
                  ])], 8, vt)), [
                    [e, i(h)(i(u)("customize"))]
                  ]),
                  l === 0 ? j((n(), a("a", _t, [...s[4] || (s[4] = [
                    t("span", { class: "fa fa-question" }, null, -1)
                  ])])), [
                    [e, i(h)(i(u)("help"))]
                  ]) : T("", !0)
                ])
              ])
            ]),
            t("div", ht, [
              (n(!0), a(z, null, A(b.cols, (v, V) => (n(), a("div", {
                key: V,
                class: U(O(v.width))
              }, [
                t("div", bt, [
                  (n(!0), a(z, null, A(v.widgets, (M, tt) => (n(), a("div", {
                    key: M.name,
                    class: U(g(M.size))
                  }, [
                    t("div", {
                      class: "card widget h-100",
                      "data-cockpit-widget": M.name
                    }, [
                      j((n(), a("div", gt, [
                        M.url ? (n(), a("a", {
                          key: 0,
                          class: "text-decoration-underline card-header-color",
                          href: M.url
                        }, [
                          y(r(M.title.toUpperCase()) + " ", 1),
                          s[5] || (s[5] = t("span", { class: "fa fa-caret-right" }, null, -1))
                        ], 8, kt)) : (n(), a("span", wt, r(M.title.toUpperCase()), 1)),
                        M.exporturl ? (n(), a("a", {
                          key: 2,
                          class: "fa fa-arrow-down d-inline-block ms-auto",
                          href: M.export_url
                        }, null, 8, $t)) : T("", !0),
                        t("span", {
                          class: "fa fa-times ms-2 panel-close",
                          role: "button",
                          "aria-label": i(u)("close"),
                          onClick: (qe) => D(b, v, tt)
                        }, null, 8, xt)
                      ])), [
                        [e, M.tooltip]
                      ]),
                      t("div", {
                        class: "card-body",
                        innerHTML: M.html
                      }, null, 8, Ct)
                    ], 8, yt)
                  ], 2))), 128))
                ])
              ], 2))), 128))
            ]),
            $.value === l ? (n(), a("div", St, [
              t("div", Mt, [
                t("div", Tt, [
                  t("strong", null, r(i(h)(i(u)("customize"))), 1),
                  t("button", {
                    type: "button",
                    class: "btn-close ms-auto",
                    onClick: s[0] || (s[0] = (v) => $.value = -1)
                  })
                ]),
                m.value.length === 0 ? (n(), a("p", Bt, r(i(u)("All widgets are already displayed.")), 1)) : (n(), a("ul", Pt, [
                  (n(!0), a(z, null, A(m.value, (v) => (n(), a("li", {
                    key: v.name,
                    class: "list-group-item d-flex align-items-center"
                  }, [
                    y(r(i(h)(v.title)) + " ", 1),
                    t("button", {
                      type: "button",
                      class: "btn btn-sm btn-primary ms-auto",
                      onClick: (V) => H(b, v)
                    }, [...s[6] || (s[6] = [
                      t("span", { class: "fa fa-plus" }, null, -1)
                    ])], 8, Ut)
                  ]))), 128))
                ]))
              ])
            ])) : T("", !0)
          ], 8, ct))), 128))
        ]))
      ]);
    };
  }
}, At = /* @__PURE__ */ at(zt, [["__scopeId", "data-v-21d85990"]]);
function W(c) {
  return c ? typeof window < "u" && typeof window.gettext == "function" ? window.gettext(c) : c : "";
}
function X(c) {
  return c ? c.charAt(0).toUpperCase() + c.slice(1) : "";
}
const Ot = { class: "col d-flex align-items-stretch" }, jt = { class: "card w-100" }, Lt = { class: "card-body d-flex flex-column" }, Rt = { class: "mb-2 fw-bold row align-items-center" }, Ht = { class: "col" }, Vt = ["innerHTML"], Ft = {
  key: 0,
  class: "fs-6 fw-normal"
}, It = {
  key: 0,
  class: "col-auto"
}, Nt = ["disabled"], qt = ["innerHTML"], Dt = { class: "row mt-auto mb-0" }, Et = {
  key: 0,
  class: "col"
}, Wt = ["href"], Z = {
  __name: "AppCard",
  props: {
    app: { type: Object, required: !0 },
    action: { type: String, required: !0 },
    superuser: { type: Boolean, default: !1 },
    busy: { type: Boolean, default: !1 }
  },
  emits: ["run"],
  setup(c) {
    return (p, d) => (n(), a("div", Ot, [
      t("div", jt, [
        t("div", Lt, [
          t("h5", Rt, [
            t("div", Ht, [
              t("span", {
                innerHTML: c.app.summary
              }, null, 8, Vt),
              c.app.version ? (n(), a("span", Ft, "  v" + r(c.app.version), 1)) : T("", !0)
            ]),
            c.superuser ? (n(), a("div", It, [
              t("button", {
                type: "button",
                class: "btn btn-danger btn-sm",
                disabled: c.busy,
                onClick: d[0] || (d[0] = (m) => p.$emit("run", c.app, c.action))
              }, [
                t("span", {
                  class: U(["fa fa-cog fa-spin", { "d-none": !c.busy }])
                }, null, 2),
                y(" " + r(i(X)(c.action === "install" ? i(W)("install") : i(W)("uninstall"))), 1)
              ], 8, Nt)
            ])) : T("", !0)
          ]),
          c.app.description ? (n(), a("div", {
            key: 0,
            class: "row mb-1",
            innerHTML: c.app.description
          }, null, 8, qt)) : T("", !0),
          t("div", Dt, [
            c.app.documentation_url ? (n(), a("div", Et, [
              t("a", {
                role: "button",
                rel: "noopener",
                href: "/static/doc/" + c.app.documentation_url,
                target: "_blank",
                class: "btn btn-primary btn-sm float-end"
              }, r(i(X)(i(W)("documentation"))), 9, Wt)
            ])) : T("", !0)
          ])
        ])
      ])
    ]));
  }
}, Yt = { class: "row mt-3" }, Jt = { class: "col" }, Gt = { class: "col-auto d-flex ms-auto align-items-center" }, Kt = {
  href: "/static/doc/user-interface/getting-around/apps.html",
  target: "_blank"
}, Qt = { class: "row mb-2" }, Xt = { class: "col" }, Zt = { class: "row mb-2" }, te = { class: "col" }, ee = {
  class: "row mb-3 row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 row-cols-xxl-5 g-4",
  id: "installedapps"
}, se = { class: "row mb-2" }, ne = { class: "col" }, ae = {
  class: "row mb-2 row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 row-cols-xxl-5 g-4",
  id: "installableapps"
}, oe = {
  __name: "AppsView",
  setup(c) {
    const p = K(), d = _("apps"), m = _(""), k = _([]), w = _(!1), $ = _(!1), P = Y(() => k.value.filter((f) => f.installed)), x = Y(() => k.value.filter((f) => !f.installed));
    async function O() {
      try {
        const f = await q("/spa/api/apps/", p);
        d.value = f.title || "apps", m.value = f.edition || "", k.value = f.apps || [], w.value = !!f.superuser;
      } catch {
      }
    }
    async function g(f, C) {
      if (!$.value) {
        $.value = !0;
        try {
          await N(
            "/apps/",
            { method: "POST", body: JSON.stringify({ app: f.name, action: C }) },
            p
          ), setTimeout(() => window.location.reload(), 2e3);
        } catch {
          $.value = !1;
        }
      }
    }
    return J(O), (f, C) => {
      const B = G("tooltip");
      return n(), a("div", null, [
        t("div", Yt, [
          t("div", Jt, [
            t("h1", null, [
              y(r(i(h)(d.value)) + "  ", 1),
              t("small", null, r(i(h)(m.value)), 1)
            ])
          ]),
          t("div", Gt, [
            t("h1", null, [
              j((n(), a("a", Kt, [...C[0] || (C[0] = [
                t("span", { class: "fa fa-question" }, null, -1)
              ])])), [
                [B, i(h)(i(u)("help"))]
              ])
            ])
          ])
        ]),
        t("div", Qt, [
          t("div", Xt, [
            y(r(i(u)("From this screen you can install and uninstall extension apps.")), 1),
            C[1] || (C[1] = t("br", null, null, -1)),
            y(" " + r(i(u)("Extensions can be provided by the frepple team, the frepple user community or developed by yourself.")), 1)
          ])
        ]),
        t("div", Zt, [
          t("div", te, [
            t("h1", null, r(i(h)(i(u)("installed apps"))), 1)
          ])
        ]),
        t("div", ee, [
          (n(!0), a(z, null, A(P.value, (S) => (n(), Q(Z, {
            key: S.name,
            app: S,
            action: "uninstall",
            superuser: w.value,
            busy: $.value,
            onRun: g
          }, null, 8, ["app", "superuser", "busy"]))), 128))
        ]),
        t("div", se, [
          t("div", ne, [
            t("h1", null, r(i(h)(i(u)("optional extra apps"))), 1)
          ])
        ]),
        t("div", ae, [
          (n(!0), a(z, null, A(x.value, (S) => (n(), Q(Z, {
            key: S.name,
            app: S,
            action: "install",
            superuser: w.value,
            busy: $.value,
            onRun: g
          }, null, 8, ["app", "superuser", "busy"]))), 128))
        ])
      ]);
    };
  }
}, le = { class: "row mb-3" }, ie = { class: "col-auto" }, re = {
  class: "btn-group",
  role: "group"
}, ce = {
  id: "tabs",
  class: "col-auto form-inline ms-auto mb-1"
}, ue = { class: "nav nav-tabs" }, de = {
  class: "nav-item",
  role: "presentation"
}, pe = ["href"], me = { role: "nav-item" }, fe = ["href"], ve = { id: "content-main" }, _e = { class: "row mb-3" }, he = { class: "col" }, be = { class: "card" }, ye = {
  key: 0,
  class: "table table-sm table-hover"
}, ge = { style: { display: "table-header-group" } }, ke = ["checked"], we = { colspan: "3" }, $e = { id: "messagelist" }, xe = ["data-message"], Ce = ["checked", "onChange"], Se = { class: "text-center msg-status" }, Me = ["onClick"], Te = { class: "small" }, Be = ["href"], Pe = ["href"], Ue = ["src"], ze = {
  key: 1,
  class: "card-body"
}, Ae = {
  key: 2,
  class: "card-body"
}, Oe = {
  key: 0,
  "aria-label": "pagination"
}, je = { class: "mt-3 text-center" }, Le = { class: "pagination pagination-sm justify-content-center" }, Re = { class: "page-item" }, He = ["onClick"], Ve = { class: "page-item" }, Fe = {
  __name: "InboxView",
  setup(c) {
    const p = K(), d = _([]), m = _(!1), k = _(!1), w = _(1), $ = _(1), P = _(1), x = _(1), O = _([1]), g = st(/* @__PURE__ */ new Set()), f = Y(
      () => d.value.length > 0 && g.size === d.value.length
    );
    function C(s) {
      return {
        add: "fa-plus",
        change: "fa-pencil",
        delete: "fa-minus",
        comment: "fa-comment-o",
        follower: "fa-users"
      }[s] || "fa-comment-o";
    }
    async function B() {
      const s = new URLSearchParams();
      s.set("unread", m.value ? "true" : "false"), s.set("page", w.value);
      const e = await q("/spa/api/inbox/?" + s.toString(), p);
      d.value = e.messages || [], k.value = !!e.empty, w.value = e.page, $.value = e.num_pages, P.value = e.previous_page_number, x.value = e.next_page_number, O.value = e.page_range || [1], g.clear();
    }
    function S(s) {
      m.value = s, w.value = 1, B();
    }
    function L(s) {
      w.value = s, B();
    }
    function R(s) {
      g.has(s) ? g.delete(s) : g.add(s);
    }
    function D(s) {
      s.target.checked ? d.value.forEach((e) => g.add(e.id)) : g.clear();
    }
    async function H(s) {
      if (s.length)
        try {
          await N(
            "/inbox/",
            { method: "POST", body: JSON.stringify(s) },
            p
          ), await B(), await p.refreshUnread();
        } catch {
        }
    }
    function E(s) {
      H([{ id: s.id, status: s.status === "U" ? "R" : "U" }]);
    }
    function o(s) {
      H([...g].map((e) => ({ id: e, status: s })));
    }
    return J(B), (s, e) => {
      const b = G("tooltip");
      return n(), a("div", null, [
        t("div", le, [
          t("div", ie, [
            t("div", re, [
              t("button", {
                type: "button",
                class: U(["btn btn-primary", { active: !m.value }]),
                onClick: e[0] || (e[0] = (l) => S(!1))
              }, r(i(u)("All")), 3),
              t("button", {
                type: "button",
                class: U(["btn btn-primary", { active: m.value }]),
                onClick: e[1] || (e[1] = (l) => S(!0))
              }, r(i(u)("Unread")), 3)
            ])
          ]),
          t("div", ce, [
            t("ul", ue, [
              t("li", de, [
                t("a", {
                  class: "nav-link active",
                  href: i(p).prefix + "/inbox/",
                  target: "_self"
                }, r(i(h)(i(u)("inbox"))), 9, pe)
              ]),
              t("li", me, [
                t("a", {
                  class: "nav-link",
                  href: i(p).prefix + "/data/common/follower/",
                  target: "_self"
                }, r(i(h)(i(u)("following"))), 9, fe)
              ])
            ])
          ])
        ]),
        t("div", ve, [
          t("div", _e, [
            t("div", he, [
              t("div", be, [
                d.value.length ? (n(), a("table", ye, [
                  t("thead", ge, [
                    t("tr", null, [
                      t("td", null, [
                        t("input", {
                          class: "form-check-input",
                          type: "checkbox",
                          checked: f.value,
                          onChange: D
                        }, null, 40, ke)
                      ]),
                      t("td", we, [
                        t("button", {
                          class: "btn btn-sm btn-primary",
                          onClick: e[2] || (e[2] = (l) => o("R"))
                        }, [...e[7] || (e[7] = [
                          t("i", { class: "fa fa-envelope-open-o" }, null, -1)
                        ])]),
                        e[10] || (e[10] = y("   ", -1)),
                        t("button", {
                          class: "btn btn-sm btn-primary",
                          onClick: e[3] || (e[3] = (l) => o("U"))
                        }, [...e[8] || (e[8] = [
                          t("i", { class: "msg-status fa fa-envelope-o" }, null, -1)
                        ])]),
                        e[11] || (e[11] = y("   ", -1)),
                        t("button", {
                          class: "btn btn-sm btn-primary",
                          onClick: e[4] || (e[4] = (l) => o("D"))
                        }, [...e[9] || (e[9] = [
                          t("i", { class: "msg-status fa fa-trash" }, null, -1)
                        ])])
                      ]),
                      e[12] || (e[12] = t("td", null, null, -1)),
                      e[13] || (e[13] = t("td", null, null, -1)),
                      e[14] || (e[14] = t("td", null, null, -1)),
                      e[15] || (e[15] = t("td", null, null, -1)),
                      e[16] || (e[16] = t("td", null, null, -1))
                    ])
                  ]),
                  t("tbody", $e, [
                    (n(!0), a(z, null, A(d.value, (l) => (n(), a("tr", {
                      key: l.id,
                      "data-message": l.id
                    }, [
                      t("td", null, [
                        t("input", {
                          class: "form-check-input",
                          type: "checkbox",
                          checked: g.has(l.id),
                          onChange: (v) => R(l.id)
                        }, null, 40, Ce)
                      ]),
                      t("td", Se, [
                        t("span", {
                          class: U([
                            "btn btn-sm fa",
                            l.status === "R" ? "fa-envelope-open-o" : "fa-envelope-o"
                          ]),
                          onClick: (v) => E(l)
                        }, null, 10, Me)
                      ]),
                      t("td", null, [
                        t("i", {
                          class: U(["fa", C(l.type)])
                        }, null, 2),
                        e[17] || (e[17] = y("  ", -1)),
                        t("span", Te, r(i(h)(l.model_name)), 1),
                        e[18] || (e[18] = y("  ", -1)),
                        t("a", {
                          class: "text-decoration-underline",
                          href: l.url
                        }, r(l.object_repr), 9, Be)
                      ]),
                      t("td", null, r(l.comment), 1),
                      t("td", null, [
                        l.attachment_url ? (n(), a("a", {
                          key: 0,
                          class: "text-decoration-underline",
                          href: l.attachment_url,
                          target: "_blank"
                        }, [
                          y(r(l.attachment_name) + " ", 1),
                          e[19] || (e[19] = t("i", { class: "fa fa-paperclip" }, null, -1))
                        ], 8, Pe)) : T("", !0)
                      ]),
                      t("td", null, [
                        j((n(), a("span", null, [
                          l.avatar ? (n(), a("img", {
                            key: 0,
                            class: "avatar-sm",
                            src: l.avatar
                          }, null, 8, Ue)) : T("", !0),
                          y(" " + r(l.username), 1)
                        ])), [
                          [b, l.full_name]
                        ])
                      ]),
                      t("td", null, r(l.lastmodified), 1)
                    ], 8, xe))), 128))
                  ])
                ])) : k.value ? (n(), a("div", ze, [
                  t("h2", null, r(i(u)("Your inbox is empty")), 1),
                  e[20] || (e[20] = t("br", null, null, -1)),
                  y(" " + r(i(u)("You will get messages in your inbox when there is any activity on objects you follow.")), 1)
                ])) : (n(), a("div", Ae, [
                  e[21] || (e[21] = t("div", { class: "pull-left" }, [
                    t("i", {
                      class: "fa fa-5x fa-trophy",
                      style: { color: "gold" }
                    }),
                    y("   ")
                  ], -1)),
                  t("h2", null, r(i(u)("Congrats!")), 1),
                  y(" " + r(i(u)("You read all messages.")), 1)
                ]))
              ]),
              d.value.length ? (n(), a("nav", Oe, [
                t("div", je, [
                  t("ul", Le, [
                    t("li", Re, [
                      t("a", {
                        class: "page-link",
                        href: "#",
                        onClick: e[5] || (e[5] = I((l) => L(P.value), ["prevent"]))
                      }, [...e[22] || (e[22] = [
                        t("i", {
                          class: "fa fa-chevron-left",
                          "aria-hidden": "true"
                        }, null, -1)
                      ])])
                    ]),
                    (n(!0), a(z, null, A(O.value, (l) => (n(), a("li", {
                      key: l,
                      class: U(["page-item", { active: w.value === l }])
                    }, [
                      t("a", {
                        class: "page-link",
                        href: "#",
                        onClick: I((v) => L(l), ["prevent"])
                      }, r(l), 9, He)
                    ], 2))), 128)),
                    t("li", Ve, [
                      t("a", {
                        class: "page-link",
                        href: "#",
                        onClick: e[6] || (e[6] = I((l) => L(x.value), ["prevent"]))
                      }, [...e[23] || (e[23] = [
                        t("i", {
                          class: "fa fa-chevron-right",
                          "aria-hidden": "true"
                        }, null, -1)
                      ])])
                    ])
                  ])
                ])
              ])) : T("", !0)
            ])
          ])
        ])
      ]);
    };
  }
}, Ie = [
  { path: "/", name: "cockpit", component: At, meta: { app: "common", crumb: "Home" } },
  { path: "/apps/", name: "apps", component: oe, meta: { app: "common" } },
  { path: "/inbox/", name: "inbox", component: Fe, meta: { app: "common" } }
], Ne = "/spa/api/common/context/", We = { app: "common", routes: Ie, contextPath: Ne };
export {
  Ne as contextPath,
  We as default,
  Ie as routes
};
