import { defineStore as Ze, storeToRefs as et } from "pinia";
import { ref as ee, onMounted as Fe, onBeforeUnmount as Me, watch as Ue, computed as W, nextTick as He, resolveDirective as Be, openBlock as z, createElementBlock as C, createElementVNode as l, createTextVNode as Z, toDisplayString as U, unref as c, withDirectives as M, createCommentVNode as B, Fragment as ce, renderList as We, withModifiers as ke, renderSlot as tt, createStaticVNode as Qe, normalizeClass as De, vModelText as $e } from "vue";
import { useRouter as nt } from "vue-router";
function ot() {
  const e = "csrftoken=", t = decodeURIComponent(document.cookie);
  for (let o of t.split(";"))
    if (o = o.trim(), o.indexOf(e) === 0) return o.substring(e.length);
  return "";
}
function rt() {
  return "/data/login/?next=" + encodeURIComponent(location.pathname + location.search);
}
async function he(e, t = {}, o = null) {
  const y = (o && o.prefix || "") + e, p = (t.method || "GET").toUpperCase(), T = { "X-Requested-With": "XMLHttpRequest", ...t.headers || {} };
  t.body && !T["Content-Type"] && typeof t.body == "string" && (T["Content-Type"] = "application/json"), p !== "GET" && p !== "HEAD" && p !== "OPTIONS" && (T["X-CSRFToken"] = ot());
  const h = await fetch(y, {
    credentials: "same-origin",
    ...t,
    method: p,
    headers: T
  });
  if (h.status === 401)
    throw window.location.href = rt(), new Error("Session expired");
  if (!h.ok) {
    const u = await h.text().catch(() => ""), _ = new Error(`Request failed (${h.status})`);
    throw _.status = h.status, _.detail = u, _;
  }
  return (h.headers.get("content-type") || "").includes("application/json") ? h.json() : h.text();
}
function Jn(e, t = null, o = {}) {
  return he(e, { ...o, method: "GET" }, t);
}
function it(e, t, o = null, w = {}) {
  return he(
    e,
    {
      ...w,
      method: "POST",
      body: typeof t == "string" ? t : JSON.stringify(t)
    },
    o
  );
}
const Ge = "spa-theme-bootstrap", qe = "spa-theme-fonts";
function Pe(e) {
  return `/static/${e.replace(/^\/+/, "")}`;
}
function Ne(e) {
  if (!e || typeof document > "u") return;
  let t = document.getElementById(Ge);
  t || (t = document.createElement("link"), t.id = Ge, t.rel = "stylesheet", document.head.appendChild(t)), t.href = Pe(`css/${e}/bootstrap.min.css`);
  let o = document.getElementById(qe);
  o || (o = document.createElement("link"), o.id = qe, o.rel = "stylesheet", document.head.appendChild(o)), o.href = Pe(`css/${e}/fonts.css`);
}
const st = 10;
function at() {
  const e = window.__SPA__ && window.__SPA__.breadcrumbs || [];
  return Array.isArray(e) ? e : [];
}
const Ee = Ze("bootstrap", {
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
    breadcrumbs: at(),
    loaded: !1,
    loading: !1,
    error: null
  }),
  getters: {
    themes: (e) => e.ui.themes || [],
    theme: (e) => e.ui.theme || "earth",
    language: (e) => e.ui.language || "en",
    isStaff: (e) => !!(e.user && e.user.is_staff),
    isAuthenticated: (e) => !!(e.user && e.user.username),
    scenarios: (e) => e.scenario && e.scenario.available || [],
    currentScenario: (e) => e.scenario && e.scenario.current || {},
    /** Absolute base URL used to reach the frePPLe C++ planning engine. */
    serviceUrl: (e) => e.webservice.proxied ? `${e.prefix}/svc/${e.database}/` : `${location.protocol}//${e.webservice.port}/`
  },
  actions: {
    seedFromWindow(e) {
      e && (e.base && (this.base = e.base, this.prefix = e.base.endsWith("/spa") ? e.base.slice(0, -4) : ""), typeof e.menu_version < "u" && (this.menuVersion = e.menu_version), e.version && (this.ui = { ...this.ui, version: e.version }));
    },
    apply(e) {
      this.prefix = e.prefix || "", this.database = e.database || "default", this.user = e.user || {}, this.scenario = e.scenario || { current: {}, available: [] }, this.ui = { ...this.ui || {}, ...e.ui || {} }, this.menu = e.menu || [], this.menuVersion = e.menu_version || 0, this.webservice = e.webservice || this.webservice, this.horizon = e.horizon || this.horizon, this.unreadMessages = e.unread_messages || 0, this.messages = e.messages || [], Ne(this.ui.theme);
    },
    async load() {
      this.loading = !0, this.error = null;
      try {
        const e = await he("/spa/api/bootstrap/", {}, this);
        return this.apply(e), this.loaded = !0, e;
      } catch (e) {
        throw this.error = e, e;
      } finally {
        this.loading = !1;
      }
    },
    async refreshMenu() {
      try {
        const e = await he("/spa/api/bootstrap/", {}, this);
        this.menu = e.menu || this.menu, this.menuVersion = e.menu_version || this.menuVersion, this.unreadMessages = e.unread_messages ?? this.unreadMessages;
      } catch (e) {
        console.warn("Failed to refresh the navigation menu", e);
      }
    },
    async refreshUnread() {
      try {
        const e = await he("/inbox/", {}, this);
        e && typeof e.unread == "number" && (this.unreadMessages = e.unread);
      } catch {
      }
    },
    setTheme(e) {
      this.ui = { ...this.ui, theme: e }, Ne(e);
    },
    pushCrumb(e, t) {
      if (!e) return;
      const o = e.charAt(0).toUpperCase() + e.slice(1), w = this.breadcrumbs.slice(), y = w.findIndex((p) => p.title.toLowerCase() === o.toLowerCase());
      if (y !== -1)
        w.splice(y, 1), w.push({ title: o, url: t });
      else
        for (w.push({ title: o, url: t }); w.length > st; ) w.shift();
      this.breadcrumbs = w;
    },
    setBreadcrumbs(e) {
      this.breadcrumbs = Array.isArray(e) ? e : [];
    },
    /**
     * Persist the time-bucket horizon for the current user (same endpoint
     * the legacy subtemplate_timebuckets.html posts to).
     */
    async saveHorizon(e) {
      const t = new URLSearchParams(e).toString();
      await he(
        "/horizon/",
        {
          method: "POST",
          body: t,
          headers: { "Content-Type": "application/x-www-form-urlencoded" }
        },
        this
      ), this.horizon = { ...this.horizon, user: { ...this.horizon.user, ...e } };
    },
    async saveSettings(e) {
      return it("/settings/", e, this);
    }
  }
});
function b(e) {
  return e ? typeof window < "u" && typeof window.gettext == "function" ? window.gettext(e) : e : "";
}
function Yn(e, t) {
  return typeof window < "u" && typeof window.interpolate == "function" ? window.interpolate(e, t) : e;
}
function j(e) {
  return e ? e.charAt(0).toUpperCase() + e.slice(1) : "";
}
const Zn = "operationplan:mount-request", eo = "operationplan:mounted", to = "operationplan:unmount-request", no = "operationplan:unmounted";
function oo(e, t, o = {}, w = 8e3) {
  return new Promise((y, p) => {
    const T = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let h = null;
    function s(u) {
      const _ = u && u.detail ? u.detail : {};
      _.requestId === T && (h && clearTimeout(h), document.removeEventListener(t, s), _.ok ? y(_) : p(new Error(_.error || `operationplan widget ${e} failed`)));
    }
    document.addEventListener(t, s), h = setTimeout(() => {
      document.removeEventListener(t, s), p(new Error(`operationplan widget ${e} timed out`));
    }, w), document.dispatchEvent(new CustomEvent(e, { detail: { ...o, requestId: T } }));
  });
}
function Ve() {
  return typeof window > "u" ? null : window.d3 || null;
}
const ro = ["scale", "svg", "select", "format", "event"];
function Ke(e) {
  return !e || !e.scale ? !1 : typeof e.scale.ordinal == "function" && typeof e.scale.linear == "function" && typeof e.select == "function" && typeof (e.svg && e.svg.axis) == "function";
}
function lt() {
  const e = Ve();
  return Ke(e) ? e : null;
}
function dt() {
  return typeof window > "u" ? null : window.graph || null;
}
function io() {
  const e = ee(!1), t = ee(null), o = ee(null);
  let w = [];
  function y() {
    const p = Ve();
    t.value = Ke(p) ? p : null, o.value = dt(), e.value = !!t.value;
  }
  return Fe(y), Me(() => {
    for (const p of w)
      try {
        p();
      } catch {
      }
    w = [];
  }), { d3: t, graph: o, ready: e, refresh: y, cleanups: w };
}
function so(e, t) {
  const o = ee(null), w = ee(!1), y = ee(null), p = ee(null);
  async function T() {
    const h = t.value;
    if (!h || h === "/") {
      p.value = h || "/";
      return;
    }
    w.value = !0, y.value = null, p.value = null, o.value = null;
    const s = h.includes("?") ? "&" : "?";
    try {
      const u = await he(h + s + "format=meta", {}, e);
      if (typeof u == "string") {
        p.value = h;
        return;
      }
      o.value = u;
    } catch (u) {
      u && u.status === 404 ? p.value = h : y.value = u;
    } finally {
      w.value = !1;
    }
  }
  return Ue(t, T, { immediate: !0 }), { meta: o, loading: w, error: y, htmlFallback: p, reload: T };
}
function ut({ prefix: e = "", t = (o) => o } = {}) {
  function o(h) {
    let s = parseInt(h.color);
    if (h.inventory_item || h.leadtime) {
      if (!isNaN(s))
        return s >= 100 && s < 999999 ? "#008000" : s === 0 ? "#f00" : s === 999999 ? "white" : (s = Math.round(s / 100 * 255), "rgb(255," + s + ",0)");
    } else {
      const u = Math.round(parseInt(h.delay) / 8640) / 10;
      if (parseInt(h.criticality) === 999) return "#f00";
      if (u < 0 || u === 0) return "#008000";
      if (u > 0)
        return s > 100 || s < 0 ? "#f00" : "rgb(255," + Math.round(s / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function w(h) {
    return typeof h == "string" || h instanceof String ? h.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : h;
  }
  function y(h, s, u) {
    const _ = window.gantt, R = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, G = window.jQuery("#jqgh_grid_operationplans").width() || 1, L = G / 1e4, $ = 1e4 / G * 0.5, x = [], I = (u.operationplans || []).slice().sort((E, D) => {
      const te = Number(E.start_ts ?? E.startdate ?? E.x ?? 0), ae = Number(D.start_ts ?? D.startdate ?? D.x ?? 0);
      if (te !== ae) return te - ae;
      const V = Number(E.end_ts ?? E.enddate ?? (E.x ?? 0) + (E.w ?? 0)), ne = Number(D.end_ts ?? D.enddate ?? (D.x ?? 0) + (D.w ?? 0));
      if (V !== ne) return V - ne;
      const ue = Number(E.x) || 0, oe = Number(D.x) || 0;
      if (ue !== oe) return ue - oe;
      const K = Number(E.w) || 0, se = Number(D.w) || 0;
      return K !== se ? K - se : String(E.reference || "").localeCompare(String(D.reference || ""));
    }), Q = [];
    for (const E of I) {
      const D = Number(E.x) || 0, te = Math.max(Number(E.w) || 0, 1), ae = D + te;
      let V = 0;
      for (; V < x.length; ++V)
        if (D >= x[V] - $) {
          x[V] = ae;
          break;
        }
      V >= x.length && x.push(ae);
      const ne = R[E.type] || "";
      let oe = `<a href="${ne ? `${e}/data/input/${ne}/?reference=${encodeURIComponent(String(E.reference || ""))}` : "#"}"><rect class="opplan" x="${D}" y="${-V * _.rowsize}" fill="${o(E)}" width="${te}" height="${_.rowsize - 3}"`;
      E.status === "proposed" && (oe += ' fill-opacity="0.5"');
      for (const [K, se] of Object.entries(E))
        se != null && (K === "w" || K === "x" || (oe += ` data-${K}="${w(String(se))}"`));
      oe += "/></a>", Q.push(oe);
    }
    return Q.push(
      `<line x1="${u.due}" y1="${_.rowsize}" x2="${u.due}" y2="-${x.length * _.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), Q.push(
      `<line x1="${u.current}" y1="${_.rowsize}" x2="${u.current}" y2="-${x.length * _.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${_.rowsize * x.length + 3}px"><g class="transformer" transform="scale(${L},1) translate(0, ${(x.length - 1) * _.rowsize + 3})" title="${x.length}">` + Q.join(`
`) + "</g></svg>";
  }
  function p(h) {
    if (h === void 0 || h === "") return "";
    let s = "";
    for (const u in h)
      s += h[u] + `<a href="${e}/detail/input/resource/` + window.admin_escape(h[u]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return s;
  }
  function T() {
    const h = this, s = (x) => window.jQuery(h).attr("data-" + x), u = window.gettext || ((x) => x);
    let _ = "", R = Math.round(parseFloat(parseInt(s("delay"))) / 8640) / 10;
    R < 0.1 ? R = "" + -R + " days early" : R > 0.1 ? R = "" + R + " days late" : R = "on time", s("description") && (_ += u("description") + ": " + s("description") + "<br>"), s("batch") && (_ += u("batch") + ": " + s("batch") + "<br>");
    const G = s("type"), L = (x) => window.grid ? window.grid.formatNumber(x) : x, $ = (x) => u(x) + "<br>" + (s("operation") ? s("operation") + "<br>" : "") + u("reference") + ": " + s("reference") + "<br>" + _ + u("start") + ": " + s("startdate") + "<br>" + u("end") + ": " + s("enddate") + "<br>" + u("quantity") + ": " + L(parseFloat(s("quantity"))) + "<br>" + (s("required_quantity") != null ? u("required quantity") + ": " + L(parseFloat(s("required_quantity"))) + "<br>" : "") + u("criticality") + ": " + s("criticality") + "<br>" + u("delay") + ": " + R + "<br>" + u("status") + ": " + u(s("status")) + "<br>";
    return G === "MO" ? $("manufacturing order") : G === "WO" ? $("work order") : G === "PO" ? $("purchase order").replace(
      "<br>",
      " " + s("item") + " @ " + s("location") + "<br>" + (s("supplier") ? u("supplier") + ": " + s("supplier") + "<br>" : "")
    ) : G === "DO" ? $("distribution order").replace(
      "<br>",
      " " + s("item") + " @ " + s("location") + "<br>" + (s("origin") ? u("origin") + ": " + s("origin") + "<br>" : "")
    ) : G === "STCK" ? u("inventory") + "<br>" + s("item") + " @ " + s("location") + "<br>" + u("quantity") + ": " + L(parseFloat(s("quantity"))) + "<br>" : G === "DLVR" ? u("customer delivery") + "<br>" + _ + s("item") + " @ " + s("location") + "<br>" + u("demand") + ": " + s("demand") + "<br>" + u("start") + ": " + s("startdate") + "<br>" + u("end") + ": " + s("enddate") + "<br>" + u("quantity") + ": " + L(parseFloat(s("quantity"))) + "<br>" + u("criticality") + ": " + s("criticality") + "<br>" + u("delay") + ": " + R + "<br>" + u("status") + ": " + u(s("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: { ganttcell: y, reslistfmt: p, buildcolor: o, escapeAttribute: w, buildtooltip: T },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    afterLoad(h) {
      if (window.jQuery("#curerror").html(""), h.rows && h.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(t("This demand has not been planned"))
        );
        return;
      }
      window.jQuery("#grid").jqGrid("gridResize", { shrinkToFit: !1 }), window.jQuery("svg rect").each(function() {
        window.bootstrap.Tooltip.getOrCreateInstance(this, {
          title: T,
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
function ct({ prefix: e = "" } = {}) {
  let t = [], o = [], w = {}, y = {}, p = {}, T = {}, h = 0, s = 0, u = 150, _ = null, R = null, G = null, L = null, $ = null, x = null, I = null;
  const Q = {}, E = {}, D = {}, te = () => lt(), ae = () => document.getElementById("svggraph");
  function V(n) {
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
  function ne(n) {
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
  function ue(n) {
    if (n === void 0 || n === "") return "";
    let a = "";
    for (const r in n) {
      const i = Array.isArray(n[r]) ? n[r][0] : n[r];
      a += i + `<a href="${e}/detail/input/resource/` + window.admin_escape(String(i)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    }
    return a;
  }
  function oe(n) {
    return n.type === "resource" ? "resource" : n.type === "buffer" ? "buffer" : "operation";
  }
  function K(n, a) {
    const r = {}, i = [n];
    for (r[n] = !0; i.length; ) {
      const f = i.pop();
      for (const m of o) {
        const S = m.source.id, A = m.target.id;
        let H = -1;
        a ? A === f && (H = S) : S === f && (H = A), H >= 0 && !r[H] && (r[H] = !0, i.push(H));
      }
    }
    return r;
  }
  function se(n) {
    const a = {};
    for (const r of t) r.level === n && (a[r.id] = !0);
    return a;
  }
  function ge(n, a) {
    let r = !0;
    for (; r; ) {
      r = !1;
      for (const i of t) {
        if (!n[i.id] || i.parent < 0) continue;
        const f = t[i.parent];
        if (!(!f || f.type !== "routing")) {
          n[f.id] || (n[f.id] = !0, r = !0);
          for (const m of t)
            if (m.parent === f.id) {
              n[m.id] || (n[m.id] = !0, r = !0);
              const S = K(m.id, a);
              for (const A in S)
                n[A] || (n[A] = !0, r = !0);
            }
        }
      }
    }
    return n;
  }
  function ve(n, a) {
    let r = !0;
    for (; r; ) {
      r = !1;
      for (const i of t) {
        if (!n[i.id] || i.parent < 0) continue;
        const f = t[i.parent];
        if (!f || f.type !== "routing") continue;
        const m = K(i.id, !0);
        for (const S in m) {
          const A = t[parseInt(S)];
          A && A.type === "buffer" && !a[S] && !n[S] && (n[S] = !0, r = !0);
        }
      }
    }
    return n;
  }
  function be(n, a) {
    let r = !0;
    for (; r; ) {
      r = !1;
      for (const i of t) {
        if (!n[i.id] || !V(i)) continue;
        const f = K(i.id, !0);
        for (const m in f)
          !a[m] && !n[m] && (n[m] = !0, r = !0);
      }
    }
    return n;
  }
  function pe(n, a) {
    for (const r of t) {
      if (r.type !== "resource" || a && a[r.id]) continue;
      let i = !0, f = !1;
      for (const m of o)
        if (m.type === "load" && m.target.id === r.id && (f = !0, !n[m.source.id])) {
          i = !1;
          break;
        }
      f && i && (n[r.id] = !0);
    }
    return n;
  }
  function v(n, a) {
    let r = !0;
    for (; r; ) {
      r = !1;
      for (const i of t) {
        if (n[i.id] || a && a[i.id] || !V(i)) continue;
        let f = !1, m = !0;
        for (const S of o) {
          if (S.type !== "flow") continue;
          let A = null;
          if (S.source.id === i.id && S.target.type === "buffer" ? A = S.target : S.target.id === i.id && S.source.type === "buffer" && (A = S.source), !!A && (f = !0, !n[A.id])) {
            m = !1;
            break;
          }
        }
        f && m && (n[i.id] = !0, r = !0);
      }
    }
    return n;
  }
  function k(n, a) {
    for (const r of t) {
      if (r.type !== "buffer" || a[r.id]) continue;
      let i = !1, f = !0;
      for (const m of o)
        if (m.type === "flow" && m.target.id === r.id && V(m.source) && (i = !0, !n[m.source.id])) {
          f = !1;
          break;
        }
      i && f && (n[r.id] = !0);
    }
    return n;
  }
  function O() {
    for (const i of t) D[i.id] = !0;
    const n = {};
    let a = null, r = null;
    for (const i in Q)
      Q[i] && (a === null || parseFloat(i) < a) && (a = parseFloat(i));
    for (const i in E)
      E[i] && (r === null || parseFloat(i) > r) && (r = parseFloat(i));
    if (a !== null) {
      let i = {};
      const f = se(a);
      for (const m in f) n[m] = !0;
      for (const m in f) {
        const S = K(parseInt(m), !0);
        for (const A in S) f[A] || (i[A] = !0);
      }
      i = ge(i, !0), i = k(i, n), i = v(i, n), i = pe(i, n);
      for (const m in i)
        n[m] || (D[m] = !1);
    }
    if (r !== null) {
      let i = {};
      const f = se(r), m = {};
      for (const S in f) {
        n[S] = !0;
        const A = K(parseInt(S), !0);
        for (const H in A) m[H] = !0;
      }
      for (const S in f) {
        const A = K(parseInt(S), !1);
        for (const H in A) f[H] || (i[H] = !0);
      }
      i = ge(i, !1), i = be(i, m), i = ve(i, m), i = k(i, n), i = v(i, n), i = pe(i, n);
      for (const S in i)
        n[S] || (D[S] = !1);
    }
    G && G.style("display", (i) => D[i.id] ? null : "none"), L && L.style(
      "display",
      (i) => D[i.source.id] && D[i.target.id] ? null : "none"
    ), $ && ($.style("display", (i) => {
      for (const f in Q)
        if (Q[f] && i.level > parseFloat(f)) return "none";
      for (const f in E)
        if (E[f] && i.level < parseFloat(f)) return "none";
      return null;
    }), $.selectAll("line.level-upstream-vertical").style(
      "display",
      (i) => i.show_upstream && !Q[i.level] ? null : "none"
    ), $.selectAll("line.level-downstream-vertical").style(
      "display",
      (i) => i.show_downstream && !E[i.level] ? null : "none"
    )), ye();
  }
  function P(n, a) {
    const r = a === "upstream" ? Q : E;
    if (r[n]) delete r[n];
    else {
      for (const i in r) r[i] && delete r[i];
      r[n] = !0;
    }
    O();
  }
  function F(n, a) {
    te().event.stopPropagation(), P(n.level, a);
  }
  function re(n) {
    if (n.parent >= 0 && n.suboperindex >= 0) {
      const a = t[n.parent], r = a && a.halfW ? 2 * a.halfW : 105, i = a && a.numsuboperations > 0 ? a.numsuboperations : 1, f = 8, m = 4, S = (r - 2 * f) / i;
      n._subopW = S - 2 * m;
    }
    return "translate(" + n.x + " " + n.y + ")";
  }
  function fe(n) {
    const a = 2 * n.alpha / 10;
    G.attr("transform", (r) => {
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
      ].includes(r.type))
        if (r.parent >= 0)
          if (r.suboperindex < 0)
            r.x = t[r.parent].x, r.y = t[r.parent].y + (r.suboperindex + t[r.parent].numsuboperations + 1) * 30 - 5;
          else {
            const i = t[r.parent], f = i && i.halfW ? 2 * i.halfW : 105, m = f / 2, S = 8;
            r.y = t[r.parent].y, r.x = t[r.parent].x - m + S + (r.suboperindex - 0.5) * (f - 2 * S) / t[r.parent].numsuboperations;
          }
        else
          r.x = u * (0.5 + s - r.level), r.type !== "buffer" && (r.y += (1e3 - r.y) * a);
      else r.parent < 0 && (r.type !== "resource" && (r.x = u * (0.5 + s - r.level)), r.y += (1e3 - r.y) * a);
      return re(r);
    }), _e();
  }
  function _e() {
    L && (te(), L.attr("d", function(n) {
      const a = n.source, r = n.target, i = (a.x + r.x) / 2;
      return `M${a.x},${a.y} C${i},${a.y} ${i},${r.y} ${r.x},${r.y}`;
    }));
  }
  function ye() {
    if (!$) return;
    let n = 1 / 0;
    for (const r of t) {
      let i = r.y;
      r.type === "resource" ? i = r.y - (r.halfH || 14) : (r.type === "routing" || r.type === "alternate" || r.type === "split") && r.numsuboperations && (i = r.type === "routing" ? r.y - 40 : r.y - 13), i < n && (n = i);
    }
    isFinite(n) || (n = 60);
    const a = n - 40;
    $.attr("transform", (r) => "translate(" + r.x + " " + a + ")");
  }
  function ze(n) {
    const a = te(), r = ae();
    if (!a || !r) return;
    t = [], o = [], w = {}, y = {}, p = {}, T = {}, h = 0, s = 0;
    for (const d in Q) delete Q[d];
    for (const d in E) delete E[d];
    const i = n && n.rows || [];
    let f = -1;
    const m = {};
    for (const d of i) {
      const q = d.operation || d.item || d.id;
      if (!q || q in w && d.type !== "purchase") continue;
      const X = parseInt(d.realdepth) || 0;
      T[X] = !0, X < h && (h = X), X > s && (s = X);
      let me = -1;
      d.parentoper != null && d.parentoper in w && (me = w[d.parentoper]);
      let le = "operation";
      (d.alternate === "true" || d.alternate === !0) && (le = "operation_alternate"), ["alternate", "routing", "split"].includes(d.type) ? le = d.type : d.type === "purchase" ? le = "itemsupplier" : d.type === "distribution" && (le = d.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
      const Te = d.numsuboperations != null ? Math.abs(parseInt(d.numsuboperations)) : 0;
      let Y = -1;
      if (le === "itemsupplier" && Array.isArray(d.buffers)) {
        const N = d.buffers.map((J) => J[0]).sort().join("|");
        N && N in m && (Y = m[N]);
      }
      if (Y < 0 && (f += 1, Y = t.push({
        id: f,
        level: X,
        name: q,
        item: d.item || q,
        tooltip: q,
        weight: 1,
        type: le,
        parent: me,
        suboperindex: d.suboperation != null ? parseInt(d.suboperation) : 0,
        numsuboperations: Te,
        halfW: 52,
        halfH: 13,
        y: 1e3 + f,
        charge: me > -1 ? 0 : -200
      }) - 1), w[q] = t[Y].id, Array.isArray(d.blockedby))
        for (const N of d.blockedby)
          N && N[0] in w && o.push({ source: t[w[N[0]]], target: t[Y], type: "depends" });
      if (Array.isArray(d.blocking))
        for (const N of d.blocking)
          N && N[0] in w && o.push({ source: t[Y], target: t[w[N[0]]], type: "depends" });
      if (Array.isArray(d.resources))
        for (const N of d.resources) {
          const J = N && N[0];
          J && (J in y || (f += 1, y[J] = t.push({
            id: f,
            level: X,
            name: J,
            weight: 1,
            type: "resource",
            parent: -1,
            suboperindex: 0,
            numsuboperations: 0,
            halfW: 34,
            halfH: 14,
            y: 900 + f,
            charge: -200
          }) - 1), o.push({ source: t[Y], target: t[y[J]], type: "load" }));
        }
      if (Array.isArray(d.buffers))
        for (const N of d.buffers) {
          const J = N && N[0];
          if (!J) continue;
          const Se = N[1] > 0, Re = N[2] === "infinite", we = Se ? X - 0.5 : X + 0.5;
          if (we < h && (h = we), we > s && (s = we), J in p) {
            const je = t[p[J]];
            je.level < we && (je.level = we), Re && (je.infinite = !0), Se ? o.push({ source: t[Y], target: t[p[J]], type: "flow" }) : o.push({ source: t[p[J]], target: t[Y], type: "flow" });
          } else
            f += 1, p[J] = t.push({
              id: f,
              level: we,
              name: J,
              weight: 1,
              type: "buffer",
              infinite: Re,
              parent: -1,
              suboperindex: 0,
              numsuboperations: 0,
              halfW: 30,
              halfH: 10,
              y: 1050,
              charge: -200
            }) - 1, Se ? o.push({ source: t[Y], target: t[p[J]], type: "flow" }) : o.push({ source: t[p[J]], target: t[Y], type: "flow" });
        }
    }
    if (!t.length) return;
    let S = !0, A = 50;
    for (; S && A-- > 0; ) {
      S = !1;
      for (const d of o) {
        if (d.type !== "flow" && d.type !== "depends") continue;
        const q = d.source, X = d.target;
        if (d.type === "depends" && q.parent >= 0 && q.parent === X.parent) continue;
        let me = q.level;
        q.parent >= 0 && t[q.parent] && (me = Math.max(me, t[q.parent].level));
        let le = X.level;
        if (X.parent >= 0 && t[X.parent] && (le = Math.max(le, t[X.parent].level)), me > le) continue;
        const Te = q.type === "buffer" || X.type === "buffer" ? 0.5 : 1, Y = le + Te;
        let N = q;
        q.parent >= 0 && t[q.parent] && (N = t[q.parent]), N.level < Y && (N.level = Y, Y > s && (s = Y), S = !0);
      }
    }
    const H = {};
    for (const d of t) H[d.level] = !0;
    const ie = Object.keys(H).map(parseFloat).sort((d, q) => d - q), xe = {};
    for (let d = 0; d < ie.length; d++) xe[ie[d]] = d * 0.5;
    for (const d of t) d.level = xe[d.level];
    const Le = {};
    for (const d in T) {
      const q = parseFloat(d);
      xe[q] !== void 0 && (Le[xe[q]] = !0);
    }
    T = Le, h = ie.length > 0 ? 0 : h, s = ie.length > 0 ? (ie.length - 1) * 0.5 : s, r.innerHTML = "";
    const Ce = r.clientWidth || 800, Oe = 2e3;
    u = Ce / (s - h + 1), u < 500 && (u = 500);
    for (const d of t) d.x = u * (0.5 + s - d.level);
    x = a.layout.force().charge((d) => d.charge || -200).linkDistance(70).size([Ce, Oe]).nodes(t).links(o).start(), _ = a.select(r).append("svg").attr("width", Ce).attr("height", Oe), R = _.append("g");
    const Ye = _.append("defs"), Ae = (d, q) => {
      Ye.append("marker").attr("id", d).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", q);
    };
    Ae("path-arrow", "#475569"), Ae("path-arrow-load", "#94a3b8"), L = R.selectAll("path.graphlink").data(o).enter().append("path").attr("class", (d) => "graphlink " + d.type).attr("fill", "none").attr(
      "stroke",
      (d) => d.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
    ).attr("stroke-width", (d) => d.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (d) => d.type === "load" ? "5,4" : null).attr(
      "marker-end",
      (d) => d.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
    ), G = R.selectAll("g.path-node").data(t).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(d) {
      a.event && a.event.defaultPrevented || (window.location.href = `${e}/detail/input/${oe(d)}/${window.admin_escape(d.name)}/`);
    }).on("mouseenter", function(d) {
      window.graph && window.graph.showTooltip && window.graph.showTooltip(d.tooltip || d.name);
    }).on("mouseleave", () => window.graph && window.graph.hideTooltip()).on("mousemove", () => window.graph && window.graph.moveTooltip()).call(x.drag), G.filter((d) => d.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (d) => ne(d.type)), G.filter((d) => d.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (d) => ne(d.type)), G.filter((d) => d.type !== "resource" && d.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (d) => ne(d.type)), G.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text((d) => d.name && d.name.length > 16 ? d.name.slice(0, 15) + "…" : d.name), x.on("tick", fe), g(), I = a.behavior.zoom().scaleExtent([0.2, 4]).on(
      "zoom",
      () => R.attr(
        "transform",
        `translate(${a.event.translate}) scale(${a.event.scale})`
      )
    ), _.call(I).on("dblclick.zoom", null), O(), r.scrollTop = 900;
  }
  function g(n) {
    te();
    const a = [];
    for (const i in T) a.push(parseFloat(i));
    a.sort((i, f) => i - f);
    const r = [];
    for (let i = 0; i < a.length; i++)
      r.push({
        level: a[i],
        x: u * (0.5 + s - a[i]),
        y: 900,
        show_upstream: i < a.length - 1,
        show_downstream: i > 0
      });
    $ = _.append("svg:g").selectAll("g.level-control").data(r).enter().append("svg:g").attr("class", "level-control").attr("transform", (i) => "translate(" + i.x + " " + i.y + ")"), $.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (i) => i.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (i) => F(i, "upstream")), $.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-vertical").attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (i) => i.show_upstream ? null : "none").on("click", (i) => F(i, "upstream")), $.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (i) => i.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (i) => F(i, "downstream")), $.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-vertical").attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (i) => i.show_downstream ? null : "none").on("click", (i) => F(i, "downstream")), ye();
  }
  return {
    id: "path",
    globals: { reslistfmt: ue },
    init() {
    },
    afterLoad(n) {
      try {
        ze(n);
      } catch (a) {
        console.error("Failed to draw the supply path graph", a);
      }
    },
    destroy() {
      x && x.stop(), _ && _.remove(), G = null, L = null, $ = null, _ = null;
    }
  };
}
const Xe = {
  pegging: (e) => ut(e),
  path: (e) => ct(e)
};
function pt(e) {
  return !!e && Object.prototype.hasOwnProperty.call(Xe, e);
}
function ft(e, t) {
  const o = Xe[e];
  return o ? o(t) : null;
}
function mt(e, t, o) {
  let w;
  if (o.entity === "material") w = "input/buffer";
  else if (o.entity === "capacity") w = "input/resource";
  else if (o.entity === "forecast") {
    const y = o.owner.substring(0, o.owner.lastIndexOf(" - "));
    return e + '<a href="' + window.url_prefix + "/detail/forecast/forecast/" + window.admin_escape(y) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
  } else o.entity === "demand" ? w = "input/demand" : w = "input/operation";
  return window.jQuery.jgrid.htmlEncode(e) + '<a href="' + window.url_prefix + "/detail/" + w + "/" + window.admin_escape(e) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
}
function wt(e, t, o) {
  const w = window.gettext ? window.gettext("days") : "days";
  let y = 0, p = 0, T, h = [], s = [];
  if (e === void 0 || e === "" || e === null) return "";
  if (typeof e == "number")
    p = e, T = Math.sign(p);
  else
    switch (T = e.indexOf("-") > -1 ? -1 : 1, h = e.replace(/ +/g, " ").split(" "), h.length === 1 ? (s = e.split(":"), y = 0) : (s = h[1].split(":"), y = h[0] !== "" ? parseFloat(h[0]) : 0), s.length) {
      case 0:
        p = Math.abs(y) * 86400;
        break;
      case 1:
        p = Math.abs(y) * 86400 + (s[0] !== "" ? Math.abs(parseFloat(s[0])) : 0);
        break;
      case 2:
        p = Math.abs(y) * 86400 + (s[0] !== "" ? Math.abs(parseFloat(s[0])) : 0) * 60 + (s[1] !== "" ? parseFloat(s[1]) : 0);
        break;
      default:
        p = Math.abs(y) * 86400 + (s[0] !== "" ? Math.abs(parseFloat(s[0])) : 0) * 3600 + (s[1] !== "" ? parseFloat(s[1]) : 0) * 60 + (s[2] !== "" ? parseFloat(s[2]) : 0);
    }
  p = Math.abs(p), y = T < 0 ? Math.floor(p / 86400) : Math.ceil(p / 86400);
  let u = "";
  const _ = T * y;
  return _ <= 0 ? u = '<div class="invStatus" style="background-color: #008000">' : _ > 7 ? u = '<div class="invStatus" style="background-color: #f00">' : u = '<div class="invStatus" style="background-color: rgb(255,' + Math.round((1 - _ / 7) * 255) + ',0)">', u + (T * y).toString() + " " + w + "</div>";
}
function ht(e, t, o) {
  const w = parseFloat(o.plannedquantity);
  return (isNaN(w) || parseFloat(o.quantity) - w > 0) && o.status !== "closed" && o.status !== "canceled" ? '<div class="invStatus" style="background-color: #f00">' + window.grid.formatNumber(e) + "</div>" : window.grid.formatNumber(e);
}
function gt(e, t, o) {
  const w = parseFloat(o.delay);
  return isNaN(w) || o.status === "closed" || o.status === "canceled" ? "" : w <= 0 ? 'style="background-color: #008000"' : w > 7 ? 'style="background-color: #f00"' : 'style="background-color: rgb(255,' + Math.round((1 - w / 7) * 255) + ',0)"';
}
function bt(e, t, o) {
  if (e === void 0 || e === "") return "";
  if (t.colModel.popup) return e;
  let w = "";
  const y = e.length;
  for (let p = 0; p < y; p++)
    w !== "" && (w += "&nbsp;&nbsp;"), w += '<span><span class="listdetailkey">' + window.jQuery.jgrid.htmlEncode(e[p][1]) + '</span><a href="' + window.url_prefix + "/detail/auth/group/" + e[p][0] + '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="auth/group"></span></a></span>&nbsp;';
  return w;
}
function yt(e, t, o) {
  return e ? '<a class="text-decoration-underline" href="/uploads/' + e + '" target="_blank">.' + e.split(".").pop().toLowerCase() + '&nbsp;<i class="fa fa-paperclip"></i></a>' : "";
}
function Ie(e, t, o) {
  const w = o.app + "/" + o.model;
  return e + '<a href="' + window.url_prefix + "/detail/" + w + "/" + window.admin_escape(e) + '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="' + w + '"></span></a>';
}
function de(e) {
  return window.gettext ? window.gettext(e) : e;
}
function vt(e, t, o) {
  const w = "<button class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%' onclick='cancelTask(" + o.id + ")'>" + de("Cancel") + "</button>";
  return e === "Failed" ? "<span class='bg-danger' style='display:block; margin:-5px; line-height:32px'>" + de("failed") + "</span>" : e === "Waiting" ? de("waiting") + "&nbsp;&nbsp;" + w : e === "Done" ? de("done") : e === "Canceled" ? de("canceled") : o.cancelable === "True" || o.cancelable === !0 ? e + "&nbsp;&nbsp;" + w : e;
}
function _t(e) {
  window.jQuery.ajax({
    url: e,
    type: "POST",
    error: window.ajaxerror || function() {
    }
  });
}
function kt(e, t, o) {
  if (typeof e > "u" || e === null) return "";
  const w = o.id, y = "class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%'";
  return o.name === "backup" ? "<a " + y + ' href="' + window.url_prefix + "/execute/logdownload/" + w + '/">' + de("download") + "</a>&nbsp;<a " + y + ` onclick="deletebutton('` + window.url_prefix + "/execute/logdelete/" + w + `/')">` + de("Delete") + "</a>" : "<a " + y + ' href="' + window.url_prefix + "/execute/logfrepple/" + w + '/">' + de("view") + "</a>";
}
function xt(e) {
  const t = window.interpolate ? window.interpolate(de("You are about to cancel task %s"), [e]) : de("You are about to cancel task") + " " + e;
  window.confirm(t) && window.jQuery.ajax({
    url: window.url_prefix + "/execute/cancel/" + e + "/",
    type: "POST",
    success: () => window.jQuery("#grid").trigger("reloadGrid", [{ current: !0 }]),
    error: (o) => {
      o.status === 401 ? window.location.reload() : window.alert(o.responseText);
    }
  });
}
function $t(e, t, o) {
  return '<a href="' + window.url_prefix + "/reportmanager/" + o.id + '/">' + e + '<span class="ps-2 fa fa-caret-right"></span></a><br>';
}
const Je = {
  problem: () => ({ globals: { probfmt: mt } }),
  demand: () => ({ globals: { delayfmt: wt, plannedquantitycellattr: ht } }),
  deliveryorder: () => ({ globals: { enddatecellattr: gt } }),
  userlist: () => ({ globals: { grouplistformatter: bt } }),
  commentlist: () => ({ globals: { attachment: yt, objectfmt: Ie } }),
  follower: () => ({ globals: { objectfmt: Ie } }),
  execute: () => ({ globals: { status: vt, logbutton: kt, cancelTask: xt, deletebutton: _t } }),
  reportlist: () => ({ globals: { reportlink: $t, dont_show_related_objects_for_deletion: !0 } })
};
function zt(e) {
  return !!e && Object.prototype.hasOwnProperty.call(Je, e);
}
function Ct(e, t) {
  const o = Je[e];
  return o ? o(t) : null;
}
const Tt = { class: "row mt-3" }, St = { class: "col" }, jt = { style: { position: "relative" } }, Ft = {
  key: 0,
  id: "filterform"
}, Mt = { class: "input-group d-inline-flex w-auto" }, Et = ["placeholder"], Lt = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, Ot = ["innerHTML"], At = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, Rt = { class: "col-auto d-flex ms-auto" }, Dt = { key: 0 }, Gt = ["href"], qt = { class: "row" }, Pt = {
  id: "save_undo",
  class: "col-auto"
}, Nt = { class: "d-inline-block" }, It = ["innerHTML"], Ut = { class: "d-inline-block" }, Ht = ["innerHTML"], Bt = ["value"], Wt = ["name"], Qt = { class: "dropdown d-inline" }, Vt = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, Kt = {
  class: "dropdown-menu",
  id: "actionsul"
}, Xt = ["name", "onClick"], Jt = {
  id: "toolicons",
  class: "col-auto ms-auto ver-align-middle"
}, Yt = { class: "d-inline-block" }, Zt = { class: "d-inline-block" }, en = { class: "d-inline-block" }, ao = {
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
  setup(e, { emit: t }) {
    const o = e, w = t, y = Ee(), p = W(() => o.meta.report || {}), T = W(() => o.meta.preferences || {}), h = W(() => p.value.variableheight !== !1), s = W(() => o.meta.permissions || {}), u = W(() => o.meta.actions || []), _ = W(() => j(o.meta.title || "")), R = W(() => o.meta.help_url), G = W(() => {
      const g = o.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(g).sort().map(
        (a) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${a}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${j(b("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    let L = null, $ = null, x = null;
    const I = ee(null), Q = W(() => !!(I.value && I.value.zoom));
    function E() {
      const g = o.search && o.search.length > 0;
      return o.origin + (g ? o.search + "&format=json" : "?format=json");
    }
    function D() {
      const g = o.meta.colmodel || "";
      return g.trim() ? new Function("return [" + g + "];")() : [];
    }
    function te() {
      window.reportkey = o.meta.reportkey, window.preferences = o.meta.preferences || {}, window.favorites = o.meta.favorites || {}, window.initialfilter = o.meta.filters || void 0, window.default_sort = o.meta.default_sort || "", window.currency = "", window.actions = {};
      for (const g of u.value)
        try {
          window.actions[g.name] = new Function(g.function);
        } catch (n) {
          console.error("Invalid action function for", g.name, n);
        }
      if (o.meta.report_startdate && o.meta.report_enddate) {
        const g = (n) => new Date(String(n).replace(" ", "T"));
        window.horizonstart = g(o.meta.report_startdate), window.horizonend = g(o.meta.report_enddate), window.viewstart = new Date(window.horizonstart.getTime()), window.viewend = new Date(window.horizonend.getTime());
      }
      if (p.value.isTreeView && pt(o.meta.report_type) && (I.value = ft(o.meta.report_type, {
        prefix: y.prefix,
        t: b
      }), I.value && I.value.globals && Object.assign(window, I.value.globals)), zt(o.meta.spa_renderer)) {
        const g = Ct(o.meta.spa_renderer, {
          prefix: y.prefix,
          t: b
        });
        g && g.globals && Object.assign(window, g.globals);
      }
    }
    function ae() {
      const g = window.jQuery, n = p.value.editable && s.value.haschangeperm, a = p.value.editable && p.value.multiselect && !o.meta.is_popup && s.value.hasaddperm, r = {
        url: E(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        colModel: D(),
        rowNum: o.meta.pagesize,
        rowList: [
          `${o.meta.pagesize}:${o.meta.pagesize}`,
          `${5 * o.meta.pagesize}:${5 * o.meta.pagesize}`,
          `${10 * o.meta.pagesize}:${10 * o.meta.pagesize}`,
          `9999999:${b("All")}`
        ],
        autoencode: !0,
        pager: p.value.isTreeView ? null : "#gridpager",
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
        sortorder: o.meta.sord,
        sortname: o.meta.sidx,
        page: o.meta.page,
        hidegrid: !1,
        resizeStop: () => {
          p.value.isTreeView && window.gantt && window.gantt.redraw && window.gantt.redraw(), window.grid.saveColumnConfiguration();
        },
        scrollRows: !0,
        onSortCol: () => window.grid.saveColumnConfiguration(),
        onPaging: (f) => window.grid.saveColumnConfiguration(f),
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
            for (const m of window.gridTooltipList)
              m && typeof m.dispose == "function" && m.dispose();
          window.gridTooltipList = [];
          for (const m of document.querySelectorAll("#grid td"))
            !m.hasAttribute("data-bs-toggle") && m.scrollWidth > m.clientWidth && (m.setAttribute("data-bs-toggle", "tooltip"), m.setAttribute("data-bs-title", m.textContent), m.setAttribute("data-bs-placement", "left"));
          const f = document.querySelectorAll('#grid [data-bs-toggle="tooltip"]');
          window.gridTooltipList = [...f].map(
            (m) => new window.bootstrap.Tooltip(m, {
              container: "body",
              trigger: "hover",
              delay: m.hasAttribute("data-bs-delay") ? JSON.parse(m.getAttribute("data-bs-delay")) : { show: 500, hide: 1e3 }
            })
          );
        },
        loadError: function(f) {
          if (f.status === 401) {
            window.location.reload();
            return;
          }
          f.status === 200 ? (g("#curerror").html(b("Warning: no data found")), g("#grid").clearGridData()) : g("#curerror").html(b("Error") + ":&nbsp;" + f.status + "&nbsp;" + f.statusText);
        },
        loadComplete: function(f) {
          o.meta.message_when_empty && (g("#grid_empty_message").remove(), f.records === 0 && g(this).getGridParam("postData").filters === void 0 && g(this).parent().append(
            `<div id="grid_empty_message" style="text-align:center; margin-top:5em">${o.meta.message_when_empty}</div>`
          )), g("#curerror").html(""), I.value && I.value.afterLoad && I.value.afterLoad(f), window.upload.restoreSelection();
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (f) => {
              const m = f.item[f.cmName];
              return m == null || m === "";
            }
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (f) => {
              const m = f.item[f.cmName];
              return m == null || m === "";
            }
          },
          isnull: {
            operand: "is null",
            text: "is null",
            filter: (f) => {
              const m = f.item[f.cmName];
              return m == null || m === "";
            }
          }
        },
        height: p.value.height && (!h.value || !T.value.details || T.value.details === "bottom") ? T.value.height ? Math.max(150, T.value.height) : p.value.height : Math.max(150, g(window).height() - g("#grid").offset().top - (p.value.heightmargin || 85))
      };
      o.meta.is_popup ? r.onSelectRow = window.grid.setSelectedRow : n ? (r.cellEdit = !0, r.cellsubmit = "clientArray", r.editurl = o.origin, r.afterEditCell = window.grid.afterEditCell, r.beforeSaveCell = window.upload.select) : (r.onSelectRow = null, r.singleSelectClickMode = "toggle", r.multiselect = !1), a && (r.multiselect = !0, r.multiboxonly = !1, r.noCellSelection = !0, r.onSelectRow = function() {
        const f = g(this).jqGrid("getGridParam", "selarrrow").slice();
        window.grid.markSelectedRow(f.length), w("row-selected", f);
      }, r.onSelectAll = function(f, m) {
        w("row-selected", m ? f || [] : []);
      }, r.formatCell = function(f, m, S, A, H) {
        return window.editrow = A, window.editcol = H, S;
      }, r.beforeSelectRow = V), o.meta.filters && (r.postData = { filters: JSON.stringify(o.meta.filters) }), p.value.isTreeView && Object.assign(r, {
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
      }), g("#grid").jqGrid(r), p.value.frozenColumns > 0 && g("#grid").jqGrid("setFrozenColumns"), p.value.multiselect && !o.meta.is_popup && g("#cb_grid.cbox").click(window.grid.markAllRows), n && g("th").bindFirst("click", window.upload.validateSort);
      const i = g("#curfilter");
      window.grid.getFilterGroup(g("#grid"), window.initialfilter, !0, i), p.value.height && (!h.value || !T.value.details || T.value.details !== "bottom") && g("#grid").gridResize({
        handles: "s",
        minHeight: p.value.height,
        resize: () => {
          clearTimeout(L), L = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
        }
      });
    }
    function V(g, n) {
      const a = window.jQuery(this), r = this.rows, i = a.jqGrid("getGridParam", "selrow");
      if (!n.shiftKey && !n.ctrlKey && !n.target.matches('[type="checkbox"]') && a.jqGrid("resetSelection"), !n.shiftKey || !i) return !0;
      const f = r.namedItem(i), m = r.namedItem(g), S = a.jqGrid("getGridParam", "selarrrow"), A = f.rowIndex, H = m.rowIndex;
      for (let ie = Math.min(A, H); ie <= Math.max(A, H); ie++)
        ie !== m.rowIndex ? window.jQuery.inArray(r[ie].id, S) < 0 && a.jqGrid("setSelection", r[ie].id, !1) : window.jQuery.inArray(r[ie].id, S) >= 0 && a.jqGrid("setSelection", r[ie].id, !1);
      return !0;
    }
    function ne() {
      window.upload.save(o.saveCallback || void 0);
    }
    function ue() {
      window.upload.undo();
    }
    function oe(g) {
      window.jQuery("#actions").val(g), window.jQuery("#actions1 span").text(g), window.grid.runAction(g);
    }
    function K() {
      window.grid.showCopy();
    }
    function se() {
      window.grid.showUpdate(o.origin);
    }
    function ge() {
      window.grid.showDelete(o.origin);
    }
    function ve() {
      window.grid.showBucket();
    }
    function be() {
      window.grid.showExport(!0, o.meta.scenario_permissions);
    }
    function pe() {
      window.grid.showCustomize(!1);
    }
    function v() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(0.5);
    }
    function k() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(2);
    }
    function O() {
      window.import_show("", void 0, !0);
    }
    function P() {
      window.grid.resetFilter();
    }
    function F() {
      window.grid.showFilter();
    }
    function re(g) {
      window.grid.showFieldList(g.target);
    }
    function fe(g) {
      window.grid.keyDownSearch(g);
    }
    function _e() {
      const g = o.meta.model;
      g && (window.location.href = `${y.prefix}/data/${g.app_label}/${g.model_name}/add/`);
    }
    function ye() {
      const g = window.jQuery, n = document.getElementById("content-main");
      n && ($ = new ResizeObserver(() => {
        g("#grid").setGridWidth(g("#content-main").width());
      }), $.observe(n), x = () => {
        let a = g(window).height() - g("#grid").offset().top - 63;
        a < 150 && (a = 150), g("#grid").setGridWidth(g("#content-main").width()), p.value.height || g("#grid").setGridHeight(a);
      }, g(window).bind("resize", x));
    }
    function ze() {
      if (!s.value.hasaddperm || typeof window.isDragnDropUploadCapable == "function" && !window.isDragnDropUploadCapable()) return;
      const g = window.jQuery;
      g("#content-main").on("dragover", function(n) {
        if (n.originalEvent.dataTransfer.types)
          for (const a of n.originalEvent.dataTransfer.types)
            a === "Files" && (g("#content-main").addClass("dropfile"), n.stopPropagation(), n.preventDefault());
      }).on("dragleave", function(n) {
        g("#content-main").removeClass("dropfile"), n.stopPropagation(), n.preventDefault();
      }).on("drop", function(n) {
        n.originalEvent.dataTransfer.files.length > 0 && (window.import_show("", void 0, !0, void 0, n.originalEvent.dataTransfer.files), n.preventDefault());
      });
    }
    return Fe(async () => {
      await He(), te(), ae(), I.value && I.value.init && I.value.init(), ye(), ze(), w("grid-ready");
    }), Me(() => {
      const g = window.jQuery;
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const n of window.gridTooltipList)
          n && typeof n.dispose == "function" && n.dispose();
        window.gridTooltipList = [];
      }
      $ && ($.disconnect(), $ = null), x && (g(window).unbind("resize", x), x = null);
      try {
        g("#grid").data("jqGrid") && g("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (g, n) => {
      const a = Be("tooltip");
      return z(), C("div", null, [
        l("div", Tt, [
          l("div", St, [
            l("h1", jt, [
              Z(U(_.value), 1),
              l("small", null, [
                n[3] || (n[3] = Z("  ", -1)),
                p.value.filterable ? (z(), C("span", Ft, [
                  n[1] || (n[1] = l("span", { id: "curfilter" }, null, -1)),
                  n[2] || (n[2] = Z("   ", -1)),
                  l("div", Mt, [
                    l("input", {
                      id: "addsearch",
                      class: "form-control ps-2 pe-2",
                      placeholder: c(b)("Filter"),
                      role: "searchbox",
                      type: "text",
                      size: "15",
                      onInput: re,
                      onKeydown: fe
                    }, null, 40, Et),
                    M((z(), C("button", {
                      class: "input-group-text",
                      type: "button",
                      "data-bs-placement": "top",
                      "data-bs-offset": "0,5",
                      onClick: F
                    }, [...n[0] || (n[0] = [
                      l("i", { class: "fa fa-filter" }, null, -1)
                    ])])), [
                      [a, c(b)("Filter editor")]
                    ]),
                    M((z(), C("span", Lt, [
                      l("span", { innerHTML: G.value }, null, 8, Ot)
                    ])), [
                      [a, c(j)(c(b)("Bookmark your favorite report configurations"))]
                    ])
                  ]),
                  M((z(), C("div", At, [
                    l("div", null, [
                      l("i", {
                        id: "resetfilter",
                        onClick: P,
                        class: "fa fa-times fs-6"
                      })
                    ])
                  ])), [
                    [a, c(j)(c(b)("clear filters"))]
                  ])
                ])) : B("", !0),
                n[4] || (n[4] = Z("   ", -1)),
                n[5] || (n[5] = l("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          l("div", Rt, [
            R.value ? (z(), C("h1", Dt, [
              M((z(), C("a", {
                class: "ms-1",
                href: "/static/doc/" + R.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...n[6] || (n[6] = [
                l("span", { class: "fa fa-question" }, null, -1)
              ])], 8, Gt)), [
                [a, c(j)(c(b)("help"))]
              ])
            ])) : B("", !0)
          ])
        ]),
        l("div", qt, [
          l("div", Pt, [
            !p.value.is_popup && p.value.editable && s.value.haschangeperm ? (z(), C(ce, { key: 0 }, [
              M((z(), C("span", Nt, [
                l("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: ne,
                  innerHTML: c(j)(c(b)("Save"))
                }, null, 8, It)
              ])), [
                [a, c(j)(c(b)("save changes"))]
              ]),
              M((z(), C("span", Ut, [
                l("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: ue,
                  innerHTML: c(j)(c(b)("Undo"))
                }, null, 8, Ht)
              ])), [
                [a, c(j)(c(b)("undo changes"))]
              ]),
              u.value.length ? (z(), C(ce, { key: 0 }, [
                u.value.length === 1 ? (z(), C(ce, { key: 0 }, [
                  l("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: u.value[0].name
                  }, null, 8, Bt),
                  l("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "actions1",
                    name: u.value[0].name
                  }, U(c(j)(u.value[0].label)), 9, Wt)
                ], 64)) : (z(), C(ce, { key: 1 }, [
                  n[7] || (n[7] = l("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  l("div", Qt, [
                    l("button", Vt, [
                      l("span", null, U(c(j)(c(b)("select action"))), 1)
                    ]),
                    l("ul", Kt, [
                      (z(!0), C(ce, null, We(u.value, (r) => (z(), C("li", {
                        key: r.name
                      }, [
                        l("a", {
                          class: "dropdown-item",
                          name: r.name,
                          onClick: ke((i) => oe(r.name), ["prevent"])
                        }, U(c(j)(r.label)), 9, Xt)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : B("", !0)
            ], 64)) : B("", !0)
          ]),
          l("div", Jt, [
            s.value.hasaddperm ? M((z(), C("button", {
              key: 0,
              class: "btn btn-sm btn-primary",
              onClick: _e,
              "data-bs-placement": "top"
            }, [...n[8] || (n[8] = [
              l("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [a, c(b)("Create new object")]
            ]) : B("", !0),
            M((z(), C("span", Yt, [
              s.value.hasaddperm && !p.value.is_popup && p.value.canDuplicate ? (z(), C("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                disabled: "",
                id: "copy_selected",
                onClick: K,
                "data-bs-placement": "top"
              }, [...n[9] || (n[9] = [
                l("span", { class: "fa fa-copy" }, null, -1)
              ])])) : B("", !0)
            ])), [
              [a, c(j)(c(b)("Copy selected objects"))]
            ]),
            M((z(), C("span", Zt, [
              s.value.haschangeperm && !p.value.is_popup ? (z(), C("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                id: "edit_selected",
                disabled: "",
                onClick: se,
                "data-bs-placement": "top"
              }, [...n[10] || (n[10] = [
                l("span", { class: "fa fa-edit" }, null, -1)
              ])])) : B("", !0)
            ])), [
              [a, c(b)("Update objects")]
            ]),
            M((z(), C("span", en, [
              s.value.hasdeleteperm && !p.value.is_popup ? (z(), C("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                id: "delete_selected",
                disabled: "",
                "data-bs-placement": "top",
                onClick: ge
              }, [...n[11] || (n[11] = [
                l("span", { class: "fa fa-minus" }, null, -1)
              ])])) : B("", !0)
            ])), [
              [a, c(j)(c(b)("Delete selected objects"))]
            ]),
            p.value.hasTimeBuckets ? M((z(), C("button", {
              key: 1,
              class: "btn btn-sm btn-primary",
              onClick: ve,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...n[12] || (n[12] = [
              l("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [a, c(j)(c(b)("set time horizon"))]
            ]) : B("", !0),
            s.value.hasaddperm ? M((z(), C("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: O
            }, [...n[13] || (n[13] = [
              l("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [a, c(j)(c(b)("Import CSV or Excel file"))]
            ]) : B("", !0),
            M((z(), C("button", {
              class: "btn btn-sm btn-primary",
              onClick: be,
              "data-bs-placement": "top"
            }, [...n[14] || (n[14] = [
              l("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [a, c(j)(c(b)("export as CSV or Excel file"))]
            ]),
            M((z(), C("button", {
              id: "customize",
              class: "btn btn-sm btn-primary",
              onClick: pe,
              "data-bs-placement": "top"
            }, [...n[15] || (n[15] = [
              l("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [a, c(j)(c(b)("customize"))]
            ]),
            Q.value ? (z(), C(ce, { key: 3 }, [
              M((z(), C("button", {
                id: "zoomin",
                class: "btn btn-sm btn-primary",
                onClick: v,
                "data-bs-placement": "top"
              }, [...n[16] || (n[16] = [
                l("span", { class: "fa fa-search-plus" }, null, -1)
              ])])), [
                [a, c(j)(c(b)("zoom in"))]
              ]),
              M((z(), C("button", {
                id: "zoomout",
                class: "btn btn-sm btn-primary",
                onClick: k,
                "data-bs-placement": "top"
              }, [...n[17] || (n[17] = [
                l("span", { class: "fa fa-search-minus" }, null, -1)
              ])])), [
                [a, c(j)(c(b)("zoom out"))]
              ])
            ], 64)) : B("", !0)
          ])
        ]),
        tt(g.$slots, "before-table"),
        n[18] || (n[18] = Qe('<div class="row" id="main-row" style="text-align:center;"><div id="content-main" class="col" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped" style="background-color:white;"></table><div id="gridpager"></div></div><span id="resize-handle" class="fa fa-bars handle" style="display:none;"></span></div>', 1))
      ]);
    };
  }
};
function tn(e, t) {
  return null;
}
const nn = { class: "row mt-3" }, on = { class: "col" }, rn = { style: { position: "relative" } }, sn = {
  key: 0,
  id: "filterform"
}, an = { class: "input-group d-inline-flex w-auto" }, ln = ["placeholder"], dn = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, un = ["innerHTML"], cn = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, pn = { class: "col-auto d-flex ms-auto" }, fn = { key: 0 }, mn = ["href"], wn = { class: "row" }, hn = {
  id: "save_undo",
  class: "col-auto"
}, gn = { class: "d-inline-block" }, bn = ["innerHTML"], yn = { class: "d-inline-block" }, vn = ["innerHTML"], _n = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, kn = {
  key: 0,
  class: "btn-group",
  role: "group"
}, xn = {
  key: 0,
  id: "graph",
  style: { clear: "both", height: "400px", padding: "10px" }
}, lo = {
  __name: "FrepplePivotGrid",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" },
    rendererFactory: { type: Function, default: null }
  },
  setup(e) {
    const t = e, o = Ee(), w = nt(), y = W(() => t.meta.report || {}), p = W(() => t.meta.permissions || {}), T = W(() => j(t.meta.post_title || t.meta.title || "")), h = W(() => t.meta.help_url), s = W(() => t.meta.mode || "table"), u = W(() => Array.isArray(t.meta.args) && t.meta.args.length > 0);
    let _ = null, R = null;
    const G = W(() => {
      const v = t.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(v).sort().map(
        (O) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${O}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${j(b("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    function L() {
      const v = t.search && t.search.length > 0;
      return t.origin + (v ? t.search + "&format=json" : "?format=json");
    }
    function $(v, k) {
      return !v || !v.trim() ? k : new Function("return [" + v + "];")();
    }
    function x(v, k) {
      return !v || !v.trim() ? k : new Function("return (" + v + ");")();
    }
    function I() {
      const v = $(t.meta.colmodel, []), k = t.meta.preferences || {};
      if (s.value === "graph")
        return [
          ...v,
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
      const O = [
        ...v,
        {
          name: "columns",
          label: " ",
          sortable: !1,
          width: k.label_width || 150,
          align: "left",
          formatter: window.grid.pivotcolumns,
          search: !1,
          frozen: !0,
          title: !1
        }
      ];
      for (const P of t.meta.timebuckets || [])
        O.push({
          name: P.name,
          label: P.history ? `<i style="font-weight:normal">${P.name}</i>` : P.name,
          history: !!P.history,
          startdate: P.startdate,
          enddate: P.enddate,
          sortable: !1,
          width: 90,
          align: "center",
          formatter: (F, re, fe) => _.crosses(F, re, fe),
          search: !1,
          title: !1,
          headerTitle: P.header
        });
      return O;
    }
    function Q() {
      window.reportkey = t.meta.reportkey, window.preferences = t.meta.preferences || {}, window.favorites = t.meta.favorites || {}, window.initialfilter = t.meta.filters || void 0, window.default_sort = t.meta.default_sort || "", window.currency = "", window.cross = x(
        t.meta.cross_list ? "[" + t.meta.cross_list + "]" : "",
        []
      ), window.cross_idx = x(t.meta.cross_idx, []), window.timebuckets = t.meta.timebuckets || [];
      const v = {
        prefix: o.prefix,
        t: b,
        dateStyleWithHours: !!t.meta.date_style_with_hours,
        store: o,
        extra: t.meta.extra || {}
      };
      t.rendererFactory ? _ = t.rendererFactory(v) : _ = tn(t.meta.renderer), _ && (_.init(window.cross, window.cross_idx, window.timebuckets), typeof _.installGlobals == "function" && _.installGlobals());
    }
    function E() {
      const v = window.jQuery, k = y.value.editable && p.value.haschangeperm, O = u.value || s.value === "graph", P = {
        url: L(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        colModel: I(),
        rowNum: t.meta.pagesize,
        rowList: [
          `${t.meta.pagesize}:${t.meta.pagesize}`,
          `${5 * t.meta.pagesize}:${5 * t.meta.pagesize}`,
          `${10 * t.meta.pagesize}:${10 * t.meta.pagesize}`,
          `9999999:${b("All")}`
        ],
        pager: "#gridpager",
        viewrecords: !0,
        pagingDuringEditing: "cancel",
        sortingDuringEditing: "cancel",
        reloadingDuringEditing: "cancel",
        sortorder: t.meta.sord,
        sortname: t.meta.sidx,
        iconSet: "fontAwesome",
        guiStyle: "bootstrap5Primary",
        hidegrid: !1,
        gridComplete: function() {
          if (v("#tooltip").css("display", "none"), window.bootstrap && window.bootstrap.Tooltip) {
            if (window.pivotTooltipList && window.pivotTooltipList.length)
              for (const re of window.pivotTooltipList)
                re && typeof re.dispose == "function" && re.dispose();
            window.pivotTooltipList = [];
            const F = document.querySelectorAll('#grid .fa-warning[data-bs-toggle="tooltip"]');
            window.pivotTooltipList = [...F].map(
              (re) => window.bootstrap.Tooltip.getOrCreateInstance(re, {
                container: "body",
                trigger: "hover",
                placement: re.getAttribute("data-bs-placement") || "left",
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
        onPaging: (F) => window.grid.saveColumnConfiguration(F),
        autowidth: !0,
        shrinkToFit: s.value !== "table",
        searching: {
          multipleSearch: !0,
          multipleGroup: !0,
          closeOnEscape: !0,
          searchOnEnter: !0,
          searchOperators: !0,
          zIndex: 5e3,
          width: 700
        },
        loadError: function(F) {
          if (F.status === 401) {
            window.location.reload();
            return;
          }
          v("#load_grid").show(), F.status === 200 ? (v("#curerror").html(b("Warning: no data found")), v("#grid").clearGridData()) : v("#curerror").html(b("Error") + ":&nbsp;" + F.status + "&nbsp;" + F.statusText);
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (F) => F.item[F.cmName] === void 0 || F.item[F.cmName] === null || F.item[F.cmName] === ""
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (F) => F.item[F.cmName] === void 0 || F.item[F.cmName] === null || F.item[F.cmName] === ""
          }
        },
        height: y.value.height ? y.value.height : Math.max(150, v(window).height() - v("#grid").offset().top - y.value.heightmargin)
      };
      k ? (P.cellsubmit = "clientArray", P.editurl = t.origin, P.beforeSaveCell = window.upload.select) : (P.onSelectRow = function() {
        v(this).resetSelection();
      }, P.formatCell = function(F, re, fe, _e, ye) {
        return window.editrow = _e, window.editcol = ye, fe;
      }), t.meta.filters && (P.postData = { filters: JSON.stringify(t.meta.filters) }, P.search = !0), O && _ && (P.loadComplete = (F) => _.drawGraphs(F)), v("#grid").jqGrid(P), s.value === "table" && v("#grid").jqGrid("setFrozenColumns"), t.meta.filters && window.grid.getFilterGroup(v("#grid"), t.meta.filters, !0, v("#curfilter")), k && v("th").bindFirst("click", window.upload.validateSort);
    }
    function D(v) {
      t.search && t.search.length;
      const k = (t.search || "").replace(/[?&]mode=(table|graph)/, ""), O = `${k}${k.length ? "&" : "?"}mode=${v}`;
      w.push(w.currentRoute.value.path + O);
    }
    function te() {
      window.upload.save();
    }
    function ae() {
      window.upload.undo();
    }
    function V() {
      window.grid.showBucket();
    }
    function ne() {
      window.grid.showExport(!1, t.meta.scenario_permissions);
    }
    function ue() {
      window.grid.showCustomize(!0);
    }
    function oe() {
      window.import_show("", void 0, !0);
    }
    function K() {
      window.grid.resetFilter();
    }
    function se() {
      window.grid.showFilter();
    }
    function ge(v) {
      window.grid.showFieldList(v.target);
    }
    function ve(v) {
      window.grid.keyDownSearch(v);
    }
    Fe(async () => {
      if (await He(), Q(), u.value && be(), E(), y.value.height) {
        const v = window.jQuery;
        v("#grid").gridResize({
          handles: "s",
          minHeight: y.value.height,
          resize: () => {
            clearTimeout(R), R = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
          }
        });
      }
      window.addEventListener("resize", pe);
    });
    function be() {
      const v = window.jQuery;
      if (!document.getElementById("graph")) return;
      const O = v(window).height();
      v("#graph").width(v(window).width() - 60).height(O > 800 || O < 550 ? s.value === "graph" ? 360 : 400 : O - 450);
    }
    function pe() {
      const v = window.jQuery;
      (u.value || s.value === "graph") && v("#grid").jqGrid("getGridParam", "width") !== v("#content-main").width() && (be(), clearTimeout(R), R = setTimeout(() => v("#grid").trigger("reloadGrid"), 200)), v("#grid").setGridWidth(v("#content-main").width());
    }
    return Me(() => {
      const v = window.jQuery;
      if (window.removeEventListener("resize", pe), window.pivotTooltipList && window.pivotTooltipList.length) {
        for (const k of window.pivotTooltipList)
          k && typeof k.dispose == "function" && k.dispose();
        window.pivotTooltipList = [];
      }
      try {
        v("#grid").data("jqGrid") && v("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (v, k) => {
      const O = Be("tooltip");
      return z(), C("div", null, [
        l("div", nn, [
          l("div", on, [
            l("h1", rn, [
              Z(U(T.value), 1),
              l("small", null, [
                k[5] || (k[5] = Z("  ", -1)),
                y.value.filterable && !u.value ? (z(), C("span", sn, [
                  k[3] || (k[3] = l("span", { id: "curfilter" }, null, -1)),
                  k[4] || (k[4] = Z("   ", -1)),
                  l("div", an, [
                    l("input", {
                      id: "addsearch",
                      class: "form-control",
                      placeholder: c(b)("Filter"),
                      role: "searchbox",
                      type: "text",
                      size: "15",
                      onInput: ge,
                      onKeydown: ve
                    }, null, 40, ln),
                    M((z(), C("button", {
                      class: "input-group-text",
                      type: "button",
                      "data-bs-placement": "top",
                      "data-bs-offset": "0,5",
                      onClick: se
                    }, [...k[2] || (k[2] = [
                      l("i", { class: "fa fa-filter" }, null, -1)
                    ])])), [
                      [O, c(b)("Filter editor")]
                    ]),
                    M((z(), C("span", dn, [
                      l("span", { innerHTML: G.value }, null, 8, un)
                    ])), [
                      [O, c(j)(c(b)("Bookmark your favorite report configurations"))]
                    ])
                  ]),
                  M((z(), C("div", cn, [
                    l("div", null, [
                      l("i", {
                        id: "resetfilter",
                        onClick: K,
                        class: "fa fa-times fs-6"
                      })
                    ])
                  ])), [
                    [O, c(j)(c(b)("clear filters"))]
                  ])
                ])) : B("", !0),
                k[6] || (k[6] = Z("   ", -1)),
                k[7] || (k[7] = l("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          l("div", pn, [
            h.value ? (z(), C("h1", fn, [
              M((z(), C("a", {
                class: "ms-1",
                href: "/static/doc/" + h.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...k[8] || (k[8] = [
                l("span", { class: "fa fa-question" }, null, -1)
              ])], 8, mn)), [
                [O, c(j)(c(b)("help"))]
              ])
            ])) : B("", !0)
          ])
        ]),
        l("div", wn, [
          l("div", hn, [
            !e.meta.is_popup && y.value.editable && p.value.haschangeperm ? (z(), C(ce, { key: 0 }, [
              M((z(), C("span", gn, [
                l("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: te,
                  innerHTML: c(j)(c(b)("Save"))
                }, null, 8, bn)
              ])), [
                [O, c(j)(c(b)("save changes"))]
              ]),
              M((z(), C("span", yn, [
                l("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: ae,
                  innerHTML: c(j)(c(b)("Undo"))
                }, null, 8, vn)
              ])), [
                [O, c(j)(c(b)("undo changes"))]
              ])
            ], 64)) : B("", !0)
          ]),
          l("div", _n, [
            y.value.hasTimeBuckets && !u.value ? (z(), C("div", kn, [
              M((z(), C("button", {
                "data-bs-placement": "top",
                class: De(["btn", "btn-sm", "btn-primary", s.value === "table" ? "active" : ""]),
                type: "button",
                id: "gridmode",
                name: "mode",
                onClick: k[0] || (k[0] = (P) => D("table"))
              }, [...k[9] || (k[9] = [
                l("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])], 2)), [
                [O, c(j)(c(b)("display table"))]
              ]),
              M((z(), C("button", {
                "data-bs-placement": "top",
                class: De(["btn", "btn-sm", "btn-primary", s.value === "graph" ? "active" : ""]),
                type: "button",
                id: "graphmode",
                name: "mode",
                onClick: k[1] || (k[1] = (P) => D("graph"))
              }, [...k[10] || (k[10] = [
                l("span", {
                  class: "fa fa-picture-o fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])], 2)), [
                [O, c(j)(c(b)("display graph"))]
              ])
            ])) : B("", !0),
            y.value.hasTimeBuckets ? M((z(), C("button", {
              key: 1,
              class: "btn btn-sm btn-primary",
              onClick: V,
              "data-bs-placement": "top"
            }, [...k[11] || (k[11] = [
              l("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [O, c(j)(c(b)("set time horizon"))]
            ]) : B("", !0),
            y.value.editable && p.value.haschangeperm ? M((z(), C("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary",
              onClick: oe,
              "data-bs-placement": "top"
            }, [...k[12] || (k[12] = [
              l("span", {
                id: "csvimport",
                class: "fa fa-arrow-up"
              }, null, -1)
            ])])), [
              [O, c(j)(c(b)("Import CSV or Excel file"))]
            ]) : B("", !0),
            M((z(), C("button", {
              class: "btn btn-sm btn-primary",
              onClick: ne,
              "data-bs-placement": "top"
            }, [...k[13] || (k[13] = [
              l("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [O, c(j)(c(b)("export as CSV or Excel file"))]
            ]),
            M((z(), C("button", {
              class: "btn btn-sm btn-primary",
              onClick: ue,
              "data-bs-placement": "top"
            }, [...k[14] || (k[14] = [
              l("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [O, c(j)(c(b)("customize"))]
            ])
          ])
        ]),
        u.value ? (z(), C("div", xn)) : B("", !0),
        k[15] || (k[15] = Qe('<div class="row"><div id="content-main" class="col-md-12" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped pivotgrid"></table></div><div id="gridpager" class="col-md-12"></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
      ]);
    };
  }
}, $n = {
  id: "timebuckets",
  class: "modal fade",
  role: "dialog",
  tabindex: "-1"
}, zn = { class: "modal-dialog" }, Cn = {
  class: "modal-content",
  style: { width: "500px" }
}, Tn = { class: "modal-header" }, Sn = { class: "modal-title" }, jn = ["aria-label"], Fn = { class: "modal-body" }, Mn = {
  class: "row",
  style: { "padding-bottom": "15px" }
}, En = { class: "col" }, Ln = {
  class: "dropdown",
  style: { display: "inline" }
}, On = {
  class: "form-control d-inline w-auto dropdown-toggle",
  type: "button",
  id: "horizonbuckets1",
  "data-bs-toggle": "dropdown",
  "aria-haspopup": "true",
  "aria-expanded": "true"
}, An = {
  class: "dropdown-menu",
  id: "horizonbucketsul"
}, Rn = ["onClick"], Dn = { class: "row mb-3" }, Gn = { class: "col" }, qn = ["checked"], Pn = { class: "row" }, Nn = { class: "col" }, In = ["checked"], Un = {
  class: "dropdown",
  style: { display: "inline" }
}, Hn = {
  style: { "padding-left": "6px", "padding-right": "6px" },
  class: "form-control w-auto d-inline dropdown-toggle",
  type: "button",
  id: "horizonunit1",
  "data-bs-toggle": "dropdown",
  "aria-haspopup": "true",
  "aria-expanded": "false"
}, Bn = {
  class: "dropdown-menu",
  id: "horizonunitul",
  style: { top: "auto" }
}, Wn = { class: "modal-footer justify-content-between" }, Qn = {
  type: "button",
  class: "btn btn-secondary",
  "data-bs-dismiss": "modal"
}, uo = {
  __name: "TimeBucketsModal",
  setup(e) {
    const t = Ee(), { horizon: o } = et(t), w = W(() => o.value.buckets || []), y = ee(o.value.user.horizonbuckets || ""), p = ee(o.value.user.horizonstart || ""), T = ee(o.value.user.horizonend || ""), h = ee(!!o.value.user.horizontype), s = ee(o.value.user.horizonbefore || 0), u = ee(o.value.user.horizonlength || 12), _ = ee(o.value.user.horizonunit || "day"), R = W(() => _.value === "week" ? b("weeks") : _.value === "month" ? b("months") : b("days"));
    Ue(
      () => o.value.user,
      (L) => {
        L && (y.value = L.horizonbuckets || y.value, p.value = L.horizonstart || p.value, T.value = L.horizonend || T.value, h.value = !!L.horizontype, s.value = L.horizonbefore ?? s.value, u.value = L.horizonlength ?? u.value, _.value = L.horizonunit || _.value);
      }
    );
    async function G() {
      try {
        await t.saveHorizon({
          horizonbuckets: y.value,
          horizonstart: p.value || "",
          horizonend: T.value || "",
          horizontype: h.value ? "1" : "0",
          horizonbefore: String(s.value ?? 0),
          horizonlength: String(u.value ?? 1),
          horizonunit: _.value
        });
      } catch (L) {
        console.error("Failed to save the time horizon", L);
      }
      window.location.reload();
    }
    return (L, $) => (z(), C("div", $n, [
      l("div", zn, [
        l("div", Cn, [
          l("div", Tn, [
            l("h5", Sn, U(c(j)(c(b)("time buckets"))), 1),
            l("button", {
              type: "button",
              class: "btn-close",
              "data-bs-dismiss": "modal",
              "aria-label": c(b)("Close")
            }, null, 8, jn)
          ]),
          l("div", Fn, [
            l("div", Mn, [
              l("div", En, [
                Z(U(c(j)(c(b)("bucket size"))) + "   ", 1),
                l("div", Ln, [
                  l("button", On, [
                    Z(U(y.value) + "  ", 1),
                    $[9] || ($[9] = l("span", { class: "caret" }, null, -1))
                  ]),
                  l("ul", An, [
                    (z(!0), C(ce, null, We(w.value, (x) => (z(), C("li", { key: x }, [
                      l("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: ke((I) => y.value = x, ["prevent"])
                      }, U(c(b)(x)), 9, Rn)
                    ]))), 128))
                  ])
                ])
              ])
            ]),
            l("div", Dn, [
              l("div", Gn, [
                l("input", {
                  type: "radio",
                  class: "ms-0 form-check-input align-text-bottom",
                  name: "horizontype",
                  value: "0",
                  checked: !h.value,
                  onChange: $[0] || ($[0] = (x) => h.value = !1)
                }, null, 40, qn),
                Z("   " + U(c(j)(c(b)("from"))) + "  ", 1),
                M(l("input", {
                  name: "horizonstart",
                  type: "date",
                  class: "form-control w-auto d-inline",
                  "onUpdate:modelValue": $[1] || ($[1] = (x) => p.value = x)
                }, null, 512), [
                  [$e, p.value]
                ]),
                Z("  " + U(c(b)("till")) + "  ", 1),
                M(l("input", {
                  name: "horizonend",
                  type: "date",
                  class: "form-control w-auto d-inline",
                  "onUpdate:modelValue": $[2] || ($[2] = (x) => T.value = x)
                }, null, 512), [
                  [$e, T.value]
                ])
              ])
            ]),
            l("div", Pn, [
              l("div", Nn, [
                l("input", {
                  type: "radio",
                  class: "ms-0 form-check-input align-text-bottom",
                  name: "horizontype",
                  value: "1",
                  checked: h.value,
                  onChange: $[3] || ($[3] = (x) => h.value = !0)
                }, null, 40, In),
                Z("   " + U(c(j)(c(b)("from"))) + " ", 1),
                M(l("input", {
                  style: { width: "4.5em" },
                  name: "horizonbefore",
                  type: "number",
                  class: "form-control d-inline arrows ps-2 pe-2",
                  min: "0",
                  max: "99",
                  "onUpdate:modelValue": $[4] || ($[4] = (x) => s.value = x)
                }, null, 512), [
                  [
                    $e,
                    s.value,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                Z("  " + U(c(b)("before till")) + " ", 1),
                M(l("input", {
                  style: { width: "4.5em" },
                  name: "horizonlength",
                  type: "number",
                  class: "form-control d-inline arrows ps-2 pe-2",
                  min: "1",
                  max: "99",
                  "onUpdate:modelValue": $[5] || ($[5] = (x) => u.value = x)
                }, null, 512), [
                  [
                    $e,
                    u.value,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                $[10] || ($[10] = Z("  ", -1)),
                l("div", Un, [
                  l("button", Hn, U(R.value), 1),
                  l("ul", Bn, [
                    l("li", null, [
                      l("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: $[6] || ($[6] = ke((x) => _.value = "day", ["prevent"]))
                      }, U(c(b)("days")), 1)
                    ]),
                    l("li", null, [
                      l("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: $[7] || ($[7] = ke((x) => _.value = "week", ["prevent"]))
                      }, U(c(b)("weeks")), 1)
                    ]),
                    l("li", null, [
                      l("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: $[8] || ($[8] = ke((x) => _.value = "month", ["prevent"]))
                      }, U(c(b)("months")), 1)
                    ])
                  ])
                ]),
                Z("  " + U(c(b)("after current date")), 1)
              ])
            ])
          ]),
          l("div", Wn, [
            l("button", Qn, U(c(j)(c(b)("Cancel"))), 1),
            l("button", {
              type: "button",
              class: "btn btn-primary",
              onClick: G
            }, U(c(b)("OK")), 1)
          ])
        ])
      ])
    ]));
  }
};
export {
  ao as FreppleGrid,
  lo as FrepplePivotGrid,
  Zn as OP_MOUNT,
  eo as OP_MOUNTED,
  to as OP_UNMOUNT,
  no as OP_UNMOUNTED,
  ro as REQUIRED_D3,
  Ge as THEME_BOOTSTRAP_ID,
  qe as THEME_FONTS_ID,
  uo as TimeBucketsModal,
  he as apiFetch,
  Jn as apiGet,
  it as apiPost,
  Ne as applyTheme,
  j as capfirst,
  lt as ensureD3,
  ot as getCsrfToken,
  Yn as interpolate,
  Ke as isD3Ready,
  oo as requestWidget,
  Ve as resolveD3,
  dt as resolveGraph,
  b as t,
  Ee as useBootstrapStore,
  io as useD3,
  so as useReportMeta
};
