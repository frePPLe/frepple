import { defineStore as ze, storeToRefs as Te } from "pinia";
import { shallowRef as At, provide as Se, onMounted as Wt, inject as De, computed as mt, ref as xt, watch as It, nextTick as te, onBeforeUnmount as ee, resolveDirective as _e, openBlock as tt, createElementBlock as rt, createElementVNode as F, createTextVNode as _t, toDisplayString as pt, unref as O, withDirectives as ct, createCommentVNode as gt, Fragment as St, renderList as be, withModifiers as Gt, renderSlot as ye, createStaticVNode as we, normalizeClass as de, normalizeStyle as Ae, vModelText as Ht, createBlock as Kt } from "vue";
import { useRoute as Re, useRouter as Pe } from "vue-router";
function Ee() {
  const t = "csrftoken=", e = decodeURIComponent(document.cookie);
  for (let i of e.split(";"))
    if (i = i.trim(), i.indexOf(t) === 0) return i.substring(t.length);
  return "";
}
function Be() {
  return "/data/login/?next=" + encodeURIComponent(location.pathname + location.search);
}
async function Dt(t, e = {}, i = null) {
  const h = (i && i.prefix || "") + t, r = (e.method || "GET").toUpperCase(), w = { "X-Requested-With": "XMLHttpRequest", ...e.headers || {} };
  e.body && !w["Content-Type"] && typeof e.body == "string" && (w["Content-Type"] = "application/json"), r !== "GET" && r !== "HEAD" && r !== "OPTIONS" && (w["X-CSRFToken"] = Ee());
  const m = await fetch(h, {
    credentials: "same-origin",
    ...e,
    method: r,
    headers: w
  });
  if (m.status === 401)
    throw window.location.href = Be(), new Error("Session expired");
  if (!m.ok) {
    const s = await m.text().catch(() => ""), C = new Error(`Request failed (${m.status})`);
    throw C.status = m.status, C.detail = s, C;
  }
  return (m.headers.get("content-type") || "").includes("application/json") ? m.json() : m.text();
}
function Ho(t, e = null, i = {}) {
  return Dt(t, { ...i, method: "GET" }, e);
}
function qe(t, e, i = null, c = {}) {
  return Dt(
    t,
    {
      ...c,
      method: "POST",
      body: typeof e == "string" ? e : JSON.stringify(e)
    },
    i
  );
}
const ce = "spa-theme-bootstrap", ue = "spa-theme-fonts";
function pe(t) {
  return `/static/${t.replace(/^\/+/, "")}`;
}
function fe(t) {
  if (!t || typeof document > "u") return;
  let e = document.getElementById(ce);
  e || (e = document.createElement("link"), e.id = ce, e.rel = "stylesheet", document.head.appendChild(e)), e.href = pe(`css/${t}/bootstrap.min.css`);
  let i = document.getElementById(ue);
  i || (i = document.createElement("link"), i.id = ue, i.rel = "stylesheet", document.head.appendChild(i)), i.href = pe(`css/${t}/fonts.css`);
}
const je = 10;
function Ge() {
  const t = window.__SPA__ && window.__SPA__.breadcrumbs || [];
  return Array.isArray(t) ? t : [];
}
const Vt = ze("spa", {
  state: () => ({
    base: window.__SPA__ && typeof window.__SPA__.base == "string" ? window.__SPA__.base : "/",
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
    breadcrumbs: Ge(),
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
      if (t) {
        if (typeof t.base == "string") {
          this.base = t.base;
          const e = t.base.endsWith("/") && t.base.length > 1 ? t.base.slice(0, -1) : t.base;
          this.prefix = e === "/" ? "" : e;
        }
        typeof t.menu_version < "u" && (this.menuVersion = t.menu_version), t.version && (this.ui = { ...this.ui, version: t.version });
      }
    },
    apply(t) {
      this.prefix = t.prefix || "", this.database = t.database || "default", this.user = t.user || {}, this.scenario = t.scenario || { current: {}, available: [] }, this.ui = { ...this.ui || {}, ...t.ui || {} }, this.menu = t.menu || [], this.menuVersion = t.menu_version || 0, this.webservice = t.webservice || this.webservice, this.horizon = t.horizon || this.horizon, this.unreadMessages = t.unread_messages || 0, this.messages = t.messages || [], fe(this.ui.theme);
    },
    async load() {
      this.loading = !0, this.error = null;
      try {
        const t = await Dt("/spa/api/bootstrap/", {}, this);
        return this.apply(t), this.loaded = !0, t;
      } catch (t) {
        throw this.error = t, t;
      } finally {
        this.loading = !1;
      }
    },
    async refreshMenu() {
      try {
        const t = await Dt("/spa/api/bootstrap/", {}, this);
        this.menu = t.menu || this.menu, this.menuVersion = t.menu_version || this.menuVersion, this.unreadMessages = t.unread_messages ?? this.unreadMessages;
      } catch (t) {
        console.warn("Failed to refresh the navigation menu", t);
      }
    },
    async refreshUnread() {
      try {
        const t = await Dt("/inbox/", {}, this);
        t && typeof t.unread == "number" && (this.unreadMessages = t.unread);
      } catch {
      }
    },
    setTheme(t) {
      this.ui = { ...this.ui, theme: t }, fe(t);
    },
    pushCrumb(t, e) {
      if (!t) return;
      const i = t.charAt(0).toUpperCase() + t.slice(1), c = this.breadcrumbs.slice(), h = c.findIndex((r) => r.title.toLowerCase() === i.toLowerCase());
      if (h !== -1)
        c.splice(h, 1), c.push({ title: i, url: e });
      else
        for (c.push({ title: i, url: e }); c.length > je; ) c.shift();
      this.breadcrumbs = c;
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
      await Dt(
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
      return qe("/settings/", t, this);
    }
  }
});
function K(t) {
  return t ? typeof window < "u" && typeof window.gettext == "function" ? window.gettext(t) : t : "";
}
function Ko(t, e) {
  return typeof window < "u" && typeof window.interpolate == "function" ? window.interpolate(t, e) : t;
}
function dt(t) {
  return t ? t.charAt(0).toUpperCase() + t.slice(1) : "";
}
const Jo = "operationplan:mount-request", Xo = "operationplan:mounted", Yo = "operationplan:unmount-request", Zo = "operationplan:unmounted";
function tr(t, e, i = {}, c = 8e3) {
  return new Promise((h, r) => {
    const w = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let m = null;
    function f(s) {
      const C = s && s.detail ? s.detail : {};
      C.requestId === w && (m && clearTimeout(m), document.removeEventListener(e, f), C.ok ? h(C) : r(new Error(C.error || `operationplan widget ${t} failed`)));
    }
    document.addEventListener(e, f), m = setTimeout(() => {
      document.removeEventListener(e, f), r(new Error(`operationplan widget ${t} timed out`));
    }, c), document.dispatchEvent(new CustomEvent(t, { detail: { ...i, requestId: w } }));
  });
}
const ve = Symbol("d3");
function ne() {
  return typeof window > "u" ? null : window.d3 || null;
}
const er = ["scale", "svg", "select", "format", "event"];
function Jt(t) {
  return !t || !t.scale ? !1 : typeof t.scale.ordinal == "function" && typeof t.scale.linear == "function" && typeof t.select == "function" && typeof (t.svg && t.svg.axis) == "function" && typeof (t.svg && t.svg.line) == "function";
}
function ke() {
  const t = ne();
  return Jt(t) ? t : null;
}
function nr() {
  const t = ke();
  if (!t) throw new Error("D3 v3 global is not ready (js/d3.min.js)");
  return t;
}
function oe() {
  return typeof window > "u" ? null : window.graph || null;
}
function Le(t) {
  return t || oe();
}
function or() {
  const t = At(null), e = At(null);
  function i() {
    const c = ne();
    t.value = Jt(c) ? c : null, e.value = oe();
  }
  return typeof window < "u" && !window.__SPA_D3_PROVIDED__ && (window.__SPA_D3_PROVIDED__ = !0), Se(ve, { d3: t, graph: e, refresh: i }), Wt(i), { d3: t, graph: e, refresh: i };
}
function re() {
  const t = De(ve, null), e = (t == null ? void 0 : t.d3) ?? At(null), i = (t == null ? void 0 : t.graph) ?? At(null);
  function c() {
    if (t != null && t.refresh) {
      t.refresh();
      return;
    }
    const w = ne();
    e.value = Jt(w) ? w : null, i.value = oe();
  }
  Wt(c);
  const h = mt(() => !!e.value);
  function r() {
    return Le(i.value);
  }
  return { d3: e, graph: i, ready: h, refresh: c, resolveGraph: r };
}
function Ie(t, e) {
  const i = xt(null), c = xt(!1), h = xt(null), r = xt(null);
  async function w() {
    const m = e.value;
    if (!m || m === "/") {
      r.value = m || "/";
      return;
    }
    c.value = !0, h.value = null, r.value = null, i.value = null;
    const f = m.includes("?") ? "&" : "?";
    try {
      const s = await Dt(m + f + "format=meta", {}, t);
      if (typeof s == "string") {
        r.value = m;
        return;
      }
      i.value = s;
    } catch (s) {
      s && s.status === 404 ? r.value = m : h.value = s;
    } finally {
      c.value = !1;
    }
  }
  return It(e, w, { immediate: !0 }), { meta: i, loading: c, error: h, htmlFallback: r, reload: w };
}
async function Ne(t, e) {
  if (!e) return {};
  try {
    const i = await Dt(
      "/settings/?reportkey=" + encodeURIComponent(e),
      {},
      t
    );
    return i && typeof i == "object" ? i : {};
  } catch {
    return {};
  }
}
function xe(t) {
  const e = Re(), i = Vt(), c = mt(() => e.fullPath), {
    meta: h,
    loading: r,
    error: w,
    htmlFallback: m,
    reload: f
  } = Ie(i, c), s = At(null), C = xt(!1);
  async function Z() {
    const B = e.meta.reportKey;
    if (!B) {
      s.value = null;
      return;
    }
    C.value = !0;
    try {
      s.value = await Ne(i, B);
    } finally {
      C.value = !1;
    }
  }
  It(c, Z, { immediate: !0 });
  const N = mt(() => i.prefix + e.path), Y = mt(() => e.fullPath.slice(e.path.length)), G = mt(() => {
    const B = h.value;
    if (!B || C.value) return null;
    const ot = s.value || {};
    return { ...B, preferences: ot, favorites: ot.favorites || {} };
  }), R = mt(
    () => !!m.value || !!G.value && !t.includes(G.value.report_type)
  );
  return It(
    () => h.value,
    (B) => {
      B && B.title && i.pushCrumb(B.title, e.fullPath);
    }
  ), { meta: G, loading: r, error: w, isNotFound: R, reload: f, origin: N, search: Y, route: e };
}
function $e(t) {
  const e = t && t.preferences || {}, i = e.favorites || t && t.favorites || {};
  return e.favorites = i, window.preferences = e, window.favorites = e.favorites, { preferences: e, favorites: e.favorites };
}
function Ue({ prefix: t = "", t: e = (i) => i } = {}) {
  function i(m) {
    let f = parseInt(m.color);
    if (m.inventory_item || m.leadtime) {
      if (!isNaN(f))
        return f >= 100 && f < 999999 ? "#008000" : f === 0 ? "#f00" : f === 999999 ? "white" : (f = Math.round(f / 100 * 255), "rgb(255," + f + ",0)");
    } else {
      const s = Math.round(parseInt(m.delay) / 8640) / 10;
      if (parseInt(m.criticality) === 999) return "#f00";
      if (s < 0 || s === 0) return "#008000";
      if (s > 0)
        return f > 100 || f < 0 ? "#f00" : "rgb(255," + Math.round(f / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function c(m) {
    return typeof m == "string" || m instanceof String ? m.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : m;
  }
  function h(m, f, s) {
    const C = window.gantt, Z = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, N = window.jQuery("#jqgh_grid_operationplans").width() || 1, Y = N / 1e4, G = 1e4 / N * 0.5, R = [], B = (s.operationplans || []).slice().sort((U, b) => {
      const d = Number(U.start_ts ?? U.startdate ?? U.x ?? 0), z = Number(b.start_ts ?? b.startdate ?? b.x ?? 0);
      if (d !== z) return d - z;
      const x = Number(U.end_ts ?? U.enddate ?? (U.x ?? 0) + (U.w ?? 0)), V = Number(b.end_ts ?? b.enddate ?? (b.x ?? 0) + (b.w ?? 0));
      if (x !== V) return x - V;
      const J = Number(U.x) || 0, o = Number(b.x) || 0;
      if (J !== o) return J - o;
      const p = Number(U.w) || 0, v = Number(b.w) || 0;
      return p !== v ? p - v : String(U.reference || "").localeCompare(String(b.reference || ""));
    }), ot = [];
    for (const U of B) {
      const b = Number(U.x) || 0, d = Math.max(Number(U.w) || 0, 1), z = b + d;
      let x = 0;
      for (; x < R.length; ++x)
        if (b >= R[x] - G) {
          R[x] = z;
          break;
        }
      x >= R.length && R.push(z);
      const V = Z[U.type] || "";
      let o = `<a href="${V ? `${t}/data/input/${V}/?reference=${encodeURIComponent(String(U.reference || ""))}` : "#"}"><rect class="opplan" x="${b}" y="${-x * C.rowsize}" fill="${i(U)}" width="${d}" height="${C.rowsize - 3}"`;
      U.status === "proposed" && (o += ' fill-opacity="0.5"');
      for (const [p, v] of Object.entries(U))
        v != null && (p === "w" || p === "x" || (o += ` data-${p}="${c(String(v))}"`));
      o += "/></a>", ot.push(o);
    }
    return ot.push(
      `<line x1="${s.due}" y1="${C.rowsize}" x2="${s.due}" y2="-${R.length * C.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), ot.push(
      `<line x1="${s.current}" y1="${C.rowsize}" x2="${s.current}" y2="-${R.length * C.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${C.rowsize * R.length + 3}px"><g class="transformer" transform="scale(${Y},1) translate(0, ${(R.length - 1) * C.rowsize + 3})" title="${R.length}">` + ot.join(`
`) + "</g></svg>";
  }
  function r(m) {
    if (m === void 0 || m === "") return "";
    let f = "";
    for (const s in m)
      f += m[s] + `<a href="${t}/detail/input/resource/` + window.admin_escape(m[s]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return f;
  }
  function w() {
    const m = this, f = (R) => window.jQuery(m).attr("data-" + R), s = window.gettext || ((R) => R);
    let C = "", Z = Math.round(parseFloat(parseInt(f("delay"))) / 8640) / 10;
    Z < 0.1 ? Z = "" + -Z + " days early" : Z > 0.1 ? Z = "" + Z + " days late" : Z = "on time", f("description") && (C += s("description") + ": " + f("description") + "<br>"), f("batch") && (C += s("batch") + ": " + f("batch") + "<br>");
    const N = f("type"), Y = (R) => window.grid ? window.grid.formatNumber(R) : R, G = (R) => s(R) + "<br>" + (f("operation") ? f("operation") + "<br>" : "") + s("reference") + ": " + f("reference") + "<br>" + C + s("start") + ": " + f("startdate") + "<br>" + s("end") + ": " + f("enddate") + "<br>" + s("quantity") + ": " + Y(parseFloat(f("quantity"))) + "<br>" + (f("required_quantity") != null ? s("required quantity") + ": " + Y(parseFloat(f("required_quantity"))) + "<br>" : "") + s("criticality") + ": " + f("criticality") + "<br>" + s("delay") + ": " + Z + "<br>" + s("status") + ": " + s(f("status")) + "<br>";
    return N === "MO" ? G("manufacturing order") : N === "WO" ? G("work order") : N === "PO" ? G("purchase order").replace(
      "<br>",
      " " + f("item") + " @ " + f("location") + "<br>" + (f("supplier") ? s("supplier") + ": " + f("supplier") + "<br>" : "")
    ) : N === "DO" ? G("distribution order").replace(
      "<br>",
      " " + f("item") + " @ " + f("location") + "<br>" + (f("origin") ? s("origin") + ": " + f("origin") + "<br>" : "")
    ) : N === "STCK" ? s("inventory") + "<br>" + f("item") + " @ " + f("location") + "<br>" + s("quantity") + ": " + Y(parseFloat(f("quantity"))) + "<br>" : N === "DLVR" ? s("customer delivery") + "<br>" + C + f("item") + " @ " + f("location") + "<br>" + s("demand") + ": " + f("demand") + "<br>" + s("start") + ": " + f("startdate") + "<br>" + s("end") + ": " + f("enddate") + "<br>" + s("quantity") + ": " + Y(parseFloat(f("quantity"))) + "<br>" + s("criticality") + ": " + f("criticality") + "<br>" + s("delay") + ": " + Z + "<br>" + s("status") + ": " + s(f("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: { ganttcell: h, reslistfmt: r, buildcolor: i, escapeAttribute: c, buildtooltip: w },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    afterLoad(m) {
      if (window.jQuery("#curerror").html(""), m.rows && m.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(e("This demand has not been planned"))
        );
        return;
      }
      window.jQuery("#grid").jqGrid("gridResize", { shrinkToFit: !1 }), window.jQuery("svg rect").each(function() {
        window.bootstrap.Tooltip.getOrCreateInstance(this, {
          title: w,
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
function Tt(t) {
  return t && Jt(t) ? t : ke();
}
function Rt(t) {
  return t || typeof window < "u" && window.graph || null;
}
function Nt(t) {
  if (t)
    try {
      if (typeof t.matches == "function" && t.matches("#graph,[data-d3-single]"))
        return t;
      if (typeof t.querySelector == "function") {
        const e = t.querySelector("#graph,[data-d3-single]");
        if (e) return e;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function ae() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function Ut(t, e, i) {
  const c = ae();
  let h = 0, r = 0;
  if (t && (h = t.clientWidth || 0, r = t.clientHeight || 0), (!h || !r) && c)
    try {
      !h && e && (h = c(e).width() || 0), !r && i && (r = c(i).height() || 0);
    } catch {
    }
  return { width: h, height: r };
}
function Lt(t, e) {
  if (t && typeof t.querySelector == "function") {
    const c = t.querySelector(e);
    if (c && c.clientWidth) return c.clientWidth;
    if (t.clientWidth) return t.clientWidth;
  }
  const i = ae();
  if (i)
    try {
      const c = i(e).width();
      if (c) return c;
    } catch {
    }
  return 0;
}
function Qt({ hostEl: t, singleEl: e, single: i }) {
  if (i) return e ? [e] : [];
  const c = ae(), h = t || (typeof document < "u" ? document : null);
  if (c && h)
    try {
      if (h === document) return c("#grid").find(".graph").toArray();
      const r = c(h).find(".graph").toArray();
      if (r.length) return r;
    } catch {
    }
  return h && typeof h.querySelectorAll == "function" ? Array.from(h.querySelectorAll(".graph")) : [];
}
function Pt(t) {
  const e = t || (typeof document < "u" ? document : null);
  if (!(!e || typeof e.querySelectorAll != "function"))
    try {
      e.querySelectorAll("svg").forEach((i) => i.remove());
    } catch {
    }
}
function Qe({ prefix: t = "", d3: e = null, graph: i = null } = {}) {
  let c = [], h = [], r = {}, w = {}, m = {}, f = {}, s = 0, C = 0, Z = 150, N = null, Y = null, G = null, R = null, B = null, ot = null, U = null;
  const b = {}, d = {}, z = {};
  let x = null;
  const V = () => Tt(e), J = () => Rt(i), o = () => {
    var n, u;
    if (x) {
      if ((n = x.matches) != null && n.call(x, "#svggraph,[data-d3-single]")) return x;
      const a = (u = x.querySelector) == null ? void 0 : u.call(x, "#svggraph,[data-d3-path]");
      return a || x;
    }
    return typeof document < "u" ? document.getElementById("svggraph") : null;
  };
  function p(n) {
    return n && [
      "operation",
      "operation_alternate",
      "routing",
      "split",
      "alternate",
      "itemsupplier",
      "itemdistribution",
      "itemdistribution_alternate"
    ].includes(n.type);
  }
  function v(n) {
    switch (n) {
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
  function _(n) {
    if (n === void 0 || n === "") return "";
    let u = "";
    for (const a in n) {
      const l = Array.isArray(n[a]) ? n[a][0] : n[a];
      u += l + `<a href="${t}/detail/input/resource/` + window.admin_escape(String(l)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    }
    return u;
  }
  function q(n) {
    return n.type === "resource" ? "resource" : n.type === "buffer" ? "buffer" : "operation";
  }
  function L(n, u) {
    const a = {}, l = [n];
    for (a[n] = !0; l.length; ) {
      const $ = l.pop();
      for (const P of h) {
        const M = P.source.id, j = P.target.id;
        let Q = -1;
        u ? j === $ && (Q = M) : M === $ && (Q = j), Q >= 0 && !a[Q] && (a[Q] = !0, l.push(Q));
      }
    }
    return a;
  }
  function et(n) {
    const u = {};
    for (const a of c) a.level === n && (u[a.id] = !0);
    return u;
  }
  function X(n, u) {
    let a = !0;
    for (; a; ) {
      a = !1;
      for (const l of c) {
        if (!n[l.id] || l.parent < 0) continue;
        const $ = c[l.parent];
        if (!(!$ || $.type !== "routing")) {
          n[$.id] || (n[$.id] = !0, a = !0);
          for (const P of c)
            if (P.parent === $.id) {
              n[P.id] || (n[P.id] = !0, a = !0);
              const M = L(P.id, u);
              for (const j in M)
                n[j] || (n[j] = !0, a = !0);
            }
        }
      }
    }
    return n;
  }
  function it(n, u) {
    let a = !0;
    for (; a; ) {
      a = !1;
      for (const l of c) {
        if (!n[l.id] || l.parent < 0) continue;
        const $ = c[l.parent];
        if (!$ || $.type !== "routing") continue;
        const P = L(l.id, !0);
        for (const M in P) {
          const j = c[parseInt(M)];
          j && j.type === "buffer" && !u[M] && !n[M] && (n[M] = !0, a = !0);
        }
      }
    }
    return n;
  }
  function nt(n, u) {
    let a = !0;
    for (; a; ) {
      a = !1;
      for (const l of c) {
        if (!n[l.id] || !p(l)) continue;
        const $ = L(l.id, !0);
        for (const P in $)
          !u[P] && !n[P] && (n[P] = !0, a = !0);
      }
    }
    return n;
  }
  function st(n, u) {
    for (const a of c) {
      if (a.type !== "resource" || u && u[a.id]) continue;
      let l = !0, $ = !1;
      for (const P of h)
        if (P.type === "load" && P.target.id === a.id && ($ = !0, !n[P.source.id])) {
          l = !1;
          break;
        }
      $ && l && (n[a.id] = !0);
    }
    return n;
  }
  function at(n, u) {
    let a = !0;
    for (; a; ) {
      a = !1;
      for (const l of c) {
        if (n[l.id] || u && u[l.id] || !p(l)) continue;
        let $ = !1, P = !0;
        for (const M of h) {
          if (M.type !== "flow") continue;
          let j = null;
          if (M.source.id === l.id && M.target.type === "buffer" ? j = M.target : M.target.id === l.id && M.source.type === "buffer" && (j = M.source), !!j && ($ = !0, !n[j.id])) {
            P = !1;
            break;
          }
        }
        $ && P && (n[l.id] = !0, a = !0);
      }
    }
    return n;
  }
  function y(n, u) {
    for (const a of c) {
      if (a.type !== "buffer" || u[a.id]) continue;
      let l = !1, $ = !0;
      for (const P of h)
        if (P.type === "flow" && P.target.id === a.id && p(P.source) && (l = !0, !n[P.source.id])) {
          $ = !1;
          break;
        }
      l && $ && (n[a.id] = !0);
    }
    return n;
  }
  function I() {
    for (const l of c) z[l.id] = !0;
    const n = {};
    let u = null, a = null;
    for (const l in b)
      b[l] && (u === null || parseFloat(l) < u) && (u = parseFloat(l));
    for (const l in d)
      d[l] && (a === null || parseFloat(l) > a) && (a = parseFloat(l));
    if (u !== null) {
      let l = {};
      const $ = et(u);
      for (const P in $) n[P] = !0;
      for (const P in $) {
        const M = L(parseInt(P), !0);
        for (const j in M) $[j] || (l[j] = !0);
      }
      l = X(l, !0), l = y(l, n), l = at(l, n), l = st(l, n);
      for (const P in l)
        n[P] || (z[P] = !1);
    }
    if (a !== null) {
      let l = {};
      const $ = et(a), P = {};
      for (const M in $) {
        n[M] = !0;
        const j = L(parseInt(M), !0);
        for (const Q in j) P[Q] = !0;
      }
      for (const M in $) {
        const j = L(parseInt(M), !1);
        for (const Q in j) $[Q] || (l[Q] = !0);
      }
      l = X(l, !1), l = nt(l, P), l = it(l, P), l = y(l, n), l = at(l, n), l = st(l, n);
      for (const M in l)
        n[M] || (z[M] = !1);
    }
    G && G.style("display", (l) => z[l.id] ? null : "none"), R && R.style(
      "display",
      (l) => z[l.source.id] && z[l.target.id] ? null : "none"
    ), B && (B.style("display", (l) => {
      for (const $ in b)
        if (b[$] && l.level > parseFloat($)) return "none";
      for (const $ in d)
        if (d[$] && l.level < parseFloat($)) return "none";
      return null;
    }), B.selectAll("line.level-upstream-vertical").style(
      "display",
      (l) => l.show_upstream && !b[l.level] ? null : "none"
    ), B.selectAll("line.level-downstream-vertical").style(
      "display",
      (l) => l.show_downstream && !d[l.level] ? null : "none"
    )), D();
  }
  function W(n, u) {
    const a = u === "upstream" ? b : d;
    if (a[n]) delete a[n];
    else {
      for (const l in a) a[l] && delete a[l];
      a[n] = !0;
    }
    I();
  }
  function H(n, u) {
    V().event.stopPropagation(), W(n.level, u);
  }
  function E(n) {
    if (n.parent >= 0 && n.suboperindex >= 0) {
      const u = c[n.parent], a = u && u.halfW ? 2 * u.halfW : 105, l = u && u.numsuboperations > 0 ? u.numsuboperations : 1, $ = 8, P = 4, M = (a - 2 * $) / l;
      n._subopW = M - 2 * P;
    }
    return "translate(" + n.x + " " + n.y + ")";
  }
  function k(n) {
    const u = 2 * n.alpha / 10;
    G.attr("transform", (a) => {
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
      ].includes(a.type))
        if (a.parent >= 0)
          if (a.suboperindex < 0)
            a.x = c[a.parent].x, a.y = c[a.parent].y + (a.suboperindex + c[a.parent].numsuboperations + 1) * 30 - 5;
          else {
            const l = c[a.parent], $ = l && l.halfW ? 2 * l.halfW : 105, P = $ / 2, M = 8;
            a.y = c[a.parent].y, a.x = c[a.parent].x - P + M + (a.suboperindex - 0.5) * ($ - 2 * M) / c[a.parent].numsuboperations;
          }
        else
          a.x = Z * (0.5 + C - a.level), a.type !== "buffer" && (a.y += (1e3 - a.y) * u);
      else a.parent < 0 && (a.type !== "resource" && (a.x = Z * (0.5 + C - a.level)), a.y += (1e3 - a.y) * u);
      return E(a);
    }), T();
  }
  function T() {
    R && (V(), R.attr("d", function(n) {
      const u = n.source, a = n.target, l = (u.x + a.x) / 2;
      return `M${u.x},${u.y} C${l},${u.y} ${l},${a.y} ${a.x},${a.y}`;
    }));
  }
  function D() {
    if (!B) return;
    let n = 1 / 0;
    for (const a of c) {
      let l = a.y;
      a.type === "resource" ? l = a.y - (a.halfH || 14) : (a.type === "routing" || a.type === "alternate" || a.type === "split") && a.numsuboperations && (l = a.type === "routing" ? a.y - 40 : a.y - 13), l < n && (n = l);
    }
    isFinite(n) || (n = 60);
    const u = n - 40;
    B.attr("transform", (a) => "translate(" + a.x + " " + u + ")");
  }
  function A(n) {
    const u = V(), a = o();
    if (!u || !a) return;
    c = [], h = [], r = {}, w = {}, m = {}, f = {}, s = 0, C = 0;
    for (const S in b) delete b[S];
    for (const S in d) delete d[S];
    const l = n && n.rows || [];
    let $ = -1;
    const P = {};
    for (const S of l) {
      const ut = S.operation || S.item || S.id;
      if (!ut || ut in r && S.type !== "purchase") continue;
      const yt = parseInt(S.realdepth) || 0;
      f[yt] = !0, yt < s && (s = yt), yt > C && (C = yt);
      let Et = -1;
      S.parentoper != null && S.parentoper in r && (Et = r[S.parentoper]);
      let Ct = "operation";
      (S.alternate === "true" || S.alternate === !0) && (Ct = "operation_alternate"), ["alternate", "routing", "split"].includes(S.type) ? Ct = S.type : S.type === "purchase" ? Ct = "itemsupplier" : S.type === "distribution" && (Ct = S.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
      const Xt = S.numsuboperations != null ? Math.abs(parseInt(S.numsuboperations)) : 0;
      let vt = -1;
      if (Ct === "itemsupplier" && Array.isArray(S.buffers)) {
        const ht = S.buffers.map((wt) => wt[0]).sort().join("|");
        ht && ht in P && (vt = P[ht]);
      }
      if (vt < 0 && ($ += 1, vt = c.push({
        id: $,
        level: yt,
        name: ut,
        item: S.item || ut,
        tooltip: ut,
        weight: 1,
        type: Ct,
        parent: Et,
        suboperindex: S.suboperation != null ? parseInt(S.suboperation) : 0,
        numsuboperations: Xt,
        halfW: 52,
        halfH: 13,
        y: 1e3 + $,
        charge: Et > -1 ? 0 : -200
      }) - 1), r[ut] = c[vt].id, Array.isArray(S.blockedby))
        for (const ht of S.blockedby)
          ht && ht[0] in r && h.push({ source: c[r[ht[0]]], target: c[vt], type: "depends" });
      if (Array.isArray(S.blocking))
        for (const ht of S.blocking)
          ht && ht[0] in r && h.push({ source: c[vt], target: c[r[ht[0]]], type: "depends" });
      if (Array.isArray(S.resources))
        for (const ht of S.resources) {
          const wt = ht && ht[0];
          wt && (wt in w || ($ += 1, w[wt] = c.push({
            id: $,
            level: yt,
            name: wt,
            weight: 1,
            type: "resource",
            parent: -1,
            suboperindex: 0,
            numsuboperations: 0,
            halfW: 34,
            halfH: 14,
            y: 900 + $,
            charge: -200
          }) - 1), h.push({ source: c[vt], target: c[w[wt]], type: "load" }));
        }
      if (Array.isArray(S.buffers))
        for (const ht of S.buffers) {
          const wt = ht && ht[0];
          if (!wt) continue;
          const Yt = ht[1] > 0, le = ht[2] === "infinite", Bt = Yt ? yt - 0.5 : yt + 0.5;
          if (Bt < s && (s = Bt), Bt > C && (C = Bt), wt in m) {
            const Zt = c[m[wt]];
            Zt.level < Bt && (Zt.level = Bt), le && (Zt.infinite = !0), Yt ? h.push({ source: c[vt], target: c[m[wt]], type: "flow" }) : h.push({ source: c[m[wt]], target: c[vt], type: "flow" });
          } else
            $ += 1, m[wt] = c.push({
              id: $,
              level: Bt,
              name: wt,
              weight: 1,
              type: "buffer",
              infinite: le,
              parent: -1,
              suboperindex: 0,
              numsuboperations: 0,
              halfW: 30,
              halfH: 10,
              y: 1050,
              charge: -200
            }) - 1, Yt ? h.push({ source: c[vt], target: c[m[wt]], type: "flow" }) : h.push({ source: c[m[wt]], target: c[vt], type: "flow" });
        }
    }
    if (!c.length) return;
    let M = !0, j = 50;
    for (; M && j-- > 0; ) {
      M = !1;
      for (const S of h) {
        if (S.type !== "flow" && S.type !== "depends") continue;
        const ut = S.source, yt = S.target;
        if (S.type === "depends" && ut.parent >= 0 && ut.parent === yt.parent) continue;
        let Et = ut.level;
        ut.parent >= 0 && c[ut.parent] && (Et = Math.max(Et, c[ut.parent].level));
        let Ct = yt.level;
        if (yt.parent >= 0 && c[yt.parent] && (Ct = Math.max(Ct, c[yt.parent].level)), Et > Ct) continue;
        const Xt = ut.type === "buffer" || yt.type === "buffer" ? 0.5 : 1, vt = Ct + Xt;
        let ht = ut;
        ut.parent >= 0 && c[ut.parent] && (ht = c[ut.parent]), ht.level < vt && (ht.level = vt, vt > C && (C = vt), M = !0);
      }
    }
    const Q = {};
    for (const S of c) Q[S.level] = !0;
    const lt = Object.keys(Q).map(parseFloat).sort((S, ut) => S - ut), ft = {};
    for (let S = 0; S < lt.length; S++) ft[lt[S]] = S * 0.5;
    for (const S of c) S.level = ft[S.level];
    const Mt = {};
    for (const S in f) {
      const ut = parseFloat(S);
      ft[ut] !== void 0 && (Mt[ft[ut]] = !0);
    }
    f = Mt, s = lt.length > 0 ? 0 : s, C = lt.length > 0 ? (lt.length - 1) * 0.5 : C, a.innerHTML = "";
    const bt = a.clientWidth || 800, ie = 2e3;
    Z = bt / (C - s + 1), Z < 500 && (Z = 500);
    for (const S of c) S.x = Z * (0.5 + C - S.level);
    ot = u.layout.force().charge((S) => S.charge || -200).linkDistance(70).size([bt, ie]).nodes(c).links(h).start(), N = u.select(a).append("svg").attr("width", bt).attr("height", ie), Y = N.append("g");
    const Fe = N.append("defs"), se = (S, ut) => {
      Fe.append("marker").attr("id", S).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", ut);
    };
    se("path-arrow", "#475569"), se("path-arrow-load", "#94a3b8"), R = Y.selectAll("path.graphlink").data(h).enter().append("path").attr("class", (S) => "graphlink " + S.type).attr("fill", "none").attr(
      "stroke",
      (S) => S.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
    ).attr("stroke-width", (S) => S.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (S) => S.type === "load" ? "5,4" : null).attr(
      "marker-end",
      (S) => S.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
    ), G = Y.selectAll("g.path-node").data(c).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(S) {
      u.event && u.event.defaultPrevented || (window.location.href = `${t}/detail/input/${q(S)}/${window.admin_escape(S.name)}/`);
    }).on("mouseenter", function(S) {
      const ut = J();
      ut && ut.showTooltip && ut.showTooltip(S.tooltip || S.name);
    }).on("mouseleave", () => {
      const S = J();
      S && S.hideTooltip();
    }).on("mousemove", () => {
      const S = J();
      S && S.moveTooltip();
    }).call(ot.drag), G.filter((S) => S.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (S) => v(S.type)), G.filter((S) => S.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (S) => v(S.type)), G.filter((S) => S.type !== "resource" && S.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (S) => v(S.type)), G.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text((S) => S.name && S.name.length > 16 ? S.name.slice(0, 15) + "…" : S.name), ot.on("tick", k), g(), U = u.behavior.zoom().scaleExtent([0.2, 4]).on(
      "zoom",
      () => Y.attr(
        "transform",
        `translate(${u.event.translate}) scale(${u.event.scale})`
      )
    ), N.call(U).on("dblclick.zoom", null), I(), a.scrollTop = 900;
  }
  function g(n) {
    V();
    const u = [];
    for (const l in f) u.push(parseFloat(l));
    u.sort((l, $) => l - $);
    const a = [];
    for (let l = 0; l < u.length; l++)
      a.push({
        level: u[l],
        x: Z * (0.5 + C - u[l]),
        y: 900,
        show_upstream: l < u.length - 1,
        show_downstream: l > 0
      });
    B = N.append("svg:g").selectAll("g.level-control").data(a).enter().append("svg:g").attr("class", "level-control").attr("transform", (l) => "translate(" + l.x + " " + l.y + ")"), B.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (l) => l.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (l) => H(l, "upstream")), B.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-vertical").attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (l) => l.show_upstream ? null : "none").on("click", (l) => H(l, "upstream")), B.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (l) => l.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (l) => H(l, "downstream")), B.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-vertical").attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (l) => l.show_downstream ? null : "none").on("click", (l) => H(l, "downstream")), D();
  }
  return {
    id: "path",
    globals: { reslistfmt: _ },
    init() {
    },
    mount(n, u) {
      if (n && (x = n), u)
        try {
          A(u);
        } catch (a) {
          console.error("Failed to draw the supply path graph", a);
        }
    },
    update(n) {
      if (n)
        try {
          A(n);
        } catch (u) {
          console.error("Failed to draw the supply path graph", u);
        }
    },
    afterLoad(n, u = null) {
      u && (x = u);
      try {
        A(n);
      } catch (a) {
        console.error("Failed to draw the supply path graph", a);
      }
    },
    destroy(n = null) {
      if (ot && ot.stop(), N)
        try {
          N.remove();
        } catch {
        }
      try {
        Pt(n || x);
      } catch {
      }
      G = null, R = null, B = null, N = null, Y = null, (!n || n === x) && (x = null);
    }
  };
}
const Ce = {
  pegging: (t) => Ue(t),
  path: (t) => Qe(t)
};
function We(t) {
  return !!t && Object.prototype.hasOwnProperty.call(Ce, t);
}
function Ve(t, e) {
  const i = Ce[t];
  return i ? i(e) : null;
}
function He(t, e, i) {
  let c;
  if (i.entity === "material") c = "input/buffer";
  else if (i.entity === "capacity") c = "input/resource";
  else if (i.entity === "forecast") {
    const h = i.owner.substring(0, i.owner.lastIndexOf(" - "));
    return t + '<a href="' + window.url_prefix + "/detail/forecast/forecast/" + window.admin_escape(h) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
  } else i.entity === "demand" ? c = "input/demand" : c = "input/operation";
  return window.jQuery.jgrid.htmlEncode(t) + '<a href="' + window.url_prefix + "/detail/" + c + "/" + window.admin_escape(t) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
}
function Ke(t, e, i) {
  const c = window.gettext ? window.gettext("days") : "days";
  let h = 0, r = 0, w, m = [], f = [];
  if (t === void 0 || t === "" || t === null) return "";
  if (typeof t == "number")
    r = t, w = Math.sign(r);
  else
    switch (w = t.indexOf("-") > -1 ? -1 : 1, m = t.replace(/ +/g, " ").split(" "), m.length === 1 ? (f = t.split(":"), h = 0) : (f = m[1].split(":"), h = m[0] !== "" ? parseFloat(m[0]) : 0), f.length) {
      case 0:
        r = Math.abs(h) * 86400;
        break;
      case 1:
        r = Math.abs(h) * 86400 + (f[0] !== "" ? Math.abs(parseFloat(f[0])) : 0);
        break;
      case 2:
        r = Math.abs(h) * 86400 + (f[0] !== "" ? Math.abs(parseFloat(f[0])) : 0) * 60 + (f[1] !== "" ? parseFloat(f[1]) : 0);
        break;
      default:
        r = Math.abs(h) * 86400 + (f[0] !== "" ? Math.abs(parseFloat(f[0])) : 0) * 3600 + (f[1] !== "" ? parseFloat(f[1]) : 0) * 60 + (f[2] !== "" ? parseFloat(f[2]) : 0);
    }
  r = Math.abs(r), h = w < 0 ? Math.floor(r / 86400) : Math.ceil(r / 86400);
  let s = "";
  const C = w * h;
  return C <= 0 ? s = '<div class="invStatus" style="background-color: #008000">' : C > 7 ? s = '<div class="invStatus" style="background-color: #f00">' : s = '<div class="invStatus" style="background-color: rgb(255,' + Math.round((1 - C / 7) * 255) + ',0)">', s + (w * h).toString() + " " + c + "</div>";
}
function Je(t, e, i) {
  const c = parseFloat(i.plannedquantity);
  return (isNaN(c) || parseFloat(i.quantity) - c > 0) && i.status !== "closed" && i.status !== "canceled" ? '<div class="invStatus" style="background-color: #f00">' + window.grid.formatNumber(t) + "</div>" : window.grid.formatNumber(t);
}
function Xe(t, e, i) {
  const c = parseFloat(i.delay);
  return isNaN(c) || i.status === "closed" || i.status === "canceled" ? "" : c <= 0 ? 'style="background-color: #008000"' : c > 7 ? 'style="background-color: #f00"' : 'style="background-color: rgb(255,' + Math.round((1 - c / 7) * 255) + ',0)"';
}
function Ye(t, e, i) {
  if (t === void 0 || t === "") return "";
  if (e.colModel.popup) return t;
  let c = "";
  const h = t.length;
  for (let r = 0; r < h; r++)
    c !== "" && (c += "&nbsp;&nbsp;"), c += '<span><span class="listdetailkey">' + window.jQuery.jgrid.htmlEncode(t[r][1]) + '</span><a href="' + window.url_prefix + "/detail/auth/group/" + t[r][0] + '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="auth/group"></span></a></span>&nbsp;';
  return c;
}
function Ze(t, e, i) {
  return t ? '<a class="text-decoration-underline" href="/uploads/' + t + '" target="_blank">.' + t.split(".").pop().toLowerCase() + '&nbsp;<i class="fa fa-paperclip"></i></a>' : "";
}
function me(t, e, i) {
  const c = i.app + "/" + i.model;
  return t + '<a href="' + window.url_prefix + "/detail/" + c + "/" + window.admin_escape(t) + '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="' + c + '"></span></a>';
}
function zt(t) {
  return window.gettext ? window.gettext(t) : t;
}
function tn(t, e, i) {
  const c = "<button class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%' onclick='cancelTask(" + i.id + ")'>" + zt("Cancel") + "</button>";
  return t === "Failed" ? "<span class='bg-danger' style='display:block; margin:-5px; line-height:32px'>" + zt("failed") + "</span>" : t === "Waiting" ? zt("waiting") + "&nbsp;&nbsp;" + c : t === "Done" ? zt("done") : t === "Canceled" ? zt("canceled") : i.cancelable === "True" || i.cancelable === !0 ? t + "&nbsp;&nbsp;" + c : t;
}
function en(t) {
  window.jQuery.ajax({
    url: t,
    type: "POST",
    error: window.ajaxerror || function() {
    }
  });
}
function nn(t, e, i) {
  if (typeof t > "u" || t === null) return "";
  const c = i.id, h = "class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%'";
  return i.name === "backup" ? "<a " + h + ' href="' + window.url_prefix + "/execute/logdownload/" + c + '/">' + zt("download") + "</a>&nbsp;<a " + h + ` onclick="deletebutton('` + window.url_prefix + "/execute/logdelete/" + c + `/')">` + zt("Delete") + "</a>" : "<a " + h + ' href="' + window.url_prefix + "/execute/logfrepple/" + c + '/">' + zt("view") + "</a>";
}
function on(t) {
  const e = window.interpolate ? window.interpolate(zt("You are about to cancel task %s"), [t]) : zt("You are about to cancel task") + " " + t;
  window.confirm(e) && window.jQuery.ajax({
    url: window.url_prefix + "/execute/cancel/" + t + "/",
    type: "POST",
    success: () => window.jQuery("#grid").trigger("reloadGrid", [{ current: !0 }]),
    error: (i) => {
      i.status === 401 ? window.location.reload() : window.alert(i.responseText);
    }
  });
}
function rn(t, e, i) {
  return '<a href="' + window.url_prefix + "/reportmanager/" + i.id + '/">' + t + '<span class="ps-2 fa fa-caret-right"></span></a><br>';
}
const Oe = {
  problem: () => ({ globals: { probfmt: He } }),
  demand: () => ({ globals: { delayfmt: Ke, plannedquantitycellattr: Je } }),
  deliveryorder: () => ({ globals: { enddatecellattr: Xe } }),
  userlist: () => ({ globals: { grouplistformatter: Ye } }),
  commentlist: () => ({ globals: { attachment: Ze, objectfmt: me } }),
  follower: () => ({ globals: { objectfmt: me } }),
  execute: () => ({ globals: { status: tn, logbutton: nn, cancelTask: on, deletebutton: en } }),
  reportlist: () => ({ globals: { reportlink: rn, dont_show_related_objects_for_deletion: !0 } })
};
function an(t) {
  return !!t && Object.prototype.hasOwnProperty.call(Oe, t);
}
function sn(t, e) {
  const i = Oe[t];
  return i ? i(e) : null;
}
const ln = { class: "row mt-3" }, dn = { class: "col" }, cn = { style: { position: "relative" } }, un = {
  key: 0,
  id: "filterform"
}, pn = { class: "input-group d-inline-flex w-auto" }, fn = ["placeholder"], mn = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, hn = ["innerHTML"], gn = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, _n = { class: "col-auto d-flex ms-auto" }, bn = { key: 0 }, yn = ["href"], wn = { class: "row" }, vn = {
  id: "save_undo",
  class: "col-auto"
}, kn = { class: "d-inline-block" }, xn = ["innerHTML"], $n = { class: "d-inline-block" }, Cn = ["innerHTML"], On = ["value"], Mn = ["name"], Fn = { class: "dropdown d-inline" }, zn = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, Tn = {
  class: "dropdown-menu",
  id: "actionsul"
}, Sn = ["name", "onClick"], Dn = {
  id: "toolicons",
  class: "col-auto ms-auto ver-align-middle"
}, An = { class: "d-inline-block" }, Rn = { class: "d-inline-block" }, Pn = { class: "d-inline-block" }, En = {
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
    const i = t, c = e, h = Vt(), r = xt(null), { d3: w, graph: m, refresh: f } = re(), s = mt(() => i.meta.report || {}), C = mt(() => i.meta.preferences || {}), Z = mt(() => s.value.variableheight !== !1), N = mt(() => i.meta.permissions || {}), Y = mt(() => i.meta.actions || []), G = mt(() => dt(i.meta.title || "")), R = mt(() => i.meta.help_url), B = mt(() => {
      const g = i.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(g).sort().map(
        (u) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${u}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${dt(K("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    let ot = null, U = null, b = null;
    const d = xt(null), z = mt(() => !!(d.value && d.value.zoom));
    function x() {
      const g = i.search && i.search.length > 0;
      return i.origin + (g ? i.search + "&format=json" : "?format=json");
    }
    function V() {
      const g = i.meta.colmodel || "";
      return g.trim() ? new Function("return [" + g + "];")() : [];
    }
    function J() {
      window.reportkey = i.meta.reportkey, $e(i.meta), window.initialfilter = i.meta.filters || void 0, window.default_sort = i.meta.default_sort || "", window.currency = "", window.actions = {};
      for (const g of Y.value)
        try {
          window.actions[g.name] = new Function(g.function);
        } catch (n) {
          console.error("Invalid action function for", g.name, n);
        }
      if (i.meta.report_startdate && i.meta.report_enddate) {
        const g = (n) => new Date(String(n).replace(" ", "T"));
        window.horizonstart = g(i.meta.report_startdate), window.horizonend = g(i.meta.report_enddate), window.viewstart = new Date(window.horizonstart.getTime()), window.viewend = new Date(window.horizonend.getTime());
      }
      if (s.value.isTreeView && We(i.meta.report_type) && (d.value = Ve(i.meta.report_type, {
        prefix: h.prefix,
        t: K,
        d3: w.value,
        graph: m.value || (typeof window < "u" ? window.graph : null)
      }), d.value && d.value.globals && Object.assign(window, d.value.globals)), an(i.meta.spa_renderer)) {
        const g = sn(i.meta.spa_renderer, {
          prefix: h.prefix,
          t: K
        });
        g && g.globals && Object.assign(window, g.globals);
      }
    }
    function o() {
      const g = window.jQuery, n = s.value.editable && N.value.haschangeperm, u = s.value.editable && s.value.multiselect && !i.meta.is_popup && N.value.hasaddperm, a = {
        url: x(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        colModel: V(),
        rowNum: i.meta.pagesize,
        rowList: [
          `${i.meta.pagesize}:${i.meta.pagesize}`,
          `${5 * i.meta.pagesize}:${5 * i.meta.pagesize}`,
          `${10 * i.meta.pagesize}:${10 * i.meta.pagesize}`,
          `9999999:${K("All")}`
        ],
        autoencode: !0,
        pager: s.value.isTreeView ? null : "#gridpager",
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
        sortorder: i.meta.sord,
        sortname: i.meta.sidx,
        page: i.meta.page,
        hidegrid: !1,
        resizeStop: () => {
          s.value.isTreeView && window.gantt && window.gantt.redraw && window.gantt.redraw(), window.grid.saveColumnConfiguration();
        },
        scrollRows: !0,
        onSortCol: () => window.grid.saveColumnConfiguration(),
        onPaging: ($) => window.grid.saveColumnConfiguration($),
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
          const $ = document.querySelectorAll('#grid [data-bs-toggle="tooltip"]');
          window.gridTooltipList = [...$].map(
            (P) => new window.bootstrap.Tooltip(P, {
              container: "body",
              trigger: "hover",
              delay: P.hasAttribute("data-bs-delay") ? JSON.parse(P.getAttribute("data-bs-delay")) : { show: 500, hide: 1e3 }
            })
          );
        },
        loadError: function($) {
          if ($.status === 401) {
            window.location.reload();
            return;
          }
          $.status === 200 ? (g("#curerror").html(K("Warning: no data found")), g("#grid").clearGridData()) : g("#curerror").html(K("Error") + ":&nbsp;" + $.status + "&nbsp;" + $.statusText);
        },
        loadComplete: function($) {
          i.meta.message_when_empty && (g("#grid_empty_message").remove(), $.records === 0 && g(this).getGridParam("postData").filters === void 0 && g(this).parent().append(
            `<div id="grid_empty_message" style="text-align:center; margin-top:5em">${i.meta.message_when_empty}</div>`
          )), g("#curerror").html(""), d.value && d.value.afterLoad && d.value.afterLoad($, r.value), window.upload.restoreSelection();
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: ($) => {
              const P = $.item[$.cmName];
              return P == null || P === "";
            }
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: ($) => {
              const P = $.item[$.cmName];
              return P == null || P === "";
            }
          },
          isnull: {
            operand: "is null",
            text: "is null",
            filter: ($) => {
              const P = $.item[$.cmName];
              return P == null || P === "";
            }
          }
        },
        height: s.value.height && (!Z.value || !C.value.details || C.value.details === "bottom") ? C.value.height ? Math.max(150, C.value.height) : s.value.height : Math.max(150, g(window).height() - g("#grid").offset().top - (s.value.heightmargin || 85))
      };
      i.meta.is_popup ? a.onSelectRow = window.grid.setSelectedRow : n ? (a.cellEdit = !0, a.cellsubmit = "clientArray", a.editurl = i.origin, a.afterEditCell = window.grid.afterEditCell, a.beforeSaveCell = window.upload.select) : (a.onSelectRow = null, a.singleSelectClickMode = "toggle", a.multiselect = !1), u && (a.multiselect = !0, a.multiboxonly = !1, a.noCellSelection = !0, a.onSelectRow = function() {
        const $ = g(this).jqGrid("getGridParam", "selarrrow").slice();
        window.grid.markSelectedRow($.length), c("row-selected", $);
      }, a.onSelectAll = function($, P) {
        c("row-selected", P ? $ || [] : []);
      }, a.formatCell = function($, P, M, j, Q) {
        return window.editrow = j, window.editcol = Q, M;
      }, a.beforeSelectRow = p), i.meta.filters && (a.postData = { filters: JSON.stringify(i.meta.filters) }), s.value.isTreeView && Object.assign(a, {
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
      }), g("#grid").jqGrid(a), s.value.frozenColumns > 0 && g("#grid").jqGrid("setFrozenColumns"), s.value.multiselect && !i.meta.is_popup && g("#cb_grid.cbox").click(window.grid.markAllRows), n && g("th").bindFirst("click", window.upload.validateSort);
      const l = g("#curfilter");
      window.grid.getFilterGroup(g("#grid"), window.initialfilter, !0, l), s.value.height && (!Z.value || !C.value.details || C.value.details !== "bottom") && g("#grid").gridResize({
        handles: "s",
        minHeight: s.value.height,
        resize: () => {
          clearTimeout(ot), ot = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
        }
      });
    }
    function p(g, n) {
      const u = window.jQuery(this), a = this.rows, l = u.jqGrid("getGridParam", "selrow");
      if (!n.shiftKey && !n.ctrlKey && !n.target.matches('[type="checkbox"]') && u.jqGrid("resetSelection"), !n.shiftKey || !l) return !0;
      const $ = a.namedItem(l), P = a.namedItem(g), M = u.jqGrid("getGridParam", "selarrrow"), j = $.rowIndex, Q = P.rowIndex;
      for (let lt = Math.min(j, Q); lt <= Math.max(j, Q); lt++)
        lt !== P.rowIndex ? window.jQuery.inArray(a[lt].id, M) < 0 && u.jqGrid("setSelection", a[lt].id, !1) : window.jQuery.inArray(a[lt].id, M) >= 0 && u.jqGrid("setSelection", a[lt].id, !1);
      return !0;
    }
    function v() {
      window.upload.save(i.saveCallback || void 0);
    }
    function _() {
      window.upload.undo();
    }
    function q(g) {
      window.jQuery("#actions").val(g), window.jQuery("#actions1 span").text(g), window.grid.runAction(g);
    }
    function L() {
      window.grid.showCopy();
    }
    function et() {
      window.grid.showUpdate(i.origin);
    }
    function X() {
      window.grid.showDelete(i.origin);
    }
    function it() {
      window.grid.showBucket();
    }
    function nt() {
      window.grid.showExport(!0, i.meta.scenario_permissions);
    }
    function st() {
      window.grid.showCustomize(!1);
    }
    function at() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(0.5);
    }
    function y() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(2);
    }
    function I() {
      window.import_show("", void 0, !0);
    }
    function W() {
      window.grid.resetFilter();
    }
    function H() {
      window.grid.showFilter();
    }
    function E(g) {
      window.grid.showFieldList(g.target);
    }
    function k(g) {
      window.grid.keyDownSearch(g);
    }
    function T() {
      const g = i.meta.model;
      g && (window.location.href = `${h.prefix}/data/${g.app_label}/${g.model_name}/add/`);
    }
    function D() {
      const g = window.jQuery, n = document.getElementById("content-main");
      n && (U = new ResizeObserver(() => {
        g("#grid").setGridWidth(g("#content-main").width());
      }), U.observe(n), b = () => {
        let u = g(window).height() - g("#grid").offset().top - 63;
        u < 150 && (u = 150), g("#grid").setGridWidth(g("#content-main").width()), s.value.height || g("#grid").setGridHeight(u);
      }, g(window).bind("resize", b));
    }
    function A() {
      if (!N.value.hasaddperm || typeof window.isDragnDropUploadCapable == "function" && !window.isDragnDropUploadCapable()) return;
      const g = window.jQuery;
      g("#content-main").on("dragover", function(n) {
        if (n.originalEvent.dataTransfer.types)
          for (const u of n.originalEvent.dataTransfer.types)
            u === "Files" && (g("#content-main").addClass("dropfile"), n.stopPropagation(), n.preventDefault());
      }).on("dragleave", function(n) {
        g("#content-main").removeClass("dropfile"), n.stopPropagation(), n.preventDefault();
      }).on("drop", function(n) {
        n.originalEvent.dataTransfer.files.length > 0 && (window.import_show("", void 0, !0, void 0, n.originalEvent.dataTransfer.files), n.preventDefault());
      });
    }
    return Wt(async () => {
      if (await te(), f(), J(), o(), d.value && d.value.init && d.value.init(), d.value && typeof d.value.mount == "function" && r.value)
        try {
          d.value.mount(r.value, null);
        } catch {
        }
      D(), A(), c("grid-ready");
    }), ee(() => {
      var n, u;
      const g = window.jQuery;
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const a of window.gridTooltipList)
          a && typeof a.dispose == "function" && a.dispose();
        window.gridTooltipList = [];
      }
      try {
        (u = (n = d.value) == null ? void 0 : n.destroy) == null || u.call(n, r.value);
      } catch {
      }
      d.value = null, U && (U.disconnect(), U = null), b && (g(window).unbind("resize", b), b = null);
      try {
        g("#grid").data("jqGrid") && g("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (g, n) => {
      const u = _e("tooltip");
      return tt(), rt("div", {
        ref_key: "rootEl",
        ref: r
      }, [
        F("div", ln, [
          F("div", dn, [
            F("h1", cn, [
              _t(pt(G.value), 1),
              F("small", null, [
                n[3] || (n[3] = _t("  ", -1)),
                s.value.filterable ? (tt(), rt("span", un, [
                  n[1] || (n[1] = F("span", { id: "curfilter" }, null, -1)),
                  n[2] || (n[2] = _t("   ", -1)),
                  F("div", pn, [
                    F("input", {
                      id: "addsearch",
                      class: "form-control ps-2 pe-2",
                      placeholder: O(K)("Filter"),
                      role: "searchbox",
                      type: "text",
                      size: "15",
                      onInput: E,
                      onKeydown: k
                    }, null, 40, fn),
                    ct((tt(), rt("button", {
                      class: "input-group-text",
                      type: "button",
                      "data-bs-placement": "top",
                      "data-bs-offset": "0,5",
                      onClick: H
                    }, [...n[0] || (n[0] = [
                      F("i", { class: "fa fa-filter" }, null, -1)
                    ])])), [
                      [u, O(K)("Filter editor")]
                    ]),
                    ct((tt(), rt("span", mn, [
                      F("span", { innerHTML: B.value }, null, 8, hn)
                    ])), [
                      [u, O(dt)(O(K)("Bookmark your favorite report configurations"))]
                    ])
                  ]),
                  ct((tt(), rt("div", gn, [
                    F("div", null, [
                      F("i", {
                        id: "resetfilter",
                        onClick: W,
                        class: "fa fa-times fs-6"
                      })
                    ])
                  ])), [
                    [u, O(dt)(O(K)("clear filters"))]
                  ])
                ])) : gt("", !0),
                n[4] || (n[4] = _t("   ", -1)),
                n[5] || (n[5] = F("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          F("div", _n, [
            R.value ? (tt(), rt("h1", bn, [
              ct((tt(), rt("a", {
                class: "ms-1",
                href: "/static/doc/" + R.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...n[6] || (n[6] = [
                F("span", { class: "fa fa-question" }, null, -1)
              ])], 8, yn)), [
                [u, O(dt)(O(K)("help"))]
              ])
            ])) : gt("", !0)
          ])
        ]),
        F("div", wn, [
          F("div", vn, [
            !s.value.is_popup && s.value.editable && N.value.haschangeperm ? (tt(), rt(St, { key: 0 }, [
              ct((tt(), rt("span", kn, [
                F("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: v,
                  innerHTML: O(dt)(O(K)("Save"))
                }, null, 8, xn)
              ])), [
                [u, O(dt)(O(K)("save changes"))]
              ]),
              ct((tt(), rt("span", $n, [
                F("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: _,
                  innerHTML: O(dt)(O(K)("Undo"))
                }, null, 8, Cn)
              ])), [
                [u, O(dt)(O(K)("undo changes"))]
              ]),
              Y.value.length ? (tt(), rt(St, { key: 0 }, [
                Y.value.length === 1 ? (tt(), rt(St, { key: 0 }, [
                  F("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: Y.value[0].name
                  }, null, 8, On),
                  F("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "actions1",
                    name: Y.value[0].name
                  }, pt(O(dt)(Y.value[0].label)), 9, Mn)
                ], 64)) : (tt(), rt(St, { key: 1 }, [
                  n[7] || (n[7] = F("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  F("div", Fn, [
                    F("button", zn, [
                      F("span", null, pt(O(dt)(O(K)("select action"))), 1)
                    ]),
                    F("ul", Tn, [
                      (tt(!0), rt(St, null, be(Y.value, (a) => (tt(), rt("li", {
                        key: a.name
                      }, [
                        F("a", {
                          class: "dropdown-item",
                          name: a.name,
                          onClick: Gt((l) => q(a.name), ["prevent"])
                        }, pt(O(dt)(a.label)), 9, Sn)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : gt("", !0)
            ], 64)) : gt("", !0)
          ]),
          F("div", Dn, [
            N.value.hasaddperm ? ct((tt(), rt("button", {
              key: 0,
              class: "btn btn-sm btn-primary",
              onClick: T,
              "data-bs-placement": "top"
            }, [...n[8] || (n[8] = [
              F("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [u, O(K)("Create new object")]
            ]) : gt("", !0),
            ct((tt(), rt("span", An, [
              N.value.hasaddperm && !s.value.is_popup && s.value.canDuplicate ? (tt(), rt("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                disabled: "",
                id: "copy_selected",
                onClick: L,
                "data-bs-placement": "top"
              }, [...n[9] || (n[9] = [
                F("span", { class: "fa fa-copy" }, null, -1)
              ])])) : gt("", !0)
            ])), [
              [u, O(dt)(O(K)("Copy selected objects"))]
            ]),
            ct((tt(), rt("span", Rn, [
              N.value.haschangeperm && !s.value.is_popup ? (tt(), rt("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                id: "edit_selected",
                disabled: "",
                onClick: et,
                "data-bs-placement": "top"
              }, [...n[10] || (n[10] = [
                F("span", { class: "fa fa-edit" }, null, -1)
              ])])) : gt("", !0)
            ])), [
              [u, O(K)("Update objects")]
            ]),
            ct((tt(), rt("span", Pn, [
              N.value.hasdeleteperm && !s.value.is_popup ? (tt(), rt("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                id: "delete_selected",
                disabled: "",
                "data-bs-placement": "top",
                onClick: X
              }, [...n[11] || (n[11] = [
                F("span", { class: "fa fa-minus" }, null, -1)
              ])])) : gt("", !0)
            ])), [
              [u, O(dt)(O(K)("Delete selected objects"))]
            ]),
            s.value.hasTimeBuckets ? ct((tt(), rt("button", {
              key: 1,
              class: "btn btn-sm btn-primary",
              onClick: it,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...n[12] || (n[12] = [
              F("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [u, O(dt)(O(K)("set time horizon"))]
            ]) : gt("", !0),
            N.value.hasaddperm ? ct((tt(), rt("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: I
            }, [...n[13] || (n[13] = [
              F("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [u, O(dt)(O(K)("Import CSV or Excel file"))]
            ]) : gt("", !0),
            ct((tt(), rt("button", {
              class: "btn btn-sm btn-primary",
              onClick: nt,
              "data-bs-placement": "top"
            }, [...n[14] || (n[14] = [
              F("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [u, O(dt)(O(K)("export as CSV or Excel file"))]
            ]),
            ct((tt(), rt("button", {
              id: "customize",
              class: "btn btn-sm btn-primary",
              onClick: st,
              "data-bs-placement": "top"
            }, [...n[15] || (n[15] = [
              F("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [u, O(dt)(O(K)("customize"))]
            ]),
            z.value ? (tt(), rt(St, { key: 3 }, [
              ct((tt(), rt("button", {
                id: "zoomin",
                class: "btn btn-sm btn-primary",
                onClick: at,
                "data-bs-placement": "top"
              }, [...n[16] || (n[16] = [
                F("span", { class: "fa fa-search-plus" }, null, -1)
              ])])), [
                [u, O(dt)(O(K)("zoom in"))]
              ]),
              ct((tt(), rt("button", {
                id: "zoomout",
                class: "btn btn-sm btn-primary",
                onClick: y,
                "data-bs-placement": "top"
              }, [...n[17] || (n[17] = [
                F("span", { class: "fa fa-search-minus" }, null, -1)
              ])])), [
                [u, O(dt)(O(K)("zoom out"))]
              ])
            ], 64)) : gt("", !0)
          ])
        ]),
        ye(g.$slots, "before-table"),
        n[18] || (n[18] = we('<div class="row" id="main-row" style="text-align:center;"><div id="content-main" class="col" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped" style="background-color:white;"></table><div id="gridpager"></div></div><span id="resize-handle" class="fa fa-bars handle" style="display:none;"></span></div>', 1))
      ], 512);
    };
  }
}, kt = {
  inventory: "var(--frepple-color-inventory, #8BBA00)",
  safetystock: "var(--frepple-color-safetystock, #FF0000)",
  consumed: "var(--frepple-color-consumed, #F6BD0F)",
  consumedConfirmed: "var(--frepple-color-consumed-confirmed, #7B5E08)",
  produced: "var(--frepple-color-produced, #2B95EC)",
  producedConfirmed: "var(--frepple-color-produced-confirmed, #113C5E)",
  backlog: "var(--frepple-color-backlog, #000000)"
};
function Bn({ prefix: t = "", t: e = (h) => h, d3: i = null, graph: c = null } = {}) {
  const h = {}, r = {};
  let w = [], m = null, f = [], s = [];
  function C(o, p, v) {
    f = o || [], s = p || [], w = v || [];
    for (const _ in h) delete h[_];
    for (const _ in r) delete r[_];
    for (let _ = 0; _ < f.length; _++)
      h[_] = f[_].key, r[f[_].key] = _;
  }
  const Z = (o) => window.grid.formatNumber(o), N = (o) => window.admin_escape(o);
  function Y(o, p, v) {
    return `${t}/data/input/operationplanmaterial/buffer/${N(o.buffer)}/?flowdate__gte=${p.colModel.startdate}&flowdate__lt=${p.colModel.enddate}` + (v ? `&${v}` : "") + "&noautofilter";
  }
  function G(o) {
    return o.batch === void 0 || o.batch === "" ? "" : "&batch=" + N(o.batch);
  }
  const R = {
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
  function B(o, p, v) {
    if (o === "consumedSO" || o === "consumedFcst") {
      const _ = o === "consumedSO";
      return `${t}/data/input/deliveryorder/consumed/${N(p.item)}/${N(p.location)}/${v.colModel.startdate}/${v.colModel.enddate}/?noautofilter${G(p)}&orders=${_ ? "True" : "False"}`;
    }
    if (o.startsWith("work_in_progress_mo")) {
      let _ = "";
      return o === "work_in_progress_mo_confirmed" ? _ = "&operationplan__status__in=confirmed,approved,completed&noautofilter" : o === "work_in_progress_mo_proposed" && (_ = "&operationplan__status=proposed&noautofilter"), `${t}/data/input/manufacturingorder/operationplanmaterial/${N(p.item)}/${N(p.location)}/${v.colModel.enddate}/?noautofilter${G(p)}${_}`;
    }
    if (o.startsWith("on_order_po") || o === "proposed_ordering") {
      if (o === "proposed_ordering")
        return `${t}/data/input/purchaseorder/?noautofilter&item=${N(p.item)}&location=${N(p.location)}&startdate__lt=${v.colModel.enddate}&startdate__gte=${v.colModel.startdate}&status=proposed${G(p)}`;
      let _ = "";
      return o === "on_order_po_confirmed" ? _ = "&operationplan__status__in=confirmed,approved,completed" : o === "on_order_po_proposed" && (_ = "&operationplan__status=proposed"), `${t}/data/input/purchaseorder/operationplanmaterial/${N(p.item)}/${N(p.location)}/${v.colModel.enddate}/?noautofilter${G(p)}${_}`;
    }
    if (o.startsWith("in_transit_do")) {
      let _ = "";
      return o === "in_transit_do_confirmed" ? _ = "&operationplan__status__in=confirmed,approved,completed" : o === "in_transit_do_proposed" && (_ = "&operationplan__status=proposed"), `${t}/data/input/distributionorder/operationplanmaterial/${N(p.item)}/${N(p.location)}/${v.colModel.enddate}/?noautofilter${G(p)}${_}`;
    }
    if (o === "open_orders" || o === "total_demand") {
      const _ = o === "open_orders" ? "due__" : "demand__due__", q = v.colModel.startdate;
      return `${t}/data/input/demand/?noautofilter&item=${N(p.item)}&location=${N(p.location)}&${_}gte=${q}&${_}${v.colModel.enddate ? "lt" : "lte"}=${v.colModel.enddate}${G(p)}`;
    }
    if (o === "net_forecast")
      return `${t}/forecast/?noautofilter&item=${N(p.item)}&location=${N(p.location)}`;
    if (o === "order_backlog" || o === "forecast_backlog" || o === "total_backlog") {
      const _ = o === "forecast_backlog" ? "orders=False&" : "";
      return `${t}/data/input/deliveryorder/?noautofilter&item=${N(p.item)}&location=${N(p.location)}&${_}duedate__lt=${v.colModel.enddate}&enddate__gte=${v.colModel.enddate}${G(p)}`;
    }
    return R[o] ? Y(p, v, R[o]) : null;
  }
  function ot(o, p, v) {
    const _ = o[r.startoh], q = o[r.safetystock];
    let L;
    _ < 0 && !p.colModel.history ? L = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">' : _ >= q || q === 0 || p.colModel.history ? L = "<div>" : L = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' + Math.round(_ / q * 165) + ",0,0.2) 40%, rgba(255," + Math.round(_ / q * 165) + ',0,0.2) 60%, white 100%)">';
    for (const et in s) {
      const X = h[s[et]];
      switch (X) {
        case "startohdoc":
          p.colModel.history || (L += o[s[et]]), L += "<br>";
          break;
        case "startoh":
          o[s[et]] !== null && (_ < 0 || !(_ >= q || q === 0) ? L += '<span style="color: red; font-weight: bold">' + Z(o[s[et]]) + "</span>" : L += Z(o[s[et]])), L += "<br>";
          break;
        case "safetystock":
          o[s[et]] !== null && (L += Z(o[s[et]])), L += "<br>";
          break;
        case "color":
          p.colModel.history ? L += "<br>" : o[r.color] !== 0 ? L += Z(
            v.is_ip_buffer === "True" ? o[r.color] : Math.abs(o[r.color])
          ) + (v.is_ip_buffer === "True" ? " %" : " days " + (o[r.color] < 0 ? "early" : "late")) + "<br>" : L += "0" + (v.is_ip_buffer === "True" ? " %" : "") + "<br>";
          break;
        default: {
          const it = f[s[et]];
          if (p.colModel.history) {
            L += "<br>";
            break;
          }
          if (it && it.hidden) {
            L += "<br>";
            break;
          }
          const nt = o[r[X]];
          if (nt !== 0 && nt !== null && nt !== void 0) {
            const st = B(X, v, p);
            L += Z(nt) + (st ? U(st) : "") + "<br>";
          } else L += "0<br>";
        }
      }
    }
    return L += "</div>", L;
  }
  function U(o) {
    return `&nbsp;<a href="${o}"><span class='context cross fa fa-caret-right'></span></a>`;
  }
  function b(o, p = null) {
    p && (m = p);
    const v = p || m, _ = Tt(i);
    if (!_) return;
    const q = Rt(c);
    window.jQuery("#curerror").html("");
    const L = Nt(v), et = !!L, X = et ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, it = et ? L : null, nt = et ? Ut(L, "#graph", "#graph") : { width: Lt(v, "#grid_graph"), height: 80 }, st = Math.max(nt.width - X.left - X.right, 0), at = nt.height - X.top - X.bottom, y = /* @__PURE__ */ new Set();
    for (const D of s) y.add(f[D].key);
    const I = [];
    let W = 0;
    for (const D in w)
      I.push(w[D].name), W = Math.max(w[D].name.length, W);
    const H = _.scale.ordinal().domain(I).rangeRoundBands([0, st], 0), E = H.rangeBand();
    !et && q && q.header && q.header(X.left, H);
    const k = _.scale.linear().rangeRound([at, 0]);
    (et ? [it] : Qt({ hostEl: v, singleEl: L, single: et })).forEach((D, A) => {
      window.jQuery(D).html("");
      const g = _.select(D).append("svg").attr("class", "graphcell").attr("width", st + X.left + X.right).attr("height", at + X.top + X.bottom).append("g").attr("transform", "translate(" + X.left + "," + X.top + ")");
      let n = 0, u = 0;
      const a = [];
      for (const M in w) {
        const j = o.rows[A][w[M].name];
        a.push({
          buffer: o.rows[A].buffer,
          bucket: M,
          startinv: j[r.startoh],
          startohdoc: j[r.startohdoc],
          safetystock: j[r.safetystock],
          consumed: j[r.consumed],
          consumed_proposed: j[r.consumed_proposed],
          consumed_confirmed: j[r.consumed_confirmed],
          consumedMO: j[r.consumedMO],
          consumedDO: j[r.consumedDO],
          consumedMO_confirmed: j[r.consumedMO_confirmed],
          consumedMO_proposed: j[r.consumedMO_proposed],
          consumedDO_confirmed: j[r.consumedDO_confirmed],
          consumedDO_proposed: j[r.consumedDO_proposed],
          consumedSO: j[r.consumedSO],
          consumedFcst: j[r.consumedFcst],
          produced: j[r.produced],
          produced_confirmed: j[r.produced_confirmed],
          produced_proposed: j[r.produced_proposed],
          producedMO: j[r.producedMO],
          producedDO: j[r.producedDO],
          producedPO: j[r.producedPO],
          producedMO_proposed: j[r.producedMO_proposed],
          producedDO_proposed: j[r.producedDO_proposed],
          producedPO_proposed: j[r.producedPO_proposed],
          producedMO_confirmed: j[r.producedMO_confirmed],
          producedDO_confirmed: j[r.producedDO_confirmed],
          producedPO_confirmed: j[r.producedPO_confirmed],
          endinv: j[r.endoh],
          total_in_progress: j[r.total_in_progress],
          work_in_progress_mo: j[r.work_in_progress_mo],
          on_order_po: j[r.on_order_po],
          in_transit_do: j[r.in_transit_do],
          total_demand: j[r.total_demand],
          total_backlog: j[r.total_backlog],
          reasons: j[r.reasons]
        });
        for (const Q of s) {
          const lt = h[Q];
          if (lt === "startoh" || lt === "safetystock" || lt === "consumed" || lt === "produced" || lt === "endoh" || lt === "total_backlog") {
            const ft = j[Q];
            ft < u && (u = ft), ft > n && (n = ft);
          }
        }
      }
      k.domain([u, n]);
      const l = k(0);
      let $;
      g.selectAll("g").data(a).enter().append("g").attr("transform", (M) => "translate(" + H(w[M.bucket].name) + ",0)").each(function(M) {
        const j = _.select(this);
        if (M.produced > 0 && y.has("produced")) {
          $ = k(M.produced);
          const Q = k(M.produced_confirmed);
          M.produced_confirmed > 0 && j.append("rect").attr("width", E / 2).attr("height", l - Q).attr("x", E / 2).attr("y", Q).style("fill", kt.producedConfirmed), M.produced_proposed > 0 && j.append("rect").attr("width", E / 2).attr("height", Q - $).attr("x", E / 2).attr("y", $).style("fill", kt.produced);
        }
        if (M.consumed > 0 && y.has("consumed")) {
          $ = k(M.consumed);
          const Q = k(M.consumed_confirmed);
          M.consumed_confirmed > 0 && j.append("rect").attr("width", E / 2).attr("height", l - Q).attr("y", Q).style("fill", kt.consumedConfirmed), M.consumed_proposed > 0 && j.append("rect").attr("width", E / 2).attr("height", Q - $).attr("y", $).style("fill", kt.consumed);
        }
        j.append("rect").attr("height", at).attr("width", E).attr(
          "fill-opacity",
          (Q) => Q.startinv >= 0 && (Q.startinv >= Q.safetystock || Q.safetystock === 0) ? 0 : 0.2
        ).attr("fill", (Q) => Q.startinv < 0 ? "url(#gradient_0)" : Q.startinv >= Q.safetystock || Q.safetystock === 0 ? null : "url(#gradient_undefined)").on("click", function(Q) {
          _.event.defaultPrevented || Q.produced === 0 && Q.consumed === 0 || (window.location = `${t}/data/input/operationplanmaterial/buffer/${N(Q.buffer)}/?noautofilter&flowdate__gte=${w[Q.bucket].startdate}&flowdate__lt=${w[Q.bucket].enddate}`, _.event.stopPropagation());
        }).on("mouseenter", function(Q) {
          const lt = z(Q, w[Q.bucket]);
          q && q.showTooltip && q.showTooltip(lt);
        }).on("mouseleave", () => q && q.hideTooltip()).on("mousemove", () => q && q.moveTooltip());
      }), d(g, a, y, "total_backlog", "total_backlog", kt.backlog, H, k, E), d(g, a, y, "safetystock", "safetystock", kt.safetystock, H, k, E), y.has("startoh") ? d(g, a, y, "startoh", "startinv", kt.inventory, H, k, E) : y.has("endoh") && d(g, a, y, "endoh", "endinv", kt.inventory, H, k, E);
      const P = _.svg.axis().scale(k).orient("left").tickFormat(_.format("s"));
      if (!et && q && q.miniAxis)
        g.append("g").attr("class", "miniaxis").call(q.miniAxis.bind(P));
      else {
        g.append("g").attr("class", "y axis").call(P), u < 0 && n > 0 && g.append("line").attr("x1", 0).attr("x2", st).attr("y1", k(0)).attr("y2", k(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
        const M = Math.ceil(w.length / st * W * 10) || 1, j = [];
        for (const bt in w) bt % M === 0 && j.push(w[bt].name);
        const Q = _.svg.axis().scale(H).tickValues(j).orient("bottom");
        g.append("g").attr("class", "x axis").attr("transform", "translate(0," + at + ")").call(Q);
        const lt = [];
        s.includes(parseInt(r.startoh)) ? lt.push([e("start inventory"), kt.inventory]) : s.includes(parseInt(r.endoh)) && lt.push([e("end inventory"), kt.inventory]), s.includes(parseInt(r.safetystock)) && lt.push([e("safety stock"), kt.safetystock]), lt.push([e("consumed"), kt.consumed]), lt.push([e("consumed confirmed"), kt.consumedConfirmed]), lt.push([e("produced"), kt.produced]), lt.push([e("produced confirmed"), kt.producedConfirmed]), s.includes(parseInt(r.total_backlog)) && lt.push([e("total backlog"), kt.backlog]);
        const ft = g.append("g");
        let Mt = 0;
        for (const bt of lt)
          ft.append("rect").attr("x", st + 82).attr("width", 18).attr("height", 18).style("fill", bt[1]).attr("transform", "translate(0," + (Mt * 20 + 10) + ")"), ft.append("text").attr("x", st + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(bt[0]).attr("transform", "translate(0," + (Mt * 20 + 10) + ")"), ++Mt;
      }
    });
  }
  function d(o, p, v, _, q, L, et, X, it) {
    if (!v.has(_)) return;
    const nt = Tt(i);
    if (!nt) return;
    const st = nt.svg.line().x((at) => et(w[at.bucket].name) + it / 2).y((at) => X(at[q]));
    o.append("svg:path").attr("class", "graphline").attr("stroke", L).attr("d", st(p));
  }
  function z(o, p) {
    const v = Z;
    if (p.history)
      return '<div style="text-align:center; font-style:italic">' + e("Archived") + " " + p.name + "</div><table><tr><td>" + e("start inventory") + '</td><td class="text-end">' + v(o.startinv) + "</td></tr><tr><td>" + e("safety stock") + '</td><td class="text-end">' + v(o.safetystock) + "</td></tr></table>";
    let _ = '<div style="text-align:center; font-weight:bold">' + p.name + "</div><table><tr><td>" + e("start inventory days of cover") + '</td><td class="text-end">' + o.startohdoc + " " + e("days") + "</td></tr><tr><td>" + e("start inventory") + '</td><td class="text-end">' + v(o.startinv);
    const q = [
      ["produced by PO confirmed", o.producedPO_confirmed, "+"],
      ["produced by PO proposed", o.producedPO_proposed, "+"],
      ["produced by MO confirmed", o.producedMO_confirmed, "+"],
      ["produced by MO proposed", o.producedMO_proposed, "+"],
      ["produced by DO confirmed", o.producedDO_confirmed, "+"],
      ["produced by DO proposed", o.producedDO_proposed, "+"],
      ["consumed by MO confirmed", o.consumedMO_confirmed, "-"],
      ["consumed by MO proposed", o.consumedMO_proposed, "-"],
      ["consumed by SO", o.consumedSO, "-"],
      ["consumed by Fcst", o.consumedFcst, "-"],
      ["consumed by DO confirmed", o.consumedDO_confirmed, "-"],
      ["consumed by DO proposed", o.consumedDO_proposed, "-"]
    ];
    for (const [L, et, X] of q)
      et && (_ += `</td></tr><tr><td>${e(L)}</td><td class="text-end">${X} ${v(et)}`);
    if (_ += "</td></tr><tr><td>" + e("end inventory") + '</td><td class="text-end">= ' + v(o.startinv + o.produced - o.consumed), o.safetystock && (_ += "</td></tr><tr><td>" + e("safety stock") + '</td><td class="text-end">' + v(o.safetystock)), o.total_in_progress && (_ += "</td></tr><tr><td>" + e("total in progress") + '</td><td class="text-end">' + v(o.total_in_progress)), o.work_in_progress_mo && (_ += "</td></tr><tr><td>" + e("work in progress MO") + '</td><td class="text-end">' + v(o.work_in_progress_mo)), o.on_order_po && (_ += "</td></tr><tr><td>" + e("on order PO") + '</td><td class="text-end">' + v(o.on_order_po)), o.in_transit_do && (_ += "</td></tr><tr><td>" + e("in transit DO") + '</td><td class="text-end">' + v(o.in_transit_do)), o.total_demand && (_ += "</td></tr><tr><td>" + e("total demand") + '</td><td class="text-end">' + v(o.total_demand)), o.total_backlog && (_ += "</td></tr><tr><td>" + e("total backlog") + '</td><td class="text-end">' + v(o.total_backlog)), _ += "</td></tr></table>", o.reasons) {
      _ += '<div style="text-align:center; font-weight:bold">' + e("constraints") + '</div><table style="white-space:nowrap">';
      for (const L of o.reasons) _ += "<tr><td>" + L[0] + "</td><td>" + L[1] + "</td></tr>";
      _ += "</table>";
    }
    return _;
  }
  function x(o, p) {
    m = o || null, p && b(p, o);
  }
  function V(o) {
    o && b(o, m);
  }
  function J(o) {
    try {
      Pt(o || m);
    } catch {
    }
    m = null;
  }
  return { init: C, crosses: ot, drawGraphs: b, mount: x, update: V, destroy: J, id_by_field: r, field_by_id: h };
}
function qn({ prefix: t = "", t: e = (r) => r, dateStyleWithHours: i = !1, d3: c = null, graph: h = null } = {}) {
  let r = [], w = [], m = {}, f = null;
  function s(U, b, d) {
    w = b || [], r = d || [], m = {};
    for (const z of w) m[z] = 0;
  }
  const C = (U) => window.grid.formatNumber(U), Z = (U) => window.admin_escape(U), N = () => i;
  function Y(U, b, d) {
    let z = "";
    for (const x in w)
      switch (w[x]) {
        case 3:
          if (U[3] != 0) {
            const J = d.type, p = typeof J < "u" && String(J).includes("bucket") ? "&operationplan__startdate__gte=" : N() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
            z += C(U[3]) + `<a href="${t}/data/input/operationplanresource/resource/${Z(d.resource)}/?noautofilter&operationplan__startdate__lt=` + b.colModel.enddate + p + b.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
          } else z += "0<br>";
          break;
        case 4:
          U[4] > 95 ? z += '<span class="highutil">' + U[4] + "%</span><br>" : z += U[4] + "%<br>";
          break;
        default:
          z += C(U[w[x]]) + "<br>";
      }
    return z;
  }
  function G(U, b = null) {
    b && (f = b);
    const d = b || f, z = Tt(c);
    if (!z) return;
    const x = Rt(h), V = window.jQuery;
    V("#curerror").html("");
    const J = Nt(d), o = !!J, p = o ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, v = o ? Ut(J, "#graph", "#graph") : { width: Lt(d, "#grid_graph"), height: 80 }, _ = Math.max(v.width - p.left - p.right, 0), q = v.height - p.top - p.bottom, L = [];
    let et = 0;
    for (const at in r)
      L.push(r[at].name), et = Math.max(r[at].name.length, et);
    const X = z.scale.ordinal().domain(L).rangeRoundBands([0, _], 0), it = X.rangeBand();
    !o && x && x.header && x.header(p.left, X);
    const nt = z.scale.linear().rangeRound([q, 0]);
    Qt({ hostEl: d, singleEl: J, single: o }).forEach((at, y) => {
      V(at).html("");
      const I = z.select(at).append("svg").attr("class", "graphcell").attr("width", _ + p.left + p.right).attr("height", q + p.top + p.bottom).append("g").attr("transform", "translate(" + p.left + "," + p.top + ")");
      let W = 0;
      const H = [], E = [];
      for (const T in r) {
        const D = U.rows[y][r[T].name];
        H.push({
          resource: U.rows[y].resource,
          type: U.rows[y].type,
          bucket: T,
          available: D[0],
          unavailable: D[1],
          setup: D[2],
          load: D[3],
          perc: D[4],
          load_confirmed: D[5]
        }), 1 in m ? (D[0] + D[1] > W && (W = D[0] + D[1]), D[1] + D[2] + D[3] > W && (W = D[1] + D[2] + D[3])) : (D[0] > W && (W = D[0]), D[2] + D[3] > W && (W = D[2] + D[3]));
      }
      if (nt.domain([0, W]), I.selectAll("g").data(H).enter().append("g").attr("transform", (T) => "translate(" + X(r[T.bucket].name) + ",0)").each(function(T) {
        const D = z.select(this);
        let A = 0, g = 0, n = T.load, u = T.available - T.setup - n, a = 0;
        if (u < 0 && (a = -u, u = 0, n = T.available - T.setup), T.unavailable > 0 && 1 in m && (A = g + T.unavailable, D.append("rect").attr("width", it).attr("y", nt(A)).attr("height", nt(g) - nt(A)).style("fill", "var(--frepple-color-capacity-unavailable, #F6BD0F)"), g = A), T.setup > 0 && 2 in m && (A = g + T.setup, D.append("rect").attr("width", it).attr("y", nt(A)).attr("height", nt(g) - nt(A)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), g = A), T.load_confirmed > 0 && 5 in m && (A = g + T.load_confirmed, D.append("rect").attr("width", it).attr("y", nt(A)).attr("height", nt(g) - nt(A)).style("fill", "var(--frepple-color-capacity-confirmed, #113C5E)"), g = A), n > 0 && 3 in m && (A = g + n, 5 in m && (A -= T.load_confirmed), D.append("rect").attr("width", it).attr("y", nt(A)).attr("height", nt(g) - nt(A)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), g = A), a > 0 && (A = g + a, D.append("rect").attr("width", it).attr("y", nt(A)).attr("height", nt(g) - nt(A)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in m) {
          const l = 1 in m ? T.available + T.unavailable : T.available;
          E.push([X(r[T.bucket].name), nt(l)]), E.push([X(r[T.bucket].name) + it, nt(l)]);
        }
        D.append("rect").attr("height", q).attr("width", it).attr("fill-opacity", 0).on("click", function(l) {
          if (z.event.defaultPrevented || l.load + l.setup == 0) return;
          z.select("#tooltip").style("display", "none");
          const $ = l.type, P = typeof $ < "u" && String($).includes("bucket");
          window.location = `${t}/data/input/operationplanresource/resource/${Z(l.resource)}/?noautofilter&operationplan__startdate__lt=${r[l.bucket].enddate}` + (P ? "&operationplan__startdate__gte=" : N() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + r[l.bucket].startdate, z.event.stopPropagation();
        }).on("mouseenter", function(l) {
          x && x.showTooltip && x.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + r[l.bucket].name + "&nbsp;" + l.perc + "%</div><table><tr><td>" + Ft(e("available")) + '</td><td style="text-align:center">' + C(l.available) + "</td></tr><tr><td>" + Ft(e("unavailable")) + '</td><td style="text-align:center">' + C(l.unavailable) + "</td></tr><tr><td>" + Ft(e("setup")) + '</td><td style="text-align:center">' + C(l.setup) + "</td></tr><tr><td>" + Ft(e("load")) + '</td><td style="text-align:center">' + C(l.load) + "</td></tr><tr><td>" + Ft(e("load confirmed")) + '</td><td style="text-align:center">' + C(l.load_confirmed) + "</td></tr></table>"
          );
        }).on("mouseleave", () => x && x.hideTooltip()).on("mousemove", () => x && x.moveTooltip());
      }), 0 in m) {
        const T = z.svg.line().x((D) => D[0]).y((D) => D[1]);
        I.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", T(E));
      }
      const k = z.svg.axis().scale(nt).orient("left").tickFormat(z.format("s"));
      if (!o)
        x && x.miniAxis && I.append("g").attr("class", "miniaxis").call(x.miniAxis.bind(k));
      else {
        I.append("g").attr("class", "y axis").call(k);
        const T = Math.ceil(r.length / _ * et * 10) || 1, D = [];
        for (const a in r) a % T === 0 && D.push(r[a].name);
        const A = z.svg.axis().scale(X).tickValues(D).orient("bottom");
        I.append("g").attr("class", "x axis").attr("transform", "translate(0," + q + ")").call(A);
        const g = I.append("g"), n = [
          [Ft(e("available")), "var(--frepple-color-capacity-available, #8BBA00)", 0],
          [Ft(e("unavailable")), "var(--frepple-color-capacity-unavailable, #F6BD0F)", 1],
          [Ft(e("setup")), "var(--frepple-color-capacity-setup, #2B95EC)", 2],
          [Ft(e("load")), "var(--frepple-color-capacity-load, #AFD8F8)", 3],
          [Ft(e("load confirmed")), "var(--frepple-color-capacity-confirmed, #113C5E)", 4]
        ];
        let u = 0;
        for (const a of n)
          a[2] >= 0 && !(a[2] in m) || (g.append("rect").attr("x", _ + 82).attr("width", 18).attr("height", 18).style("fill", a[1]).attr("transform", "translate(0," + (u * 20 + 10) + ")"), g.append("text").attr("x", _ + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(a[0]).attr("transform", "translate(0," + (u * 20 + 10) + ")"), u += 1);
      }
    });
  }
  function R(U, b) {
    f = U || null, b && G(b, U);
  }
  function B(U) {
    U && G(U, f);
  }
  function ot(U) {
    try {
      Pt(U || f);
    } catch {
    }
    f = null;
  }
  return { init: s, crosses: Y, drawGraphs: G, mount: R, update: B, destroy: ot };
}
function Ft(t) {
  return t && t.charAt(0).toUpperCase() + t.slice(1);
}
function jn({ prefix: t = "", t: e = (h) => h, d3: i = null, graph: c = null } = {}) {
  let h = [], r = null, w = [], m = {};
  function f(B, ot, U) {
    w = ot || [], h = U || [], m = {};
    for (const b of w) m[b] = 0;
  }
  const s = (B) => window.grid.formatNumber(B), C = (B) => window.admin_escape(B);
  function Z(B, ot, U) {
    let b = "";
    for (const d in w)
      switch (w[d]) {
        case 0:
          B[w[d]] != 0 ? b += s(B[w[d]]) + `<a href="${t}/data/input/demand/?noautofilter&due__gte=` + ot.colModel.startdate + "&due__lt=" + ot.colModel.enddate + "&item__name__ico=" + C(U.item) + "&status__in=" + C("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : b += "0<br>";
          break;
        case 2:
          B[w[d]] != 0 ? b += s(B[w[d]]) + `<a href="${t}/data/input/demand/?noautofilter&deliverydate__gte=` + ot.colModel.enddate + "&due__lt=" + ot.colModel.enddate + "&item__name__ico=" + C(U.item) + "&status__in=" + C("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : b += "0<br>";
          break;
        default:
          b += s(B[w[d]]) + "<br>";
      }
    return b;
  }
  function N(B, ot = null) {
    ot && (r = ot);
    const U = ot || r, b = Tt(i);
    if (!b) return;
    const d = Rt(c), z = window.jQuery;
    z("#curerror").html("");
    const x = Nt(U), V = !!x, J = V ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, o = V ? Ut(x, "#graph", "#graph") : { width: Lt(U, "#grid_graph"), height: 80 }, p = Math.max(o.width - J.left - J.right, 0), v = o.height - J.top - J.bottom, _ = [];
    let q = 0;
    for (const nt in h)
      _.push(h[nt].name), q = Math.max(h[nt].name.length, q);
    const L = b.scale.ordinal().domain(_).rangeRoundBands([0, p], 0), et = L.rangeBand();
    !V && d && d.header && d.header(J.left, L);
    const X = b.scale.linear().rangeRound([v, 0]);
    Qt({ hostEl: U, singleEl: x, single: V }).forEach((nt, st) => {
      z(nt).html("");
      const at = b.select(nt).append("svg").attr("class", "graphcell").attr("width", p + J.left + J.right).attr("height", v + J.top + J.bottom).append("g").attr("transform", "translate(" + J.left + "," + J.top + ")");
      let y = 0, I = 0;
      const W = [];
      for (const k in h) {
        const T = B.rows[st][h[k].name];
        W.push({
          item: B.rows[st].item,
          bucket: k,
          demand: T[0],
          supply: T[1],
          backlog: T[2],
          reasons: T[3]
        }), T[2] < I && 2 in m && (I = T[2]), T[0] > y && 0 in m && (y = T[0]), T[1] > y && 1 in m && (y = T[1]), T[2] > y && 2 in m && (y = T[2]);
      }
      X.domain([I, y]);
      const H = X(0);
      if (at.selectAll("g").data(W).enter().append("g").attr("transform", (k) => "translate(" + L(h[k.bucket].name) + ",0)").each(function(k) {
        const T = b.select(this);
        k.demand > 0 && 0 in m && T.append("rect").attr("width", et / 2).attr("height", H - X(k.demand)).attr("x", et / 2).attr("y", X(k.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), k.supply > 0 && 1 in m && T.append("rect").attr("width", et / 2).attr("height", H - X(k.supply)).attr("y", X(k.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), T.append("rect").attr("height", v).attr("width", et).attr("fill-opacity", 0).on("click", function(D) {
          b.event.defaultPrevented || D.demand == 0 && D.backlog == 0 || (b.select("#tooltip").style("display", "none"), window.location = `${t}/data/input/demand/?noautofilter&deliverydate__gte=${h[D.bucket].startdate}&due__lt=${h[D.bucket].enddate}&item__name=${C(D.item)}&status__in=open,quote`, b.event.stopPropagation());
        }).on("mouseenter", function(D) {
          let A = '<div style="text-align:center; font-weight:bold">' + h[D.bucket].name + "</div><table><tr><td>" + qt(e("sales orders")) + '</td><td style="text-align:center">' + s(D.demand) + "</td></tr><tr><td>" + qt(e("supply")) + '</td><td style="text-align:center">' + s(D.supply) + "</td></tr><tr><td>" + qt(e("backlog")) + '</td><td style="text-align:center">' + s(D.backlog) + "</td></tr></table>";
          if (D.reasons) {
            A += '<div style="text-align:center; font-weight:bold">' + qt(e("constraints")) + '</div><table style="white-space:nowrap">';
            for (const g of D.reasons) A += "<tr><td>" + g[0] + "</td><td>" + g[1] + "</td></tr>";
            A += "</table>";
          }
          d && d.showTooltip(A);
        }).on("mouseleave", () => d && d.hideTooltip()).on("mousemove", () => d && d.moveTooltip());
      }), 2 in m) {
        const k = b.svg.line().x((T) => L(h[T.bucket].name) + et / 2).y((T) => X(T.backlog));
        at.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", k(W));
      }
      const E = b.svg.axis().scale(X).orient("left").tickFormat(b.format("s"));
      if (!V && d && d.miniAxis)
        at.append("g").attr("class", "miniaxis").call(d.miniAxis.bind(E));
      else {
        at.append("g").attr("class", "y axis").call(E);
        const k = Math.ceil(h.length / p * q * 10) || 1, T = [];
        for (const u in h) u % k === 0 && T.push(h[u].name);
        const D = b.svg.axis().scale(L).tickValues(T).orient("bottom");
        at.append("g").attr("class", "x axis").attr("transform", "translate(0," + v + ")").call(D);
        const A = at.append("g"), g = [
          [1, qt(e("sales orders")), "var(--frepple-color-consumed, #F6BD0F)"],
          [2, qt(e("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [3, qt(e("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let n = 0;
        for (const u of g)
          u[0] in m && (A.append("rect").attr("x", p + 82).attr("width", 18).attr("height", 18).style("fill", u[2]).attr("transform", "translate(0," + (n * 20 + 10) + ")"), A.append("text").attr("x", p + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(u[1]).attr("transform", "translate(0," + (n * 20 + 10) + ")"), n += 1);
      }
    });
  }
  function Y(B, ot) {
    r = B || null, ot && N(ot, B);
  }
  function G(B) {
    B && N(B, r);
  }
  function R(B) {
    try {
      Pt(B || r);
    } catch {
    }
    r = null;
  }
  return { init: f, crosses: Z, drawGraphs: N, mount: Y, update: G, destroy: R };
}
function qt(t) {
  return t && t.charAt(0).toUpperCase() + t.slice(1);
}
function Gn({ prefix: t = "", t: e = (h) => h, d3: i = null, graph: c = null } = {}) {
  let h = [], r = null, w = [], m = {};
  function f(B, ot, U) {
    w = ot || [], h = U || [], m = {};
    for (const b of w) m[b] = 0;
  }
  const s = (B) => window.grid.formatNumber(B), C = (B) => window.admin_escape(B);
  function Z(B, ot, U) {
    let b = "";
    for (const d in w)
      switch (w[d]) {
        case 1:
          B[w[d]] != 0 ? b += s(B[w[d]]) + `<a href="${t}/data/input/demand/?noautofilter&due__gte=` + ot.colModel.startdate + "&due__lt=" + ot.colModel.enddate + "&item__name=" + C(U.item) + "&status_in=" + C("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : b += "0<br>";
          break;
        case 4:
          B[w[d]] != 0 ? b += s(B[w[d]]) + `<a href="${t}/data/input/demand/?noautofilter&item__name=` + C(U.item) + "&deliverydate__gte=" + ot.colModel.enddate + "&due__lt=" + ot.colModel.enddate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : b += "0<br>";
          break;
        default:
          b += s(B[w[d]]) + "<br>";
      }
    return b;
  }
  function N(B, ot = null) {
    ot && (r = ot);
    const U = ot || r, b = Tt(i);
    if (!b) return;
    const d = Rt(c), z = window.jQuery;
    z("#curerror").html("");
    const x = Nt(U), V = !!x, J = V ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, o = V ? Ut(x, "#graph", "#graph") : { width: Lt(U, "#grid_graph"), height: 80 }, p = Math.max(o.width - J.left - J.right, 0), v = o.height - J.top - J.bottom, _ = [];
    let q = 0;
    for (const nt in h)
      _.push(h[nt].name), q = Math.max(h[nt].name.length, q);
    const L = b.scale.ordinal().domain(_).rangeRoundBands([0, p], 0), et = L.rangeBand();
    !V && d && d.header && d.header(J.left, L);
    const X = b.scale.linear().rangeRound([v, 0]);
    Qt({ hostEl: U, singleEl: x, single: V }).forEach((nt, st) => {
      z(nt).html("");
      const at = b.select(nt).append("svg").attr("class", "graphcell").attr("width", p + J.left + J.right).attr("height", v + J.top + J.bottom).append("g").attr("transform", "translate(" + J.left + "," + J.top + ")");
      let y = 0, I = 0;
      const W = [];
      for (const k in h) {
        const T = B.rows[st][h[k].name];
        W.push({
          item: B.rows[st].item,
          bucket: k,
          forecast: T[0],
          orders: T[1],
          demand: T[2],
          supply: T[3],
          backlog_o: T[4],
          backlog_f: T[5],
          backlog: T[6],
          reasons: T[7]
        }), T[6] < I && 6 in m && (I = T[6]), T[2] > y && 2 in m && (y = T[2]), T[3] > y && 3 in m && (y = T[3]), T[6] > y && 6 in m && (y = T[6]);
      }
      X.domain([I, y]);
      const H = X(0);
      if (at.selectAll("g").data(W).enter().append("g").attr("transform", (k) => "translate(" + L(h[k.bucket].name) + ",0)").on("click", function(k) {
        b.event.defaultPrevented || k.orders == 0 && k.backlog_o == 0 || (b.select("#tooltip").style("display", "none"), window.location = `${t}/data/input/demand/?noautofilter&item__name=${C(k.item)}&deliverydate__gte=${h[k.bucket].startdate}&due__lt=${h[k.bucket].enddate}&status__in=open,quote`, b.event.stopPropagation());
      }).each(function(k) {
        const T = b.select(this);
        k.demand > 0 && 2 in m && T.append("rect").attr("width", et / 2).attr("height", H - X(k.demand)).attr("x", et / 2).attr("y", X(k.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), k.supply > 0 && 3 in m && T.append("rect").attr("width", et / 2).attr("height", H - X(k.supply)).attr("y", X(k.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), T.append("rect").attr("height", v).attr("width", et).attr("fill-opacity", 0).on("mouseenter", function() {
          let D = '<div style="text-align:center; font-weight:bold">' + h[k.bucket].name + "</div><table>";
          if (k.forecast != 0 && (D += "<tr><td>" + Ot(e("net forecast")) + '</td><td style="text-align:center">' + s(k.forecast) + "</td></tr>"), k.orders != 0 && (D += "<tr><td>" + Ot(e("sales orders")) + '</td><td style="text-align:center">' + s(k.orders) + "</td></tr>"), k.demand == 0 && (D += "<tr><td>" + Ot(e("demand")) + '</td><td style="text-align:center">0</td></tr>'), D += "</td></tr><tr><td>" + Ot(e("supply")) + '</td><td style="text-align:center">' + s(k.supply) + "</td></tr>", k.backlog_o != 0 && (D += "<tr><td>" + Ot(e("sales order backlog")) + '</td><td style="text-align:center">' + s(k.backlog_o) + "</td></tr>"), k.backlog_f != 0 && (D += "<tr><td>" + Ot(e("forecast backlog")) + '</td><td style="text-align:center">' + s(k.backlog_f) + "</td></tr>"), k.backlog == 0 && (D += "<tr><td>" + Ot(e("backlog")) + '</td><td style="text-align:center">0</td></tr>'), D += "</table>", k.reasons) {
            D += '<div style="text-align:center; font-weight:bold">' + Ot(e("constraints")) + '</div><table style="white-space:nowrap">';
            for (const A of k.reasons) D += "<tr><td>" + A[0] + "</td><td>" + A[1] + "</td></tr>";
            D += "</table>";
          }
          d && d.showTooltip(D);
        }).on("mouseleave", () => d && d.hideTooltip()).on("mousemove", () => d && d.moveTooltip());
      }), 6 in m || 4 in m || 5 in m) {
        const k = b.svg.line().x((T) => L(h[T.bucket].name) + et / 2).y((T) => X(T.backlog));
        at.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", k(W));
      }
      const E = b.svg.axis().scale(X).orient("left").tickFormat(b.format("s"));
      if (!V && d && d.miniAxis)
        at.append("g").attr("class", "miniaxis").call(d.miniAxis.bind(E));
      else {
        at.append("g").attr("class", "y axis").call(E);
        const k = Math.ceil(h.length / p * q * 10) || 1, T = [];
        for (const u in h) u % k === 0 && T.push(h[u].name);
        const D = b.svg.axis().scale(L).tickValues(T).orient("bottom");
        at.append("g").attr("class", "x axis").attr("transform", "translate(0," + v + ")").call(D);
        const A = at.append("g"), g = [
          [2, Ot(e("demand")), "var(--frepple-color-consumed, #F6BD0F)"],
          [3, Ot(e("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [6, Ot(e("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let n = 0;
        for (const u of g)
          u[0] in m && (A.append("rect").attr("x", p + 82).attr("width", 18).attr("height", 18).style("fill", u[2]).attr("transform", "translate(0," + (n * 20 + 10) + ")"), A.append("text").attr("x", p + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(u[1]).attr("transform", "translate(0," + (n * 20 + 10) + ")"), n += 1);
      }
    });
  }
  function Y(B, ot) {
    r = B || null, ot && N(ot, B);
  }
  function G(B) {
    B && N(B, r);
  }
  function R(B) {
    try {
      Pt(B || r);
    } catch {
    }
    r = null;
  }
  return { init: f, crosses: Z, drawGraphs: N, mount: Y, update: G, destroy: R };
}
function Ot(t) {
  return t && t.charAt(0).toUpperCase() + t.slice(1);
}
function Ln({ prefix: t = "", t: e = (r) => r, dateStyleWithHours: i = !1, d3: c = null, graph: h = null } = {}) {
  let r = [], w = null, m = [], f = {};
  function s(b, d, z) {
    m = d || [], r = z || [], f = {};
    for (const x of m) f[x] = 0;
  }
  const C = (b) => window.grid.formatNumber(b), Z = (b) => window.admin_escape(b), N = (b, d) => `${t}/data/input/manufacturingorder/?noautofilter&operation__name=${Z(b)}${d}`;
  function Y(b, d, z) {
    let x = "";
    for (const V in m) {
      const J = m[V], o = z.operation, p = d.colModel.startdate, v = d.colModel.enddate, _ = i ? "lte=" : "lt=", q = i ? "gt=" : "gte=";
      switch (J) {
        case 0:
          b[0] != 0 ? x += C(b[0]) + G(N(o, `&startdate__gte=${p}&startdate__lt=${v}&status=proposed`)) : x += "0";
          break;
        case 1:
          b[1] != 0 ? x += C(b[1]) + G(N(o, `&startdate__gte=${p}&startdate__lt=${v}`)) : x += "0";
          break;
        case 2:
          b[2] != 0 ? x += C(b[2]) + G(N(o, `&enddate__gte=${p}&enddate__lt=${v}&status=proposed`)) : x += "0";
          break;
        case 3:
          b[3] != 0 ? x += C(b[3]) + G(N(o, `&enddate__gte=${p}&enddate__lt=${v}`)) : x += "0";
          break;
        case 4:
          b[4] != 0 ? x += C(b[4]) + G(N(o, `&startdate__${_}${v}&enddate__${q}${p}&status=proposed`)) : x += "0";
          break;
        case 5:
          b[5] != 0 ? x += C(b[5]) + G(N(o, `&startdate__${_}${v}&enddate__${q}${p}`)) : x += "0";
          break;
        default:
          x += C(b[J]);
      }
      x += "<br>";
    }
    return x;
  }
  function G(b) {
    return `&nbsp;<a href="${b}"><span class="context cross fa fa-caret-right"></span></a>`;
  }
  function R(b, d = null) {
    d && (w = d);
    const z = d || w, x = Tt(c);
    if (!x) return;
    const V = Rt(h), J = window.jQuery;
    J("#curerror").html("");
    const o = Nt(z), p = !!o, v = p ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, _ = p ? Ut(o, "#graph", "#graph") : { width: Lt(z, "#grid_graph"), height: 80 }, q = Math.max(_.width - v.left - v.right, 0), L = _.height - v.top - v.bottom, et = [];
    let X = 0;
    for (const y in r)
      et.push(r[y].name), X = Math.max(r[y].name.length, X);
    const it = x.scale.ordinal().domain(et).rangeRoundBands([0, q], 0), nt = it.rangeBand();
    !p && V && V.header && V.header(v.left, it);
    const st = x.scale.linear().rangeRound([L, 0]);
    Qt({ hostEl: z, singleEl: o, single: p }).forEach((y, I) => {
      J(y).html("");
      const W = x.select(y).append("svg").attr("class", "graphcell").attr("width", q + v.left + v.right).attr("height", L + v.top + v.bottom).append("g").attr("transform", "translate(" + v.left + "," + v.top + ")");
      let H = 0;
      const E = [];
      for (const A in r) {
        const g = b.rows[I][r[A].name];
        E.push({
          operation: b.rows[I].operation,
          bucket: A,
          proposed_start: g[0],
          total_start: g[1],
          proposed_end: g[2],
          total_end: g[3],
          proposed_production: g[4],
          total_production: g[5]
        }), g[1] > H && 1 in f ? H = g[1] : g[0] > H && 0 in f && (H = g[0]), g[3] > H && 3 in f ? H = g[3] : g[2] > H && 2 in f && (H = g[2]), g[5] > H && 5 in f ? H = g[5] : g[4] > H && 4 in f && (H = g[4]);
      }
      st.domain([0, H]);
      let k = 0;
      const T = [0, 1, 2];
      0 in f || 1 in f ? k++ : (T[1]--, T[2]--), 2 in f || 3 in f ? k++ : T[2]--, (4 in f || 5 in f) && k++, W.selectAll("g").data(E).enter().append("g").attr("transform", (A) => "translate(" + it(r[A.bucket].name) + ",0)").each(function(A) {
        const g = x.select(this), n = A.operation, u = r[A.bucket];
        let a = st(0);
        const l = ($, P, M) => {
          const j = g.append("rect").attr("width", nt / k).attr("x", $ * nt / k).attr("y", a).attr("height", st(0) - a).style("fill", P);
          return M && j.on("click", M), j;
        };
        if (A.total_start > A.proposed_start && 1 in f && (a = st(A.total_start - A.proposed_start), l(T[0], "var(--frepple-color-produced-confirmed, #113C5E)", function() {
          x.event.defaultPrevented || A.total_start == 0 || (x.select("#tooltip").style("display", "none"), window.location = `${t}/data/input/manufacturingorder/?noautofilter&operation__name=${Z(n)}&startdate__lt=${u.enddate}&startdate__gte=${u.startdate}`, x.event.stopPropagation());
        })), A.proposed_start > 0 && (0 in f || 1 in f)) {
          const $ = st(A.total_start), P = a;
          a = $, l(T[0], "var(--frepple-color-produced, #2B95EC)", function() {
            x.event.defaultPrevented || A.total_start == 0 || (x.select("#tooltip").style("display", "none"), window.location = `${t}/data/input/manufacturingorder/?noautofilter&operation__name=${Z(n)}&startdate__lt=${u.enddate}&startdate__gte=${u.startdate}`, x.event.stopPropagation());
          }).attr("height", P - $);
        }
        if (a = st(0), A.total_production > A.proposed_production && 5 in f && (a = st(A.total_production - A.proposed_production), l(T[1], "#0C3B00", function() {
          x.event.defaultPrevented || A.total_production == 0 || (x.select("#tooltip").style("display", "none"), window.location = `${t}/data/input/manufacturingorder/?noautofilter&operation__name=${Z(n)}&startdate__${i ? "lte=" : "lt="}${u.enddate}&enddate__${i ? "gt=" : "gte="}${u.startdate}`, x.event.stopPropagation());
        })), A.proposed_production > 0 && (4 in f || 5 in f)) {
          const $ = st(A.total_production), P = a;
          a = $, l(T[1], "var(--frepple-color-inventory, #8BBA00)", function() {
            x.event.defaultPrevented || A.total_production == 0 || (x.select("#tooltip").style("display", "none"), window.location = `${t}/data/input/manufacturingorder/?noautofilter&operation__name=${Z(n)}&startdate__lt=${u.enddate}&enddate__gt=${u.startdate}`, x.event.stopPropagation());
          }).attr("height", P - $);
        }
        if (a = st(0), A.total_end > A.proposed_end && 3 in f && (a = st(A.total_end - A.proposed_end), l(T[2], "var(--frepple-color-consumed-confirmed, #7B5E08)", function() {
          x.event.defaultPrevented || A.total_end == 0 || (x.select("#tooltip").style("display", "none"), window.location = `${t}/data/input/manufacturingorder/?noautofilter&operation__name=${Z(n)}&enddate__lte=${u.enddate}&enddate__gt=${u.startdate}`, x.event.stopPropagation());
        })), A.proposed_end > 0 && (2 in f || 3 in f)) {
          const $ = st(A.total_end), P = a;
          a = $, l(T[2], "var(--frepple-color-consumed, #F6BD0F)", function() {
            x.event.defaultPrevented || A.total_end == 0 || (x.select("#tooltip").style("display", "none"), window.location = `${t}/data/input/manufacturingorder/?noautofilter&operation__name=${Z(n)}&enddate__lte=${u.enddate}&enddate__gt=${u.startdate}`, x.event.stopPropagation());
          }).attr("height", P - $);
        }
        g.append("rect").attr("height", L).attr("width", nt).attr("fill-opacity", 0).on("click", function() {
          x.event.defaultPrevented || A.total_start == 0 || (x.select("#tooltip").style("display", "none"), window.location = `${t}/data/input/manufacturingorder/?noautofilter&operation__name=${Z(n)}&startdate__lt=${u.enddate}&enddate__gte=${u.startdate}`, x.event.stopPropagation());
        }).on("mouseenter", function() {
          V && V.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + u.name + "</div><table><tr><td>" + $t(e("proposed starts")) + '</td><td style="text-align:center">' + C(A.proposed_start) + "</td></tr><tr><td>" + $t(e("total starts")) + '</td><td style="text-align:center">' + C(A.total_start) + "</td></tr><tr><td>" + $t(e("proposed ends")) + '</td><td style="text-align:center">' + C(A.proposed_end) + "</td></tr><tr><td>" + $t(e("total ends")) + '</td><td style="text-align:center">' + C(A.total_end) + "</td></tr><tr><td>" + $t(e("proposed production")) + '</td><td style="text-align:center">' + C(A.proposed_production) + "</td></tr><tr><td>" + $t(e("total production")) + '</td><td style="text-align:center">' + C(A.total_production) + "</td></tr></table>"
          );
        }).on("mouseleave", () => V && V.hideTooltip()).on("mousemove", () => V && V.moveTooltip());
      });
      const D = x.svg.axis().scale(st).orient("left").tickFormat(x.format("s"));
      if (!p && V && V.miniAxis)
        W.append("g").attr("class", "miniaxis").call(V.miniAxis.bind(D));
      else {
        W.append("g").attr("class", "y axis").call(D);
        const A = Math.ceil(r.length / q * X * 10) || 1, g = [];
        for (const $ in r) $ % A === 0 && g.push(r[$].name);
        const n = x.svg.axis().scale(it).tickValues(g).orient("bottom");
        W.append("g").attr("class", "x axis").attr("transform", "translate(0," + L + ")").call(n);
        const u = W.append("g"), a = [
          [$t(e("approved and confirmed starts")), "var(--frepple-color-produced-confirmed, #113C5E)"],
          [$t(e("proposed starts")), "var(--frepple-color-produced, #2B95EC)"],
          [$t(e("approved and confirmed ends")), "var(--frepple-color-consumed-confirmed, #7B5E08)"],
          [$t(e("proposed ends")), "var(--frepple-color-consumed, #F6BD0F)"],
          [$t(e("approved and confirmed production")), "#0C3B00"],
          [$t(e("proposed production")), "var(--frepple-color-inventory, #8BBA00)"]
        ];
        let l = 0;
        for (const $ of m)
          u.append("rect").attr("x", q + 82).attr("width", 18).attr("height", 18).style("fill", a[$][1]).attr("transform", "translate(0," + (l * 20 + 10) + ")"), u.append("text").attr("x", q + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(a[$][0]).attr("transform", "translate(0," + (l * 20 + 10) + ")"), l++;
      }
    });
  }
  function B(b, d) {
    w = b || null, d && R(d, b);
  }
  function ot(b) {
    b && R(b, w);
  }
  function U(b) {
    try {
      Pt(b || w);
    } catch {
    }
    w = null;
  }
  return { init: s, crosses: Y, drawGraphs: R, mount: B, update: ot, destroy: U };
}
function $t(t) {
  return t && t.charAt(0).toUpperCase() + t.slice(1);
}
const he = {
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
function ge({ prefix: t = "", t: e = (r) => r, kind: i = "purchase", d3: c = null, graph: h = null } = {}) {
  const r = he[i] || he.purchase;
  let w = [], m = null, f = [], s = {};
  function C(d, z, x) {
    f = z || [], w = x || [], s = {};
    for (const V of f) s[V] = 0;
  }
  const Z = (d) => window.grid.formatNumber(d), N = (d) => window.admin_escape(d), Y = (d) => d && d.charAt(0).toUpperCase() + d.slice(1);
  function G(d) {
    let z = `${t}/data/input/${r.path}/?noautofilter`;
    return r.query.forEach((x, V) => {
      z += `&${x}=${N(d[r.idFields[V]])}`;
    }), z;
  }
  function R(d, z, x) {
    let V = "";
    for (const J in f) {
      const o = f[J], p = z.colModel.startdate, v = z.colModel.enddate;
      let _ = null;
      switch (o) {
        case 0:
          _ = `&startdate__gte=${p}&startdate__lt=${v}&status=proposed`;
          break;
        case 1:
          _ = `&startdate__gte=${p}&startdate__lt=${v}`;
          break;
        case 2:
          _ = `&enddate__gte=${p}&enddate__lt=${v}&status=proposed`;
          break;
        case 3:
          _ = `&enddate__gte=${p}&enddate__lt=${v}`;
          break;
        case 4:
          _ = `&startdate__lt=${v}&enddate__gte=${v}&status=proposed`;
          break;
        case 5:
          _ = `&startdate__lt=${v}&enddate__gte=${v}`;
          break;
        default:
          _ = null;
      }
      if (_ === null) {
        V += Z(d[o]) + "<br>";
        continue;
      }
      d[o] != 0 ? V += Z(d[o]) + `&nbsp;<a href="${G(x)}${_}"><span class="context cross fa fa-caret-right"></span></a><br>` : V += "0<br>";
    }
    return V;
  }
  function B(d, z = null) {
    z && (m = z);
    const x = z || m, V = Tt(c);
    if (!V) return;
    const J = Rt(h), o = window.jQuery;
    o("#curerror").html("");
    const p = { top: 0, right: 0, bottom: 0, left: 50 }, v = Math.max(Lt(x, "#grid_graph") - p.left - p.right, 0), _ = 80 - p.top - p.bottom, q = [];
    let L = 0;
    for (const nt in w)
      q.push(w[nt].name), L = Math.max(w[nt].name.length, L);
    const et = V.scale.ordinal().domain(q).rangeRoundBands([0, v], 0), X = et.rangeBand();
    J && J.header && J.header(p.left, et);
    const it = V.scale.linear().rangeRound([_, 0]);
    o(x || "#grid").find(".graph").each(function(nt) {
      o(this).html("");
      const st = V.select(this).append("svg").attr("class", "graphcell").attr("width", v + p.left + p.right).attr("height", _ + p.top + p.bottom).append("g").attr("transform", "translate(" + p.left + "," + p.top + ")");
      let at = 0;
      const y = [];
      for (const E in w) {
        const k = d.rows[nt][w[E].name];
        y.push({
          _row: d.rows[nt],
          bucket: E,
          proposed_start: k[0],
          total_start: k[1],
          proposed_end: k[2],
          total_end: k[3],
          proposed_x: k[4],
          total_x: k[5]
        }), k[1] > at && 1 in s ? at = k[1] : k[0] > at && 0 in s && (at = k[0]), k[3] > at && 3 in s ? at = k[3] : k[2] > at && 2 in s && (at = k[2]), k[5] > at && 5 in s && (at = k[5]);
      }
      it.domain([0, at]);
      let I = 0;
      const W = [0, 1];
      if (0 in s || 1 in s ? I++ : W[1]--, (2 in s || 3 in s) && I++, st.selectAll("g").data(y).enter().append("g").attr("transform", (E) => "translate(" + et(w[E.bucket].name) + ",0)").each(function(E) {
        const k = V.select(this), T = E._row, D = w[E.bucket], A = `${G(T)}&startdate__lt=${D.enddate}&startdate__gte=${D.startdate}`, g = `${G(T)}&enddate__lt=${D.enddate}&enddate__gte=${D.startdate}`;
        let n = it(0);
        const u = (l, $, P) => {
          const M = k.append("rect").attr("width", X / I).attr("x", l * X / I).attr("y", n).attr("height", it(0) - n).style("fill", $);
          return P && M.on("click", P), M;
        }, a = (l) => function() {
          V.select("#tooltip").style("display", "none"), window.location = l, V.event.stopPropagation();
        };
        if (E.total_start > E.proposed_start && 1 in s && (n = it(E.total_start - E.proposed_start), u(W[0], "var(--frepple-color-produced-confirmed, #113C5E)", a(A))), E.proposed_start > 0 && (0 in s || 1 in s)) {
          const l = it(E.total_start), $ = n;
          n = l, u(W[0], "var(--frepple-color-produced, #2B95EC)", a(A)).attr("height", $ - l);
        }
        if (n = it(0), E.total_end > E.proposed_end && 3 in s && (n = it(E.total_end - E.proposed_end), u(W[1], "var(--frepple-color-consumed-confirmed, #7B5E08)", a(g))), E.proposed_end > 0 && (2 in s || 3 in s)) {
          const l = it(E.total_end), $ = n;
          n = l, u(W[1], "var(--frepple-color-consumed, #F6BD0F)", a(g)).attr("height", $ - l);
        }
        k.append("rect").attr("height", _).attr("width", X).attr("fill-opacity", 0).on("click", a(A)).on("mouseenter", function() {
          J && J.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + D.name + "</div><table><tr><td>" + Y(e(r.labels[0])) + '</td><td style="text-align:center">' + Z(E.proposed_start) + "</td></tr><tr><td>" + Y(e(r.labels[1])) + '</td><td style="text-align:center">' + Z(E.total_start) + "</td></tr><tr><td>" + Y(e(r.labels[2])) + '</td><td style="text-align:center">' + Z(E.proposed_end) + "</td></tr><tr><td>" + Y(e(r.labels[3])) + '</td><td style="text-align:center">' + Z(E.total_end) + "</td></tr><tr><td>" + Y(e(r.labels[4])) + '</td><td style="text-align:center">' + Z(E.proposed_x) + "</td></tr><tr><td>" + Y(e(r.labels[5])) + '</td><td style="text-align:center">' + Z(E.total_x) + "</td></tr></table>"
          );
        }).on("mouseleave", () => J && J.hideTooltip()).on("mousemove", () => J && J.moveTooltip());
      }), 5 in s) {
        const E = V.svg.line().x((k) => et(w[k.bucket].name) + X / 2).y((k) => it(k.total_x));
        st.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", E(y));
      }
      const H = V.svg.axis().scale(it).orient("left").tickFormat(V.format("s"));
      st.append("g").attr("class", "miniaxis").call(J.miniAxis.bind(H));
    });
  }
  function ot(d, z) {
    m = d || null, z && B(z, d);
  }
  function U(d) {
    d && B(d, m);
  }
  function b(d) {
    try {
      Pt(d || m);
    } catch {
    }
    m = null;
  }
  return { init: C, crosses: R, drawGraphs: B, mount: ot, update: U, destroy: b };
}
function In({ prefix: t = "", t: e = (w) => w, store: i = null, extra: c = {}, d3: h = null, graph: r = null } = {}) {
  let w = [], m = null, f = [], s = [], C = ["", ""];
  const Z = c && c.proxied ? `/svc/${i && i.database || "default"}/` : `${location.protocol}//${c.port}/`, N = c.token || "";
  function Y(o, p, v) {
    f = o || [], s = p || [], w = v || [];
    try {
      C = c.currency ? JSON.parse(c.currency) : ["", ""];
    } catch {
      C = ["", ""];
    }
    window.currency = C;
  }
  const G = (o, p) => window.grid.formatNumber(o, p), R = (o) => window.admin_escape(o);
  function B() {
    const o = window.jQuery, p = window.event;
    if (!p || !p.target) return;
    const v = o(p.target).offset().left, _ = o("#grid_frozen").offset().left + o("#grid_frozen").width(), q = o("#gbox_grid").offset().left + o("#gbox_grid").width();
    if (v < _ || v + o(p.target).width() > q) {
      const L = o(".ui-jqgrid-bdiv");
      L.scrollLeft(L.scrollLeft() + v - _ - 3);
    }
  }
  function ot() {
    const o = window.jQuery, p = [];
    return o(".dirty-cell").each(function() {
      const v = window.jQuery.jgrid.getCellIndex(o(this).closest("td,th")), _ = o(this).closest("tr").attr("id"), q = o("#grid").jqGrid("getRowData", _), L = o("#grid").jqGrid("getGridParam", "colModel")[v], et = o(this).attr("data-measure"), X = o(this).attr("tabindex");
      p.push({
        id: _,
        item: q.item,
        location: q.location,
        customer: q.customer,
        startdate: L.startdate,
        enddate: L.enddate,
        [et]: o(this).val() ? o(this).val() : f[s[X]].defaultvalue
      });
    }), p;
  }
  function U(o) {
    const p = window.jQuery;
    p(o.target).addClass("dirty-cell"), window.upload.select();
  }
  function b(o, p) {
    const v = window.jQuery;
    v.ajax({
      url: Z + "forecast/detail/",
      data: JSON.stringify(o),
      type: "POST",
      headers: { Authorization: "Bearer " + N },
      contentType: "application/json",
      success: function() {
        window.upload.undo(), v("#save i").addClass("hidden"), v(".ng-dirty").removeClass("ng-dirty"), typeof p < "u" && p();
      },
      error: window.ajaxerror
    });
  }
  function d(o, p, v) {
    let _ = "";
    for (const q in s) {
      const L = f[s[q]];
      if (o[0] == 1 && L.mode_past == "edit" || o[1] == 1 && L.mode_future == "edit")
        _ += '<input type="number" class="w-100 smallpadding" data-measure="' + L.key + '" value="' + (o[s[q]] === null ? "" : o[s[q]]) + '" tabindex="' + q + '" oninput="onChange(event)" onclick="$(this).select();" onfocus="assureVisible()"/><br>';
      else if (o[0] == 1 && L.mode_past == "view" || o[1] == 1 && L.mode_future == "view") {
        const et = L.key.includes("backlog") && o[s[q]] !== null && o[s[q]] > 0;
        switch (et && (_ += "<span class='red'>"), L.formatter == "currency" ? _ += C[0] + G(o[s[q]], 2) + C[1] : _ += G(o[s[q]]), et && (_ += "</span>"), L.key) {
          case "orderstotal":
          case "orderstotalvalue":
            o[s[q]] != 0 && (_ += `<a href="${t}/forecast/demand/?noautofilter&item__name__ico=` + R(v.item) + "&location__name__ico=" + R(v.location) + "&customer__name__ico=" + R(v.customer) + "&o=5a&due__gte=" + p.colModel.startdate + "&due__lt=" + p.colModel.enddate + '">&nbsp;<span class="fa fa-caret-right"></span></a>'), o[2] && (_ += '&nbsp;<span class="fa fa-warning text-danger" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="' + e("Demand outlier") + '"></span>');
            break;
          case "ordersopen":
          case "ordersopenvalue":
            o[s[q]] != 0 && (_ += `<a href="${t}/forecast/demand/?noautofilter&item__name__ico=` + R(v.item) + "&location__name__ico=" + R(v.location) + "&customer__name__ico=" + R(v.customer) + "&o=5a&due__gte=" + p.colModel.startdate + "&due__lt=" + p.colModel.enddate + '&status=open" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "ordersplanned":
          case "ordersplannedvalue":
            o[1] === 1 && o[s[q]] != 0 && (_ += `<a href="${t}/data/input/deliveryorder/?noautofilter&item=` + R(v.item) + "&location=" + R(v.location) + "&cust=" + R(v.customer) + "&o=5a&enddate__gte=" + p.colModel.startdate + "&enddate__lt=" + p.colModel.enddate + '&orders=True" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "forecastplanned":
          case "forecastplannedvalue":
            o[1] === 1 && o[s[q]] != 0 && v.hasForecastRecord == "True" && (_ += `<a href="${t}/demandpegging/forecast/` + R(v.forecast) + "/?noautofilter&startdate=" + p.colModel.startdate + "&enddate=" + p.colModel.enddate + '" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
        }
        L.editable && (_ += '<input type="number" style="width: 0; padding-left: 0 !important; padding-right: 0 !important;" class="invisible border-start-0 border-end-0 smallpadding"/>'), _ += "<br>";
      } else
        L.editable ? _ += '<input type="number" style="width: 0" class="invisible smallpadding"></input><br>' : _ += '<span class="invisible">-</span><br>';
    }
    return _;
  }
  function z(o, p = null) {
    p && (m = p);
    const v = p || m, _ = Tt(h);
    if (!_) return;
    const q = Rt(r), L = window.jQuery;
    L("#curerror").html("");
    const et = Nt(v), X = !!et, it = X ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, nt = X ? Ut(et, "#graph", "#graph") : { width: Lt(v, "#grid_graph"), height: 80 }, st = nt.width - it.left - it.right, at = nt.height - it.top - it.bottom, y = {};
    for (const D of s) y[f[D].key] = 0;
    const I = [];
    let W = 0;
    for (const D in w)
      I.push(w[D].name), W = Math.max(w[D].name.length, W);
    const H = _.scale.ordinal().domain(I).rangeRoundBands([0, st], 0), E = H.rangeBand();
    q && q.header && q.header(it.left, H);
    const k = _.scale.linear().rangeRound([at, 0]);
    Qt({ hostEl: v, singleEl: et, single: X }).forEach((D, A) => {
      L(D).html("");
      const g = _.select(D).append("svg").attr("class", "graphcell").attr("width", st + it.left + it.right).attr("height", at + it.top + it.bottom).append("g").attr("transform", "translate(" + it.left + "," + it.top + ")");
      let n = 0;
      const u = 0, a = [];
      for (const M in w) {
        const j = o.rows[A][w[M].name], Q = { forecast: o.rows[A].forecast, bucket: M };
        for (const lt in f) Q[f[lt].key] = j[lt];
        a.push(Q), Q.forecastoverride > n && ("forecastoverride" in y || "forecastoverridevalue" in y) && (n = Q.forecastoverride), Q.forecasttotal > n && ("forecasttotal" in y || "forecasttotalvalue" in y) && (n = Q.forecasttotal), Q.orderstotal > n && ("orderstotal" in y || "orderstotalvalue" in y) && (n = Q.orderstotal), Q.ordersplanned + Q.forecastplanned > n && ("ordersplanned" in y || "ordersplannedvalue" in y) && ("forecastplanned" in y || "forecastplannedvalue" in y) ? n = Q.ordersplanned + Q.forecastplanned : Q.ordersplanned > n && ("ordersplanned" in y || "ordersplannedvalue" in y) ? n = Q.ordersplanned : Q.forecastplanned > n && ("forecastplanned" in y || "forecastplannedvalue" in y) && (n = Q.forecastplanned), Q.backlog > n && ("backlog" in y || "backlogvalue" in y) && (n = Q.backlog);
      }
      k.domain([u, n]);
      const l = k(0);
      g.selectAll("g").data(a).enter().append("g").attr("transform", (M) => "translate(" + H(w[M.bucket].name) + ",0)").each(function(M) {
        const j = _.select(this);
        M.ordersopen > 0 && ("ordersopen" in y || "ordersopenvalue" in y) && j.append("rect").attr("width", E / 2).attr("height", l - k(M.ordersopen)).attr("x", E / 2).attr("y", k(M.ordersopen)).style("fill", "var(--frepple-color-orders-open, #2B95EC)"), M.ordersplanned > 0 && ("ordersplanned" in y || "ordersplannedvalue" in y) && j.append("rect").attr("width", E / 2).attr("y", k(M.ordersplanned)).attr("height", l - k(M.ordersplanned)).style("fill", "var(--frepple-color-orders-planned, #7B5E08)"), M.forecastplanned > 0 && ("forecastplanned" in y || "forecastplannedvalue" in y) && j.append("rect").attr("width", E / 2).attr("y", k(M.forecastplanned + M.ordersplanned)).attr("height", k(M.ordersplanned) - k(M.forecastplanned + M.ordersplanned)).style("fill", "var(--frepple-color-forecast-planned, #F6BD0F)"), j.append("rect").attr("height", at).attr("width", E).attr("fill-opacity", 0).on("click", function() {
          _.event.defaultPrevented || M.orderstotal === 0 || (_.select("#tooltip").style("display", "none"), window.location = `${t}/forecast/demand/?noautofilter&item__name__ico=` + R(o.rows[A].item) + "&location__name__ico=" + R(o.rows[A].location) + "&customer__name__ico=" + R(o.rows[A].customer) + "&o=5a&due__gte=" + w[M.bucket].startdate + "&o=5a&due__lt=" + w[M.bucket].enddate, _.event.stopPropagation());
        }).on("mouseenter", function() {
          let Q = '<div style="text-align:center; font-weight:bold">' + w[M.bucket].name + "</div><table>";
          for (const lt of s) {
            const ft = f[lt];
            (M.future == 1 && ft.mode_future != "hide" || M.past == 1 && ft.mode_past != "hide") && (ft.formatter == "currency" ? Q += "<tr><td>" + ft.name + '</td><td style="text-align:right">' + C[0] + G(M[ft.key], 2) + C[1] + "</td></tr>" : Q += "<tr><td>" + ft.name + '</td><td style="text-align:right">' + G(M[ft.key]) + "</td></tr>");
          }
          Q += "</table>", q && q.showTooltip(Q);
        }).on("mouseleave", () => q && q.hideTooltip()).on("mousemove", () => q && q.moveTooltip());
      });
      const $ = (M, j, Q) => {
        const lt = _.svg.line().x((ft) => H(w[ft.bucket].name) + E / 2).y((ft) => k(j(ft)));
        g.append("svg:path").attr("class", "graphline").attr("stroke", Q).attr("d", lt(a));
      };
      ("orderstotal" in y || "orderstotalvalue" in y) && $("orderstotal", (M) => M.orderstotal, "var(--frepple-color-orders-total, #8BBA00)"), ("forecasttotal" in y || "forecasttotalvalue" in y || "forecastoverride" in y || "forecastoverridevalue" in y) && ($("forecasttotal", (M) => M.future == 1 ? M.forecasttotal : 0, "var(--frepple-color-forecast, #FF0000)"), $("forecasttotal", (M) => M.future != 1 ? M.forecasttotal : 0, "var(--frepple-color-forecast-past, #FF7B00)")), ("backlog" in y || "backlogvalue" in y) && $("backlog", (M) => M.backlog, "#090808");
      const P = _.svg.axis().scale(k).orient("left").tickFormat(_.format("s"));
      if (!X && q && q.miniAxis)
        g.append("g").attr("class", "miniaxis").call(q.miniAxis.bind(P));
      else {
        g.append("g").attr("class", "y axis").call(P);
        const M = Math.ceil(w.length / st * W * 10) || 1, j = [];
        for (const bt in w) bt % M === 0 && j.push(w[bt].name);
        const Q = _.svg.axis().scale(H).tickValues(j).orient("bottom");
        g.append("g").attr("class", "x axis").attr("transform", "translate(0," + at + ")").call(Q);
        const lt = g.append("g"), ft = [
          [jt(e("open orders")), "var(--frepple-color-orders-open, #2B95EC)", "ordersopen"],
          [jt(e("total orders")), "var(--frepple-color-orders-total, #8BBA00)", "orderstotal"],
          [jt(e("forecast total")), "var(--frepple-color-forecast, #FF0000)", "forecasttotal"],
          [jt(e("planned orders")), "var(--frepple-color-orders-planned, #7B5E08)", "ordersplanned"],
          [jt(e("planned net forecast")), "var(--frepple-color-forecast-planned, #F6BD0F)", "forecastplanned"],
          [jt(e("past forecast")), "var(--frepple-color-forecast-past, #FF7B00)", "forecasttotal"],
          [jt(e("backlog")), "var(--frepple-color-backlog, #090808)", "backlog"]
        ];
        let Mt = 0;
        for (const bt of ft)
          !(bt[2] in y) && !(bt[2] + "value" in y) || (lt.append("rect").attr("x", st + 82).attr("width", 18).attr("height", 18).style("fill", bt[1]).attr("transform", "translate(0," + (Mt * 20 + 10) + ")"), lt.append("text").attr("x", st + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(bt[0]).attr("transform", "translate(0," + (Mt * 20 + 10) + ")"), Mt += 1);
      }
    });
  }
  function x(o, p) {
    m = o || null, p && z(p, o);
  }
  function V(o) {
    o && z(o, m);
  }
  function J(o) {
    try {
      Pt(o || m);
    } catch {
    }
    m = null;
  }
  return {
    init: Y,
    crosses: d,
    drawGraphs: z,
    mount: x,
    update: V,
    destroy: J,
    installGlobals() {
      window.assureVisible = B, window.getDirtyData = ot, window.onChange = U, window.saveData = b;
    }
  };
}
function jt(t) {
  return t && t.charAt(0).toUpperCase() + t.slice(1);
}
const Nn = {
  buffer: (t) => Bn(t),
  resource: (t) => qn(t),
  demand: (t) => jn(t),
  demand_forecast: (t) => Gn(t),
  operation: (t) => Ln(t),
  purchase_order_summary: (t) => ge({ ...t, kind: "purchase" }),
  distribution_order_summary: (t) => ge({ ...t, kind: "distribution" }),
  forecast: (t) => In(t)
};
function Un(t, e) {
  const i = Nn[t];
  return i ? i(e) : null;
}
const Qn = { class: "row mt-3" }, Wn = { class: "col" }, Vn = { style: { position: "relative" } }, Hn = {
  key: 0,
  id: "filterform"
}, Kn = { class: "input-group d-inline-flex w-auto" }, Jn = ["placeholder"], Xn = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, Yn = ["innerHTML"], Zn = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, to = { class: "col-auto d-flex ms-auto" }, eo = { key: 0 }, no = ["href"], oo = { class: "row" }, ro = {
  id: "save_undo",
  class: "col-auto"
}, ao = { class: "d-inline-block" }, io = ["innerHTML"], so = { class: "d-inline-block" }, lo = ["innerHTML"], co = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, uo = {
  key: 0,
  class: "btn-group",
  role: "group"
}, po = {
  __name: "FrepplePivotGrid",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" },
    rendererFactory: { type: Function, default: null }
  },
  setup(t) {
    const e = t, i = Vt(), c = Pe(), h = xt(null), r = xt(null), { d3: w, graph: m, refresh: f } = re(), s = mt(() => e.meta.report || {}), C = mt(() => e.meta.permissions || {}), Z = mt(() => dt(e.meta.post_title || e.meta.title || "")), N = mt(() => e.meta.help_url), Y = mt(() => e.meta.mode || "table"), G = mt(() => Array.isArray(e.meta.args) && e.meta.args.length > 0);
    let R = null, B = null;
    const ot = mt(() => {
      const y = e.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(y).sort().map(
        (W) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${W}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${dt(K("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    function U() {
      const y = e.search && e.search.length > 0;
      return e.origin + (y ? e.search + "&format=json" : "?format=json");
    }
    function b(y, I) {
      return !y || !y.trim() ? I : new Function("return [" + y + "];")();
    }
    function d(y, I) {
      return !y || !y.trim() ? I : new Function("return (" + y + ");")();
    }
    function z() {
      const y = b(e.meta.colmodel, []), I = e.meta.preferences || {};
      if (Y.value === "graph")
        return [
          ...y,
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
      const W = [
        ...y,
        {
          name: "columns",
          label: " ",
          sortable: !1,
          width: I.label_width || 150,
          align: "left",
          formatter: window.grid.pivotcolumns,
          search: !1,
          frozen: !0,
          title: !1
        }
      ];
      for (const H of e.meta.timebuckets || [])
        W.push({
          name: H.name,
          label: H.history ? `<i style="font-weight:normal">${H.name}</i>` : H.name,
          history: !!H.history,
          startdate: H.startdate,
          enddate: H.enddate,
          sortable: !1,
          width: 90,
          align: "center",
          formatter: (E, k, T) => R.crosses(E, k, T),
          search: !1,
          title: !1,
          headerTitle: H.header
        });
      return W;
    }
    function x() {
      window.reportkey = e.meta.reportkey, $e(e.meta), window.initialfilter = e.meta.filters || void 0, window.default_sort = e.meta.default_sort || "", window.currency = "", window.cross = d(
        e.meta.cross_list ? "[" + e.meta.cross_list + "]" : "",
        []
      ), window.cross_idx = d(e.meta.cross_idx, []), window.timebuckets = e.meta.timebuckets || [];
      const y = {
        prefix: i.prefix,
        t: K,
        dateStyleWithHours: !!e.meta.date_style_with_hours,
        store: i,
        extra: e.meta.extra || {},
        // Vue-idiomatic D3: injected v3 instance + classic window.graph fallback
        // (kept for server-rendered pages). Renderers must not read window.d3.
        d3: w.value,
        graph: m.value || (typeof window < "u" ? window.graph : null)
      };
      e.rendererFactory ? R = e.rendererFactory(y) : R = Un(e.meta.renderer, y), R && (R.init(window.cross, window.cross_idx, window.timebuckets), typeof R.installGlobals == "function" && R.installGlobals());
    }
    function V() {
      const y = window.jQuery, I = s.value.editable && C.value.haschangeperm, W = G.value || Y.value === "graph", H = {
        url: U(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        colModel: z(),
        rowNum: e.meta.pagesize,
        rowList: [
          `${e.meta.pagesize}:${e.meta.pagesize}`,
          `${5 * e.meta.pagesize}:${5 * e.meta.pagesize}`,
          `${10 * e.meta.pagesize}:${10 * e.meta.pagesize}`,
          `9999999:${K("All")}`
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
          if (y("#tooltip").css("display", "none"), window.bootstrap && window.bootstrap.Tooltip) {
            if (window.pivotTooltipList && window.pivotTooltipList.length)
              for (const k of window.pivotTooltipList)
                k && typeof k.dispose == "function" && k.dispose();
            window.pivotTooltipList = [];
            const E = document.querySelectorAll('#grid .fa-warning[data-bs-toggle="tooltip"]');
            window.pivotTooltipList = [...E].map(
              (k) => window.bootstrap.Tooltip.getOrCreateInstance(k, {
                container: "body",
                trigger: "hover",
                placement: k.getAttribute("data-bs-placement") || "left",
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
        onPaging: (E) => window.grid.saveColumnConfiguration(E),
        autowidth: !0,
        shrinkToFit: Y.value !== "table",
        searching: {
          multipleSearch: !0,
          multipleGroup: !0,
          closeOnEscape: !0,
          searchOnEnter: !0,
          searchOperators: !0,
          zIndex: 5e3,
          width: 700
        },
        loadError: function(E) {
          if (E.status === 401) {
            window.location.reload();
            return;
          }
          y("#load_grid").show(), E.status === 200 ? (y("#curerror").html(K("Warning: no data found")), y("#grid").clearGridData()) : y("#curerror").html(K("Error") + ":&nbsp;" + E.status + "&nbsp;" + E.statusText);
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (E) => E.item[E.cmName] === void 0 || E.item[E.cmName] === null || E.item[E.cmName] === ""
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (E) => E.item[E.cmName] === void 0 || E.item[E.cmName] === null || E.item[E.cmName] === ""
          }
        },
        height: s.value.height ? s.value.height : Math.max(150, y(window).height() - y("#grid").offset().top - s.value.heightmargin)
      };
      I ? (H.cellsubmit = "clientArray", H.editurl = e.origin, H.beforeSaveCell = window.upload.select) : (H.onSelectRow = function() {
        y(this).resetSelection();
      }, H.formatCell = function(E, k, T, D, A) {
        return window.editrow = D, window.editcol = A, T;
      }), e.meta.filters && (H.postData = { filters: JSON.stringify(e.meta.filters) }, H.search = !0), W && R && (H.loadComplete = (E) => {
        try {
          typeof R.mount == "function" ? R.mount(h.value, E) : R.drawGraphs(E, h.value);
        } catch (k) {
          console.error("Failed to draw pivot graphs", k);
        }
      }), y("#grid").jqGrid(H), Y.value === "table" && y("#grid").jqGrid("setFrozenColumns"), e.meta.filters && window.grid.getFilterGroup(y("#grid"), e.meta.filters, !0, y("#curfilter")), I && y("th").bindFirst("click", window.upload.validateSort);
    }
    function J(y) {
      e.search && e.search.length;
      const I = (e.search || "").replace(/[?&]mode=(table|graph)/, ""), W = `${I}${I.length ? "&" : "?"}mode=${y}`;
      c.push(c.currentRoute.value.path + W);
    }
    function o() {
      window.upload.save();
    }
    function p() {
      window.upload.undo();
    }
    function v() {
      window.grid.showBucket();
    }
    function _() {
      window.grid.showExport(!1, e.meta.scenario_permissions);
    }
    function q() {
      window.grid.showCustomize(!0);
    }
    function L() {
      window.import_show("", void 0, !0);
    }
    function et() {
      window.grid.resetFilter();
    }
    function X() {
      window.grid.showFilter();
    }
    function it(y) {
      window.grid.showFieldList(y.target);
    }
    function nt(y) {
      window.grid.keyDownSearch(y);
    }
    Wt(async () => {
      if (await te(), f(), x(), G.value && st(), V(), s.value.height) {
        const y = window.jQuery;
        y("#grid").gridResize({
          handles: "s",
          minHeight: s.value.height,
          resize: () => {
            clearTimeout(B), B = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
          }
        });
      }
      window.addEventListener("resize", at);
    });
    function st() {
      var H, E;
      const y = window.jQuery, I = r.value || (((E = (H = h.value) == null ? void 0 : H.querySelector) == null ? void 0 : E.call(H, "#graph")) ?? document.getElementById("graph"));
      if (!I) return;
      const W = y(window).height();
      y(I).width(y(window).width() - 60).height(W > 800 || W < 550 ? Y.value === "graph" ? 360 : 400 : W - 450);
    }
    function at() {
      const y = window.jQuery;
      (G.value || Y.value === "graph") && y("#grid").jqGrid("getGridParam", "width") !== y("#content-main").width() && (st(), clearTimeout(B), B = setTimeout(() => y("#grid").trigger("reloadGrid"), 200)), y("#grid").setGridWidth(y("#content-main").width());
    }
    return ee(() => {
      var I;
      const y = window.jQuery;
      if (window.removeEventListener("resize", at), window.pivotTooltipList && window.pivotTooltipList.length) {
        for (const W of window.pivotTooltipList)
          W && typeof W.dispose == "function" && W.dispose();
        window.pivotTooltipList = [];
      }
      try {
        (I = R == null ? void 0 : R.destroy) == null || I.call(R, h.value);
      } catch {
      }
      R = null;
      try {
        y("#grid").data("jqGrid") && y("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (y, I) => {
      const W = _e("tooltip");
      return tt(), rt("div", {
        ref_key: "rootEl",
        ref: h
      }, [
        F("div", Qn, [
          F("div", Wn, [
            F("h1", Vn, [
              _t(pt(Z.value), 1),
              F("small", null, [
                I[5] || (I[5] = _t("  ", -1)),
                s.value.filterable && !G.value ? (tt(), rt("span", Hn, [
                  I[3] || (I[3] = F("span", { id: "curfilter" }, null, -1)),
                  I[4] || (I[4] = _t("   ", -1)),
                  F("div", Kn, [
                    F("input", {
                      id: "addsearch",
                      class: "form-control",
                      placeholder: O(K)("Filter"),
                      role: "searchbox",
                      type: "text",
                      size: "15",
                      onInput: it,
                      onKeydown: nt
                    }, null, 40, Jn),
                    ct((tt(), rt("button", {
                      class: "input-group-text",
                      type: "button",
                      "data-bs-placement": "top",
                      "data-bs-offset": "0,5",
                      onClick: X
                    }, [...I[2] || (I[2] = [
                      F("i", { class: "fa fa-filter" }, null, -1)
                    ])])), [
                      [W, O(K)("Filter editor")]
                    ]),
                    ct((tt(), rt("span", Xn, [
                      F("span", { innerHTML: ot.value }, null, 8, Yn)
                    ])), [
                      [W, O(dt)(O(K)("Bookmark your favorite report configurations"))]
                    ])
                  ]),
                  ct((tt(), rt("div", Zn, [
                    F("div", null, [
                      F("i", {
                        id: "resetfilter",
                        onClick: et,
                        class: "fa fa-times fs-6"
                      })
                    ])
                  ])), [
                    [W, O(dt)(O(K)("clear filters"))]
                  ])
                ])) : gt("", !0),
                I[6] || (I[6] = _t("   ", -1)),
                I[7] || (I[7] = F("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          F("div", to, [
            N.value ? (tt(), rt("h1", eo, [
              ct((tt(), rt("a", {
                class: "ms-1",
                href: "/static/doc/" + N.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...I[8] || (I[8] = [
                F("span", { class: "fa fa-question" }, null, -1)
              ])], 8, no)), [
                [W, O(dt)(O(K)("help"))]
              ])
            ])) : gt("", !0)
          ])
        ]),
        F("div", oo, [
          F("div", ro, [
            !t.meta.is_popup && s.value.editable && C.value.haschangeperm ? (tt(), rt(St, { key: 0 }, [
              ct((tt(), rt("span", ao, [
                F("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: o,
                  innerHTML: O(dt)(O(K)("Save"))
                }, null, 8, io)
              ])), [
                [W, O(dt)(O(K)("save changes"))]
              ]),
              ct((tt(), rt("span", so, [
                F("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: p,
                  innerHTML: O(dt)(O(K)("Undo"))
                }, null, 8, lo)
              ])), [
                [W, O(dt)(O(K)("undo changes"))]
              ])
            ], 64)) : gt("", !0)
          ]),
          F("div", co, [
            s.value.hasTimeBuckets && !G.value ? (tt(), rt("div", uo, [
              ct((tt(), rt("button", {
                "data-bs-placement": "top",
                class: de(["btn", "btn-sm", "btn-primary", Y.value === "table" ? "active" : ""]),
                type: "button",
                id: "gridmode",
                name: "mode",
                onClick: I[0] || (I[0] = (H) => J("table"))
              }, [...I[9] || (I[9] = [
                F("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])], 2)), [
                [W, O(dt)(O(K)("display table"))]
              ]),
              ct((tt(), rt("button", {
                "data-bs-placement": "top",
                class: de(["btn", "btn-sm", "btn-primary", Y.value === "graph" ? "active" : ""]),
                type: "button",
                id: "graphmode",
                name: "mode",
                onClick: I[1] || (I[1] = (H) => J("graph"))
              }, [...I[10] || (I[10] = [
                F("span", {
                  class: "fa fa-picture-o fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])], 2)), [
                [W, O(dt)(O(K)("display graph"))]
              ])
            ])) : gt("", !0),
            s.value.hasTimeBuckets ? ct((tt(), rt("button", {
              key: 1,
              class: "btn btn-sm btn-primary",
              onClick: v,
              "data-bs-placement": "top"
            }, [...I[11] || (I[11] = [
              F("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [W, O(dt)(O(K)("set time horizon"))]
            ]) : gt("", !0),
            s.value.editable && C.value.haschangeperm ? ct((tt(), rt("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary",
              onClick: L,
              "data-bs-placement": "top"
            }, [...I[12] || (I[12] = [
              F("span", {
                id: "csvimport",
                class: "fa fa-arrow-up"
              }, null, -1)
            ])])), [
              [W, O(dt)(O(K)("Import CSV or Excel file"))]
            ]) : gt("", !0),
            ct((tt(), rt("button", {
              class: "btn btn-sm btn-primary",
              onClick: _,
              "data-bs-placement": "top"
            }, [...I[13] || (I[13] = [
              F("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [W, O(dt)(O(K)("export as CSV or Excel file"))]
            ]),
            ct((tt(), rt("button", {
              class: "btn btn-sm btn-primary",
              onClick: q,
              "data-bs-placement": "top"
            }, [...I[14] || (I[14] = [
              F("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [W, O(dt)(O(K)("customize"))]
            ])
          ])
        ]),
        G.value ? (tt(), rt("div", {
          key: 0,
          ref_key: "singleGraphEl",
          ref: r,
          id: "graph",
          "data-d3-single": "",
          style: { clear: "both", height: "400px", padding: "10px" }
        }, null, 512)) : gt("", !0),
        I[15] || (I[15] = we('<div class="row"><div id="content-main" class="col-md-12" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped pivotgrid"></table></div><div id="gridpager" class="col-md-12"></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
      ], 512);
    };
  }
}, fo = {
  key: 0,
  class: "d3-chart-empty",
  "aria-hidden": "true"
}, mo = {
  key: 1,
  class: "alert alert-warning m-2",
  role: "alert"
}, rr = {
  __name: "D3Chart",
  props: {
    // Factory receiving injected { d3, graph } plus rendererOptions.
    factory: { type: Function, required: !0 },
    rendererOptions: { type: Object, default: () => ({}) },
    data: { type: null, default: null },
    autoResize: { type: Boolean, default: !0 },
    style: { type: [Object, String], default: void 0 },
    // Optional: context passed to mount() for multi-root charts (e.g. calendar).
    mountArgs: { type: null, default: null }
  },
  emits: ["mounted", "updated", "error", "ready"],
  setup(t, { expose: e, emit: i }) {
    const c = t, h = i, r = At(null), w = At(null), m = At(null), { d3: f, graph: s, ready: C, refresh: Z } = re();
    let N = null, Y = null;
    function G() {
      return s.value || (typeof window < "u" ? window.graph : null) || null;
    }
    function R() {
      try {
        return c.factory({
          ...c.rendererOptions,
          d3: f.value,
          graph: G()
        });
      } catch (d) {
        return console.error("Failed to create D3 renderer", d), m.value = d, h("error", d), null;
      }
    }
    function B() {
      if (!(!r.value || !f.value) && (w.value || (w.value = R()), !!w.value))
        try {
          m.value = null;
          const d = w.value, z = c.data ?? c.mountArgs;
          typeof d.mount == "function" ? d.mount(r.value, z, c.mountArgs) : typeof d.drawGraphs == "function" ? d.drawGraphs(z, r.value) : typeof d.afterLoad == "function" ? d.afterLoad(z, r.value) : typeof d.redraw == "function" && d.redraw(), h("mounted", { el: r.value });
        } catch (d) {
          console.error("Failed to mount D3 chart", d), m.value = d, h("error", d);
        }
    }
    function ot(d) {
      const z = w.value;
      if (!(!z || !r.value))
        try {
          typeof z.update == "function" ? z.update(d) : typeof z.setEvents == "function" && (d != null && d.events) ? z.setEvents(d.events) : typeof z.drawFocus == "function" && d !== void 0 ? z.drawFocus(d) : typeof z.mount == "function" ? z.mount(r.value, d ?? c.data, c.mountArgs) : typeof z.drawGraphs == "function" ? z.drawGraphs(d ?? c.data, r.value) : typeof z.afterLoad == "function" && z.afterLoad(d ?? c.data, r.value), h("updated", { el: r.value });
        } catch (x) {
          console.error("Failed to update D3 chart", x), h("error", x);
        }
    }
    function U() {
      var d, z;
      try {
        (z = (d = w.value) == null ? void 0 : d.destroy) == null || z.call(d, r.value);
      } catch {
      }
      w.value = null, r.value && (r.value.innerHTML = "");
    }
    function b() {
      !c.autoResize || typeof ResizeObserver > "u" || !r.value || (N = new ResizeObserver(() => {
        clearTimeout(Y), Y = setTimeout(() => {
          var d, z, x, V;
          try {
            (z = (d = w.value) == null ? void 0 : d.redraw) != null && z.call(d) || ((V = (x = w.value) == null ? void 0 : x.update) == null || V.call(x, c.data));
          } catch {
          }
        }, 150);
      }), N.observe(r.value));
    }
    return Wt(async () => {
      if (await te(), Z(), C.value)
        B();
      else {
        const d = It(
          C,
          (z) => {
            z && (B(), h("ready", { el: r.value }), d());
          },
          { immediate: !0 }
        );
      }
      b();
    }), It(
      () => c.data,
      (d) => ot(d),
      { deep: !1 }
    ), ee(() => {
      clearTimeout(Y), N && (N.disconnect(), N = null), U();
    }), e({ el: r, renderer: w, refresh: Z, remount: B }), (d, z) => (tt(), rt("div", {
      ref_key: "el",
      ref: r,
      class: "d3-chart",
      style: Ae(t.style)
    }, [
      ye(d.$slots, "default"),
      O(C) ? gt("", !0) : (tt(), rt("div", fo)),
      m.value ? (tt(), rt("div", mo, pt(O(K)("Chart could not be rendered.")), 1)) : gt("", !0)
    ], 4));
  }
}, ho = {
  id: "timebuckets",
  class: "modal fade",
  role: "dialog",
  tabindex: "-1"
}, go = { class: "modal-dialog" }, _o = {
  class: "modal-content",
  style: { width: "500px" }
}, bo = { class: "modal-header" }, yo = { class: "modal-title" }, wo = ["aria-label"], vo = { class: "modal-body" }, ko = {
  class: "row",
  style: { "padding-bottom": "15px" }
}, xo = { class: "col" }, $o = {
  class: "dropdown",
  style: { display: "inline" }
}, Co = {
  class: "form-control d-inline w-auto dropdown-toggle",
  type: "button",
  id: "horizonbuckets1",
  "data-bs-toggle": "dropdown",
  "aria-haspopup": "true",
  "aria-expanded": "true"
}, Oo = {
  class: "dropdown-menu",
  id: "horizonbucketsul"
}, Mo = ["onClick"], Fo = { class: "row mb-3" }, zo = { class: "col" }, To = ["checked"], So = { class: "row" }, Do = { class: "col" }, Ao = ["checked"], Ro = {
  class: "dropdown",
  style: { display: "inline" }
}, Po = {
  style: { "padding-left": "6px", "padding-right": "6px" },
  class: "form-control w-auto d-inline dropdown-toggle",
  type: "button",
  id: "horizonunit1",
  "data-bs-toggle": "dropdown",
  "aria-haspopup": "true",
  "aria-expanded": "false"
}, Eo = {
  class: "dropdown-menu",
  id: "horizonunitul",
  style: { top: "auto" }
}, Bo = { class: "modal-footer justify-content-between" }, qo = {
  type: "button",
  class: "btn btn-secondary",
  "data-bs-dismiss": "modal"
}, ar = {
  __name: "TimeBucketsModal",
  setup(t) {
    const e = Vt(), { horizon: i } = Te(e), c = mt(() => i.value.buckets || []), h = xt(i.value.user.horizonbuckets || ""), r = xt(i.value.user.horizonstart || ""), w = xt(i.value.user.horizonend || ""), m = xt(!!i.value.user.horizontype), f = xt(i.value.user.horizonbefore || 0), s = xt(i.value.user.horizonlength || 12), C = xt(i.value.user.horizonunit || "day"), Z = mt(() => C.value === "week" ? K("weeks") : C.value === "month" ? K("months") : K("days"));
    It(
      () => i.value.user,
      (Y) => {
        Y && (h.value = Y.horizonbuckets || h.value, r.value = Y.horizonstart || r.value, w.value = Y.horizonend || w.value, m.value = !!Y.horizontype, f.value = Y.horizonbefore ?? f.value, s.value = Y.horizonlength ?? s.value, C.value = Y.horizonunit || C.value);
      }
    );
    async function N() {
      try {
        await e.saveHorizon({
          horizonbuckets: h.value,
          horizonstart: r.value || "",
          horizonend: w.value || "",
          horizontype: m.value ? "1" : "0",
          horizonbefore: String(f.value ?? 0),
          horizonlength: String(s.value ?? 1),
          horizonunit: C.value
        });
      } catch (Y) {
        console.error("Failed to save the time horizon", Y);
      }
      window.location.reload();
    }
    return (Y, G) => (tt(), rt("div", ho, [
      F("div", go, [
        F("div", _o, [
          F("div", bo, [
            F("h5", yo, pt(O(dt)(O(K)("time buckets"))), 1),
            F("button", {
              type: "button",
              class: "btn-close",
              "data-bs-dismiss": "modal",
              "aria-label": O(K)("Close")
            }, null, 8, wo)
          ]),
          F("div", vo, [
            F("div", ko, [
              F("div", xo, [
                _t(pt(O(dt)(O(K)("bucket size"))) + "   ", 1),
                F("div", $o, [
                  F("button", Co, [
                    _t(pt(h.value) + "  ", 1),
                    G[9] || (G[9] = F("span", { class: "caret" }, null, -1))
                  ]),
                  F("ul", Oo, [
                    (tt(!0), rt(St, null, be(c.value, (R) => (tt(), rt("li", { key: R }, [
                      F("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: Gt((B) => h.value = R, ["prevent"])
                      }, pt(O(K)(R)), 9, Mo)
                    ]))), 128))
                  ])
                ])
              ])
            ]),
            F("div", Fo, [
              F("div", zo, [
                F("input", {
                  type: "radio",
                  class: "ms-0 form-check-input align-text-bottom",
                  name: "horizontype",
                  value: "0",
                  checked: !m.value,
                  onChange: G[0] || (G[0] = (R) => m.value = !1)
                }, null, 40, To),
                _t("   " + pt(O(dt)(O(K)("from"))) + "  ", 1),
                ct(F("input", {
                  name: "horizonstart",
                  type: "date",
                  class: "form-control w-auto d-inline",
                  "onUpdate:modelValue": G[1] || (G[1] = (R) => r.value = R)
                }, null, 512), [
                  [Ht, r.value]
                ]),
                _t("  " + pt(O(K)("till")) + "  ", 1),
                ct(F("input", {
                  name: "horizonend",
                  type: "date",
                  class: "form-control w-auto d-inline",
                  "onUpdate:modelValue": G[2] || (G[2] = (R) => w.value = R)
                }, null, 512), [
                  [Ht, w.value]
                ])
              ])
            ]),
            F("div", So, [
              F("div", Do, [
                F("input", {
                  type: "radio",
                  class: "ms-0 form-check-input align-text-bottom",
                  name: "horizontype",
                  value: "1",
                  checked: m.value,
                  onChange: G[3] || (G[3] = (R) => m.value = !0)
                }, null, 40, Ao),
                _t("   " + pt(O(dt)(O(K)("from"))) + " ", 1),
                ct(F("input", {
                  style: { width: "4.5em" },
                  name: "horizonbefore",
                  type: "number",
                  class: "form-control d-inline arrows ps-2 pe-2",
                  min: "0",
                  max: "99",
                  "onUpdate:modelValue": G[4] || (G[4] = (R) => f.value = R)
                }, null, 512), [
                  [
                    Ht,
                    f.value,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                _t("  " + pt(O(K)("before till")) + " ", 1),
                ct(F("input", {
                  style: { width: "4.5em" },
                  name: "horizonlength",
                  type: "number",
                  class: "form-control d-inline arrows ps-2 pe-2",
                  min: "1",
                  max: "99",
                  "onUpdate:modelValue": G[5] || (G[5] = (R) => s.value = R)
                }, null, 512), [
                  [
                    Ht,
                    s.value,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                G[10] || (G[10] = _t("  ", -1)),
                F("div", Ro, [
                  F("button", Po, pt(Z.value), 1),
                  F("ul", Eo, [
                    F("li", null, [
                      F("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: G[6] || (G[6] = Gt((R) => C.value = "day", ["prevent"]))
                      }, pt(O(K)("days")), 1)
                    ]),
                    F("li", null, [
                      F("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: G[7] || (G[7] = Gt((R) => C.value = "week", ["prevent"]))
                      }, pt(O(K)("weeks")), 1)
                    ]),
                    F("li", null, [
                      F("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: G[8] || (G[8] = Gt((R) => C.value = "month", ["prevent"]))
                      }, pt(O(K)("months")), 1)
                    ])
                  ])
                ]),
                _t("  " + pt(O(K)("after current date")), 1)
              ])
            ])
          ]),
          F("div", Bo, [
            F("button", qo, pt(O(dt)(O(K)("Cancel"))), 1),
            F("button", {
              type: "button",
              class: "btn btn-primary",
              onClick: N
            }, pt(O(K)("OK")), 1)
          ])
        ])
      ])
    ]));
  }
}, jo = {
  class: "alert alert-warning mt-4",
  role: "alert"
}, Go = ["href"], Me = {
  __name: "NotFound",
  setup(t) {
    const e = Vt(), i = mt(() => e.base);
    return (c, h) => (tt(), rt("div", jo, [
      _t(pt(O(K)("Page not found:")) + " " + pt(c.$route.path) + ". ", 1),
      F("a", {
        href: i.value + "/",
        class: "text-decoration-underline ms-2"
      }, pt(O(K)("Back to dashboard")), 9, Go)
    ]));
  }
}, Lo = {
  key: 0,
  class: "text-center mt-5"
}, Io = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, ir = {
  __name: "GridReportView",
  setup(t) {
    const { meta: e, loading: i, error: c, isNotFound: h, reload: r, origin: w, search: m } = xe(["grid", "pegging"]);
    return (f, s) => (tt(), rt("div", null, [
      O(i) ? (tt(), rt("div", Lo, [...s[1] || (s[1] = [
        F("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : O(h) ? (tt(), Kt(Me, { key: 1 })) : O(c) ? (tt(), rt("div", Io, [
        _t(pt(O(K)("Failed to load this report.")) + " ", 1),
        F("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: s[0] || (s[0] = Gt((...C) => O(r) && O(r)(...C), ["prevent"]))
        }, pt(O(K)("Retry")), 1)
      ])) : O(e) ? (tt(), Kt(En, {
        key: 3,
        meta: O(e),
        origin: O(w),
        search: O(m)
      }, null, 8, ["meta", "origin", "search"])) : gt("", !0)
    ]));
  }
}, No = {
  key: 0,
  class: "text-center mt-5"
}, Uo = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, sr = {
  __name: "PivotReportView",
  setup(t) {
    const { meta: e, loading: i, error: c, isNotFound: h, reload: r, origin: w, search: m } = xe(["pivot"]);
    return (f, s) => (tt(), rt("div", null, [
      O(i) ? (tt(), rt("div", No, [...s[1] || (s[1] = [
        F("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : O(h) ? (tt(), Kt(Me, { key: 1 })) : O(c) ? (tt(), rt("div", Uo, [
        _t(pt(O(K)("Failed to load this report.")) + " ", 1),
        F("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: s[0] || (s[0] = Gt((...C) => O(r) && O(r)(...C), ["prevent"]))
        }, pt(O(K)("Retry")), 1)
      ])) : O(e) ? (tt(), Kt(po, {
        key: 3,
        meta: O(e),
        origin: O(w),
        search: O(m)
      }, null, 8, ["meta", "origin", "search"])) : gt("", !0)
    ]));
  }
};
export {
  rr as D3Chart,
  ve as D3Key,
  En as FreppleGrid,
  po as FrepplePivotGrid,
  ir as GridReportView,
  Me as NotFound,
  Jo as OP_MOUNT,
  Xo as OP_MOUNTED,
  Yo as OP_UNMOUNT,
  Zo as OP_UNMOUNTED,
  sr as PivotReportView,
  er as REQUIRED_D3,
  ce as THEME_BOOTSTRAP_ID,
  ue as THEME_FONTS_ID,
  ar as TimeBucketsModal,
  Dt as apiFetch,
  Ho as apiGet,
  qe as apiPost,
  fe as applyTheme,
  dt as capfirst,
  ke as ensureD3,
  Ne as fetchReportPreferences,
  Ee as getCsrfToken,
  nr as getD3OrThrow,
  Ko as interpolate,
  Jt as isD3Ready,
  or as provideD3,
  $e as publishPreferences,
  tr as requestWidget,
  ne as resolveD3,
  oe as resolveGraph,
  Le as resolveGraphWithFallback,
  K as t,
  re as useD3,
  Ie as useReportMeta,
  xe as useReportScreen,
  Vt as useSpaStore
};
