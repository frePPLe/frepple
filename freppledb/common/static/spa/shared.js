import { defineStore as ue, storeToRefs as fe } from "pinia";
import { ref as gt, onMounted as Lt, onBeforeUnmount as It, watch as At, computed as st, shallowRef as me, nextTick as te, resolveDirective as ee, openBlock as Q, createElementBlock as V, createElementVNode as F, createTextVNode as pt, toDisplayString as at, unref as C, withDirectives as nt, createCommentVNode as dt, Fragment as $t, renderList as ne, withModifiers as Tt, renderSlot as he, createStaticVNode as oe, normalizeClass as Wt, vModelText as Dt, createBlock as Bt } from "vue";
import { useRoute as ge, useRouter as we } from "vue-router";
function be() {
  const t = "csrftoken=", e = decodeURIComponent(document.cookie);
  for (let n of e.split(";"))
    if (n = n.trim(), n.indexOf(t) === 0) return n.substring(t.length);
  return "";
}
function _e() {
  return "/data/login/?next=" + encodeURIComponent(location.pathname + location.search);
}
async function Ct(t, e = {}, n = null) {
  const m = (n && n.prefix || "") + t, f = (e.method || "GET").toUpperCase(), v = { "X-Requested-With": "XMLHttpRequest", ...e.headers || {} };
  e.body && !v["Content-Type"] && typeof e.body == "string" && (v["Content-Type"] = "application/json"), f !== "GET" && f !== "HEAD" && f !== "OPTIONS" && (v["X-CSRFToken"] = be());
  const y = await fetch(m, {
    credentials: "same-origin",
    ...e,
    method: f,
    headers: v
  });
  if (y.status === 401)
    throw window.location.href = _e(), new Error("Session expired");
  if (!y.ok) {
    const w = await y.text().catch(() => ""), M = new Error(`Request failed (${y.status})`);
    throw M.status = y.status, M.detail = w, M;
  }
  return (y.headers.get("content-type") || "").includes("application/json") ? y.json() : y.text();
}
function zo(t, e = null, n = {}) {
  return Ct(t, { ...n, method: "GET" }, e);
}
function ye(t, e, n = null, a = {}) {
  return Ct(
    t,
    {
      ...a,
      method: "POST",
      body: typeof e == "string" ? e : JSON.stringify(e)
    },
    n
  );
}
const Vt = "spa-theme-bootstrap", Ht = "spa-theme-fonts";
function Kt(t) {
  return `/static/${t.replace(/^\/+/, "")}`;
}
function Jt(t) {
  if (!t || typeof document > "u") return;
  let e = document.getElementById(Vt);
  e || (e = document.createElement("link"), e.id = Vt, e.rel = "stylesheet", document.head.appendChild(e)), e.href = Kt(`css/${t}/bootstrap.min.css`);
  let n = document.getElementById(Ht);
  n || (n = document.createElement("link"), n.id = Ht, n.rel = "stylesheet", document.head.appendChild(n)), n.href = Kt(`css/${t}/fonts.css`);
}
const ve = 10;
function ke() {
  const t = window.__SPA__ && window.__SPA__.breadcrumbs || [];
  return Array.isArray(t) ? t : [];
}
const St = ue("spa", {
  state: () => ({
    base: window.__SPA__ && window.__SPA__.base || "/spa",
    prefix: "",
    database: "default",
    user: {},
    scenario: { current: {}, available: [] },
    ui: {},
    menu: [],
    menuVersion: window.__SPA__ && window.__SPA__.menu_version || 0,
    webservice: { proxied: !0, port: null, token: null, database: null },
    horizon: { buckets: [], user: {} },
    unreadMessages: 0,
    messages: [],
    breadcrumbs: ke(),
    loaded: !1,
    loading: !1,
    error: null
  }),
  getters: {
    themes: (t) => t.ui.themes || [],
    theme: (t) => t.ui.theme || "earth",
    language: (t) => t.ui.language || "en",
    isStaff: (t) => !!(t.user && t.user.is_staff),
    isAuthenticated: (t) => !!(t.user && t.user.username),
    scenarios: (t) => t.scenario && t.scenario.available || [],
    currentScenario: (t) => t.scenario && t.scenario.current || {},
    /** Absolute base URL used to reach the frePPLe C++ planning engine. */
    serviceUrl: (t) => t.webservice.proxied ? `${t.prefix}/svc/${t.database}/` : `${location.protocol}//${t.webservice.port}/`
  },
  actions: {
    seedFromWindow(t) {
      t && (t.base && (this.base = t.base, this.prefix = t.base.endsWith("/spa") ? t.base.slice(0, -4) : ""), typeof t.menu_version < "u" && (this.menuVersion = t.menu_version), t.version && (this.ui = { ...this.ui, version: t.version }));
    },
    apply(t) {
      this.prefix = t.prefix || "", this.database = t.database || "default", this.user = t.user || {}, this.scenario = t.scenario || { current: {}, available: [] }, this.ui = { ...this.ui || {}, ...t.ui || {} }, this.menu = t.menu || [], this.menuVersion = t.menu_version || 0, this.webservice = t.webservice || this.webservice, this.horizon = t.horizon || this.horizon, this.unreadMessages = t.unread_messages || 0, this.messages = t.messages || [], Jt(this.ui.theme);
    },
    async load() {
      this.loading = !0, this.error = null;
      try {
        const t = await Ct("/spa/api/bootstrap/", {}, this);
        return this.apply(t), this.loaded = !0, t;
      } catch (t) {
        throw this.error = t, t;
      } finally {
        this.loading = !1;
      }
    },
    async refreshMenu() {
      try {
        const t = await Ct("/spa/api/bootstrap/", {}, this);
        this.menu = t.menu || this.menu, this.menuVersion = t.menu_version || this.menuVersion, this.unreadMessages = t.unread_messages ?? this.unreadMessages;
      } catch (t) {
        console.warn("Failed to refresh the navigation menu", t);
      }
    },
    async refreshUnread() {
      try {
        const t = await Ct("/inbox/", {}, this);
        t && typeof t.unread == "number" && (this.unreadMessages = t.unread);
      } catch {
      }
    },
    setTheme(t) {
      this.ui = { ...this.ui, theme: t }, Jt(t);
    },
    pushCrumb(t, e) {
      if (!t) return;
      const n = t.charAt(0).toUpperCase() + t.slice(1), a = this.breadcrumbs.slice(), m = a.findIndex((f) => f.title.toLowerCase() === n.toLowerCase());
      if (m !== -1)
        a.splice(m, 1), a.push({ title: n, url: e });
      else
        for (a.push({ title: n, url: e }); a.length > ve; ) a.shift();
      this.breadcrumbs = a;
    },
    setBreadcrumbs(t) {
      this.breadcrumbs = Array.isArray(t) ? t : [];
    },
    /**
     * Persist the time-bucket horizon for the current user (same endpoint
     * the legacy subtemplate_timebuckets.html posts to).
     */
    async saveHorizon(t) {
      const e = new URLSearchParams(t).toString();
      await Ct(
        "/horizon/",
        {
          method: "POST",
          body: e,
          headers: { "Content-Type": "application/x-www-form-urlencoded" }
        },
        this
      ), this.horizon = { ...this.horizon, user: { ...this.horizon.user, ...t } };
    },
    async saveSettings(t) {
      return ye("/settings/", t, this);
    }
  }
});
function G(t) {
  return t ? typeof window < "u" && typeof window.gettext == "function" ? window.gettext(t) : t : "";
}
function To(t, e) {
  return typeof window < "u" && typeof window.interpolate == "function" ? window.interpolate(t, e) : t;
}
function et(t) {
  return t ? t.charAt(0).toUpperCase() + t.slice(1) : "";
}
const So = "operationplan:mount-request", Eo = "operationplan:mounted", Do = "operationplan:unmount-request", Ao = "operationplan:unmounted";
function Bo(t, e, n = {}, a = 8e3) {
  return new Promise((m, f) => {
    const v = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let y = null;
    function u(w) {
      const M = w && w.detail ? w.detail : {};
      M.requestId === v && (y && clearTimeout(y), document.removeEventListener(e, u), M.ok ? m(M) : f(new Error(M.error || `operationplan widget ${t} failed`)));
    }
    document.addEventListener(e, u), y = setTimeout(() => {
      document.removeEventListener(e, u), f(new Error(`operationplan widget ${t} timed out`));
    }, a), document.dispatchEvent(new CustomEvent(t, { detail: { ...n, requestId: v } }));
  });
}
function re() {
  return typeof window > "u" ? null : window.d3 || null;
}
const Po = ["scale", "svg", "select", "format", "event"];
function ae(t) {
  return !t || !t.scale ? !1 : typeof t.scale.ordinal == "function" && typeof t.scale.linear == "function" && typeof t.select == "function" && typeof (t.svg && t.svg.axis) == "function";
}
function xt() {
  const t = re();
  return ae(t) ? t : null;
}
function xe() {
  return typeof window > "u" ? null : window.graph || null;
}
function Ro() {
  const t = gt(!1), e = gt(null), n = gt(null);
  let a = [];
  function m() {
    const f = re();
    e.value = ae(f) ? f : null, n.value = xe(), t.value = !!e.value;
  }
  return Lt(m), It(() => {
    for (const f of a)
      try {
        f();
      } catch {
      }
    a = [];
  }), { d3: e, graph: n, ready: t, refresh: m, cleanups: a };
}
function $e(t, e) {
  const n = gt(null), a = gt(!1), m = gt(null), f = gt(null);
  async function v() {
    const y = e.value;
    if (!y || y === "/") {
      f.value = y || "/";
      return;
    }
    a.value = !0, m.value = null, f.value = null, n.value = null;
    const u = y.includes("?") ? "&" : "?";
    try {
      const w = await Ct(y + u + "format=meta", {}, t);
      if (typeof w == "string") {
        f.value = y;
        return;
      }
      n.value = w;
    } catch (w) {
      w && w.status === 404 ? f.value = y : m.value = w;
    } finally {
      a.value = !1;
    }
  }
  return At(e, v, { immediate: !0 }), { meta: n, loading: a, error: m, htmlFallback: f, reload: v };
}
async function Ce(t, e) {
  if (!e) return {};
  try {
    const n = await Ct(
      "/settings/?reportkey=" + encodeURIComponent(e),
      {},
      t
    );
    return n && typeof n == "object" ? n : {};
  } catch {
    return {};
  }
}
function ie(t) {
  const e = ge(), n = St(), a = st(() => e.fullPath), {
    meta: m,
    loading: f,
    error: v,
    htmlFallback: y,
    reload: u
  } = $e(n, a), w = me(null), M = gt(!1);
  async function B() {
    const D = e.meta.reportKey;
    if (!D) {
      w.value = null;
      return;
    }
    M.value = !0;
    try {
      w.value = await Ce(n, D);
    } finally {
      M.value = !1;
    }
  }
  At(a, B, { immediate: !0 });
  const j = st(() => n.prefix + e.path), x = st(() => e.fullPath.slice(e.path.length)), d = st(() => {
    const D = m.value;
    if (!D || M.value) return null;
    const L = w.value || {};
    return { ...D, preferences: L, favorites: L.favorites || {} };
  }), $ = st(
    () => !!y.value || !!d.value && !t.includes(d.value.report_type)
  );
  return At(
    () => m.value,
    (D) => {
      D && D.title && n.pushCrumb(D.title, e.fullPath);
    }
  ), { meta: d, loading: f, error: v, isNotFound: $, reload: u, origin: j, search: x, route: e };
}
function se(t) {
  const e = t && t.preferences || {}, n = e.favorites || t && t.favorites || {};
  return e.favorites = n, window.preferences = e, window.favorites = e.favorites, { preferences: e, favorites: e.favorites };
}
function Me({ prefix: t = "", t: e = (n) => n } = {}) {
  function n(y) {
    let u = parseInt(y.color);
    if (y.inventory_item || y.leadtime) {
      if (!isNaN(u))
        return u >= 100 && u < 999999 ? "#008000" : u === 0 ? "#f00" : u === 999999 ? "white" : (u = Math.round(u / 100 * 255), "rgb(255," + u + ",0)");
    } else {
      const w = Math.round(parseInt(y.delay) / 8640) / 10;
      if (parseInt(y.criticality) === 999) return "#f00";
      if (w < 0 || w === 0) return "#008000";
      if (w > 0)
        return u > 100 || u < 0 ? "#f00" : "rgb(255," + Math.round(u / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function a(y) {
    return typeof y == "string" || y instanceof String ? y.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : y;
  }
  function m(y, u, w) {
    const M = window.gantt, B = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, j = window.jQuery("#jqgh_grid_operationplans").width() || 1, x = j / 1e4, d = 1e4 / j * 0.5, $ = [], D = (w.operationplans || []).slice().sort((N, r) => {
      const g = Number(N.start_ts ?? N.startdate ?? N.x ?? 0), b = Number(r.start_ts ?? r.startdate ?? r.x ?? 0);
      if (g !== b) return g - b;
      const h = Number(N.end_ts ?? N.enddate ?? (N.x ?? 0) + (N.w ?? 0)), O = Number(r.end_ts ?? r.enddate ?? (r.x ?? 0) + (r.w ?? 0));
      if (h !== O) return h - O;
      const S = Number(N.x) || 0, I = Number(r.x) || 0;
      if (S !== I) return S - I;
      const z = Number(N.w) || 0, H = Number(r.w) || 0;
      return z !== H ? z - H : String(N.reference || "").localeCompare(String(r.reference || ""));
    }), L = [];
    for (const N of D) {
      const r = Number(N.x) || 0, g = Math.max(Number(N.w) || 0, 1), b = r + g;
      let h = 0;
      for (; h < $.length; ++h)
        if (r >= $[h] - d) {
          $[h] = b;
          break;
        }
      h >= $.length && $.push(b);
      const O = B[N.type] || "";
      let I = `<a href="${O ? `${t}/data/input/${O}/?reference=${encodeURIComponent(String(N.reference || ""))}` : "#"}"><rect class="opplan" x="${r}" y="${-h * M.rowsize}" fill="${n(N)}" width="${g}" height="${M.rowsize - 3}"`;
      N.status === "proposed" && (I += ' fill-opacity="0.5"');
      for (const [z, H] of Object.entries(N))
        H != null && (z === "w" || z === "x" || (I += ` data-${z}="${a(String(H))}"`));
      I += "/></a>", L.push(I);
    }
    return L.push(
      `<line x1="${w.due}" y1="${M.rowsize}" x2="${w.due}" y2="-${$.length * M.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), L.push(
      `<line x1="${w.current}" y1="${M.rowsize}" x2="${w.current}" y2="-${$.length * M.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${M.rowsize * $.length + 3}px"><g class="transformer" transform="scale(${x},1) translate(0, ${($.length - 1) * M.rowsize + 3})" title="${$.length}">` + L.join(`
`) + "</g></svg>";
  }
  function f(y) {
    if (y === void 0 || y === "") return "";
    let u = "";
    for (const w in y)
      u += y[w] + `<a href="${t}/detail/input/resource/` + window.admin_escape(y[w]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return u;
  }
  function v() {
    const y = this, u = ($) => window.jQuery(y).attr("data-" + $), w = window.gettext || (($) => $);
    let M = "", B = Math.round(parseFloat(parseInt(u("delay"))) / 8640) / 10;
    B < 0.1 ? B = "" + -B + " days early" : B > 0.1 ? B = "" + B + " days late" : B = "on time", u("description") && (M += w("description") + ": " + u("description") + "<br>"), u("batch") && (M += w("batch") + ": " + u("batch") + "<br>");
    const j = u("type"), x = ($) => window.grid ? window.grid.formatNumber($) : $, d = ($) => w($) + "<br>" + (u("operation") ? u("operation") + "<br>" : "") + w("reference") + ": " + u("reference") + "<br>" + M + w("start") + ": " + u("startdate") + "<br>" + w("end") + ": " + u("enddate") + "<br>" + w("quantity") + ": " + x(parseFloat(u("quantity"))) + "<br>" + (u("required_quantity") != null ? w("required quantity") + ": " + x(parseFloat(u("required_quantity"))) + "<br>" : "") + w("criticality") + ": " + u("criticality") + "<br>" + w("delay") + ": " + B + "<br>" + w("status") + ": " + w(u("status")) + "<br>";
    return j === "MO" ? d("manufacturing order") : j === "WO" ? d("work order") : j === "PO" ? d("purchase order").replace(
      "<br>",
      " " + u("item") + " @ " + u("location") + "<br>" + (u("supplier") ? w("supplier") + ": " + u("supplier") + "<br>" : "")
    ) : j === "DO" ? d("distribution order").replace(
      "<br>",
      " " + u("item") + " @ " + u("location") + "<br>" + (u("origin") ? w("origin") + ": " + u("origin") + "<br>" : "")
    ) : j === "STCK" ? w("inventory") + "<br>" + u("item") + " @ " + u("location") + "<br>" + w("quantity") + ": " + x(parseFloat(u("quantity"))) + "<br>" : j === "DLVR" ? w("customer delivery") + "<br>" + M + u("item") + " @ " + u("location") + "<br>" + w("demand") + ": " + u("demand") + "<br>" + w("start") + ": " + u("startdate") + "<br>" + w("end") + ": " + u("enddate") + "<br>" + w("quantity") + ": " + x(parseFloat(u("quantity"))) + "<br>" + w("criticality") + ": " + u("criticality") + "<br>" + w("delay") + ": " + B + "<br>" + w("status") + ": " + w(u("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: { ganttcell: m, reslistfmt: f, buildcolor: n, escapeAttribute: a, buildtooltip: v },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    afterLoad(y) {
      if (window.jQuery("#curerror").html(""), y.rows && y.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(e("This demand has not been planned"))
        );
        return;
      }
      window.jQuery("#grid").jqGrid("gridResize", { shrinkToFit: !1 }), window.jQuery("svg rect").each(function() {
        window.bootstrap.Tooltip.getOrCreateInstance(this, {
          title: v,
          animation: !1,
          html: !0,
          container: "body",
          offset: [0, 7],
          customClass: "opacity-100"
        });
      });
    }
  };
}
function Oe({ prefix: t = "" } = {}) {
  let e = [], n = [], a = {}, m = {}, f = {}, v = {}, y = 0, u = 0, w = 150, M = null, B = null, j = null, x = null, d = null, $ = null, D = null;
  const L = {}, N = {}, r = {}, g = () => xt(), b = () => document.getElementById("svggraph");
  function h(o) {
    return o && [
      "operation",
      "operation_alternate",
      "routing",
      "split",
      "alternate",
      "itemsupplier",
      "itemdistribution",
      "itemdistribution_alternate"
    ].includes(o.type);
  }
  function O(o) {
    switch (o) {
      case "buffer":
        return "var(--frepple-color-inventory, #8BBA00)";
      case "resource":
        return "var(--frepple-color-capacity-load, #AFD8F8)";
      case "operation":
        return "var(--frepple-color-operation, #2563eb)";
      case "operation_alternate":
        return "var(--frepple-color-alternate-operation, #60a5fa)";
      case "itemsupplier":
        return "var(--frepple-color-itemsupplier, #0d9488)";
      case "itemdistribution":
        return "var(--frepple-color-itemdistribution, #0ea5e9)";
      case "itemdistribution_alternate":
        return "var(--frepple-color-alternate-itemdistribution, #06b6d4)";
      case "routing":
        return "var(--frepple-color-routing, #93c5fd)";
      case "alternate":
      case "split":
        return "var(--frepple-color-alternate, #0f172a)";
      default:
        return "var(--frepple-color-operation, #2563eb)";
    }
  }
  function S(o) {
    if (o === void 0 || o === "") return "";
    let c = "";
    for (const s in o) {
      const p = Array.isArray(o[s]) ? o[s][0] : o[s];
      c += p + `<a href="${t}/detail/input/resource/` + window.admin_escape(String(p)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    }
    return c;
  }
  function I(o) {
    return o.type === "resource" ? "resource" : o.type === "buffer" ? "buffer" : "operation";
  }
  function z(o, c) {
    const s = {}, p = [o];
    for (s[o] = !0; p.length; ) {
      const R = p.pop();
      for (const P of n) {
        const tt = P.source.id, rt = P.target.id;
        let ct = -1;
        c ? rt === R && (ct = tt) : tt === R && (ct = rt), ct >= 0 && !s[ct] && (s[ct] = !0, p.push(ct));
      }
    }
    return s;
  }
  function H(o) {
    const c = {};
    for (const s of e) s.level === o && (c[s.id] = !0);
    return c;
  }
  function J(o, c) {
    let s = !0;
    for (; s; ) {
      s = !1;
      for (const p of e) {
        if (!o[p.id] || p.parent < 0) continue;
        const R = e[p.parent];
        if (!(!R || R.type !== "routing")) {
          o[R.id] || (o[R.id] = !0, s = !0);
          for (const P of e)
            if (P.parent === R.id) {
              o[P.id] || (o[P.id] = !0, s = !0);
              const tt = z(P.id, c);
              for (const rt in tt)
                o[rt] || (o[rt] = !0, s = !0);
            }
        }
      }
    }
    return o;
  }
  function K(o, c) {
    let s = !0;
    for (; s; ) {
      s = !1;
      for (const p of e) {
        if (!o[p.id] || p.parent < 0) continue;
        const R = e[p.parent];
        if (!R || R.type !== "routing") continue;
        const P = z(p.id, !0);
        for (const tt in P) {
          const rt = e[parseInt(tt)];
          rt && rt.type === "buffer" && !c[tt] && !o[tt] && (o[tt] = !0, s = !0);
        }
      }
    }
    return o;
  }
  function X(o, c) {
    let s = !0;
    for (; s; ) {
      s = !1;
      for (const p of e) {
        if (!o[p.id] || !h(p)) continue;
        const R = z(p.id, !0);
        for (const P in R)
          !c[P] && !o[P] && (o[P] = !0, s = !0);
      }
    }
    return o;
  }
  function E(o, c) {
    for (const s of e) {
      if (s.type !== "resource" || c && c[s.id]) continue;
      let p = !0, R = !1;
      for (const P of n)
        if (P.type === "load" && P.target.id === s.id && (R = !0, !o[P.source.id])) {
          p = !1;
          break;
        }
      R && p && (o[s.id] = !0);
    }
    return o;
  }
  function i(o, c) {
    let s = !0;
    for (; s; ) {
      s = !1;
      for (const p of e) {
        if (o[p.id] || c && c[p.id] || !h(p)) continue;
        let R = !1, P = !0;
        for (const tt of n) {
          if (tt.type !== "flow") continue;
          let rt = null;
          if (tt.source.id === p.id && tt.target.type === "buffer" ? rt = tt.target : tt.target.id === p.id && tt.source.type === "buffer" && (rt = tt.source), !!rt && (R = !0, !o[rt.id])) {
            P = !1;
            break;
          }
        }
        R && P && (o[p.id] = !0, s = !0);
      }
    }
    return o;
  }
  function l(o, c) {
    for (const s of e) {
      if (s.type !== "buffer" || c[s.id]) continue;
      let p = !1, R = !0;
      for (const P of n)
        if (P.type === "flow" && P.target.id === s.id && h(P.source) && (p = !0, !o[P.source.id])) {
          R = !1;
          break;
        }
      p && R && (o[s.id] = !0);
    }
    return o;
  }
  function k() {
    for (const p of e) r[p.id] = !0;
    const o = {};
    let c = null, s = null;
    for (const p in L)
      L[p] && (c === null || parseFloat(p) < c) && (c = parseFloat(p));
    for (const p in N)
      N[p] && (s === null || parseFloat(p) > s) && (s = parseFloat(p));
    if (c !== null) {
      let p = {};
      const R = H(c);
      for (const P in R) o[P] = !0;
      for (const P in R) {
        const tt = z(parseInt(P), !0);
        for (const rt in tt) R[rt] || (p[rt] = !0);
      }
      p = J(p, !0), p = l(p, o), p = i(p, o), p = E(p, o);
      for (const P in p)
        o[P] || (r[P] = !1);
    }
    if (s !== null) {
      let p = {};
      const R = H(s), P = {};
      for (const tt in R) {
        o[tt] = !0;
        const rt = z(parseInt(tt), !0);
        for (const ct in rt) P[ct] = !0;
      }
      for (const tt in R) {
        const rt = z(parseInt(tt), !1);
        for (const ct in rt) R[ct] || (p[ct] = !0);
      }
      p = J(p, !1), p = X(p, P), p = K(p, P), p = l(p, o), p = i(p, o), p = E(p, o);
      for (const tt in p)
        o[tt] || (r[tt] = !1);
    }
    j && j.style("display", (p) => r[p.id] ? null : "none"), x && x.style(
      "display",
      (p) => r[p.source.id] && r[p.target.id] ? null : "none"
    ), d && (d.style("display", (p) => {
      for (const R in L)
        if (L[R] && p.level > parseFloat(R)) return "none";
      for (const R in N)
        if (N[R] && p.level < parseFloat(R)) return "none";
      return null;
    }), d.selectAll("line.level-upstream-vertical").style(
      "display",
      (p) => p.show_upstream && !L[p.level] ? null : "none"
    ), d.selectAll("line.level-downstream-vertical").style(
      "display",
      (p) => p.show_downstream && !N[p.level] ? null : "none"
    )), Z();
  }
  function T(o, c) {
    const s = c === "upstream" ? L : N;
    if (s[o]) delete s[o];
    else {
      for (const p in s) s[p] && delete s[p];
      s[o] = !0;
    }
    k();
  }
  function q(o, c) {
    g().event.stopPropagation(), T(o.level, c);
  }
  function U(o) {
    if (o.parent >= 0 && o.suboperindex >= 0) {
      const c = e[o.parent], s = c && c.halfW ? 2 * c.halfW : 105, p = c && c.numsuboperations > 0 ? c.numsuboperations : 1, R = 8, P = 4, tt = (s - 2 * R) / p;
      o._subopW = tt - 2 * P;
    }
    return "translate(" + o.x + " " + o.y + ")";
  }
  function W(o) {
    const c = 2 * o.alpha / 10;
    j.attr("transform", (s) => {
      if ([
        "operation",
        "operation_alternate",
        "routing",
        "split",
        "alternate",
        "buffer",
        "itemsupplier",
        "itemdistribution",
        "itemdistribution_alternate"
      ].includes(s.type))
        if (s.parent >= 0)
          if (s.suboperindex < 0)
            s.x = e[s.parent].x, s.y = e[s.parent].y + (s.suboperindex + e[s.parent].numsuboperations + 1) * 30 - 5;
          else {
            const p = e[s.parent], R = p && p.halfW ? 2 * p.halfW : 105, P = R / 2, tt = 8;
            s.y = e[s.parent].y, s.x = e[s.parent].x - P + tt + (s.suboperindex - 0.5) * (R - 2 * tt) / e[s.parent].numsuboperations;
          }
        else
          s.x = w * (0.5 + u - s.level), s.type !== "buffer" && (s.y += (1e3 - s.y) * c);
      else s.parent < 0 && (s.type !== "resource" && (s.x = w * (0.5 + u - s.level)), s.y += (1e3 - s.y) * c);
      return U(s);
    }), Y();
  }
  function Y() {
    x && (g(), x.attr("d", function(o) {
      const c = o.source, s = o.target, p = (c.x + s.x) / 2;
      return `M${c.x},${c.y} C${p},${c.y} ${p},${s.y} ${s.x},${s.y}`;
    }));
  }
  function Z() {
    if (!d) return;
    let o = 1 / 0;
    for (const s of e) {
      let p = s.y;
      s.type === "resource" ? p = s.y - (s.halfH || 14) : (s.type === "routing" || s.type === "alternate" || s.type === "split") && s.numsuboperations && (p = s.type === "routing" ? s.y - 40 : s.y - 13), p < o && (o = p);
    }
    isFinite(o) || (o = 60);
    const c = o - 40;
    d.attr("transform", (s) => "translate(" + s.x + " " + c + ")");
  }
  function ot(o) {
    const c = g(), s = b();
    if (!c || !s) return;
    e = [], n = [], a = {}, m = {}, f = {}, v = {}, y = 0, u = 0;
    for (const A in L) delete L[A];
    for (const A in N) delete N[A];
    const p = o && o.rows || [];
    let R = -1;
    const P = {};
    for (const A of p) {
      const it = A.operation || A.item || A.id;
      if (!it || it in a && A.type !== "purchase") continue;
      const ut = parseInt(A.realdepth) || 0;
      v[ut] = !0, ut < y && (y = ut), ut > u && (u = ut);
      let Mt = -1;
      A.parentoper != null && A.parentoper in a && (Mt = a[A.parentoper]);
      let _t = "operation";
      (A.alternate === "true" || A.alternate === !0) && (_t = "operation_alternate"), ["alternate", "routing", "split"].includes(A.type) ? _t = A.type : A.type === "purchase" ? _t = "itemsupplier" : A.type === "distribution" && (_t = A.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
      const Rt = A.numsuboperations != null ? Math.abs(parseInt(A.numsuboperations)) : 0;
      let mt = -1;
      if (_t === "itemsupplier" && Array.isArray(A.buffers)) {
        const lt = A.buffers.map((ft) => ft[0]).sort().join("|");
        lt && lt in P && (mt = P[lt]);
      }
      if (mt < 0 && (R += 1, mt = e.push({
        id: R,
        level: ut,
        name: it,
        item: A.item || it,
        tooltip: it,
        weight: 1,
        type: _t,
        parent: Mt,
        suboperindex: A.suboperation != null ? parseInt(A.suboperation) : 0,
        numsuboperations: Rt,
        halfW: 52,
        halfH: 13,
        y: 1e3 + R,
        charge: Mt > -1 ? 0 : -200
      }) - 1), a[it] = e[mt].id, Array.isArray(A.blockedby))
        for (const lt of A.blockedby)
          lt && lt[0] in a && n.push({ source: e[a[lt[0]]], target: e[mt], type: "depends" });
      if (Array.isArray(A.blocking))
        for (const lt of A.blocking)
          lt && lt[0] in a && n.push({ source: e[mt], target: e[a[lt[0]]], type: "depends" });
      if (Array.isArray(A.resources))
        for (const lt of A.resources) {
          const ft = lt && lt[0];
          ft && (ft in m || (R += 1, m[ft] = e.push({
            id: R,
            level: ut,
            name: ft,
            weight: 1,
            type: "resource",
            parent: -1,
            suboperindex: 0,
            numsuboperations: 0,
            halfW: 34,
            halfH: 14,
            y: 900 + R,
            charge: -200
          }) - 1), n.push({ source: e[mt], target: e[m[ft]], type: "load" }));
        }
      if (Array.isArray(A.buffers))
        for (const lt of A.buffers) {
          const ft = lt && lt[0];
          if (!ft) continue;
          const jt = lt[1] > 0, Qt = lt[2] === "infinite", Ot = jt ? ut - 0.5 : ut + 0.5;
          if (Ot < y && (y = Ot), Ot > u && (u = Ot), ft in f) {
            const qt = e[f[ft]];
            qt.level < Ot && (qt.level = Ot), Qt && (qt.infinite = !0), jt ? n.push({ source: e[mt], target: e[f[ft]], type: "flow" }) : n.push({ source: e[f[ft]], target: e[mt], type: "flow" });
          } else
            R += 1, f[ft] = e.push({
              id: R,
              level: Ot,
              name: ft,
              weight: 1,
              type: "buffer",
              infinite: Qt,
              parent: -1,
              suboperindex: 0,
              numsuboperations: 0,
              halfW: 30,
              halfH: 10,
              y: 1050,
              charge: -200
            }) - 1, jt ? n.push({ source: e[mt], target: e[f[ft]], type: "flow" }) : n.push({ source: e[f[ft]], target: e[mt], type: "flow" });
        }
    }
    if (!e.length) return;
    let tt = !0, rt = 50;
    for (; tt && rt-- > 0; ) {
      tt = !1;
      for (const A of n) {
        if (A.type !== "flow" && A.type !== "depends") continue;
        const it = A.source, ut = A.target;
        if (A.type === "depends" && it.parent >= 0 && it.parent === ut.parent) continue;
        let Mt = it.level;
        it.parent >= 0 && e[it.parent] && (Mt = Math.max(Mt, e[it.parent].level));
        let _t = ut.level;
        if (ut.parent >= 0 && e[ut.parent] && (_t = Math.max(_t, e[ut.parent].level)), Mt > _t) continue;
        const Rt = it.type === "buffer" || ut.type === "buffer" ? 0.5 : 1, mt = _t + Rt;
        let lt = it;
        it.parent >= 0 && e[it.parent] && (lt = e[it.parent]), lt.level < mt && (lt.level = mt, mt > u && (u = mt), tt = !0);
      }
    }
    const ct = {};
    for (const A of e) ct[A.level] = !0;
    const wt = Object.keys(ct).map(parseFloat).sort((A, it) => A - it), Et = {};
    for (let A = 0; A < wt.length; A++) Et[wt[A]] = A * 0.5;
    for (const A of e) A.level = Et[A.level];
    const Gt = {};
    for (const A in v) {
      const it = parseFloat(A);
      Et[it] !== void 0 && (Gt[Et[it]] = !0);
    }
    v = Gt, y = wt.length > 0 ? 0 : y, u = wt.length > 0 ? (wt.length - 1) * 0.5 : u, s.innerHTML = "";
    const Pt = s.clientWidth || 800, Nt = 2e3;
    w = Pt / (u - y + 1), w < 500 && (w = 500);
    for (const A of e) A.x = w * (0.5 + u - A.level);
    $ = c.layout.force().charge((A) => A.charge || -200).linkDistance(70).size([Pt, Nt]).nodes(e).links(n).start(), M = c.select(s).append("svg").attr("width", Pt).attr("height", Nt), B = M.append("g");
    const pe = M.append("defs"), Ut = (A, it) => {
      pe.append("marker").attr("id", A).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", it);
    };
    Ut("path-arrow", "#475569"), Ut("path-arrow-load", "#94a3b8"), x = B.selectAll("path.graphlink").data(n).enter().append("path").attr("class", (A) => "graphlink " + A.type).attr("fill", "none").attr(
      "stroke",
      (A) => A.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
    ).attr("stroke-width", (A) => A.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (A) => A.type === "load" ? "5,4" : null).attr(
      "marker-end",
      (A) => A.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
    ), j = B.selectAll("g.path-node").data(e).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(A) {
      c.event && c.event.defaultPrevented || (window.location.href = `${t}/detail/input/${I(A)}/${window.admin_escape(A.name)}/`);
    }).on("mouseenter", function(A) {
      window.graph && window.graph.showTooltip && window.graph.showTooltip(A.tooltip || A.name);
    }).on("mouseleave", () => window.graph && window.graph.hideTooltip()).on("mousemove", () => window.graph && window.graph.moveTooltip()).call($.drag), j.filter((A) => A.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (A) => O(A.type)), j.filter((A) => A.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (A) => O(A.type)), j.filter((A) => A.type !== "resource" && A.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (A) => O(A.type)), j.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text((A) => A.name && A.name.length > 16 ? A.name.slice(0, 15) + "…" : A.name), $.on("tick", W), _(), D = c.behavior.zoom().scaleExtent([0.2, 4]).on(
      "zoom",
      () => B.attr(
        "transform",
        `translate(${c.event.translate}) scale(${c.event.scale})`
      )
    ), M.call(D).on("dblclick.zoom", null), k(), s.scrollTop = 900;
  }
  function _(o) {
    g();
    const c = [];
    for (const p in v) c.push(parseFloat(p));
    c.sort((p, R) => p - R);
    const s = [];
    for (let p = 0; p < c.length; p++)
      s.push({
        level: c[p],
        x: w * (0.5 + u - c[p]),
        y: 900,
        show_upstream: p < c.length - 1,
        show_downstream: p > 0
      });
    d = M.append("svg:g").selectAll("g.level-control").data(s).enter().append("svg:g").attr("class", "level-control").attr("transform", (p) => "translate(" + p.x + " " + p.y + ")"), d.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (p) => p.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (p) => q(p, "upstream")), d.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-vertical").attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (p) => p.show_upstream ? null : "none").on("click", (p) => q(p, "upstream")), d.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (p) => p.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (p) => q(p, "downstream")), d.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-vertical").attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (p) => p.show_downstream ? null : "none").on("click", (p) => q(p, "downstream")), Z();
  }
  return {
    id: "path",
    globals: { reslistfmt: S },
    init() {
    },
    afterLoad(o) {
      try {
        ot(o);
      } catch (c) {
        console.error("Failed to draw the supply path graph", c);
      }
    },
    destroy() {
      $ && $.stop(), M && M.remove(), j = null, x = null, d = null, M = null;
    }
  };
}
const le = {
  pegging: (t) => Me(t),
  path: (t) => Oe(t)
};
function Fe(t) {
  return !!t && Object.prototype.hasOwnProperty.call(le, t);
}
function ze(t, e) {
  const n = le[t];
  return n ? n(e) : null;
}
function Te(t, e, n) {
  let a;
  if (n.entity === "material") a = "input/buffer";
  else if (n.entity === "capacity") a = "input/resource";
  else if (n.entity === "forecast") {
    const m = n.owner.substring(0, n.owner.lastIndexOf(" - "));
    return t + '<a href="' + window.url_prefix + "/detail/forecast/forecast/" + window.admin_escape(m) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
  } else n.entity === "demand" ? a = "input/demand" : a = "input/operation";
  return window.jQuery.jgrid.htmlEncode(t) + '<a href="' + window.url_prefix + "/detail/" + a + "/" + window.admin_escape(t) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
}
function Se(t, e, n) {
  const a = window.gettext ? window.gettext("days") : "days";
  let m = 0, f = 0, v, y = [], u = [];
  if (t === void 0 || t === "" || t === null) return "";
  if (typeof t == "number")
    f = t, v = Math.sign(f);
  else
    switch (v = t.indexOf("-") > -1 ? -1 : 1, y = t.replace(/ +/g, " ").split(" "), y.length === 1 ? (u = t.split(":"), m = 0) : (u = y[1].split(":"), m = y[0] !== "" ? parseFloat(y[0]) : 0), u.length) {
      case 0:
        f = Math.abs(m) * 86400;
        break;
      case 1:
        f = Math.abs(m) * 86400 + (u[0] !== "" ? Math.abs(parseFloat(u[0])) : 0);
        break;
      case 2:
        f = Math.abs(m) * 86400 + (u[0] !== "" ? Math.abs(parseFloat(u[0])) : 0) * 60 + (u[1] !== "" ? parseFloat(u[1]) : 0);
        break;
      default:
        f = Math.abs(m) * 86400 + (u[0] !== "" ? Math.abs(parseFloat(u[0])) : 0) * 3600 + (u[1] !== "" ? parseFloat(u[1]) : 0) * 60 + (u[2] !== "" ? parseFloat(u[2]) : 0);
    }
  f = Math.abs(f), m = v < 0 ? Math.floor(f / 86400) : Math.ceil(f / 86400);
  let w = "";
  const M = v * m;
  return M <= 0 ? w = '<div class="invStatus" style="background-color: #008000">' : M > 7 ? w = '<div class="invStatus" style="background-color: #f00">' : w = '<div class="invStatus" style="background-color: rgb(255,' + Math.round((1 - M / 7) * 255) + ',0)">', w + (v * m).toString() + " " + a + "</div>";
}
function Ee(t, e, n) {
  const a = parseFloat(n.plannedquantity);
  return (isNaN(a) || parseFloat(n.quantity) - a > 0) && n.status !== "closed" && n.status !== "canceled" ? '<div class="invStatus" style="background-color: #f00">' + window.grid.formatNumber(t) + "</div>" : window.grid.formatNumber(t);
}
function De(t, e, n) {
  const a = parseFloat(n.delay);
  return isNaN(a) || n.status === "closed" || n.status === "canceled" ? "" : a <= 0 ? 'style="background-color: #008000"' : a > 7 ? 'style="background-color: #f00"' : 'style="background-color: rgb(255,' + Math.round((1 - a / 7) * 255) + ',0)"';
}
function Ae(t, e, n) {
  if (t === void 0 || t === "") return "";
  if (e.colModel.popup) return t;
  let a = "";
  const m = t.length;
  for (let f = 0; f < m; f++)
    a !== "" && (a += "&nbsp;&nbsp;"), a += '<span><span class="listdetailkey">' + window.jQuery.jgrid.htmlEncode(t[f][1]) + '</span><a href="' + window.url_prefix + "/detail/auth/group/" + t[f][0] + '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="auth/group"></span></a></span>&nbsp;';
  return a;
}
function Be(t, e, n) {
  return t ? '<a class="text-decoration-underline" href="/uploads/' + t + '" target="_blank">.' + t.split(".").pop().toLowerCase() + '&nbsp;<i class="fa fa-paperclip"></i></a>' : "";
}
function Xt(t, e, n) {
  const a = n.app + "/" + n.model;
  return t + '<a href="' + window.url_prefix + "/detail/" + a + "/" + window.admin_escape(t) + '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="' + a + '"></span></a>';
}
function kt(t) {
  return window.gettext ? window.gettext(t) : t;
}
function Pe(t, e, n) {
  const a = "<button class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%' onclick='cancelTask(" + n.id + ")'>" + kt("Cancel") + "</button>";
  return t === "Failed" ? "<span class='bg-danger' style='display:block; margin:-5px; line-height:32px'>" + kt("failed") + "</span>" : t === "Waiting" ? kt("waiting") + "&nbsp;&nbsp;" + a : t === "Done" ? kt("done") : t === "Canceled" ? kt("canceled") : n.cancelable === "True" || n.cancelable === !0 ? t + "&nbsp;&nbsp;" + a : t;
}
function Re(t) {
  window.jQuery.ajax({
    url: t,
    type: "POST",
    error: window.ajaxerror || function() {
    }
  });
}
function je(t, e, n) {
  if (typeof t > "u" || t === null) return "";
  const a = n.id, m = "class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%'";
  return n.name === "backup" ? "<a " + m + ' href="' + window.url_prefix + "/execute/logdownload/" + a + '/">' + kt("download") + "</a>&nbsp;<a " + m + ` onclick="deletebutton('` + window.url_prefix + "/execute/logdelete/" + a + `/')">` + kt("Delete") + "</a>" : "<a " + m + ' href="' + window.url_prefix + "/execute/logfrepple/" + a + '/">' + kt("view") + "</a>";
}
function qe(t) {
  const e = window.interpolate ? window.interpolate(kt("You are about to cancel task %s"), [t]) : kt("You are about to cancel task") + " " + t;
  window.confirm(e) && window.jQuery.ajax({
    url: window.url_prefix + "/execute/cancel/" + t + "/",
    type: "POST",
    success: () => window.jQuery("#grid").trigger("reloadGrid", [{ current: !0 }]),
    error: (n) => {
      n.status === 401 ? window.location.reload() : window.alert(n.responseText);
    }
  });
}
function Le(t, e, n) {
  return '<a href="' + window.url_prefix + "/reportmanager/" + n.id + '/">' + t + '<span class="ps-2 fa fa-caret-right"></span></a><br>';
}
const de = {
  problem: () => ({ globals: { probfmt: Te } }),
  demand: () => ({ globals: { delayfmt: Se, plannedquantitycellattr: Ee } }),
  deliveryorder: () => ({ globals: { enddatecellattr: De } }),
  userlist: () => ({ globals: { grouplistformatter: Ae } }),
  commentlist: () => ({ globals: { attachment: Be, objectfmt: Xt } }),
  follower: () => ({ globals: { objectfmt: Xt } }),
  execute: () => ({ globals: { status: Pe, logbutton: je, cancelTask: qe, deletebutton: Re } }),
  reportlist: () => ({ globals: { reportlink: Le, dont_show_related_objects_for_deletion: !0 } })
};
function Ie(t) {
  return !!t && Object.prototype.hasOwnProperty.call(de, t);
}
function Ge(t, e) {
  const n = de[t];
  return n ? n(e) : null;
}
const Ne = { class: "row mt-3" }, Ue = { class: "col" }, Qe = { style: { position: "relative" } }, We = {
  key: 0,
  id: "filterform"
}, Ve = { class: "input-group d-inline-flex w-auto" }, He = ["placeholder"], Ke = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, Je = ["innerHTML"], Xe = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, Ye = { class: "col-auto d-flex ms-auto" }, Ze = { key: 0 }, tn = ["href"], en = { class: "row" }, nn = {
  id: "save_undo",
  class: "col-auto"
}, on = { class: "d-inline-block" }, rn = ["innerHTML"], an = { class: "d-inline-block" }, sn = ["innerHTML"], ln = ["value"], dn = ["name"], cn = { class: "dropdown d-inline" }, pn = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, un = {
  class: "dropdown-menu",
  id: "actionsul"
}, fn = ["name", "onClick"], mn = {
  id: "toolicons",
  class: "col-auto ms-auto ver-align-middle"
}, hn = { class: "d-inline-block" }, gn = { class: "d-inline-block" }, wn = { class: "d-inline-block" }, bn = {
  __name: "FreppleGrid",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" },
    // Optional callback invoked after a successful grid save (frepple.js
    // upload.save accepts an ok_callback).
    saveCallback: { type: Function, default: null }
  },
  emits: ["row-selected", "grid-ready"],
  setup(t, { emit: e }) {
    const n = t, a = e, m = St(), f = st(() => n.meta.report || {}), v = st(() => n.meta.preferences || {}), y = st(() => f.value.variableheight !== !1), u = st(() => n.meta.permissions || {}), w = st(() => n.meta.actions || []), M = st(() => et(n.meta.title || "")), B = st(() => n.meta.help_url), j = st(() => {
      const _ = n.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(_).sort().map(
        (c) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${c}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${et(G("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    let x = null, d = null, $ = null;
    const D = gt(null), L = st(() => !!(D.value && D.value.zoom));
    function N() {
      const _ = n.search && n.search.length > 0;
      return n.origin + (_ ? n.search + "&format=json" : "?format=json");
    }
    function r() {
      const _ = n.meta.colmodel || "";
      return _.trim() ? new Function("return [" + _ + "];")() : [];
    }
    function g() {
      window.reportkey = n.meta.reportkey, se(n.meta), window.initialfilter = n.meta.filters || void 0, window.default_sort = n.meta.default_sort || "", window.currency = "", window.actions = {};
      for (const _ of w.value)
        try {
          window.actions[_.name] = new Function(_.function);
        } catch (o) {
          console.error("Invalid action function for", _.name, o);
        }
      if (n.meta.report_startdate && n.meta.report_enddate) {
        const _ = (o) => new Date(String(o).replace(" ", "T"));
        window.horizonstart = _(n.meta.report_startdate), window.horizonend = _(n.meta.report_enddate), window.viewstart = new Date(window.horizonstart.getTime()), window.viewend = new Date(window.horizonend.getTime());
      }
      if (f.value.isTreeView && Fe(n.meta.report_type) && (D.value = ze(n.meta.report_type, {
        prefix: m.prefix,
        t: G
      }), D.value && D.value.globals && Object.assign(window, D.value.globals)), Ie(n.meta.spa_renderer)) {
        const _ = Ge(n.meta.spa_renderer, {
          prefix: m.prefix,
          t: G
        });
        _ && _.globals && Object.assign(window, _.globals);
      }
    }
    function b() {
      const _ = window.jQuery, o = f.value.editable && u.value.haschangeperm, c = f.value.editable && f.value.multiselect && !n.meta.is_popup && u.value.hasaddperm, s = {
        url: N(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        colModel: r(),
        rowNum: n.meta.pagesize,
        rowList: [
          `${n.meta.pagesize}:${n.meta.pagesize}`,
          `${5 * n.meta.pagesize}:${5 * n.meta.pagesize}`,
          `${10 * n.meta.pagesize}:${10 * n.meta.pagesize}`,
          `9999999:${G("All")}`
        ],
        autoencode: !0,
        pager: f.value.isTreeView ? null : "#gridpager",
        iconSet: "fontAwesome",
        guiStyle: "bootstrap5Primary",
        viewrecords: !0,
        pagingDuringEditing: "cancel",
        sortingDuringEditing: "cancel",
        reloadingDuringEditing: "cancel",
        multiSort: !0,
        headertitles: !0,
        maxSortColumns: 3,
        viewSort: !0,
        sortorder: n.meta.sord,
        sortname: n.meta.sidx,
        page: n.meta.page,
        hidegrid: !1,
        resizeStop: () => {
          f.value.isTreeView && window.gantt && window.gantt.redraw && window.gantt.redraw(), window.grid.saveColumnConfiguration();
        },
        scrollRows: !0,
        onSortCol: () => window.grid.saveColumnConfiguration(),
        onPaging: (R) => window.grid.saveColumnConfiguration(R),
        sortable: !0,
        autowidth: !0,
        shrinkToFit: !1,
        search: !0,
        searching: {
          multipleSearch: !0,
          multipleGroup: !0,
          closeOnEscape: !0,
          searchOnEnter: !0,
          searchOperators: !0,
          zIndex: 5e3,
          width: 700
        },
        gridComplete: function() {
          if (window.gridTooltipList && window.gridTooltipList.length)
            for (const P of window.gridTooltipList)
              P && typeof P.dispose == "function" && P.dispose();
          window.gridTooltipList = [];
          for (const P of document.querySelectorAll("#grid td"))
            !P.hasAttribute("data-bs-toggle") && P.scrollWidth > P.clientWidth && (P.setAttribute("data-bs-toggle", "tooltip"), P.setAttribute("data-bs-title", P.textContent), P.setAttribute("data-bs-placement", "left"));
          const R = document.querySelectorAll('#grid [data-bs-toggle="tooltip"]');
          window.gridTooltipList = [...R].map(
            (P) => new window.bootstrap.Tooltip(P, {
              container: "body",
              trigger: "hover",
              delay: P.hasAttribute("data-bs-delay") ? JSON.parse(P.getAttribute("data-bs-delay")) : { show: 500, hide: 1e3 }
            })
          );
        },
        loadError: function(R) {
          if (R.status === 401) {
            window.location.reload();
            return;
          }
          R.status === 200 ? (_("#curerror").html(G("Warning: no data found")), _("#grid").clearGridData()) : _("#curerror").html(G("Error") + ":&nbsp;" + R.status + "&nbsp;" + R.statusText);
        },
        loadComplete: function(R) {
          n.meta.message_when_empty && (_("#grid_empty_message").remove(), R.records === 0 && _(this).getGridParam("postData").filters === void 0 && _(this).parent().append(
            `<div id="grid_empty_message" style="text-align:center; margin-top:5em">${n.meta.message_when_empty}</div>`
          )), _("#curerror").html(""), D.value && D.value.afterLoad && D.value.afterLoad(R), window.upload.restoreSelection();
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (R) => {
              const P = R.item[R.cmName];
              return P == null || P === "";
            }
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (R) => {
              const P = R.item[R.cmName];
              return P == null || P === "";
            }
          },
          isnull: {
            operand: "is null",
            text: "is null",
            filter: (R) => {
              const P = R.item[R.cmName];
              return P == null || P === "";
            }
          }
        },
        height: f.value.height && (!y.value || !v.value.details || v.value.details === "bottom") ? v.value.height ? Math.max(150, v.value.height) : f.value.height : Math.max(150, _(window).height() - _("#grid").offset().top - (f.value.heightmargin || 85))
      };
      n.meta.is_popup ? s.onSelectRow = window.grid.setSelectedRow : o ? (s.cellEdit = !0, s.cellsubmit = "clientArray", s.editurl = n.origin, s.afterEditCell = window.grid.afterEditCell, s.beforeSaveCell = window.upload.select) : (s.onSelectRow = null, s.singleSelectClickMode = "toggle", s.multiselect = !1), c && (s.multiselect = !0, s.multiboxonly = !1, s.noCellSelection = !0, s.onSelectRow = function() {
        const R = _(this).jqGrid("getGridParam", "selarrrow").slice();
        window.grid.markSelectedRow(R.length), a("row-selected", R);
      }, s.onSelectAll = function(R, P) {
        a("row-selected", P ? R || [] : []);
      }, s.formatCell = function(R, P, tt, rt, ct) {
        return window.editrow = rt, window.editcol = ct, tt;
      }, s.beforeSelectRow = h), n.meta.filters && (s.postData = { filters: JSON.stringify(n.meta.filters) }), f.value.isTreeView && Object.assign(s, {
        pager: null,
        treeGrid: !0,
        treeGridModel: "adjacency",
        ExpandColumn: "depth",
        treeIcons: {
          plus: "fa-caret-right",
          minus: "fa-caret-down",
          leaf: "fa-genderless"
        },
        tree_root_level: 0,
        treeReader: {
          level_field: "depth",
          parent_id_field: "parent",
          leaf_field: "leaf",
          expanded_field: "expanded"
        },
        ExpandColClick: !0,
        shrinkToFit: !0
      }), _("#grid").jqGrid(s), f.value.frozenColumns > 0 && _("#grid").jqGrid("setFrozenColumns"), f.value.multiselect && !n.meta.is_popup && _("#cb_grid.cbox").click(window.grid.markAllRows), o && _("th").bindFirst("click", window.upload.validateSort);
      const p = _("#curfilter");
      window.grid.getFilterGroup(_("#grid"), window.initialfilter, !0, p), f.value.height && (!y.value || !v.value.details || v.value.details !== "bottom") && _("#grid").gridResize({
        handles: "s",
        minHeight: f.value.height,
        resize: () => {
          clearTimeout(x), x = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
        }
      });
    }
    function h(_, o) {
      const c = window.jQuery(this), s = this.rows, p = c.jqGrid("getGridParam", "selrow");
      if (!o.shiftKey && !o.ctrlKey && !o.target.matches('[type="checkbox"]') && c.jqGrid("resetSelection"), !o.shiftKey || !p) return !0;
      const R = s.namedItem(p), P = s.namedItem(_), tt = c.jqGrid("getGridParam", "selarrrow"), rt = R.rowIndex, ct = P.rowIndex;
      for (let wt = Math.min(rt, ct); wt <= Math.max(rt, ct); wt++)
        wt !== P.rowIndex ? window.jQuery.inArray(s[wt].id, tt) < 0 && c.jqGrid("setSelection", s[wt].id, !1) : window.jQuery.inArray(s[wt].id, tt) >= 0 && c.jqGrid("setSelection", s[wt].id, !1);
      return !0;
    }
    function O() {
      window.upload.save(n.saveCallback || void 0);
    }
    function S() {
      window.upload.undo();
    }
    function I(_) {
      window.jQuery("#actions").val(_), window.jQuery("#actions1 span").text(_), window.grid.runAction(_);
    }
    function z() {
      window.grid.showCopy();
    }
    function H() {
      window.grid.showUpdate(n.origin);
    }
    function J() {
      window.grid.showDelete(n.origin);
    }
    function K() {
      window.grid.showBucket();
    }
    function X() {
      window.grid.showExport(!0, n.meta.scenario_permissions);
    }
    function E() {
      window.grid.showCustomize(!1);
    }
    function i() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(0.5);
    }
    function l() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(2);
    }
    function k() {
      window.import_show("", void 0, !0);
    }
    function T() {
      window.grid.resetFilter();
    }
    function q() {
      window.grid.showFilter();
    }
    function U(_) {
      window.grid.showFieldList(_.target);
    }
    function W(_) {
      window.grid.keyDownSearch(_);
    }
    function Y() {
      const _ = n.meta.model;
      _ && (window.location.href = `${m.prefix}/data/${_.app_label}/${_.model_name}/add/`);
    }
    function Z() {
      const _ = window.jQuery, o = document.getElementById("content-main");
      o && (d = new ResizeObserver(() => {
        _("#grid").setGridWidth(_("#content-main").width());
      }), d.observe(o), $ = () => {
        let c = _(window).height() - _("#grid").offset().top - 63;
        c < 150 && (c = 150), _("#grid").setGridWidth(_("#content-main").width()), f.value.height || _("#grid").setGridHeight(c);
      }, _(window).bind("resize", $));
    }
    function ot() {
      if (!u.value.hasaddperm || typeof window.isDragnDropUploadCapable == "function" && !window.isDragnDropUploadCapable()) return;
      const _ = window.jQuery;
      _("#content-main").on("dragover", function(o) {
        if (o.originalEvent.dataTransfer.types)
          for (const c of o.originalEvent.dataTransfer.types)
            c === "Files" && (_("#content-main").addClass("dropfile"), o.stopPropagation(), o.preventDefault());
      }).on("dragleave", function(o) {
        _("#content-main").removeClass("dropfile"), o.stopPropagation(), o.preventDefault();
      }).on("drop", function(o) {
        o.originalEvent.dataTransfer.files.length > 0 && (window.import_show("", void 0, !0, void 0, o.originalEvent.dataTransfer.files), o.preventDefault());
      });
    }
    return Lt(async () => {
      await te(), g(), b(), D.value && D.value.init && D.value.init(), Z(), ot(), a("grid-ready");
    }), It(() => {
      const _ = window.jQuery;
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const o of window.gridTooltipList)
          o && typeof o.dispose == "function" && o.dispose();
        window.gridTooltipList = [];
      }
      d && (d.disconnect(), d = null), $ && (_(window).unbind("resize", $), $ = null);
      try {
        _("#grid").data("jqGrid") && _("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (_, o) => {
      const c = ee("tooltip");
      return Q(), V("div", null, [
        F("div", Ne, [
          F("div", Ue, [
            F("h1", Qe, [
              pt(at(M.value), 1),
              F("small", null, [
                o[3] || (o[3] = pt("  ", -1)),
                f.value.filterable ? (Q(), V("span", We, [
                  o[1] || (o[1] = F("span", { id: "curfilter" }, null, -1)),
                  o[2] || (o[2] = pt("   ", -1)),
                  F("div", Ve, [
                    F("input", {
                      id: "addsearch",
                      class: "form-control ps-2 pe-2",
                      placeholder: C(G)("Filter"),
                      role: "searchbox",
                      type: "text",
                      size: "15",
                      onInput: U,
                      onKeydown: W
                    }, null, 40, He),
                    nt((Q(), V("button", {
                      class: "input-group-text",
                      type: "button",
                      "data-bs-placement": "top",
                      "data-bs-offset": "0,5",
                      onClick: q
                    }, [...o[0] || (o[0] = [
                      F("i", { class: "fa fa-filter" }, null, -1)
                    ])])), [
                      [c, C(G)("Filter editor")]
                    ]),
                    nt((Q(), V("span", Ke, [
                      F("span", { innerHTML: j.value }, null, 8, Je)
                    ])), [
                      [c, C(et)(C(G)("Bookmark your favorite report configurations"))]
                    ])
                  ]),
                  nt((Q(), V("div", Xe, [
                    F("div", null, [
                      F("i", {
                        id: "resetfilter",
                        onClick: T,
                        class: "fa fa-times fs-6"
                      })
                    ])
                  ])), [
                    [c, C(et)(C(G)("clear filters"))]
                  ])
                ])) : dt("", !0),
                o[4] || (o[4] = pt("   ", -1)),
                o[5] || (o[5] = F("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          F("div", Ye, [
            B.value ? (Q(), V("h1", Ze, [
              nt((Q(), V("a", {
                class: "ms-1",
                href: "/static/doc/" + B.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...o[6] || (o[6] = [
                F("span", { class: "fa fa-question" }, null, -1)
              ])], 8, tn)), [
                [c, C(et)(C(G)("help"))]
              ])
            ])) : dt("", !0)
          ])
        ]),
        F("div", en, [
          F("div", nn, [
            !f.value.is_popup && f.value.editable && u.value.haschangeperm ? (Q(), V($t, { key: 0 }, [
              nt((Q(), V("span", on, [
                F("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: O,
                  innerHTML: C(et)(C(G)("Save"))
                }, null, 8, rn)
              ])), [
                [c, C(et)(C(G)("save changes"))]
              ]),
              nt((Q(), V("span", an, [
                F("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: S,
                  innerHTML: C(et)(C(G)("Undo"))
                }, null, 8, sn)
              ])), [
                [c, C(et)(C(G)("undo changes"))]
              ]),
              w.value.length ? (Q(), V($t, { key: 0 }, [
                w.value.length === 1 ? (Q(), V($t, { key: 0 }, [
                  F("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: w.value[0].name
                  }, null, 8, ln),
                  F("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "actions1",
                    name: w.value[0].name
                  }, at(C(et)(w.value[0].label)), 9, dn)
                ], 64)) : (Q(), V($t, { key: 1 }, [
                  o[7] || (o[7] = F("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  F("div", cn, [
                    F("button", pn, [
                      F("span", null, at(C(et)(C(G)("select action"))), 1)
                    ]),
                    F("ul", un, [
                      (Q(!0), V($t, null, ne(w.value, (s) => (Q(), V("li", {
                        key: s.name
                      }, [
                        F("a", {
                          class: "dropdown-item",
                          name: s.name,
                          onClick: Tt((p) => I(s.name), ["prevent"])
                        }, at(C(et)(s.label)), 9, fn)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : dt("", !0)
            ], 64)) : dt("", !0)
          ]),
          F("div", mn, [
            u.value.hasaddperm ? nt((Q(), V("button", {
              key: 0,
              class: "btn btn-sm btn-primary",
              onClick: Y,
              "data-bs-placement": "top"
            }, [...o[8] || (o[8] = [
              F("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [c, C(G)("Create new object")]
            ]) : dt("", !0),
            nt((Q(), V("span", hn, [
              u.value.hasaddperm && !f.value.is_popup && f.value.canDuplicate ? (Q(), V("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                disabled: "",
                id: "copy_selected",
                onClick: z,
                "data-bs-placement": "top"
              }, [...o[9] || (o[9] = [
                F("span", { class: "fa fa-copy" }, null, -1)
              ])])) : dt("", !0)
            ])), [
              [c, C(et)(C(G)("Copy selected objects"))]
            ]),
            nt((Q(), V("span", gn, [
              u.value.haschangeperm && !f.value.is_popup ? (Q(), V("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                id: "edit_selected",
                disabled: "",
                onClick: H,
                "data-bs-placement": "top"
              }, [...o[10] || (o[10] = [
                F("span", { class: "fa fa-edit" }, null, -1)
              ])])) : dt("", !0)
            ])), [
              [c, C(G)("Update objects")]
            ]),
            nt((Q(), V("span", wn, [
              u.value.hasdeleteperm && !f.value.is_popup ? (Q(), V("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                id: "delete_selected",
                disabled: "",
                "data-bs-placement": "top",
                onClick: J
              }, [...o[11] || (o[11] = [
                F("span", { class: "fa fa-minus" }, null, -1)
              ])])) : dt("", !0)
            ])), [
              [c, C(et)(C(G)("Delete selected objects"))]
            ]),
            f.value.hasTimeBuckets ? nt((Q(), V("button", {
              key: 1,
              class: "btn btn-sm btn-primary",
              onClick: K,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...o[12] || (o[12] = [
              F("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [c, C(et)(C(G)("set time horizon"))]
            ]) : dt("", !0),
            u.value.hasaddperm ? nt((Q(), V("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: k
            }, [...o[13] || (o[13] = [
              F("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [c, C(et)(C(G)("Import CSV or Excel file"))]
            ]) : dt("", !0),
            nt((Q(), V("button", {
              class: "btn btn-sm btn-primary",
              onClick: X,
              "data-bs-placement": "top"
            }, [...o[14] || (o[14] = [
              F("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [c, C(et)(C(G)("export as CSV or Excel file"))]
            ]),
            nt((Q(), V("button", {
              id: "customize",
              class: "btn btn-sm btn-primary",
              onClick: E,
              "data-bs-placement": "top"
            }, [...o[15] || (o[15] = [
              F("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [c, C(et)(C(G)("customize"))]
            ]),
            L.value ? (Q(), V($t, { key: 3 }, [
              nt((Q(), V("button", {
                id: "zoomin",
                class: "btn btn-sm btn-primary",
                onClick: i,
                "data-bs-placement": "top"
              }, [...o[16] || (o[16] = [
                F("span", { class: "fa fa-search-plus" }, null, -1)
              ])])), [
                [c, C(et)(C(G)("zoom in"))]
              ]),
              nt((Q(), V("button", {
                id: "zoomout",
                class: "btn btn-sm btn-primary",
                onClick: l,
                "data-bs-placement": "top"
              }, [...o[17] || (o[17] = [
                F("span", { class: "fa fa-search-minus" }, null, -1)
              ])])), [
                [c, C(et)(C(G)("zoom out"))]
              ])
            ], 64)) : dt("", !0)
          ])
        ]),
        he(_.$slots, "before-table"),
        o[18] || (o[18] = oe('<div class="row" id="main-row" style="text-align:center;"><div id="content-main" class="col" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped" style="background-color:white;"></table><div id="gridpager"></div></div><span id="resize-handle" class="fa fa-bars handle" style="display:none;"></span></div>', 1))
      ]);
    };
  }
}, ht = {
  inventory: "var(--frepple-color-inventory, #8BBA00)",
  safetystock: "var(--frepple-color-safetystock, #FF0000)",
  consumed: "var(--frepple-color-consumed, #F6BD0F)",
  consumedConfirmed: "var(--frepple-color-consumed-confirmed, #7B5E08)",
  produced: "var(--frepple-color-produced, #2B95EC)",
  producedConfirmed: "var(--frepple-color-produced-confirmed, #113C5E)",
  backlog: "var(--frepple-color-backlog, #000000)"
};
function _n({ prefix: t = "", t: e = (n) => n } = {}) {
  const n = {}, a = {};
  let m = [], f = [], v = [];
  function y(r, g, b) {
    f = r || [], v = g || [], m = b || [];
    for (const h in n) delete n[h];
    for (const h in a) delete a[h];
    for (let h = 0; h < f.length; h++)
      n[h] = f[h].key, a[f[h].key] = h;
  }
  const u = (r) => window.grid.formatNumber(r), w = (r) => window.admin_escape(r);
  function M(r, g, b) {
    return `${t}/data/input/operationplanmaterial/buffer/${w(r.buffer)}/?flowdate__gte=${g.colModel.startdate}&flowdate__lt=${g.colModel.enddate}` + (b ? `&${b}` : "") + "&noautofilter";
  }
  function B(r) {
    return r.batch === void 0 || r.batch === "" ? "" : "&batch=" + w(r.batch);
  }
  const j = {
    consumed: "quantity__lt=0",
    consumed_confirmed: "quantity__lt=0&operationplan__status__in=confirmed,approved,completed",
    consumed_proposed: "quantity__lt=0&operationplan__status=proposed",
    consumedMO: "quantity__lt=0&operationplan__type__in=MO,WO",
    consumedMO_confirmed: "quantity__lt=0&operationplan__status__in=confirmed,approved,completed&operationplan__type__in=MO,WO",
    consumedMO_proposed: "quantity__lt=0&operationplan__status=proposed&operationplan__type__in=MO,WO",
    consumedDO: "quantity__lt=0&operationplan__type=DO",
    consumedDO_confirmed: "quantity__lt=0&operationplan__status__in=confirmed,approved,completed&operationplan__type=DO",
    consumedDO_proposed: "quantity__lt=0&operationplan__status=proposed&operationplan__type=DO",
    produced: "quantity__gte=0",
    produced_confirmed: "quantity__gte=0&operationplan__status__in=confirmed,approved,completed",
    produced_proposed: "quantity__gte=0&operationplan__status=proposed",
    producedMO: "quantity__gte=0&noautofilter&operationplan__type__in=MO,WO",
    producedMO_confirmed: "quantity__gte=0&operationplan__status__in=confirmed,approved,completed&noautofilter&operationplan__type__in=MO,WO",
    producedMO_proposed: "quantity__gte=0&operationplan__status=proposed&noautofilter&operationplan__type__in=MO,WO",
    producedDO: "quantity__gte=0&noautofilter&operationplan__type=DO",
    producedDO_confirmed: "quantity__gte=0&operationplan__status__in=confirmed,approved,completed&noautofilter&operationplan__type=DO",
    producedDO_proposed: "quantity__gte=0&operationplan__status=proposed&noautofilter&operationplan__type=DO",
    producedPO: "quantity__gte=0&noautofilter&operationplan__type=PO",
    producedPO_confirmed: "quantity__gte=0&noautofilter&operationplan__type=PO&operationplan__status__in=confirmed,approved,completed",
    producedPO_proposed: "quantity__gte=0&noautofilter&operationplan__type=PO&operationplan__status=proposed"
  };
  function x(r, g, b) {
    if (r === "consumedSO" || r === "consumedFcst") {
      const h = r === "consumedSO";
      return `${t}/data/input/deliveryorder/consumed/${w(g.item)}/${w(g.location)}/${b.colModel.startdate}/${b.colModel.enddate}/?noautofilter${B(g)}&orders=${h ? "True" : "False"}`;
    }
    if (r.startsWith("work_in_progress_mo")) {
      let h = "";
      return r === "work_in_progress_mo_confirmed" ? h = "&operationplan__status__in=confirmed,approved,completed&noautofilter" : r === "work_in_progress_mo_proposed" && (h = "&operationplan__status=proposed&noautofilter"), `${t}/data/input/manufacturingorder/operationplanmaterial/${w(g.item)}/${w(g.location)}/${b.colModel.enddate}/?noautofilter${B(g)}${h}`;
    }
    if (r.startsWith("on_order_po") || r === "proposed_ordering") {
      if (r === "proposed_ordering")
        return `${t}/data/input/purchaseorder/?noautofilter&item=${w(g.item)}&location=${w(g.location)}&startdate__lt=${b.colModel.enddate}&startdate__gte=${b.colModel.startdate}&status=proposed${B(g)}`;
      let h = "";
      return r === "on_order_po_confirmed" ? h = "&operationplan__status__in=confirmed,approved,completed" : r === "on_order_po_proposed" && (h = "&operationplan__status=proposed"), `${t}/data/input/purchaseorder/operationplanmaterial/${w(g.item)}/${w(g.location)}/${b.colModel.enddate}/?noautofilter${B(g)}${h}`;
    }
    if (r.startsWith("in_transit_do")) {
      let h = "";
      return r === "in_transit_do_confirmed" ? h = "&operationplan__status__in=confirmed,approved,completed" : r === "in_transit_do_proposed" && (h = "&operationplan__status=proposed"), `${t}/data/input/distributionorder/operationplanmaterial/${w(g.item)}/${w(g.location)}/${b.colModel.enddate}/?noautofilter${B(g)}${h}`;
    }
    if (r === "open_orders" || r === "total_demand") {
      const h = r === "open_orders" ? "due__" : "demand__due__", O = b.colModel.startdate;
      return `${t}/data/input/demand/?noautofilter&item=${w(g.item)}&location=${w(g.location)}&${h}gte=${O}&${h}${b.colModel.enddate ? "lt" : "lte"}=${b.colModel.enddate}${B(g)}`;
    }
    if (r === "net_forecast")
      return `${t}/forecast/?noautofilter&item=${w(g.item)}&location=${w(g.location)}`;
    if (r === "order_backlog" || r === "forecast_backlog" || r === "total_backlog") {
      const h = r === "forecast_backlog" ? "orders=False&" : "";
      return `${t}/data/input/deliveryorder/?noautofilter&item=${w(g.item)}&location=${w(g.location)}&${h}duedate__lt=${b.colModel.enddate}&enddate__gte=${b.colModel.enddate}${B(g)}`;
    }
    return j[r] ? M(g, b, j[r]) : null;
  }
  function d(r, g, b) {
    const h = r[a.startoh], O = r[a.safetystock];
    let S;
    h < 0 && !g.colModel.history ? S = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">' : h >= O || O === 0 || g.colModel.history ? S = "<div>" : S = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' + Math.round(h / O * 165) + ",0,0.2) 40%, rgba(255," + Math.round(h / O * 165) + ',0,0.2) 60%, white 100%)">';
    for (const I in v) {
      const z = n[v[I]];
      switch (z) {
        case "startohdoc":
          g.colModel.history || (S += r[v[I]]), S += "<br>";
          break;
        case "startoh":
          r[v[I]] !== null && (h < 0 || !(h >= O || O === 0) ? S += '<span style="color: red; font-weight: bold">' + u(r[v[I]]) + "</span>" : S += u(r[v[I]])), S += "<br>";
          break;
        case "safetystock":
          r[v[I]] !== null && (S += u(r[v[I]])), S += "<br>";
          break;
        case "color":
          g.colModel.history ? S += "<br>" : r[a.color] !== 0 ? S += u(
            b.is_ip_buffer === "True" ? r[a.color] : Math.abs(r[a.color])
          ) + (b.is_ip_buffer === "True" ? " %" : " days " + (r[a.color] < 0 ? "early" : "late")) + "<br>" : S += "0" + (b.is_ip_buffer === "True" ? " %" : "") + "<br>";
          break;
        default: {
          const H = f[v[I]];
          if (g.colModel.history) {
            S += "<br>";
            break;
          }
          if (H && H.hidden) {
            S += "<br>";
            break;
          }
          const J = r[a[z]];
          if (J !== 0 && J !== null && J !== void 0) {
            const K = x(z, b, g);
            S += u(J) + (K ? $(K) : "") + "<br>";
          } else S += "0<br>";
        }
      }
    }
    return S += "</div>", S;
  }
  function $(r) {
    return `&nbsp;<a href="${r}"><span class='context cross fa fa-caret-right'></span></a>`;
  }
  function D(r) {
    const g = xt();
    if (!g) return;
    window.jQuery("#curerror").html("");
    const b = !!document.getElementById("graph"), h = b ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, O = b ? document.getElementById("graph") : null, S = Math.max(
      window.jQuery(b ? "#graph" : "#grid_graph").width() - h.left - h.right,
      0
    ), I = (b ? window.jQuery("#graph").height() : 80) - h.top - h.bottom, z = /* @__PURE__ */ new Set();
    for (const l of v) z.add(f[l].key);
    const H = [];
    let J = 0;
    for (const l in m)
      H.push(m[l].name), J = Math.max(m[l].name.length, J);
    const K = g.scale.ordinal().domain(H).rangeRoundBands([0, S], 0), X = K.rangeBand();
    !b && window.graph && window.graph.header && window.graph.header(h.left, K);
    const E = g.scale.linear().rangeRound([I, 0]);
    (b ? [O] : window.jQuery("#grid").find(".graph").toArray()).forEach((l, k) => {
      window.jQuery(l).html("");
      const T = g.select(l).append("svg").attr("class", "graphcell").attr("width", S + h.left + h.right).attr("height", I + h.top + h.bottom).append("g").attr("transform", "translate(" + h.left + "," + h.top + ")");
      let q = 0, U = 0;
      const W = [];
      for (const _ in m) {
        const o = r.rows[k][m[_].name];
        W.push({
          buffer: r.rows[k].buffer,
          bucket: _,
          startinv: o[a.startoh],
          startohdoc: o[a.startohdoc],
          safetystock: o[a.safetystock],
          consumed: o[a.consumed],
          consumed_proposed: o[a.consumed_proposed],
          consumed_confirmed: o[a.consumed_confirmed],
          consumedMO: o[a.consumedMO],
          consumedDO: o[a.consumedDO],
          consumedMO_confirmed: o[a.consumedMO_confirmed],
          consumedMO_proposed: o[a.consumedMO_proposed],
          consumedDO_confirmed: o[a.consumedDO_confirmed],
          consumedDO_proposed: o[a.consumedDO_proposed],
          consumedSO: o[a.consumedSO],
          consumedFcst: o[a.consumedFcst],
          produced: o[a.produced],
          produced_confirmed: o[a.produced_confirmed],
          produced_proposed: o[a.produced_proposed],
          producedMO: o[a.producedMO],
          producedDO: o[a.producedDO],
          producedPO: o[a.producedPO],
          producedMO_proposed: o[a.producedMO_proposed],
          producedDO_proposed: o[a.producedDO_proposed],
          producedPO_proposed: o[a.producedPO_proposed],
          producedMO_confirmed: o[a.producedMO_confirmed],
          producedDO_confirmed: o[a.producedDO_confirmed],
          producedPO_confirmed: o[a.producedPO_confirmed],
          endinv: o[a.endoh],
          total_in_progress: o[a.total_in_progress],
          work_in_progress_mo: o[a.work_in_progress_mo],
          on_order_po: o[a.on_order_po],
          in_transit_do: o[a.in_transit_do],
          total_demand: o[a.total_demand],
          total_backlog: o[a.total_backlog],
          reasons: o[a.reasons]
        });
        for (const c of v) {
          const s = n[c];
          if (s === "startoh" || s === "safetystock" || s === "consumed" || s === "produced" || s === "endoh" || s === "total_backlog") {
            const p = o[c];
            p < U && (U = p), p > q && (q = p);
          }
        }
      }
      E.domain([U, q]);
      const Y = E(0);
      let Z;
      T.selectAll("g").data(W).enter().append("g").attr("transform", (_) => "translate(" + K(m[_.bucket].name) + ",0)").each(function(_) {
        const o = g.select(this);
        if (_.produced > 0 && z.has("produced")) {
          Z = E(_.produced);
          const c = E(_.produced_confirmed);
          _.produced_confirmed > 0 && o.append("rect").attr("width", X / 2).attr("height", Y - c).attr("x", X / 2).attr("y", c).style("fill", ht.producedConfirmed), _.produced_proposed > 0 && o.append("rect").attr("width", X / 2).attr("height", c - Z).attr("x", X / 2).attr("y", Z).style("fill", ht.produced);
        }
        if (_.consumed > 0 && z.has("consumed")) {
          Z = E(_.consumed);
          const c = E(_.consumed_confirmed);
          _.consumed_confirmed > 0 && o.append("rect").attr("width", X / 2).attr("height", Y - c).attr("y", c).style("fill", ht.consumedConfirmed), _.consumed_proposed > 0 && o.append("rect").attr("width", X / 2).attr("height", c - Z).attr("y", Z).style("fill", ht.consumed);
        }
        o.append("rect").attr("height", I).attr("width", X).attr(
          "fill-opacity",
          (c) => c.startinv >= 0 && (c.startinv >= c.safetystock || c.safetystock === 0) ? 0 : 0.2
        ).attr("fill", (c) => c.startinv < 0 ? "url(#gradient_0)" : c.startinv >= c.safetystock || c.safetystock === 0 ? null : "url(#gradient_undefined)").on("click", function(c) {
          g.event.defaultPrevented || c.produced === 0 && c.consumed === 0 || (window.location = `${t}/data/input/operationplanmaterial/buffer/${w(c.buffer)}/?noautofilter&flowdate__gte=${m[c.bucket].startdate}&flowdate__lt=${m[c.bucket].enddate}`, g.event.stopPropagation());
        }).on("mouseenter", function(c) {
          const s = N(c, m[c.bucket]);
          window.graph && window.graph.showTooltip && window.graph.showTooltip(s);
        }).on("mouseleave", () => window.graph && window.graph.hideTooltip()).on("mousemove", () => window.graph && window.graph.moveTooltip());
      }), L(T, W, z, "total_backlog", "total_backlog", ht.backlog, K, E, X), L(T, W, z, "safetystock", "safetystock", ht.safetystock, K, E, X), z.has("startoh") ? L(T, W, z, "startoh", "startinv", ht.inventory, K, E, X) : z.has("endoh") && L(T, W, z, "endoh", "endinv", ht.inventory, K, E, X);
      const ot = g.svg.axis().scale(E).orient("left").tickFormat(g.format("s"));
      if (!b)
        T.append("g").attr("class", "miniaxis").call(window.graph.miniAxis.bind(ot));
      else {
        T.append("g").attr("class", "y axis").call(ot), U < 0 && q > 0 && T.append("line").attr("x1", 0).attr("x2", S).attr("y1", E(0)).attr("y2", E(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
        const _ = Math.ceil(m.length / S * J * 10) || 1, o = [];
        for (const P in m) P % _ === 0 && o.push(m[P].name);
        const c = g.svg.axis().scale(K).tickValues(o).orient("bottom");
        T.append("g").attr("class", "x axis").attr("transform", "translate(0," + I + ")").call(c);
        const s = [];
        v.includes(parseInt(a.startoh)) ? s.push([e("start inventory"), ht.inventory]) : v.includes(parseInt(a.endoh)) && s.push([e("end inventory"), ht.inventory]), v.includes(parseInt(a.safetystock)) && s.push([e("safety stock"), ht.safetystock]), s.push([e("consumed"), ht.consumed]), s.push([e("consumed confirmed"), ht.consumedConfirmed]), s.push([e("produced"), ht.produced]), s.push([e("produced confirmed"), ht.producedConfirmed]), v.includes(parseInt(a.total_backlog)) && s.push([e("total backlog"), ht.backlog]);
        const p = T.append("g");
        let R = 0;
        for (const P of s)
          p.append("rect").attr("x", S + 82).attr("width", 18).attr("height", 18).style("fill", P[1]).attr("transform", "translate(0," + (R * 20 + 10) + ")"), p.append("text").attr("x", S + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(P[0]).attr("transform", "translate(0," + (R * 20 + 10) + ")"), ++R;
      }
    });
  }
  function L(r, g, b, h, O, S, I, z, H) {
    if (!b.has(h)) return;
    const J = xt();
    if (!J) return;
    const K = J.svg.line().x((X) => I(m[X.bucket].name) + H / 2).y((X) => z(X[O]));
    r.append("svg:path").attr("class", "graphline").attr("stroke", S).attr("d", K(g));
  }
  function N(r, g) {
    const b = u;
    if (g.history)
      return '<div style="text-align:center; font-style:italic">' + e("Archived") + " " + g.name + "</div><table><tr><td>" + e("start inventory") + '</td><td class="text-end">' + b(r.startinv) + "</td></tr><tr><td>" + e("safety stock") + '</td><td class="text-end">' + b(r.safetystock) + "</td></tr></table>";
    let h = '<div style="text-align:center; font-weight:bold">' + g.name + "</div><table><tr><td>" + e("start inventory days of cover") + '</td><td class="text-end">' + r.startohdoc + " " + e("days") + "</td></tr><tr><td>" + e("start inventory") + '</td><td class="text-end">' + b(r.startinv);
    const O = [
      ["produced by PO confirmed", r.producedPO_confirmed, "+"],
      ["produced by PO proposed", r.producedPO_proposed, "+"],
      ["produced by MO confirmed", r.producedMO_confirmed, "+"],
      ["produced by MO proposed", r.producedMO_proposed, "+"],
      ["produced by DO confirmed", r.producedDO_confirmed, "+"],
      ["produced by DO proposed", r.producedDO_proposed, "+"],
      ["consumed by MO confirmed", r.consumedMO_confirmed, "-"],
      ["consumed by MO proposed", r.consumedMO_proposed, "-"],
      ["consumed by SO", r.consumedSO, "-"],
      ["consumed by Fcst", r.consumedFcst, "-"],
      ["consumed by DO confirmed", r.consumedDO_confirmed, "-"],
      ["consumed by DO proposed", r.consumedDO_proposed, "-"]
    ];
    for (const [S, I, z] of O)
      I && (h += `</td></tr><tr><td>${e(S)}</td><td class="text-end">${z} ${b(I)}`);
    if (h += "</td></tr><tr><td>" + e("end inventory") + '</td><td class="text-end">= ' + b(r.startinv + r.produced - r.consumed), r.safetystock && (h += "</td></tr><tr><td>" + e("safety stock") + '</td><td class="text-end">' + b(r.safetystock)), r.total_in_progress && (h += "</td></tr><tr><td>" + e("total in progress") + '</td><td class="text-end">' + b(r.total_in_progress)), r.work_in_progress_mo && (h += "</td></tr><tr><td>" + e("work in progress MO") + '</td><td class="text-end">' + b(r.work_in_progress_mo)), r.on_order_po && (h += "</td></tr><tr><td>" + e("on order PO") + '</td><td class="text-end">' + b(r.on_order_po)), r.in_transit_do && (h += "</td></tr><tr><td>" + e("in transit DO") + '</td><td class="text-end">' + b(r.in_transit_do)), r.total_demand && (h += "</td></tr><tr><td>" + e("total demand") + '</td><td class="text-end">' + b(r.total_demand)), r.total_backlog && (h += "</td></tr><tr><td>" + e("total backlog") + '</td><td class="text-end">' + b(r.total_backlog)), h += "</td></tr></table>", r.reasons) {
      h += '<div style="text-align:center; font-weight:bold">' + e("constraints") + '</div><table style="white-space:nowrap">';
      for (const S of r.reasons) h += "<tr><td>" + S[0] + "</td><td>" + S[1] + "</td></tr>";
      h += "</table>";
    }
    return h;
  }
  return { init: y, crosses: d, drawGraphs: D, id_by_field: a, field_by_id: n };
}
function yn({ prefix: t = "", t: e = (a) => a, dateStyleWithHours: n = !1 } = {}) {
  let a = [], m = [], f = {};
  function v(j, x, d) {
    m = x || [], a = d || [], f = {};
    for (const $ of m) f[$] = 0;
  }
  const y = (j) => window.grid.formatNumber(j), u = (j) => window.admin_escape(j), w = () => n;
  function M(j, x, d) {
    let $ = "";
    for (const D in m)
      switch (m[D]) {
        case 3:
          if (j[3] != 0) {
            const N = d.type, g = typeof N < "u" && String(N).includes("bucket") ? "&operationplan__startdate__gte=" : w() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
            $ += y(j[3]) + `<a href="${t}/data/input/operationplanresource/resource/${u(d.resource)}/?noautofilter&operationplan__startdate__lt=` + x.colModel.enddate + g + x.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
          } else $ += "0<br>";
          break;
        case 4:
          j[4] > 95 ? $ += '<span class="highutil">' + j[4] + "%</span><br>" : $ += j[4] + "%<br>";
          break;
        default:
          $ += y(j[m[D]]) + "<br>";
      }
    return $;
  }
  function B(j) {
    const x = xt();
    if (!x) return;
    const d = window.jQuery;
    d("#curerror").html("");
    const $ = !!document.getElementById("graph"), D = $ ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, L = Math.max(d($ ? "#graph" : "#grid_graph").width() - D.left - D.right, 0), N = ($ ? d("#graph").height() : 80) - D.top - D.bottom, r = [];
    let g = 0;
    for (const I in a)
      r.push(a[I].name), g = Math.max(a[I].name.length, g);
    const b = x.scale.ordinal().domain(r).rangeRoundBands([0, L], 0), h = b.rangeBand();
    !$ && window.graph && window.graph.header && window.graph.header(D.left, b);
    const O = x.scale.linear().rangeRound([N, 0]);
    ($ ? [document.getElementById("graph")] : d("#grid").find(".graph").toArray()).forEach((I, z) => {
      d(I).html("");
      const H = x.select(I).append("svg").attr("class", "graphcell").attr("width", L + D.left + D.right).attr("height", N + D.top + D.bottom).append("g").attr("transform", "translate(" + D.left + "," + D.top + ")");
      let J = 0;
      const K = [], X = [];
      for (const i in a) {
        const l = j.rows[z][a[i].name];
        K.push({
          resource: j.rows[z].resource,
          type: j.rows[z].type,
          bucket: i,
          available: l[0],
          unavailable: l[1],
          setup: l[2],
          load: l[3],
          perc: l[4],
          load_confirmed: l[5]
        }), 1 in f ? (l[0] + l[1] > J && (J = l[0] + l[1]), l[1] + l[2] + l[3] > J && (J = l[1] + l[2] + l[3])) : (l[0] > J && (J = l[0]), l[2] + l[3] > J && (J = l[2] + l[3]));
      }
      if (O.domain([0, J]), H.selectAll("g").data(K).enter().append("g").attr("transform", (i) => "translate(" + b(a[i.bucket].name) + ",0)").each(function(i) {
        const l = x.select(this);
        let k = 0, T = 0, q = i.load, U = i.available - i.setup - q, W = 0;
        if (U < 0 && (W = -U, U = 0, q = i.available - i.setup), i.unavailable > 0 && 1 in f && (k = T + i.unavailable, l.append("rect").attr("width", h).attr("y", O(k)).attr("height", O(T) - O(k)).style("fill", "var(--frepple-color-capacity-unavailable, #F6BD0F)"), T = k), i.setup > 0 && 2 in f && (k = T + i.setup, l.append("rect").attr("width", h).attr("y", O(k)).attr("height", O(T) - O(k)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), T = k), i.load_confirmed > 0 && 5 in f && (k = T + i.load_confirmed, l.append("rect").attr("width", h).attr("y", O(k)).attr("height", O(T) - O(k)).style("fill", "var(--frepple-color-capacity-confirmed, #113C5E)"), T = k), q > 0 && 3 in f && (k = T + q, 5 in f && (k -= i.load_confirmed), l.append("rect").attr("width", h).attr("y", O(k)).attr("height", O(T) - O(k)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), T = k), W > 0 && (k = T + W, l.append("rect").attr("width", h).attr("y", O(k)).attr("height", O(T) - O(k)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in f) {
          const Y = 1 in f ? i.available + i.unavailable : i.available;
          X.push([b(a[i.bucket].name), O(Y)]), X.push([b(a[i.bucket].name) + h, O(Y)]);
        }
        l.append("rect").attr("height", N).attr("width", h).attr("fill-opacity", 0).on("click", function(Y) {
          if (x.event.defaultPrevented || Y.load + Y.setup == 0) return;
          x.select("#tooltip").style("display", "none");
          const Z = Y.type, ot = typeof Z < "u" && String(Z).includes("bucket");
          window.location = `${t}/data/input/operationplanresource/resource/${u(Y.resource)}/?noautofilter&operationplan__startdate__lt=${a[Y.bucket].enddate}` + (ot ? "&operationplan__startdate__gte=" : w() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + a[Y.bucket].startdate, x.event.stopPropagation();
        }).on("mouseenter", function(Y) {
          window.graph.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + a[Y.bucket].name + "&nbsp;" + Y.perc + "%</div><table><tr><td>" + vt(e("available")) + '</td><td style="text-align:center">' + y(Y.available) + "</td></tr><tr><td>" + vt(e("unavailable")) + '</td><td style="text-align:center">' + y(Y.unavailable) + "</td></tr><tr><td>" + vt(e("setup")) + '</td><td style="text-align:center">' + y(Y.setup) + "</td></tr><tr><td>" + vt(e("load")) + '</td><td style="text-align:center">' + y(Y.load) + "</td></tr><tr><td>" + vt(e("load confirmed")) + '</td><td style="text-align:center">' + y(Y.load_confirmed) + "</td></tr></table>"
          );
        }).on("mouseleave", () => window.graph.hideTooltip()).on("mousemove", () => window.graph.moveTooltip());
      }), 0 in f) {
        const i = x.svg.line().x((l) => l[0]).y((l) => l[1]);
        H.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", i(X));
      }
      const E = x.svg.axis().scale(O).orient("left").tickFormat(x.format("s"));
      if (!$)
        H.append("g").attr("class", "miniaxis").call(window.graph.miniAxis.bind(E));
      else {
        H.append("g").attr("class", "y axis").call(E);
        const i = Math.ceil(a.length / L * g * 10) || 1, l = [];
        for (const W in a) W % i === 0 && l.push(a[W].name);
        const k = x.svg.axis().scale(b).tickValues(l).orient("bottom");
        H.append("g").attr("class", "x axis").attr("transform", "translate(0," + N + ")").call(k);
        const T = H.append("g"), q = [
          [vt(e("available")), "var(--frepple-color-capacity-available, #8BBA00)", 0],
          [vt(e("unavailable")), "var(--frepple-color-capacity-unavailable, #F6BD0F)", 1],
          [vt(e("setup")), "var(--frepple-color-capacity-setup, #2B95EC)", 2],
          [vt(e("load")), "var(--frepple-color-capacity-load, #AFD8F8)", 3],
          [vt(e("load confirmed")), "var(--frepple-color-capacity-confirmed, #113C5E)", 4]
        ];
        let U = 0;
        for (const W of q)
          W[2] >= 0 && !(W[2] in f) || (T.append("rect").attr("x", L + 82).attr("width", 18).attr("height", 18).style("fill", W[1]).attr("transform", "translate(0," + (U * 20 + 10) + ")"), T.append("text").attr("x", L + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(W[0]).attr("transform", "translate(0," + (U * 20 + 10) + ")"), U += 1);
      }
    });
  }
  return { init: v, crosses: M, drawGraphs: B };
}
function vt(t) {
  return t && t.charAt(0).toUpperCase() + t.slice(1);
}
function vn({ prefix: t = "", t: e = (n) => n } = {}) {
  let n = [], a = [], m = {};
  function f(M, B, j) {
    a = B || [], n = j || [], m = {};
    for (const x of a) m[x] = 0;
  }
  const v = (M) => window.grid.formatNumber(M), y = (M) => window.admin_escape(M);
  function u(M, B, j) {
    let x = "";
    for (const d in a)
      switch (a[d]) {
        case 0:
          M[a[d]] != 0 ? x += v(M[a[d]]) + `<a href="${t}/data/input/demand/?noautofilter&due__gte=` + B.colModel.startdate + "&due__lt=" + B.colModel.enddate + "&item__name__ico=" + y(j.item) + "&status__in=" + y("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : x += "0<br>";
          break;
        case 2:
          M[a[d]] != 0 ? x += v(M[a[d]]) + `<a href="${t}/data/input/demand/?noautofilter&deliverydate__gte=` + B.colModel.enddate + "&due__lt=" + B.colModel.enddate + "&item__name__ico=" + y(j.item) + "&status__in=" + y("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : x += "0<br>";
          break;
        default:
          x += v(M[a[d]]) + "<br>";
      }
    return x;
  }
  function w(M) {
    const B = xt();
    if (!B) return;
    const j = window.jQuery;
    j("#curerror").html("");
    const x = !!document.getElementById("graph"), d = x ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, $ = Math.max(j(x ? "#graph" : "#grid_graph").width() - d.left - d.right, 0), D = (x ? j("#graph").height() : 80) - d.top - d.bottom, L = [];
    let N = 0;
    for (const O in n)
      L.push(n[O].name), N = Math.max(n[O].name.length, N);
    const r = B.scale.ordinal().domain(L).rangeRoundBands([0, $], 0), g = r.rangeBand();
    !x && window.graph && window.graph.header && window.graph.header(d.left, r);
    const b = B.scale.linear().rangeRound([D, 0]);
    (x ? [document.getElementById("graph")] : j("#grid").find(".graph").toArray()).forEach((O, S) => {
      j(O).html("");
      const I = B.select(O).append("svg").attr("class", "graphcell").attr("width", $ + d.left + d.right).attr("height", D + d.top + d.bottom).append("g").attr("transform", "translate(" + d.left + "," + d.top + ")");
      let z = 0, H = 0;
      const J = [];
      for (const E in n) {
        const i = M.rows[S][n[E].name];
        J.push({
          item: M.rows[S].item,
          bucket: E,
          demand: i[0],
          supply: i[1],
          backlog: i[2],
          reasons: i[3]
        }), i[2] < H && 2 in m && (H = i[2]), i[0] > z && 0 in m && (z = i[0]), i[1] > z && 1 in m && (z = i[1]), i[2] > z && 2 in m && (z = i[2]);
      }
      b.domain([H, z]);
      const K = b(0);
      if (I.selectAll("g").data(J).enter().append("g").attr("transform", (E) => "translate(" + r(n[E.bucket].name) + ",0)").each(function(E) {
        const i = B.select(this);
        E.demand > 0 && 0 in m && i.append("rect").attr("width", g / 2).attr("height", K - b(E.demand)).attr("x", g / 2).attr("y", b(E.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), E.supply > 0 && 1 in m && i.append("rect").attr("width", g / 2).attr("height", K - b(E.supply)).attr("y", b(E.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), i.append("rect").attr("height", D).attr("width", g).attr("fill-opacity", 0).on("click", function(l) {
          B.event.defaultPrevented || l.demand == 0 && l.backlog == 0 || (B.select("#tooltip").style("display", "none"), window.location = `${t}/data/input/demand/?noautofilter&deliverydate__gte=${n[l.bucket].startdate}&due__lt=${n[l.bucket].enddate}&item__name=${y(l.item)}&status__in=open,quote`, B.event.stopPropagation());
        }).on("mouseenter", function(l) {
          let k = '<div style="text-align:center; font-weight:bold">' + n[l.bucket].name + "</div><table><tr><td>" + Ft(e("sales orders")) + '</td><td style="text-align:center">' + v(l.demand) + "</td></tr><tr><td>" + Ft(e("supply")) + '</td><td style="text-align:center">' + v(l.supply) + "</td></tr><tr><td>" + Ft(e("backlog")) + '</td><td style="text-align:center">' + v(l.backlog) + "</td></tr></table>";
          if (l.reasons) {
            k += '<div style="text-align:center; font-weight:bold">' + Ft(e("constraints")) + '</div><table style="white-space:nowrap">';
            for (const T of l.reasons) k += "<tr><td>" + T[0] + "</td><td>" + T[1] + "</td></tr>";
            k += "</table>";
          }
          window.graph.showTooltip(k);
        }).on("mouseleave", () => window.graph.hideTooltip()).on("mousemove", () => window.graph.moveTooltip());
      }), 2 in m) {
        const E = B.svg.line().x((i) => r(n[i.bucket].name) + g / 2).y((i) => b(i.backlog));
        I.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", E(J));
      }
      const X = B.svg.axis().scale(b).orient("left").tickFormat(B.format("s"));
      if (!x)
        I.append("g").attr("class", "miniaxis").call(window.graph.miniAxis.bind(X));
      else {
        I.append("g").attr("class", "y axis").call(X);
        const E = Math.ceil(n.length / $ * N * 10) || 1, i = [];
        for (const U in n) U % E === 0 && i.push(n[U].name);
        const l = B.svg.axis().scale(r).tickValues(i).orient("bottom");
        I.append("g").attr("class", "x axis").attr("transform", "translate(0," + D + ")").call(l);
        const k = I.append("g"), T = [
          [1, Ft(e("sales orders")), "var(--frepple-color-consumed, #F6BD0F)"],
          [2, Ft(e("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [3, Ft(e("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let q = 0;
        for (const U of T)
          U[0] in m && (k.append("rect").attr("x", $ + 82).attr("width", 18).attr("height", 18).style("fill", U[2]).attr("transform", "translate(0," + (q * 20 + 10) + ")"), k.append("text").attr("x", $ + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(U[1]).attr("transform", "translate(0," + (q * 20 + 10) + ")"), q += 1);
      }
    });
  }
  return { init: f, crosses: u, drawGraphs: w };
}
function Ft(t) {
  return t && t.charAt(0).toUpperCase() + t.slice(1);
}
function kn({ prefix: t = "", t: e = (n) => n } = {}) {
  let n = [], a = [], m = {};
  function f(M, B, j) {
    a = B || [], n = j || [], m = {};
    for (const x of a) m[x] = 0;
  }
  const v = (M) => window.grid.formatNumber(M), y = (M) => window.admin_escape(M);
  function u(M, B, j) {
    let x = "";
    for (const d in a)
      switch (a[d]) {
        case 1:
          M[a[d]] != 0 ? x += v(M[a[d]]) + `<a href="${t}/data/input/demand/?noautofilter&due__gte=` + B.colModel.startdate + "&due__lt=" + B.colModel.enddate + "&item__name=" + y(j.item) + "&status_in=" + y("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : x += "0<br>";
          break;
        case 4:
          M[a[d]] != 0 ? x += v(M[a[d]]) + `<a href="${t}/data/input/demand/?noautofilter&item__name=` + y(j.item) + "&deliverydate__gte=" + B.colModel.enddate + "&due__lt=" + B.colModel.enddate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : x += "0<br>";
          break;
        default:
          x += v(M[a[d]]) + "<br>";
      }
    return x;
  }
  function w(M) {
    const B = xt();
    if (!B) return;
    const j = window.jQuery;
    j("#curerror").html("");
    const x = !!document.getElementById("graph"), d = x ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, $ = Math.max(j(x ? "#graph" : "#grid_graph").width() - d.left - d.right, 0), D = (x ? j("#graph").height() : 80) - d.top - d.bottom, L = [];
    let N = 0;
    for (const O in n)
      L.push(n[O].name), N = Math.max(n[O].name.length, N);
    const r = B.scale.ordinal().domain(L).rangeRoundBands([0, $], 0), g = r.rangeBand();
    !x && window.graph && window.graph.header && window.graph.header(d.left, r);
    const b = B.scale.linear().rangeRound([D, 0]);
    (x ? [document.getElementById("graph")] : j("#grid").find(".graph").toArray()).forEach((O, S) => {
      j(O).html("");
      const I = B.select(O).append("svg").attr("class", "graphcell").attr("width", $ + d.left + d.right).attr("height", D + d.top + d.bottom).append("g").attr("transform", "translate(" + d.left + "," + d.top + ")");
      let z = 0, H = 0;
      const J = [];
      for (const E in n) {
        const i = M.rows[S][n[E].name];
        J.push({
          item: M.rows[S].item,
          bucket: E,
          forecast: i[0],
          orders: i[1],
          demand: i[2],
          supply: i[3],
          backlog_o: i[4],
          backlog_f: i[5],
          backlog: i[6],
          reasons: i[7]
        }), i[6] < H && 6 in m && (H = i[6]), i[2] > z && 2 in m && (z = i[2]), i[3] > z && 3 in m && (z = i[3]), i[6] > z && 6 in m && (z = i[6]);
      }
      b.domain([H, z]);
      const K = b(0);
      if (I.selectAll("g").data(J).enter().append("g").attr("transform", (E) => "translate(" + r(n[E.bucket].name) + ",0)").on("click", function(E) {
        B.event.defaultPrevented || E.orders == 0 && E.backlog_o == 0 || (B.select("#tooltip").style("display", "none"), window.location = `${t}/data/input/demand/?noautofilter&item__name=${y(E.item)}&deliverydate__gte=${n[E.bucket].startdate}&due__lt=${n[E.bucket].enddate}&status__in=open,quote`, B.event.stopPropagation());
      }).each(function(E) {
        const i = B.select(this);
        E.demand > 0 && 2 in m && i.append("rect").attr("width", g / 2).attr("height", K - b(E.demand)).attr("x", g / 2).attr("y", b(E.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), E.supply > 0 && 3 in m && i.append("rect").attr("width", g / 2).attr("height", K - b(E.supply)).attr("y", b(E.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), i.append("rect").attr("height", D).attr("width", g).attr("fill-opacity", 0).on("mouseenter", function() {
          let l = '<div style="text-align:center; font-weight:bold">' + n[E.bucket].name + "</div><table>";
          if (E.forecast != 0 && (l += "<tr><td>" + yt(e("net forecast")) + '</td><td style="text-align:center">' + v(E.forecast) + "</td></tr>"), E.orders != 0 && (l += "<tr><td>" + yt(e("sales orders")) + '</td><td style="text-align:center">' + v(E.orders) + "</td></tr>"), E.demand == 0 && (l += "<tr><td>" + yt(e("demand")) + '</td><td style="text-align:center">0</td></tr>'), l += "</td></tr><tr><td>" + yt(e("supply")) + '</td><td style="text-align:center">' + v(E.supply) + "</td></tr>", E.backlog_o != 0 && (l += "<tr><td>" + yt(e("sales order backlog")) + '</td><td style="text-align:center">' + v(E.backlog_o) + "</td></tr>"), E.backlog_f != 0 && (l += "<tr><td>" + yt(e("forecast backlog")) + '</td><td style="text-align:center">' + v(E.backlog_f) + "</td></tr>"), E.backlog == 0 && (l += "<tr><td>" + yt(e("backlog")) + '</td><td style="text-align:center">0</td></tr>'), l += "</table>", E.reasons) {
            l += '<div style="text-align:center; font-weight:bold">' + yt(e("constraints")) + '</div><table style="white-space:nowrap">';
            for (const k of E.reasons) l += "<tr><td>" + k[0] + "</td><td>" + k[1] + "</td></tr>";
            l += "</table>";
          }
          window.graph.showTooltip(l);
        }).on("mouseleave", () => window.graph.hideTooltip()).on("mousemove", () => window.graph.moveTooltip());
      }), 6 in m || 4 in m || 5 in m) {
        const E = B.svg.line().x((i) => r(n[i.bucket].name) + g / 2).y((i) => b(i.backlog));
        I.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", E(J));
      }
      const X = B.svg.axis().scale(b).orient("left").tickFormat(B.format("s"));
      if (!x)
        I.append("g").attr("class", "miniaxis").call(window.graph.miniAxis.bind(X));
      else {
        I.append("g").attr("class", "y axis").call(X);
        const E = Math.ceil(n.length / $ * N * 10) || 1, i = [];
        for (const U in n) U % E === 0 && i.push(n[U].name);
        const l = B.svg.axis().scale(r).tickValues(i).orient("bottom");
        I.append("g").attr("class", "x axis").attr("transform", "translate(0," + D + ")").call(l);
        const k = I.append("g"), T = [
          [2, yt(e("demand")), "var(--frepple-color-consumed, #F6BD0F)"],
          [3, yt(e("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [6, yt(e("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let q = 0;
        for (const U of T)
          U[0] in m && (k.append("rect").attr("x", $ + 82).attr("width", 18).attr("height", 18).style("fill", U[2]).attr("transform", "translate(0," + (q * 20 + 10) + ")"), k.append("text").attr("x", $ + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(U[1]).attr("transform", "translate(0," + (q * 20 + 10) + ")"), q += 1);
      }
    });
  }
  return { init: f, crosses: u, drawGraphs: w };
}
function yt(t) {
  return t && t.charAt(0).toUpperCase() + t.slice(1);
}
function xn({ prefix: t = "", t: e = (a) => a, dateStyleWithHours: n = !1 } = {}) {
  let a = [], m = [], f = {};
  function v(x, d, $) {
    m = d || [], a = $ || [], f = {};
    for (const D of m) f[D] = 0;
  }
  const y = (x) => window.grid.formatNumber(x), u = (x) => window.admin_escape(x), w = (x, d) => `${t}/data/input/manufacturingorder/?noautofilter&operation__name=${u(x)}${d}`;
  function M(x, d, $) {
    let D = "";
    for (const L in m) {
      const N = m[L], r = $.operation, g = d.colModel.startdate, b = d.colModel.enddate, h = n ? "lte=" : "lt=", O = n ? "gt=" : "gte=";
      switch (N) {
        case 0:
          x[0] != 0 ? D += y(x[0]) + B(w(r, `&startdate__gte=${g}&startdate__lt=${b}&status=proposed`)) : D += "0";
          break;
        case 1:
          x[1] != 0 ? D += y(x[1]) + B(w(r, `&startdate__gte=${g}&startdate__lt=${b}`)) : D += "0";
          break;
        case 2:
          x[2] != 0 ? D += y(x[2]) + B(w(r, `&enddate__gte=${g}&enddate__lt=${b}&status=proposed`)) : D += "0";
          break;
        case 3:
          x[3] != 0 ? D += y(x[3]) + B(w(r, `&enddate__gte=${g}&enddate__lt=${b}`)) : D += "0";
          break;
        case 4:
          x[4] != 0 ? D += y(x[4]) + B(w(r, `&startdate__${h}${b}&enddate__${O}${g}&status=proposed`)) : D += "0";
          break;
        case 5:
          x[5] != 0 ? D += y(x[5]) + B(w(r, `&startdate__${h}${b}&enddate__${O}${g}`)) : D += "0";
          break;
        default:
          D += y(x[N]);
      }
      D += "<br>";
    }
    return D;
  }
  function B(x) {
    return `&nbsp;<a href="${x}"><span class="context cross fa fa-caret-right"></span></a>`;
  }
  function j(x) {
    const d = xt();
    if (!d) return;
    const $ = window.jQuery;
    $("#curerror").html("");
    const D = !!document.getElementById("graph"), L = D ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, N = Math.max($(D ? "#graph" : "#grid_graph").width() - L.left - L.right, 0), r = (D ? $("#graph").height() : 80) - L.top - L.bottom, g = [];
    let b = 0;
    for (const z in a)
      g.push(a[z].name), b = Math.max(a[z].name.length, b);
    const h = d.scale.ordinal().domain(g).rangeRoundBands([0, N], 0), O = h.rangeBand();
    !D && window.graph && window.graph.header && window.graph.header(L.left, h);
    const S = d.scale.linear().rangeRound([r, 0]);
    (D ? [document.getElementById("graph")] : $("#grid").find(".graph").toArray()).forEach((z, H) => {
      $(z).html("");
      const J = d.select(z).append("svg").attr("class", "graphcell").attr("width", N + L.left + L.right).attr("height", r + L.top + L.bottom).append("g").attr("transform", "translate(" + L.left + "," + L.top + ")");
      let K = 0;
      const X = [];
      for (const k in a) {
        const T = x.rows[H][a[k].name];
        X.push({
          operation: x.rows[H].operation,
          bucket: k,
          proposed_start: T[0],
          total_start: T[1],
          proposed_end: T[2],
          total_end: T[3],
          proposed_production: T[4],
          total_production: T[5]
        }), T[1] > K && 1 in f ? K = T[1] : T[0] > K && 0 in f && (K = T[0]), T[3] > K && 3 in f ? K = T[3] : T[2] > K && 2 in f && (K = T[2]), T[5] > K && 5 in f ? K = T[5] : T[4] > K && 4 in f && (K = T[4]);
      }
      S.domain([0, K]);
      let E = 0;
      const i = [0, 1, 2];
      0 in f || 1 in f ? E++ : (i[1]--, i[2]--), 2 in f || 3 in f ? E++ : i[2]--, (4 in f || 5 in f) && E++, J.selectAll("g").data(X).enter().append("g").attr("transform", (k) => "translate(" + h(a[k.bucket].name) + ",0)").each(function(k) {
        const T = d.select(this), q = k.operation, U = a[k.bucket];
        let W = S(0);
        const Y = (Z, ot, _) => {
          const o = T.append("rect").attr("width", O / E).attr("x", Z * O / E).attr("y", W).attr("height", S(0) - W).style("fill", ot);
          return _ && o.on("click", _), o;
        };
        if (k.total_start > k.proposed_start && 1 in f && (W = S(k.total_start - k.proposed_start), Y(i[0], "var(--frepple-color-produced-confirmed, #113C5E)", function() {
          d.event.defaultPrevented || k.total_start == 0 || (d.select("#tooltip").style("display", "none"), window.location = `${t}/data/input/manufacturingorder/?noautofilter&operation__name=${u(q)}&startdate__lt=${U.enddate}&startdate__gte=${U.startdate}`, d.event.stopPropagation());
        })), k.proposed_start > 0 && (0 in f || 1 in f)) {
          const Z = S(k.total_start), ot = W;
          W = Z, Y(i[0], "var(--frepple-color-produced, #2B95EC)", function() {
            d.event.defaultPrevented || k.total_start == 0 || (d.select("#tooltip").style("display", "none"), window.location = `${t}/data/input/manufacturingorder/?noautofilter&operation__name=${u(q)}&startdate__lt=${U.enddate}&startdate__gte=${U.startdate}`, d.event.stopPropagation());
          }).attr("height", ot - Z);
        }
        if (W = S(0), k.total_production > k.proposed_production && 5 in f && (W = S(k.total_production - k.proposed_production), Y(i[1], "#0C3B00", function() {
          d.event.defaultPrevented || k.total_production == 0 || (d.select("#tooltip").style("display", "none"), window.location = `${t}/data/input/manufacturingorder/?noautofilter&operation__name=${u(q)}&startdate__${n ? "lte=" : "lt="}${U.enddate}&enddate__${n ? "gt=" : "gte="}${U.startdate}`, d.event.stopPropagation());
        })), k.proposed_production > 0 && (4 in f || 5 in f)) {
          const Z = S(k.total_production), ot = W;
          W = Z, Y(i[1], "var(--frepple-color-inventory, #8BBA00)", function() {
            d.event.defaultPrevented || k.total_production == 0 || (d.select("#tooltip").style("display", "none"), window.location = `${t}/data/input/manufacturingorder/?noautofilter&operation__name=${u(q)}&startdate__lt=${U.enddate}&enddate__gt=${U.startdate}`, d.event.stopPropagation());
          }).attr("height", ot - Z);
        }
        if (W = S(0), k.total_end > k.proposed_end && 3 in f && (W = S(k.total_end - k.proposed_end), Y(i[2], "var(--frepple-color-consumed-confirmed, #7B5E08)", function() {
          d.event.defaultPrevented || k.total_end == 0 || (d.select("#tooltip").style("display", "none"), window.location = `${t}/data/input/manufacturingorder/?noautofilter&operation__name=${u(q)}&enddate__lte=${U.enddate}&enddate__gt=${U.startdate}`, d.event.stopPropagation());
        })), k.proposed_end > 0 && (2 in f || 3 in f)) {
          const Z = S(k.total_end), ot = W;
          W = Z, Y(i[2], "var(--frepple-color-consumed, #F6BD0F)", function() {
            d.event.defaultPrevented || k.total_end == 0 || (d.select("#tooltip").style("display", "none"), window.location = `${t}/data/input/manufacturingorder/?noautofilter&operation__name=${u(q)}&enddate__lte=${U.enddate}&enddate__gt=${U.startdate}`, d.event.stopPropagation());
          }).attr("height", ot - Z);
        }
        T.append("rect").attr("height", r).attr("width", O).attr("fill-opacity", 0).on("click", function() {
          d.event.defaultPrevented || k.total_start == 0 || (d.select("#tooltip").style("display", "none"), window.location = `${t}/data/input/manufacturingorder/?noautofilter&operation__name=${u(q)}&startdate__lt=${U.enddate}&enddate__gte=${U.startdate}`, d.event.stopPropagation());
        }).on("mouseenter", function() {
          window.graph.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + U.name + "</div><table><tr><td>" + bt(e("proposed starts")) + '</td><td style="text-align:center">' + y(k.proposed_start) + "</td></tr><tr><td>" + bt(e("total starts")) + '</td><td style="text-align:center">' + y(k.total_start) + "</td></tr><tr><td>" + bt(e("proposed ends")) + '</td><td style="text-align:center">' + y(k.proposed_end) + "</td></tr><tr><td>" + bt(e("total ends")) + '</td><td style="text-align:center">' + y(k.total_end) + "</td></tr><tr><td>" + bt(e("proposed production")) + '</td><td style="text-align:center">' + y(k.proposed_production) + "</td></tr><tr><td>" + bt(e("total production")) + '</td><td style="text-align:center">' + y(k.total_production) + "</td></tr></table>"
          );
        }).on("mouseleave", () => window.graph.hideTooltip()).on("mousemove", () => window.graph.moveTooltip());
      });
      const l = d.svg.axis().scale(S).orient("left").tickFormat(d.format("s"));
      if (!D)
        J.append("g").attr("class", "miniaxis").call(window.graph.miniAxis.bind(l));
      else {
        J.append("g").attr("class", "y axis").call(l);
        const k = Math.ceil(a.length / N * b * 10) || 1, T = [];
        for (const Z in a) Z % k === 0 && T.push(a[Z].name);
        const q = d.svg.axis().scale(h).tickValues(T).orient("bottom");
        J.append("g").attr("class", "x axis").attr("transform", "translate(0," + r + ")").call(q);
        const U = J.append("g"), W = [
          [bt(e("approved and confirmed starts")), "var(--frepple-color-produced-confirmed, #113C5E)"],
          [bt(e("proposed starts")), "var(--frepple-color-produced, #2B95EC)"],
          [bt(e("approved and confirmed ends")), "var(--frepple-color-consumed-confirmed, #7B5E08)"],
          [bt(e("proposed ends")), "var(--frepple-color-consumed, #F6BD0F)"],
          [bt(e("approved and confirmed production")), "#0C3B00"],
          [bt(e("proposed production")), "var(--frepple-color-inventory, #8BBA00)"]
        ];
        let Y = 0;
        for (const Z of m)
          U.append("rect").attr("x", N + 82).attr("width", 18).attr("height", 18).style("fill", W[Z][1]).attr("transform", "translate(0," + (Y * 20 + 10) + ")"), U.append("text").attr("x", N + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(W[Z][0]).attr("transform", "translate(0," + (Y * 20 + 10) + ")"), Y++;
      }
    });
  }
  return { init: v, crosses: M, drawGraphs: j };
}
function bt(t) {
  return t && t.charAt(0).toUpperCase() + t.slice(1);
}
const Yt = {
  purchase: {
    path: "purchaseorder",
    idFields: ["item", "location", "supplier"],
    query: ["item__name", "location__name", "supplier__name"],
    labels: ["proposed ordering", "total ordering", "proposed receiving", "total receiving", "proposed on order", "total on order"],
    rowLine: "total_on_order"
  },
  distribution: {
    path: "distributionorder",
    idFields: ["item", "origin", "destination"],
    query: ["item__name", "origin__name", "destination__name"],
    labels: ["proposed shipping", "total shipping", "proposed receiving", "total receiving", "proposed in transit", "total in transit"],
    rowLine: "total_in_transit"
  }
};
function Zt({ prefix: t = "", t: e = (a) => a, kind: n = "purchase" } = {}) {
  const a = Yt[n] || Yt.purchase;
  let m = [], f = [], v = {};
  function y(d, $, D) {
    f = $ || [], m = D || [], v = {};
    for (const L of f) v[L] = 0;
  }
  const u = (d) => window.grid.formatNumber(d), w = (d) => window.admin_escape(d), M = (d) => d && d.charAt(0).toUpperCase() + d.slice(1);
  function B(d) {
    let $ = `${t}/data/input/${a.path}/?noautofilter`;
    return a.query.forEach((D, L) => {
      $ += `&${D}=${w(d[a.idFields[L]])}`;
    }), $;
  }
  function j(d, $, D) {
    let L = "";
    for (const N in f) {
      const r = f[N], g = $.colModel.startdate, b = $.colModel.enddate;
      let h = null;
      switch (r) {
        case 0:
          h = `&startdate__gte=${g}&startdate__lt=${b}&status=proposed`;
          break;
        case 1:
          h = `&startdate__gte=${g}&startdate__lt=${b}`;
          break;
        case 2:
          h = `&enddate__gte=${g}&enddate__lt=${b}&status=proposed`;
          break;
        case 3:
          h = `&enddate__gte=${g}&enddate__lt=${b}`;
          break;
        case 4:
          h = `&startdate__lt=${b}&enddate__gte=${b}&status=proposed`;
          break;
        case 5:
          h = `&startdate__lt=${b}&enddate__gte=${b}`;
          break;
        default:
          h = null;
      }
      if (h === null) {
        L += u(d[r]) + "<br>";
        continue;
      }
      d[r] != 0 ? L += u(d[r]) + `&nbsp;<a href="${B(D)}${h}"><span class="context cross fa fa-caret-right"></span></a><br>` : L += "0<br>";
    }
    return L;
  }
  function x(d) {
    const $ = xt();
    if (!$) return;
    const D = window.jQuery;
    D("#curerror").html("");
    const L = { top: 0, right: 0, bottom: 0, left: 50 }, N = Math.max(D("#grid_graph").width() - L.left - L.right, 0), r = 80 - L.top - L.bottom, g = [];
    let b = 0;
    for (const I in m)
      g.push(m[I].name), b = Math.max(m[I].name.length, b);
    const h = $.scale.ordinal().domain(g).rangeRoundBands([0, N], 0), O = h.rangeBand();
    window.graph && window.graph.header && window.graph.header(L.left, h);
    const S = $.scale.linear().rangeRound([r, 0]);
    D("#grid").find(".graph").each(function(I) {
      D(this).html("");
      const z = $.select(this).append("svg").attr("class", "graphcell").attr("width", N + L.left + L.right).attr("height", r + L.top + L.bottom).append("g").attr("transform", "translate(" + L.left + "," + L.top + ")");
      let H = 0;
      const J = [];
      for (const i in m) {
        const l = d.rows[I][m[i].name];
        J.push({
          _row: d.rows[I],
          bucket: i,
          proposed_start: l[0],
          total_start: l[1],
          proposed_end: l[2],
          total_end: l[3],
          proposed_x: l[4],
          total_x: l[5]
        }), l[1] > H && 1 in v ? H = l[1] : l[0] > H && 0 in v && (H = l[0]), l[3] > H && 3 in v ? H = l[3] : l[2] > H && 2 in v && (H = l[2]), l[5] > H && 5 in v && (H = l[5]);
      }
      S.domain([0, H]);
      let K = 0;
      const X = [0, 1];
      if (0 in v || 1 in v ? K++ : X[1]--, (2 in v || 3 in v) && K++, z.selectAll("g").data(J).enter().append("g").attr("transform", (i) => "translate(" + h(m[i.bucket].name) + ",0)").each(function(i) {
        const l = $.select(this), k = i._row, T = m[i.bucket], q = `${B(k)}&startdate__lt=${T.enddate}&startdate__gte=${T.startdate}`, U = `${B(k)}&enddate__lt=${T.enddate}&enddate__gte=${T.startdate}`;
        let W = S(0);
        const Y = (ot, _, o) => {
          const c = l.append("rect").attr("width", O / K).attr("x", ot * O / K).attr("y", W).attr("height", S(0) - W).style("fill", _);
          return o && c.on("click", o), c;
        }, Z = (ot) => function() {
          $.select("#tooltip").style("display", "none"), window.location = ot, $.event.stopPropagation();
        };
        if (i.total_start > i.proposed_start && 1 in v && (W = S(i.total_start - i.proposed_start), Y(X[0], "var(--frepple-color-produced-confirmed, #113C5E)", Z(q))), i.proposed_start > 0 && (0 in v || 1 in v)) {
          const ot = S(i.total_start), _ = W;
          W = ot, Y(X[0], "var(--frepple-color-produced, #2B95EC)", Z(q)).attr("height", _ - ot);
        }
        if (W = S(0), i.total_end > i.proposed_end && 3 in v && (W = S(i.total_end - i.proposed_end), Y(X[1], "var(--frepple-color-consumed-confirmed, #7B5E08)", Z(U))), i.proposed_end > 0 && (2 in v || 3 in v)) {
          const ot = S(i.total_end), _ = W;
          W = ot, Y(X[1], "var(--frepple-color-consumed, #F6BD0F)", Z(U)).attr("height", _ - ot);
        }
        l.append("rect").attr("height", r).attr("width", O).attr("fill-opacity", 0).on("click", Z(q)).on("mouseenter", function() {
          window.graph.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + T.name + "</div><table><tr><td>" + M(e(a.labels[0])) + '</td><td style="text-align:center">' + u(i.proposed_start) + "</td></tr><tr><td>" + M(e(a.labels[1])) + '</td><td style="text-align:center">' + u(i.total_start) + "</td></tr><tr><td>" + M(e(a.labels[2])) + '</td><td style="text-align:center">' + u(i.proposed_end) + "</td></tr><tr><td>" + M(e(a.labels[3])) + '</td><td style="text-align:center">' + u(i.total_end) + "</td></tr><tr><td>" + M(e(a.labels[4])) + '</td><td style="text-align:center">' + u(i.proposed_x) + "</td></tr><tr><td>" + M(e(a.labels[5])) + '</td><td style="text-align:center">' + u(i.total_x) + "</td></tr></table>"
          );
        }).on("mouseleave", () => window.graph.hideTooltip()).on("mousemove", () => window.graph.moveTooltip());
      }), 5 in v) {
        const i = $.svg.line().x((l) => h(m[l.bucket].name) + O / 2).y((l) => S(l.total_x));
        z.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", i(J));
      }
      const E = $.svg.axis().scale(S).orient("left").tickFormat($.format("s"));
      z.append("g").attr("class", "miniaxis").call(window.graph.miniAxis.bind(E));
    });
  }
  return { init: y, crosses: j, drawGraphs: x };
}
function $n({ prefix: t = "", t: e = (m) => m, store: n = null, extra: a = {} } = {}) {
  let m = [], f = [], v = [], y = ["", ""];
  const u = a && a.proxied ? `/svc/${n && n.database || "default"}/` : `${location.protocol}//${a.port}/`, w = a.token || "";
  function M(r, g, b) {
    f = r || [], v = g || [], m = b || [];
    try {
      y = a.currency ? JSON.parse(a.currency) : ["", ""];
    } catch {
      y = ["", ""];
    }
    window.currency = y;
  }
  const B = (r, g) => window.grid.formatNumber(r, g), j = (r) => window.admin_escape(r);
  function x() {
    const r = window.jQuery, g = window.event;
    if (!g || !g.target) return;
    const b = r(g.target).offset().left, h = r("#grid_frozen").offset().left + r("#grid_frozen").width(), O = r("#gbox_grid").offset().left + r("#gbox_grid").width();
    if (b < h || b + r(g.target).width() > O) {
      const S = r(".ui-jqgrid-bdiv");
      S.scrollLeft(S.scrollLeft() + b - h - 3);
    }
  }
  function d() {
    const r = window.jQuery, g = [];
    return r(".dirty-cell").each(function() {
      const b = window.jQuery.jgrid.getCellIndex(r(this).closest("td,th")), h = r(this).closest("tr").attr("id"), O = r("#grid").jqGrid("getRowData", h), S = r("#grid").jqGrid("getGridParam", "colModel")[b], I = r(this).attr("data-measure"), z = r(this).attr("tabindex");
      g.push({
        id: h,
        item: O.item,
        location: O.location,
        customer: O.customer,
        startdate: S.startdate,
        enddate: S.enddate,
        [I]: r(this).val() ? r(this).val() : f[v[z]].defaultvalue
      });
    }), g;
  }
  function $(r) {
    const g = window.jQuery;
    g(r.target).addClass("dirty-cell"), window.upload.select();
  }
  function D(r, g) {
    const b = window.jQuery;
    b.ajax({
      url: u + "forecast/detail/",
      data: JSON.stringify(r),
      type: "POST",
      headers: { Authorization: "Bearer " + w },
      contentType: "application/json",
      success: function() {
        window.upload.undo(), b("#save i").addClass("hidden"), b(".ng-dirty").removeClass("ng-dirty"), typeof g < "u" && g();
      },
      error: window.ajaxerror
    });
  }
  function L(r, g, b) {
    let h = "";
    for (const O in v) {
      const S = f[v[O]];
      if (r[0] == 1 && S.mode_past == "edit" || r[1] == 1 && S.mode_future == "edit")
        h += '<input type="number" class="w-100 smallpadding" data-measure="' + S.key + '" value="' + (r[v[O]] === null ? "" : r[v[O]]) + '" tabindex="' + O + '" oninput="onChange(event)" onclick="$(this).select();" onfocus="assureVisible()"/><br>';
      else if (r[0] == 1 && S.mode_past == "view" || r[1] == 1 && S.mode_future == "view") {
        const I = S.key.includes("backlog") && r[v[O]] !== null && r[v[O]] > 0;
        switch (I && (h += "<span class='red'>"), S.formatter == "currency" ? h += y[0] + B(r[v[O]], 2) + y[1] : h += B(r[v[O]]), I && (h += "</span>"), S.key) {
          case "orderstotal":
          case "orderstotalvalue":
            r[v[O]] != 0 && (h += `<a href="${t}/forecast/demand/?noautofilter&item__name__ico=` + j(b.item) + "&location__name__ico=" + j(b.location) + "&customer__name__ico=" + j(b.customer) + "&o=5a&due__gte=" + g.colModel.startdate + "&due__lt=" + g.colModel.enddate + '">&nbsp;<span class="fa fa-caret-right"></span></a>'), r[2] && (h += '&nbsp;<span class="fa fa-warning text-danger" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="' + e("Demand outlier") + '"></span>');
            break;
          case "ordersopen":
          case "ordersopenvalue":
            r[v[O]] != 0 && (h += `<a href="${t}/forecast/demand/?noautofilter&item__name__ico=` + j(b.item) + "&location__name__ico=" + j(b.location) + "&customer__name__ico=" + j(b.customer) + "&o=5a&due__gte=" + g.colModel.startdate + "&due__lt=" + g.colModel.enddate + '&status=open" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "ordersplanned":
          case "ordersplannedvalue":
            r[1] === 1 && r[v[O]] != 0 && (h += `<a href="${t}/data/input/deliveryorder/?noautofilter&item=` + j(b.item) + "&location=" + j(b.location) + "&cust=" + j(b.customer) + "&o=5a&enddate__gte=" + g.colModel.startdate + "&enddate__lt=" + g.colModel.enddate + '&orders=True" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "forecastplanned":
          case "forecastplannedvalue":
            r[1] === 1 && r[v[O]] != 0 && b.hasForecastRecord == "True" && (h += `<a href="${t}/demandpegging/forecast/` + j(b.forecast) + "/?noautofilter&startdate=" + g.colModel.startdate + "&enddate=" + g.colModel.enddate + '" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
        }
        S.editable && (h += '<input type="number" style="width: 0; padding-left: 0 !important; padding-right: 0 !important;" class="invisible border-start-0 border-end-0 smallpadding"/>'), h += "<br>";
      } else
        S.editable ? h += '<input type="number" style="width: 0" class="invisible smallpadding"></input><br>' : h += '<span class="invisible">-</span><br>';
    }
    return h;
  }
  function N(r) {
    const g = xt();
    if (!g) return;
    const b = window.jQuery;
    b("#curerror").html("");
    const h = !!document.getElementById("graph"), O = h ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, S = b(h ? "#graph" : "#grid_graph").width() - O.left - O.right, I = (h ? b("#graph").height() : 80) - O.top - O.bottom, z = {};
    for (const l of v) z[f[l].key] = 0;
    const H = [];
    let J = 0;
    for (const l in m)
      H.push(m[l].name), J = Math.max(m[l].name.length, J);
    const K = g.scale.ordinal().domain(H).rangeRoundBands([0, S], 0), X = K.rangeBand();
    window.graph && window.graph.header && window.graph.header(O.left, K);
    const E = g.scale.linear().rangeRound([I, 0]);
    (h ? [document.getElementById("graph")] : b("#grid").find(".graph").toArray()).forEach((l, k) => {
      b(l).html("");
      const T = g.select(l).append("svg").attr("class", "graphcell").attr("width", S + O.left + O.right).attr("height", I + O.top + O.bottom).append("g").attr("transform", "translate(" + O.left + "," + O.top + ")");
      let q = 0;
      const U = 0, W = [];
      for (const _ in m) {
        const o = r.rows[k][m[_].name], c = { forecast: r.rows[k].forecast, bucket: _ };
        for (const s in f) c[f[s].key] = o[s];
        W.push(c), c.forecastoverride > q && ("forecastoverride" in z || "forecastoverridevalue" in z) && (q = c.forecastoverride), c.forecasttotal > q && ("forecasttotal" in z || "forecasttotalvalue" in z) && (q = c.forecasttotal), c.orderstotal > q && ("orderstotal" in z || "orderstotalvalue" in z) && (q = c.orderstotal), c.ordersplanned + c.forecastplanned > q && ("ordersplanned" in z || "ordersplannedvalue" in z) && ("forecastplanned" in z || "forecastplannedvalue" in z) ? q = c.ordersplanned + c.forecastplanned : c.ordersplanned > q && ("ordersplanned" in z || "ordersplannedvalue" in z) ? q = c.ordersplanned : c.forecastplanned > q && ("forecastplanned" in z || "forecastplannedvalue" in z) && (q = c.forecastplanned), c.backlog > q && ("backlog" in z || "backlogvalue" in z) && (q = c.backlog);
      }
      E.domain([U, q]);
      const Y = E(0);
      T.selectAll("g").data(W).enter().append("g").attr("transform", (_) => "translate(" + K(m[_.bucket].name) + ",0)").each(function(_) {
        const o = g.select(this);
        _.ordersopen > 0 && ("ordersopen" in z || "ordersopenvalue" in z) && o.append("rect").attr("width", X / 2).attr("height", Y - E(_.ordersopen)).attr("x", X / 2).attr("y", E(_.ordersopen)).style("fill", "var(--frepple-color-orders-open, #2B95EC)"), _.ordersplanned > 0 && ("ordersplanned" in z || "ordersplannedvalue" in z) && o.append("rect").attr("width", X / 2).attr("y", E(_.ordersplanned)).attr("height", Y - E(_.ordersplanned)).style("fill", "var(--frepple-color-orders-planned, #7B5E08)"), _.forecastplanned > 0 && ("forecastplanned" in z || "forecastplannedvalue" in z) && o.append("rect").attr("width", X / 2).attr("y", E(_.forecastplanned + _.ordersplanned)).attr("height", E(_.ordersplanned) - E(_.forecastplanned + _.ordersplanned)).style("fill", "var(--frepple-color-forecast-planned, #F6BD0F)"), o.append("rect").attr("height", I).attr("width", X).attr("fill-opacity", 0).on("click", function() {
          g.event.defaultPrevented || _.orderstotal === 0 || (g.select("#tooltip").style("display", "none"), window.location = `${t}/forecast/demand/?noautofilter&item__name__ico=` + j(r.rows[k].item) + "&location__name__ico=" + j(r.rows[k].location) + "&customer__name__ico=" + j(r.rows[k].customer) + "&o=5a&due__gte=" + m[_.bucket].startdate + "&o=5a&due__lt=" + m[_.bucket].enddate, g.event.stopPropagation());
        }).on("mouseenter", function() {
          let c = '<div style="text-align:center; font-weight:bold">' + m[_.bucket].name + "</div><table>";
          for (const s of v) {
            const p = f[s];
            (_.future == 1 && p.mode_future != "hide" || _.past == 1 && p.mode_past != "hide") && (p.formatter == "currency" ? c += "<tr><td>" + p.name + '</td><td style="text-align:right">' + y[0] + B(_[p.key], 2) + y[1] + "</td></tr>" : c += "<tr><td>" + p.name + '</td><td style="text-align:right">' + B(_[p.key]) + "</td></tr>");
          }
          c += "</table>", window.graph.showTooltip(c);
        }).on("mouseleave", () => window.graph.hideTooltip()).on("mousemove", () => window.graph.moveTooltip());
      });
      const Z = (_, o, c) => {
        const s = g.svg.line().x((p) => K(m[p.bucket].name) + X / 2).y((p) => E(o(p)));
        T.append("svg:path").attr("class", "graphline").attr("stroke", c).attr("d", s(W));
      };
      ("orderstotal" in z || "orderstotalvalue" in z) && Z("orderstotal", (_) => _.orderstotal, "var(--frepple-color-orders-total, #8BBA00)"), ("forecasttotal" in z || "forecasttotalvalue" in z || "forecastoverride" in z || "forecastoverridevalue" in z) && (Z("forecasttotal", (_) => _.future == 1 ? _.forecasttotal : 0, "var(--frepple-color-forecast, #FF0000)"), Z("forecasttotal", (_) => _.future != 1 ? _.forecasttotal : 0, "var(--frepple-color-forecast-past, #FF7B00)")), ("backlog" in z || "backlogvalue" in z) && Z("backlog", (_) => _.backlog, "#090808");
      const ot = g.svg.axis().scale(E).orient("left").tickFormat(g.format("s"));
      if (!h)
        T.append("g").attr("class", "miniaxis").call(window.graph.miniAxis.bind(ot));
      else {
        T.append("g").attr("class", "y axis").call(ot);
        const _ = Math.ceil(m.length / S * J * 10) || 1, o = [];
        for (const P in m) P % _ === 0 && o.push(m[P].name);
        const c = g.svg.axis().scale(K).tickValues(o).orient("bottom");
        T.append("g").attr("class", "x axis").attr("transform", "translate(0," + I + ")").call(c);
        const s = T.append("g"), p = [
          [zt(e("open orders")), "var(--frepple-color-orders-open, #2B95EC)", "ordersopen"],
          [zt(e("total orders")), "var(--frepple-color-orders-total, #8BBA00)", "orderstotal"],
          [zt(e("forecast total")), "var(--frepple-color-forecast, #FF0000)", "forecasttotal"],
          [zt(e("planned orders")), "var(--frepple-color-orders-planned, #7B5E08)", "ordersplanned"],
          [zt(e("planned net forecast")), "var(--frepple-color-forecast-planned, #F6BD0F)", "forecastplanned"],
          [zt(e("past forecast")), "var(--frepple-color-forecast-past, #FF7B00)", "forecasttotal"],
          [zt(e("backlog")), "var(--frepple-color-backlog, #090808)", "backlog"]
        ];
        let R = 0;
        for (const P of p)
          !(P[2] in z) && !(P[2] + "value" in z) || (s.append("rect").attr("x", S + 82).attr("width", 18).attr("height", 18).style("fill", P[1]).attr("transform", "translate(0," + (R * 20 + 10) + ")"), s.append("text").attr("x", S + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(P[0]).attr("transform", "translate(0," + (R * 20 + 10) + ")"), R += 1);
      }
    });
  }
  return {
    init: M,
    crosses: L,
    drawGraphs: N,
    installGlobals() {
      window.assureVisible = x, window.getDirtyData = d, window.onChange = $, window.saveData = D;
    }
  };
}
function zt(t) {
  return t && t.charAt(0).toUpperCase() + t.slice(1);
}
const Cn = {
  buffer: (t) => _n(t),
  resource: (t) => yn(t),
  demand: (t) => vn(t),
  demand_forecast: (t) => kn(t),
  operation: (t) => xn(t),
  purchase_order_summary: (t) => Zt({ ...t, kind: "purchase" }),
  distribution_order_summary: (t) => Zt({ ...t, kind: "distribution" }),
  forecast: (t) => $n(t)
};
function Mn(t, e) {
  const n = Cn[t];
  return n ? n(e) : null;
}
const On = { class: "row mt-3" }, Fn = { class: "col" }, zn = { style: { position: "relative" } }, Tn = {
  key: 0,
  id: "filterform"
}, Sn = { class: "input-group d-inline-flex w-auto" }, En = ["placeholder"], Dn = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, An = ["innerHTML"], Bn = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, Pn = { class: "col-auto d-flex ms-auto" }, Rn = { key: 0 }, jn = ["href"], qn = { class: "row" }, Ln = {
  id: "save_undo",
  class: "col-auto"
}, In = { class: "d-inline-block" }, Gn = ["innerHTML"], Nn = { class: "d-inline-block" }, Un = ["innerHTML"], Qn = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, Wn = {
  key: 0,
  class: "btn-group",
  role: "group"
}, Vn = {
  key: 0,
  id: "graph",
  style: { clear: "both", height: "400px", padding: "10px" }
}, Hn = {
  __name: "FrepplePivotGrid",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" },
    rendererFactory: { type: Function, default: null }
  },
  setup(t) {
    const e = t, n = St(), a = we(), m = st(() => e.meta.report || {}), f = st(() => e.meta.permissions || {}), v = st(() => et(e.meta.post_title || e.meta.title || "")), y = st(() => e.meta.help_url), u = st(() => e.meta.mode || "table"), w = st(() => Array.isArray(e.meta.args) && e.meta.args.length > 0);
    let M = null, B = null;
    const j = st(() => {
      const i = e.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(i).sort().map(
        (k) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${k}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${et(G("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    function x() {
      const i = e.search && e.search.length > 0;
      return e.origin + (i ? e.search + "&format=json" : "?format=json");
    }
    function d(i, l) {
      return !i || !i.trim() ? l : new Function("return [" + i + "];")();
    }
    function $(i, l) {
      return !i || !i.trim() ? l : new Function("return (" + i + ");")();
    }
    function D() {
      const i = d(e.meta.colmodel, []), l = e.meta.preferences || {};
      if (u.value === "graph")
        return [
          ...i,
          {
            name: "graph",
            index: "graph",
            editable: !1,
            label: " ",
            title: !1,
            sortable: !1,
            formatter: "graph",
            searchoptions: { searchhidden: !0 },
            fixed: !1
          }
        ];
      const k = [
        ...i,
        {
          name: "columns",
          label: " ",
          sortable: !1,
          width: l.label_width || 150,
          align: "left",
          formatter: window.grid.pivotcolumns,
          search: !1,
          frozen: !0,
          title: !1
        }
      ];
      for (const T of e.meta.timebuckets || [])
        k.push({
          name: T.name,
          label: T.history ? `<i style="font-weight:normal">${T.name}</i>` : T.name,
          history: !!T.history,
          startdate: T.startdate,
          enddate: T.enddate,
          sortable: !1,
          width: 90,
          align: "center",
          formatter: (q, U, W) => M.crosses(q, U, W),
          search: !1,
          title: !1,
          headerTitle: T.header
        });
      return k;
    }
    function L() {
      window.reportkey = e.meta.reportkey, se(e.meta), window.initialfilter = e.meta.filters || void 0, window.default_sort = e.meta.default_sort || "", window.currency = "", window.cross = $(
        e.meta.cross_list ? "[" + e.meta.cross_list + "]" : "",
        []
      ), window.cross_idx = $(e.meta.cross_idx, []), window.timebuckets = e.meta.timebuckets || [];
      const i = {
        prefix: n.prefix,
        t: G,
        dateStyleWithHours: !!e.meta.date_style_with_hours,
        store: n,
        extra: e.meta.extra || {}
      };
      e.rendererFactory ? M = e.rendererFactory(i) : M = Mn(e.meta.renderer, i), M && (M.init(window.cross, window.cross_idx, window.timebuckets), typeof M.installGlobals == "function" && M.installGlobals());
    }
    function N() {
      const i = window.jQuery, l = m.value.editable && f.value.haschangeperm, k = w.value || u.value === "graph", T = {
        url: x(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        colModel: D(),
        rowNum: e.meta.pagesize,
        rowList: [
          `${e.meta.pagesize}:${e.meta.pagesize}`,
          `${5 * e.meta.pagesize}:${5 * e.meta.pagesize}`,
          `${10 * e.meta.pagesize}:${10 * e.meta.pagesize}`,
          `9999999:${G("All")}`
        ],
        pager: "#gridpager",
        viewrecords: !0,
        pagingDuringEditing: "cancel",
        sortingDuringEditing: "cancel",
        reloadingDuringEditing: "cancel",
        sortorder: e.meta.sord,
        sortname: e.meta.sidx,
        iconSet: "fontAwesome",
        guiStyle: "bootstrap5Primary",
        hidegrid: !1,
        gridComplete: function() {
          if (i("#tooltip").css("display", "none"), window.bootstrap && window.bootstrap.Tooltip) {
            if (window.pivotTooltipList && window.pivotTooltipList.length)
              for (const U of window.pivotTooltipList)
                U && typeof U.dispose == "function" && U.dispose();
            window.pivotTooltipList = [];
            const q = document.querySelectorAll('#grid .fa-warning[data-bs-toggle="tooltip"]');
            window.pivotTooltipList = [...q].map(
              (U) => window.bootstrap.Tooltip.getOrCreateInstance(U, {
                container: "body",
                trigger: "hover",
                placement: U.getAttribute("data-bs-placement") || "left",
                delay: { show: 500, hide: 100 }
              })
            );
          }
        },
        resizeStop: () => window.grid.saveColumnConfiguration(),
        scrollRows: !0,
        multiSort: !0,
        headertitles: !0,
        maxSortColumns: 3,
        viewSort: !0,
        onSortCol: () => window.grid.saveColumnConfiguration(),
        onPaging: (q) => window.grid.saveColumnConfiguration(q),
        autowidth: !0,
        shrinkToFit: u.value !== "table",
        searching: {
          multipleSearch: !0,
          multipleGroup: !0,
          closeOnEscape: !0,
          searchOnEnter: !0,
          searchOperators: !0,
          zIndex: 5e3,
          width: 700
        },
        loadError: function(q) {
          if (q.status === 401) {
            window.location.reload();
            return;
          }
          i("#load_grid").show(), q.status === 200 ? (i("#curerror").html(G("Warning: no data found")), i("#grid").clearGridData()) : i("#curerror").html(G("Error") + ":&nbsp;" + q.status + "&nbsp;" + q.statusText);
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (q) => q.item[q.cmName] === void 0 || q.item[q.cmName] === null || q.item[q.cmName] === ""
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (q) => q.item[q.cmName] === void 0 || q.item[q.cmName] === null || q.item[q.cmName] === ""
          }
        },
        height: m.value.height ? m.value.height : Math.max(150, i(window).height() - i("#grid").offset().top - m.value.heightmargin)
      };
      l ? (T.cellsubmit = "clientArray", T.editurl = e.origin, T.beforeSaveCell = window.upload.select) : (T.onSelectRow = function() {
        i(this).resetSelection();
      }, T.formatCell = function(q, U, W, Y, Z) {
        return window.editrow = Y, window.editcol = Z, W;
      }), e.meta.filters && (T.postData = { filters: JSON.stringify(e.meta.filters) }, T.search = !0), k && M && (T.loadComplete = (q) => M.drawGraphs(q)), i("#grid").jqGrid(T), u.value === "table" && i("#grid").jqGrid("setFrozenColumns"), e.meta.filters && window.grid.getFilterGroup(i("#grid"), e.meta.filters, !0, i("#curfilter")), l && i("th").bindFirst("click", window.upload.validateSort);
    }
    function r(i) {
      e.search && e.search.length;
      const l = (e.search || "").replace(/[?&]mode=(table|graph)/, ""), k = `${l}${l.length ? "&" : "?"}mode=${i}`;
      a.push(a.currentRoute.value.path + k);
    }
    function g() {
      window.upload.save();
    }
    function b() {
      window.upload.undo();
    }
    function h() {
      window.grid.showBucket();
    }
    function O() {
      window.grid.showExport(!1, e.meta.scenario_permissions);
    }
    function S() {
      window.grid.showCustomize(!0);
    }
    function I() {
      window.import_show("", void 0, !0);
    }
    function z() {
      window.grid.resetFilter();
    }
    function H() {
      window.grid.showFilter();
    }
    function J(i) {
      window.grid.showFieldList(i.target);
    }
    function K(i) {
      window.grid.keyDownSearch(i);
    }
    Lt(async () => {
      if (await te(), L(), w.value && X(), N(), m.value.height) {
        const i = window.jQuery;
        i("#grid").gridResize({
          handles: "s",
          minHeight: m.value.height,
          resize: () => {
            clearTimeout(B), B = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
          }
        });
      }
      window.addEventListener("resize", E);
    });
    function X() {
      const i = window.jQuery;
      if (!document.getElementById("graph")) return;
      const k = i(window).height();
      i("#graph").width(i(window).width() - 60).height(k > 800 || k < 550 ? u.value === "graph" ? 360 : 400 : k - 450);
    }
    function E() {
      const i = window.jQuery;
      (w.value || u.value === "graph") && i("#grid").jqGrid("getGridParam", "width") !== i("#content-main").width() && (X(), clearTimeout(B), B = setTimeout(() => i("#grid").trigger("reloadGrid"), 200)), i("#grid").setGridWidth(i("#content-main").width());
    }
    return It(() => {
      const i = window.jQuery;
      if (window.removeEventListener("resize", E), window.pivotTooltipList && window.pivotTooltipList.length) {
        for (const l of window.pivotTooltipList)
          l && typeof l.dispose == "function" && l.dispose();
        window.pivotTooltipList = [];
      }
      try {
        i("#grid").data("jqGrid") && i("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (i, l) => {
      const k = ee("tooltip");
      return Q(), V("div", null, [
        F("div", On, [
          F("div", Fn, [
            F("h1", zn, [
              pt(at(v.value), 1),
              F("small", null, [
                l[5] || (l[5] = pt("  ", -1)),
                m.value.filterable && !w.value ? (Q(), V("span", Tn, [
                  l[3] || (l[3] = F("span", { id: "curfilter" }, null, -1)),
                  l[4] || (l[4] = pt("   ", -1)),
                  F("div", Sn, [
                    F("input", {
                      id: "addsearch",
                      class: "form-control",
                      placeholder: C(G)("Filter"),
                      role: "searchbox",
                      type: "text",
                      size: "15",
                      onInput: J,
                      onKeydown: K
                    }, null, 40, En),
                    nt((Q(), V("button", {
                      class: "input-group-text",
                      type: "button",
                      "data-bs-placement": "top",
                      "data-bs-offset": "0,5",
                      onClick: H
                    }, [...l[2] || (l[2] = [
                      F("i", { class: "fa fa-filter" }, null, -1)
                    ])])), [
                      [k, C(G)("Filter editor")]
                    ]),
                    nt((Q(), V("span", Dn, [
                      F("span", { innerHTML: j.value }, null, 8, An)
                    ])), [
                      [k, C(et)(C(G)("Bookmark your favorite report configurations"))]
                    ])
                  ]),
                  nt((Q(), V("div", Bn, [
                    F("div", null, [
                      F("i", {
                        id: "resetfilter",
                        onClick: z,
                        class: "fa fa-times fs-6"
                      })
                    ])
                  ])), [
                    [k, C(et)(C(G)("clear filters"))]
                  ])
                ])) : dt("", !0),
                l[6] || (l[6] = pt("   ", -1)),
                l[7] || (l[7] = F("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          F("div", Pn, [
            y.value ? (Q(), V("h1", Rn, [
              nt((Q(), V("a", {
                class: "ms-1",
                href: "/static/doc/" + y.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...l[8] || (l[8] = [
                F("span", { class: "fa fa-question" }, null, -1)
              ])], 8, jn)), [
                [k, C(et)(C(G)("help"))]
              ])
            ])) : dt("", !0)
          ])
        ]),
        F("div", qn, [
          F("div", Ln, [
            !t.meta.is_popup && m.value.editable && f.value.haschangeperm ? (Q(), V($t, { key: 0 }, [
              nt((Q(), V("span", In, [
                F("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: g,
                  innerHTML: C(et)(C(G)("Save"))
                }, null, 8, Gn)
              ])), [
                [k, C(et)(C(G)("save changes"))]
              ]),
              nt((Q(), V("span", Nn, [
                F("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: b,
                  innerHTML: C(et)(C(G)("Undo"))
                }, null, 8, Un)
              ])), [
                [k, C(et)(C(G)("undo changes"))]
              ])
            ], 64)) : dt("", !0)
          ]),
          F("div", Qn, [
            m.value.hasTimeBuckets && !w.value ? (Q(), V("div", Wn, [
              nt((Q(), V("button", {
                "data-bs-placement": "top",
                class: Wt(["btn", "btn-sm", "btn-primary", u.value === "table" ? "active" : ""]),
                type: "button",
                id: "gridmode",
                name: "mode",
                onClick: l[0] || (l[0] = (T) => r("table"))
              }, [...l[9] || (l[9] = [
                F("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])], 2)), [
                [k, C(et)(C(G)("display table"))]
              ]),
              nt((Q(), V("button", {
                "data-bs-placement": "top",
                class: Wt(["btn", "btn-sm", "btn-primary", u.value === "graph" ? "active" : ""]),
                type: "button",
                id: "graphmode",
                name: "mode",
                onClick: l[1] || (l[1] = (T) => r("graph"))
              }, [...l[10] || (l[10] = [
                F("span", {
                  class: "fa fa-picture-o fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])], 2)), [
                [k, C(et)(C(G)("display graph"))]
              ])
            ])) : dt("", !0),
            m.value.hasTimeBuckets ? nt((Q(), V("button", {
              key: 1,
              class: "btn btn-sm btn-primary",
              onClick: h,
              "data-bs-placement": "top"
            }, [...l[11] || (l[11] = [
              F("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [k, C(et)(C(G)("set time horizon"))]
            ]) : dt("", !0),
            m.value.editable && f.value.haschangeperm ? nt((Q(), V("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary",
              onClick: I,
              "data-bs-placement": "top"
            }, [...l[12] || (l[12] = [
              F("span", {
                id: "csvimport",
                class: "fa fa-arrow-up"
              }, null, -1)
            ])])), [
              [k, C(et)(C(G)("Import CSV or Excel file"))]
            ]) : dt("", !0),
            nt((Q(), V("button", {
              class: "btn btn-sm btn-primary",
              onClick: O,
              "data-bs-placement": "top"
            }, [...l[13] || (l[13] = [
              F("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [k, C(et)(C(G)("export as CSV or Excel file"))]
            ]),
            nt((Q(), V("button", {
              class: "btn btn-sm btn-primary",
              onClick: S,
              "data-bs-placement": "top"
            }, [...l[14] || (l[14] = [
              F("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [k, C(et)(C(G)("customize"))]
            ])
          ])
        ]),
        w.value ? (Q(), V("div", Vn)) : dt("", !0),
        l[15] || (l[15] = oe('<div class="row"><div id="content-main" class="col-md-12" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped pivotgrid"></table></div><div id="gridpager" class="col-md-12"></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
      ]);
    };
  }
}, Kn = {
  id: "timebuckets",
  class: "modal fade",
  role: "dialog",
  tabindex: "-1"
}, Jn = { class: "modal-dialog" }, Xn = {
  class: "modal-content",
  style: { width: "500px" }
}, Yn = { class: "modal-header" }, Zn = { class: "modal-title" }, to = ["aria-label"], eo = { class: "modal-body" }, no = {
  class: "row",
  style: { "padding-bottom": "15px" }
}, oo = { class: "col" }, ro = {
  class: "dropdown",
  style: { display: "inline" }
}, ao = {
  class: "form-control d-inline w-auto dropdown-toggle",
  type: "button",
  id: "horizonbuckets1",
  "data-bs-toggle": "dropdown",
  "aria-haspopup": "true",
  "aria-expanded": "true"
}, io = {
  class: "dropdown-menu",
  id: "horizonbucketsul"
}, so = ["onClick"], lo = { class: "row mb-3" }, co = { class: "col" }, po = ["checked"], uo = { class: "row" }, fo = { class: "col" }, mo = ["checked"], ho = {
  class: "dropdown",
  style: { display: "inline" }
}, go = {
  style: { "padding-left": "6px", "padding-right": "6px" },
  class: "form-control w-auto d-inline dropdown-toggle",
  type: "button",
  id: "horizonunit1",
  "data-bs-toggle": "dropdown",
  "aria-haspopup": "true",
  "aria-expanded": "false"
}, wo = {
  class: "dropdown-menu",
  id: "horizonunitul",
  style: { top: "auto" }
}, bo = { class: "modal-footer justify-content-between" }, _o = {
  type: "button",
  class: "btn btn-secondary",
  "data-bs-dismiss": "modal"
}, jo = {
  __name: "TimeBucketsModal",
  setup(t) {
    const e = St(), { horizon: n } = fe(e), a = st(() => n.value.buckets || []), m = gt(n.value.user.horizonbuckets || ""), f = gt(n.value.user.horizonstart || ""), v = gt(n.value.user.horizonend || ""), y = gt(!!n.value.user.horizontype), u = gt(n.value.user.horizonbefore || 0), w = gt(n.value.user.horizonlength || 12), M = gt(n.value.user.horizonunit || "day"), B = st(() => M.value === "week" ? G("weeks") : M.value === "month" ? G("months") : G("days"));
    At(
      () => n.value.user,
      (x) => {
        x && (m.value = x.horizonbuckets || m.value, f.value = x.horizonstart || f.value, v.value = x.horizonend || v.value, y.value = !!x.horizontype, u.value = x.horizonbefore ?? u.value, w.value = x.horizonlength ?? w.value, M.value = x.horizonunit || M.value);
      }
    );
    async function j() {
      try {
        await e.saveHorizon({
          horizonbuckets: m.value,
          horizonstart: f.value || "",
          horizonend: v.value || "",
          horizontype: y.value ? "1" : "0",
          horizonbefore: String(u.value ?? 0),
          horizonlength: String(w.value ?? 1),
          horizonunit: M.value
        });
      } catch (x) {
        console.error("Failed to save the time horizon", x);
      }
      window.location.reload();
    }
    return (x, d) => (Q(), V("div", Kn, [
      F("div", Jn, [
        F("div", Xn, [
          F("div", Yn, [
            F("h5", Zn, at(C(et)(C(G)("time buckets"))), 1),
            F("button", {
              type: "button",
              class: "btn-close",
              "data-bs-dismiss": "modal",
              "aria-label": C(G)("Close")
            }, null, 8, to)
          ]),
          F("div", eo, [
            F("div", no, [
              F("div", oo, [
                pt(at(C(et)(C(G)("bucket size"))) + "   ", 1),
                F("div", ro, [
                  F("button", ao, [
                    pt(at(m.value) + "  ", 1),
                    d[9] || (d[9] = F("span", { class: "caret" }, null, -1))
                  ]),
                  F("ul", io, [
                    (Q(!0), V($t, null, ne(a.value, ($) => (Q(), V("li", { key: $ }, [
                      F("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: Tt((D) => m.value = $, ["prevent"])
                      }, at(C(G)($)), 9, so)
                    ]))), 128))
                  ])
                ])
              ])
            ]),
            F("div", lo, [
              F("div", co, [
                F("input", {
                  type: "radio",
                  class: "ms-0 form-check-input align-text-bottom",
                  name: "horizontype",
                  value: "0",
                  checked: !y.value,
                  onChange: d[0] || (d[0] = ($) => y.value = !1)
                }, null, 40, po),
                pt("   " + at(C(et)(C(G)("from"))) + "  ", 1),
                nt(F("input", {
                  name: "horizonstart",
                  type: "date",
                  class: "form-control w-auto d-inline",
                  "onUpdate:modelValue": d[1] || (d[1] = ($) => f.value = $)
                }, null, 512), [
                  [Dt, f.value]
                ]),
                pt("  " + at(C(G)("till")) + "  ", 1),
                nt(F("input", {
                  name: "horizonend",
                  type: "date",
                  class: "form-control w-auto d-inline",
                  "onUpdate:modelValue": d[2] || (d[2] = ($) => v.value = $)
                }, null, 512), [
                  [Dt, v.value]
                ])
              ])
            ]),
            F("div", uo, [
              F("div", fo, [
                F("input", {
                  type: "radio",
                  class: "ms-0 form-check-input align-text-bottom",
                  name: "horizontype",
                  value: "1",
                  checked: y.value,
                  onChange: d[3] || (d[3] = ($) => y.value = !0)
                }, null, 40, mo),
                pt("   " + at(C(et)(C(G)("from"))) + " ", 1),
                nt(F("input", {
                  style: { width: "4.5em" },
                  name: "horizonbefore",
                  type: "number",
                  class: "form-control d-inline arrows ps-2 pe-2",
                  min: "0",
                  max: "99",
                  "onUpdate:modelValue": d[4] || (d[4] = ($) => u.value = $)
                }, null, 512), [
                  [
                    Dt,
                    u.value,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                pt("  " + at(C(G)("before till")) + " ", 1),
                nt(F("input", {
                  style: { width: "4.5em" },
                  name: "horizonlength",
                  type: "number",
                  class: "form-control d-inline arrows ps-2 pe-2",
                  min: "1",
                  max: "99",
                  "onUpdate:modelValue": d[5] || (d[5] = ($) => w.value = $)
                }, null, 512), [
                  [
                    Dt,
                    w.value,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                d[10] || (d[10] = pt("  ", -1)),
                F("div", ho, [
                  F("button", go, at(B.value), 1),
                  F("ul", wo, [
                    F("li", null, [
                      F("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: d[6] || (d[6] = Tt(($) => M.value = "day", ["prevent"]))
                      }, at(C(G)("days")), 1)
                    ]),
                    F("li", null, [
                      F("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: d[7] || (d[7] = Tt(($) => M.value = "week", ["prevent"]))
                      }, at(C(G)("weeks")), 1)
                    ]),
                    F("li", null, [
                      F("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: d[8] || (d[8] = Tt(($) => M.value = "month", ["prevent"]))
                      }, at(C(G)("months")), 1)
                    ])
                  ])
                ]),
                pt("  " + at(C(G)("after current date")), 1)
              ])
            ])
          ]),
          F("div", bo, [
            F("button", _o, at(C(et)(C(G)("Cancel"))), 1),
            F("button", {
              type: "button",
              class: "btn btn-primary",
              onClick: j
            }, at(C(G)("OK")), 1)
          ])
        ])
      ])
    ]));
  }
}, yo = {
  class: "alert alert-warning mt-4",
  role: "alert"
}, vo = ["href"], ce = {
  __name: "NotFound",
  setup(t) {
    const e = St(), n = st(() => e.base);
    return (a, m) => (Q(), V("div", yo, [
      pt(at(C(G)("Page not found:")) + " " + at(a.$route.path) + ". ", 1),
      F("a", {
        href: n.value + "/",
        class: "text-decoration-underline ms-2"
      }, at(C(G)("Back to dashboard")), 9, vo)
    ]));
  }
}, ko = {
  key: 0,
  class: "text-center mt-5"
}, xo = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, qo = {
  __name: "GridReportView",
  setup(t) {
    const { meta: e, loading: n, error: a, isNotFound: m, reload: f, origin: v, search: y } = ie(["grid", "pegging"]);
    return (u, w) => (Q(), V("div", null, [
      C(n) ? (Q(), V("div", ko, [...w[1] || (w[1] = [
        F("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : C(m) ? (Q(), Bt(ce, { key: 1 })) : C(a) ? (Q(), V("div", xo, [
        pt(at(C(G)("Failed to load this report.")) + " ", 1),
        F("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: w[0] || (w[0] = Tt((...M) => C(f) && C(f)(...M), ["prevent"]))
        }, at(C(G)("Retry")), 1)
      ])) : C(e) ? (Q(), Bt(bn, {
        key: 3,
        meta: C(e),
        origin: C(v),
        search: C(y)
      }, null, 8, ["meta", "origin", "search"])) : dt("", !0)
    ]));
  }
}, $o = {
  key: 0,
  class: "text-center mt-5"
}, Co = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Lo = {
  __name: "PivotReportView",
  setup(t) {
    const { meta: e, loading: n, error: a, isNotFound: m, reload: f, origin: v, search: y } = ie(["pivot"]);
    return (u, w) => (Q(), V("div", null, [
      C(n) ? (Q(), V("div", $o, [...w[1] || (w[1] = [
        F("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : C(m) ? (Q(), Bt(ce, { key: 1 })) : C(a) ? (Q(), V("div", Co, [
        pt(at(C(G)("Failed to load this report.")) + " ", 1),
        F("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: w[0] || (w[0] = Tt((...M) => C(f) && C(f)(...M), ["prevent"]))
        }, at(C(G)("Retry")), 1)
      ])) : C(e) ? (Q(), Bt(Hn, {
        key: 3,
        meta: C(e),
        origin: C(v),
        search: C(y)
      }, null, 8, ["meta", "origin", "search"])) : dt("", !0)
    ]));
  }
};
export {
  bn as FreppleGrid,
  Hn as FrepplePivotGrid,
  qo as GridReportView,
  ce as NotFound,
  So as OP_MOUNT,
  Eo as OP_MOUNTED,
  Do as OP_UNMOUNT,
  Ao as OP_UNMOUNTED,
  Lo as PivotReportView,
  Po as REQUIRED_D3,
  Vt as THEME_BOOTSTRAP_ID,
  Ht as THEME_FONTS_ID,
  jo as TimeBucketsModal,
  Ct as apiFetch,
  zo as apiGet,
  ye as apiPost,
  Jt as applyTheme,
  et as capfirst,
  xt as ensureD3,
  Ce as fetchReportPreferences,
  be as getCsrfToken,
  To as interpolate,
  ae as isD3Ready,
  se as publishPreferences,
  Bo as requestWidget,
  re as resolveD3,
  xe as resolveGraph,
  G as t,
  Ro as useD3,
  $e as useReportMeta,
  ie as useReportScreen,
  St as useSpaStore
};
