import { reactive as je, computed as Ze, openBlock as v, createElementBlock as E, createVNode as de, Transition as Ie, withCtx as Ae, createElementVNode as S, normalizeClass as Ne, toDisplayString as L, createCommentVNode as B, normalizeStyle as et, renderSlot as Re, ref as Se, onMounted as tt, onBeforeUnmount as nt, resolveDirective as ot, unref as m, createBlock as at, createTextVNode as rt, withModifiers as Fe, Fragment as ve, withDirectives as ze, renderList as Me, vShow as st } from "vue";
import { useSpaStore as Xe, getCsrfToken as P, t as k, apiFetch as le, apiGet as it, apiPost as Ce, useReportScreen as lt, NotFound as ct, capfirst as O, FreppleGrid as dt } from "@spa";
let Ve = {};
function D(n) {
  return n && n.closest ? n.closest("#commandlist .card") : null;
}
function ut(n) {
  const a = document.querySelector("#entity span");
  a && (a.textContent = n);
  const s = document.getElementById("loaddatafile");
  s && (s.value = n);
}
function ft(n, a) {
  const s = document.querySelector("#weekstart1 span");
  s && (s.textContent = n);
  const r = document.getElementById("weekstart");
  r && (r.value = String(a));
}
function mt(n, a) {
  if (n.classList.contains("chck_all")) {
    const s = n.getAttribute("name"), r = s === "alldata" ? "data" : s === "alladmin" ? "admin" : null;
    return r ? (a.querySelectorAll(`.chck_entity[data-tables="${r}"]`).forEach((u) => {
      u.checked = n.checked;
    }), !0) : !1;
  }
  if (n.classList.contains("chck_entity")) {
    const s = n.getAttribute("data-tables"), r = [...a.querySelectorAll(`.chck_entity[data-tables="${s}"]`)], u = a.querySelector(
      `.chck_all[name="${s === "data" ? "alldata" : "alladmin"}"]`
    );
    return u && (u.checked = r.length > 0 && r.every((h) => h.checked)), !0;
  }
  return !1;
}
function Oe(n) {
  const a = n.querySelector("#erase");
  if (!a) return;
  const s = n.querySelector(".empty_entity[data-tables='data']:checked") || n.querySelector(".empty_entity[data-tables='admin']:checked") || n.querySelector(".empty_entity[data-tables='archive']:checked");
  a.disabled = !s;
}
function Ue(n, a, s = /* @__PURE__ */ new Set()) {
  if (s.has(a)) return;
  s.add(a);
  const r = Ve[a] || [];
  if (!r.length) return;
  const u = [...n.querySelectorAll(".empty_entity[data-tables='data']")].filter(
    (h) => r.indexOf(h.value) >= 0
  );
  u.forEach((h) => {
    h.checked = !0;
  }), u.forEach((h) => Ue(n, h.value, s));
}
function pt(n, a) {
  if (n.classList.contains("empty_all")) {
    const s = n.getAttribute("name"), r = s === "alldata" ? "data" : s === "alladmin" ? "admin" : s === "allhistory" ? "archive" : null;
    return r ? (a.querySelectorAll(`.empty_entity[data-tables="${r}"]`).forEach((u) => {
      u.checked = n.checked;
    }), Oe(a), !0) : !1;
  }
  if (n.classList.contains("empty_entity")) {
    const s = n.getAttribute("data-tables"), r = s === "data" ? "alldata" : s === "admin" ? "alladmin" : "allhistory", u = [...a.querySelectorAll(`.empty_entity[data-tables="${s}"]`)], h = a.querySelector(`.empty_all[name="${r}"]`);
    if (h && (h.checked = u.length > 0 && u.every((x) => x.checked)), n.checked && s === "data") {
      const x = n.getAttribute("id") || "";
      Ue(a, x.substring(6));
    }
    return Oe(a), !0;
  }
  return !1;
}
const gt = /^([\w+-.%]+@[\w-.]+\.[A-Za-z]{2,},?)+$/;
function Ge(n) {
  const s = [...n.querySelectorAll("[data-email-file]")].filter((A) => A.checked).map((A) => A.getAttribute("data-email-file")), r = n.querySelector("#report");
  r && (r.value = s.join(","));
  const u = n.querySelector("#emails"), h = n.querySelector("#emailreport");
  if (!u || !h) return;
  const x = u.value !== "" && gt.test(u.value);
  u.setAttribute(
    "data-bs-title",
    x ? u.dataset.msgEmpty || "" : u.dataset.msgInvalid || ""
  );
  const q = window.bootstrap && window.bootstrap.Tooltip;
  if (q)
    try {
      if (x) {
        const A = q.getInstance(u);
        A && A.hide();
      } else {
        const A = q.getInstance(u);
        A && A.dispose(), q.getOrCreateInstance(u).show();
      }
    } catch {
    }
  h.disabled = !(s.length > 0 && x);
}
function ht(n, a) {
  if (!a.querySelector("#emails")) return !1;
  const s = a.querySelectorAll("[data-email-file]");
  if (!s.length) return !1;
  if (n.id === "allcheckboxes")
    s.forEach((r) => {
      r.checked = n.checked;
    });
  else if (n.hasAttribute("data-email-file")) {
    const r = a.querySelector("#allcheckboxes");
    r && (r.checked = [...s].every((u) => u.checked));
  } else
    return !1;
  return Ge(a), !0;
}
function yt(n, a) {
  if (!a.querySelector("#upload_report")) return !1;
  const s = a.querySelectorAll("[data-upload-file]");
  if (!s.length) return !1;
  if (n.id === "upload_allcheckboxes")
    s.forEach((x) => {
      x.checked = n.checked;
    });
  else if (n.hasAttribute("data-upload-file")) {
    const x = a.querySelector("#upload_allcheckboxes");
    x && (x.checked = [...s].every((q) => q.checked));
  } else
    return !1;
  const r = [...s].filter((x) => x.checked).map((x) => x.getAttribute("data-upload-file")), u = a.querySelector("#upload_report");
  u && (u.value = r.join(","));
  const h = a.querySelector("#uploadreport");
  return h && (h.disabled = r.length === 0), !0;
}
function H(n) {
  const a = document.getElementById("scenariotoast");
  if (!a) return;
  a.style.position = "absolute", a.style.left = "50%", a.style.zIndex = "1";
  const s = a.querySelector("span");
  s && (s.textContent = n);
  const r = window.bootstrap && window.bootstrap.Toast;
  if (r)
    try {
      r.getOrCreateInstance(a, { delay: 5e3 }).show();
    } catch {
    }
}
function Ee(n) {
  return !n || n === "default" ? "" : `/${n}`;
}
function We(n, a) {
  const s = new URLSearchParams();
  for (const [r, u] of Object.entries(a))
    u != null && s.append(r, u);
  return fetch(n, {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": P()
    },
    body: s
  });
}
async function Pe(n, a, s) {
  const r = a && a.prefix || "", u = await We(
    `${r}/execute/scenario_${n}/`,
    {}
  ).catch(() => null);
  if (u && u.status === 401) {
    window.location.reload();
    return;
  }
  u && u.ok ? (H(`Launched ${n} scenario task`), s && s(), Ye(a)) : H(`An error occurred while ${n}ing scenario`);
}
const bt = 1800 * 1e3, _ = /* @__PURE__ */ new Map(), ie = /* @__PURE__ */ new Set();
let De = 0;
async function ce(n) {
  try {
    const a = await it("/spa/api/bootstrap/", n);
    if (a && a.scenario)
      return n.scenario = a.scenario, !0;
  } catch {
  }
  return !1;
}
function Ye(n, a = 3) {
  De = a, ce(n).catch(() => {
  });
}
async function wt(n, a) {
  try {
    const s = await fetch(
      `${n || ""}/execute/api/status/?id=${encodeURIComponent(a)}`,
      {
        method: "GET",
        credentials: "same-origin",
        headers: {
          "X-Requested-With": "XMLHttpRequest",
          "X-CSRFToken": P()
        }
      }
    );
    if (!s.ok) return { httpError: s.status };
    const r = await s.json();
    return r && (r[a] || r[String(a)]) || null;
  } catch {
    return null;
  }
}
async function qe(n, a) {
  let s = null;
  try {
    s = await We(`${n}/execute/api/scenario_copy/`, a);
  } catch {
    return { error: "Request failed" };
  }
  if (s.status === 401)
    return window.location.reload(), { error: "Session expired" };
  try {
    const r = await s.json();
    if (r && r.taskid) return { taskid: r.taskid };
    if (r && r.message) return { message: r.message };
  } catch {
  }
  return {};
}
function He(n, a, s) {
  const r = n && n.prefix || "", u = s === void 0 ? `${r}/execute/downloadfromfolder/${a}/` : `${r}/execute/downloadfromfolder/${a}/${encodeURIComponent(s)}/`;
  window.open(u, "_blank");
}
function kt(n = {}) {
  const a = Xe(), { onDataChanged: s, onCommandsChanged: r } = n, u = je({
    visible: !1,
    title: "",
    message: "",
    type: "info",
    confirmMode: !1,
    resolve: null
  });
  function h(o, t, e = "error") {
    u.title = o, u.message = t, u.type = e, u.confirmMode = !1, u.resolve = null, u.visible = !0;
  }
  function x(o, t) {
    return new Promise((e) => {
      u.title = o, u.message = t, u.type = "warning", u.confirmMode = !0, u.resolve = e, u.visible = !0;
    });
  }
  function q(o) {
    if (u.visible = !1, u.resolve) {
      const t = u.resolve;
      u.resolve = null, t(!!o);
    }
  }
  async function A(o) {
    try {
      r && await r();
    } catch {
    }
    await ce(a);
    for (const t of o)
      t.status === "Done" ? H(
        t.destination ? `${t.verb} finished: ${t.destination}` : `${t.verb} finished`
      ) : h(k("Error"), t.message || `${t.verb} failed`, "error");
  }
  function U(o, t) {
    return o ? (_.set(o, { ...t, launchedAt: Date.now() }), !0) : !1;
  }
  function G(o) {
    if (De > 0) {
      De -= 1;
      try {
        r && r();
      } catch {
      }
      ce(a).catch(() => {
      });
    }
    if (_.size === 0) return;
    const t = Date.now();
    for (const [c, f] of [..._])
      t - f.launchedAt > bt && _.delete(c);
    if (_.size === 0) return;
    const e = o && o.rows || [], l = o && o.lastcompleted || 0, i = [];
    for (const [c, f] of [..._]) {
      const b = e.find((y) => String(y.id) === String(c)), p = b && b.status;
      p === "Done" || p === "Failed" || p === "Canceled" ? i.push({ taskid: c, status: p, message: b.message, ...f }) : !b && l && Number(c) === Number(l) ? i.push({ taskid: c, status: "Done", ...f }) : !b && !ie.has(c) && (ie.add(c), wt(f.base, c).then(
        (y) => {
          if (ie.delete(c), !!_.has(c) && y) {
            if (y.httpError === 401) {
              window.location.reload();
              return;
            }
            if (y.httpError) {
              _.delete(c), r && r(), ce(a).catch(() => {
              });
              return;
            }
            (y.status === "Done" || y.status === "Failed" || y.status === "Canceled") && (_.delete(c), A([
              { taskid: c, status: y.status, message: y.message, ...f }
            ]));
          }
        },
        () => ie.delete(c)
      ));
    }
    if (i.length) {
      for (const c of i) _.delete(c.taskid);
      A(i);
    }
  }
  function W() {
    return {
      url: `${a && a.prefix || ""}/execute/launch/importworkbook/`,
      success(t) {
        const e = document.getElementById("uploadResponse");
        e && (e.innerHTML = t, e.getAttribute("data-scrolled") !== "true" && (e.scrollTop = e.scrollHeight - e.clientHeight));
        const l = document.getElementById("cancelbutton");
        l && (l.textContent = k("Close"));
        const i = document.getElementById("importbutton");
        i && (i.style.display = "none");
        const c = document.getElementById("animatedcog");
        c && (c.style.visibility = "hidden");
        const f = document.getElementById("cancelimportbutton");
        f && (f.style.display = "none");
        const b = document.getElementById("copytoclipboard");
        b && document.queryCommandSupported && document.queryCommandSupported("copy") && (b.style.display = ""), s && s();
      },
      xhrFields: {
        onprogress(t) {
          const e = document.getElementById("uploadResponse");
          if (!e || !t.currentTarget) return;
          e.innerHTML = t.currentTarget.response;
          const l = e.querySelectorAll(".recordcount"), i = l[l.length - 1], c = e.querySelectorAll("[data-cnt]"), f = c[c.length - 1];
          i && f && (i.textContent = k("%s records processed").replace(
            "%s",
            f.getAttribute("data-cnt")
          )), e.getAttribute("data-scrolled") !== "true" && (e.setAttribute("data-scrolled", e.scrollHeight - e.clientHeight), e.scrollTop = e.scrollHeight - e.clientHeight);
        }
      },
      error(t) {
        if (t && t.status == 401) {
          window.location.reload();
          return;
        }
        const e = document.getElementById("cancelimportbutton");
        e && (e.style.display = "none");
        const l = document.getElementById("copytoclipboard");
        l && (l.style.display = "");
        const i = document.getElementById("animatedcog");
        i && (i.style.visibility = "hidden");
        const c = document.getElementById("uploadResponse");
        c && (c.scrollTop = c.scrollHeight);
      }
    };
  }
  async function j(o, t) {
    if (!t || !t.length) return;
    const e = o.querySelector("#fileuploadform"), l = o.querySelector("#fileuploadlabel"), i = o.querySelector("#fileuploadmsg1"), c = o.querySelector("#fileuploadmsg2"), f = o.querySelector("#fileuploadmsg3"), b = new FormData(e || void 0);
    if (e) {
      const p = e.querySelector("#fileupload");
      p && p.files && p.files.length && b.delete("fileupload");
    }
    for (const p of t) b.append(p.name, p);
    if (l && l.classList.add("d-none"), t.length === 1 && i) {
      const p = i.querySelector("span");
      p && (p.textContent = k("Uploading file %s").replace("%s", t[0].name)), i.classList.remove("d-none");
    } else if (c) {
      const p = c.querySelector("span");
      p && (p.textContent = k("Uploading %s files").replace("%s", t.length)), c.classList.remove("d-none");
    }
    try {
      const p = a && a.prefix || "", y = await fetch(`${p}/execute/uploadtofolder/0/`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "X-CSRFToken": P() },
        body: b
      });
      if (!y.ok) {
        const F = await y.text().catch(() => "");
        throw new Error(F || `Request failed (${y.status})`);
      }
      window.location.reload();
    } catch (p) {
      if (i && i.classList.add("d-none"), c && c.classList.add("d-none"), f) {
        const y = f.querySelector("span");
        y && (y.innerHTML = p && p.message || ""), f.classList.remove("d-none");
      }
      l && l.classList.remove("d-none");
    }
  }
  function Y(o, t) {
    const e = o.closest(".row"), l = e && e.getAttribute("data-file");
    l && t.querySelectorAll(`[data-file="${CSS.escape(l)}"]`).forEach((i) => i.classList.toggle("d-none"));
  }
  function Q(o) {
    const t = o.querySelector(".add-export-extension"), e = o.querySelector(".add-export-type");
    if (!t || !e) return;
    const l = t.textContent.trim(), i = l === ".json" || l === ".json.gz", c = e.nextElementSibling ? e.nextElementSibling.querySelector('[data-value="report"]') : null, f = c && c.closest("li");
    f && f.classList.toggle("d-none", i), i && e.getAttribute("data-value") === "report" && (e.textContent = "SQL query", e.setAttribute("data-value", "sql"), N(e));
  }
  function N(o) {
    const t = o.getAttribute("data-value"), e = o.closest(".col");
    e && e.querySelectorAll(".optional").forEach((l) => {
      l.classList.toggle("d-none", l.getAttribute("data-type") !== t);
    });
  }
  function J(o) {
    const t = o.closest(".dropdown"), e = t && t.querySelector(".dropdown-toggle");
    return e ? (e.textContent = o.textContent, e.setAttribute("data-value", o.getAttribute("data-value")), e) : null;
  }
  function $(o, t) {
    const e = o.querySelector(t);
    return e ? e.getAttribute("data-value") : null;
  }
  async function ue(o, t) {
    const e = o.closest(".row");
    if (!e) return;
    const l = e.querySelector(".add-export-name"), i = e.querySelector(".add-export-extension"), c = {
      name: (l ? l.value : "") + (i ? i.textContent : ""),
      type: $(e, ".add-export-type")
    };
    if (e.getAttribute("data-file") !== "adding-a-new-export" && (c.currentname = e.getAttribute("data-file")), c.type === "sql") {
      const f = e.querySelector(".add-export-sql");
      c.sql = f ? f.value : "";
    } else if (c.type === "report") {
      c.report = $(e, ".add-export-report"), c.bucket = $(e, ".add-export-bucket");
      const f = e.querySelector(".add-export-horizon");
      c.horizon = f ? f.value : "", c.horizonbucket = $(e, ".add-export-horizonbucket");
    } else c.type === "customreport" && (c.report = $(e, ".add-export-customreport"));
    try {
      await Ce("/execute/exports/", c, a), window.location.reload();
    } catch (f) {
      h(k("Error"), f && f.detail || String(f && f.message || f), "error");
    }
  }
  async function K(o) {
    const t = o.closest(".row"), e = t && t.getAttribute("data-file");
    if (e)
      try {
        await Ce("/execute/exports/", { delete: e }, a), window.location.reload();
      } catch (l) {
        h(k("Error"), l && l.detail || String(l && l.message || l), "error");
      }
  }
  async function fe(o, t) {
    const e = t === void 0;
    if (await x(
      k("Delete file"),
      e ? k("You are about to delete all files") : k("You are about to delete file %s").replace("%s", t)
    ))
      try {
        const i = a && a.prefix || "", f = await fetch(
          `${i}/execute/deletefromfolder/${o}/${encodeURIComponent(e ? "AllFiles" : t)}/`,
          {
            method: "DELETE",
            credentials: "same-origin",
            headers: {
              "X-Requested-With": "XMLHttpRequest",
              "X-CSRFToken": P()
            }
          }
        );
        if (f.status === 401) {
          window.location.reload();
          return;
        }
        if (!f.ok) throw new Error(await f.text().catch(() => ""));
        window.location.reload();
      } catch {
      }
  }
  function me(o) {
    return String(o || "").split(" ").map((t) => t.trim()).filter(Boolean).map((t) => {
      const e = t.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
      return e ? Number(e[1]) * 3600 + Number(e[2]) * 60 + Number(e[3] || 0) : -1;
    }).filter((t) => t >= 0 && t < 86400).sort((t, e) => t - e);
  }
  function I(o) {
    const t = (c) => {
      const f = o.querySelector(c);
      return f ? f.value : "";
    }, e = (c) => {
      const f = o.querySelector(c);
      return f ? f.checked : !1;
    }, l = [...o.querySelectorAll(".data-task")].flatMap((c) => {
      const f = c.querySelector("[data-field='task-name']"), b = f && f.getAttribute("data-value");
      if (!b) return [];
      const p = c.querySelector("[data-field='task-arguments']"), y = c.querySelector("[data-field='task-abort-on-failure']");
      return [
        {
          name: b,
          arguments: p ? p.value : "",
          abort_on_failure: y ? y.checked : !1
        }
      ];
    }), i = o.querySelector("[data-field='task-timezone']");
    return {
      name: t("[data-field='name']"),
      oldname: o.getAttribute("data-schedule-name") || "",
      email_failure: t("[data-field='email_failure']"),
      email_success: t("[data-field='email_success']"),
      timezone: i ? i.textContent.trim() : "",
      data: {
        starttime: me(t("[data-field='starttime']")),
        monday: e("[data-field='monday']"),
        tuesday: e("[data-field='tuesday']"),
        wednesday: e("[data-field='wednesday']"),
        thursday: e("[data-field='thursday']"),
        friday: e("[data-field='friday']"),
        saturday: e("[data-field='saturday']"),
        sunday: e("[data-field='sunday']"),
        tasks: l
      }
    };
  }
  async function R(o, t) {
    const e = o.closest("[data-schedule-name]");
    if (!e) return;
    const l = I(e);
    try {
      const i = await Ce("/execute/scheduletasks/", l, a), c = typeof i == "string" ? i : "";
      if (l.oldname === "") {
        const f = t.querySelector("#scheduledtask_headertemplate");
        if (f) {
          const b = f.cloneNode(!0);
          b.removeAttribute("id"), b.setAttribute("data-schedule-name", l.name);
          const p = b.querySelector("[data-field='name']");
          p && (p.textContent = l.name);
          const y = b.querySelector("[data-field='next-run']");
          y && (y.textContent = c);
          const F = b.querySelector("input[name='schedule']");
          F && (F.value = l.name), e.parentElement.insertBefore(b, e), b.classList.remove("d-none");
        }
      } else {
        const f = e.previousElementSibling;
        if (f) {
          const b = f.querySelector("[data-field='name']");
          b && (b.textContent = l.name);
          const p = f.querySelector("[data-field='next-run']");
          p && (p.textContent = c);
          const y = f.querySelector("input[name='schedule']");
          y && (y.value = l.name), f.setAttribute("data-schedule-name", l.name), f.classList.remove("d-none");
        }
      }
      e.setAttribute("data-schedule-name", l.name), e.classList.add("d-none");
    } catch (i) {
      if (i && i.status === 401) {
        window.location.reload();
        return;
      }
      h(k("Error"), i && i.detail || String(i && i.message || i), "error");
    }
  }
  function z(o) {
    const t = o.target;
    if (!t || !t.closest) return;
    const e = t.closest("#entityul a");
    if (e) {
      ut(e.textContent.trim());
      return;
    }
    const l = t.closest("#weekstartul a");
    if (l) {
      const d = l.parentElement, w = d && d.parentElement ? [...d.parentElement.children] : [];
      ft(l.textContent.trim(), w.indexOf(d));
      return;
    }
    const i = t.closest('[data-action="set-dropdown-value"]');
    if (i) {
      o.preventDefault(), J(i);
      return;
    }
    const c = t.closest('[data-action="set-export-type"]');
    if (c) {
      o.preventDefault();
      const d = J(c);
      d && N(d);
      return;
    }
    const f = t.closest('[data-action="set-export-extension"]');
    if (f) {
      o.preventDefault();
      const d = D(f), w = f.closest(".col"), g = w && w.querySelector(".add-export-extension");
      g && (g.textContent = f.getAttribute("data-extension")), w ? Q(w) : d && d.querySelectorAll(".col").forEach(Q);
      return;
    }
    const b = t.closest('[data-action="import-workbook"]');
    if (b) {
      o.preventDefault(), window.import_show && window.import_show(
        b.getAttribute("data-title") || "",
        null,
        !0,
        W()
      );
      return;
    }
    const p = t.closest('[data-action="toggle-export"]');
    if (p) {
      const d = D(p);
      d && Y(p, d);
      return;
    }
    const y = t.closest('[data-action="save-export"]');
    if (y) {
      o.preventDefault(), D(y) && ue(y);
      return;
    }
    const F = t.closest('[data-action="delete-export"]');
    if (F) {
      o.preventDefault(), K(F);
      return;
    }
    const he = t.closest('[data-action="download-export"]');
    if (he) {
      He(a, he.getAttribute("data-folder") || "1", he.getAttribute("data-file") || void 0);
      return;
    }
    const oe = t.closest('[data-action="delete-export-file"]');
    if (oe) {
      const d = oe.hasAttribute("data-all");
      fe(
        oe.getAttribute("data-folder") || "1",
        d ? void 0 : oe.getAttribute("data-file")
      );
      return;
    }
    const ye = t.closest('[data-action="download-import"]');
    if (ye) {
      He(a, ye.getAttribute("data-folder") || "0", ye.getAttribute("data-file") || void 0);
      return;
    }
    const ae = t.closest('[data-action="delete-import"]');
    if (ae) {
      const d = ae.hasAttribute("data-all"), w = d ? void 0 : ae.getAttribute("data-file"), g = d ? k("You are about to delete all files") : k("You are about to delete file %s").replace("%s", w || "");
      x(k("Delete file"), g).then((C) => {
        if (!C) return;
        const Qe = a && a.prefix || "", Je = d ? "AllFiles" : w;
        fetch(
          `${Qe}/execute/deletefromfolder/${ae.getAttribute("data-folder") || "0"}/${encodeURIComponent(Je)}/`,
          {
            method: "DELETE",
            credentials: "same-origin",
            headers: {
              "X-Requested-With": "XMLHttpRequest",
              "X-CSRFToken": P()
            }
          }
        ).then(
          (Ke) => {
            Ke.status, window.location.reload();
          },
          () => {
          }
        );
      });
      return;
    }
    const Le = t.closest('[data-action="edit-schedule"]');
    if (Le) {
      o.preventDefault();
      const d = Le.closest("[data-schedule-name]");
      d && (d.classList.add("d-none"), d.nextElementSibling && d.nextElementSibling.classList.remove("d-none"));
      return;
    }
    const _e = t.closest('[data-action="close-schedule"]');
    if (_e) {
      o.preventDefault();
      const d = _e.closest("[data-schedule-name]");
      if (!d) return;
      !d.getAttribute("data-schedule-name") && !d.getAttribute("id") ? d.remove() : d.getAttribute("data-schedule-name") && (d.classList.add("d-none"), d.previousElementSibling && d.previousElementSibling.classList.remove("d-none"));
      return;
    }
    const Te = t.closest('[data-action="delete-schedule"]');
    if (Te) {
      o.preventDefault();
      const d = Te.closest("[data-schedule-name]");
      if (!d) return;
      const w = d.getAttribute("data-schedule-name") || "";
      le(
        "/execute/scheduletasks/",
        { method: "DELETE", body: JSON.stringify({ name: w }) },
        a
      ).then(
        () => {
          d.previousElementSibling && d.previousElementSibling.remove(), d.remove();
        },
        (g) => {
          if (g && g.status === 401) {
            window.location.reload();
            return;
          }
          h(k("Error"), g && g.detail || String(g && g.message || g), "error");
        }
      );
      return;
    }
    const be = t.closest('[data-action="add-schedule"]');
    if (be) {
      o.preventDefault();
      const d = D(be), w = d && d.querySelector("#scheduledtask_template"), g = be.closest(".row");
      if (w && g) {
        const C = w.cloneNode(!0);
        C.removeAttribute("id"), g.parentElement.insertBefore(C, g), C.classList.remove("d-none");
      }
      return;
    }
    const Be = t.closest('[data-action="delete-task"]');
    if (Be) {
      o.preventDefault();
      const d = Be.closest(".data-task");
      d && d.remove();
      return;
    }
    const re = t.closest('[data-action="move-task-down"]') || t.closest('[data-action="move-task-up"]');
    if (re) {
      o.preventDefault();
      const d = re.closest(".data-task");
      if (!d) return;
      re.hasAttribute("data-action") && re.getAttribute("data-action") === "move-task-down" ? d.nextElementSibling && d.nextElementSibling.after(d) : d.previousElementSibling && d.previousElementSibling.before(d);
      return;
    }
    const we = t.closest('[data-action="add-task"]');
    if (we) {
      o.preventDefault();
      const d = D(we), w = d && d.querySelector("#scheduledtask_tasktemplate"), g = we.closest(".row");
      if (w && g) {
        const C = w.cloneNode(!0);
        C.removeAttribute("id"), g.parentElement.insertBefore(C, g), C.classList.remove("d-none");
      }
      return;
    }
    const ke = t.closest('[data-action="save-schedule"]');
    if (ke) {
      o.preventDefault();
      const d = D(ke);
      d && R(ke, d);
      return;
    }
    const se = t.closest(".scenariocopy");
    if (se) {
      o.preventDefault();
      const d = se.getAttribute("data-source"), w = se.getAttribute("data-bs-target"), g = Ee(d);
      qe(g, {
        copy: 1,
        source: d,
        destination: w,
        dumpfile: se.getAttribute("dumpfile")
      }).then((C) => {
        H("Launched copy task"), C && C.taskid ? U(C.taskid, { verb: "Copy", destination: w, base: g }) : r && r();
      });
      return;
    }
    const $e = t.closest(".scenariorelease");
    if ($e) {
      o.preventDefault();
      const d = $e.getAttribute("data-bs-target"), w = Ee(d);
      qe(w, {
        release: 1,
        database: d
      }).then((g) => {
        if (g && g.error && g.error !== "Session expired") {
          h(k("Error"), g.error, "error");
          return;
        }
        H("Launched releasing task"), w === (a.prefix || "") ? window.location.href = "/" : (r && r(), Ye(a, 12));
      });
      return;
    }
    const xe = t.closest(".scenariopromote");
    if (xe) {
      o.preventDefault();
      const d = xe.getAttribute("data-source"), w = xe.getAttribute("data-bs-target"), g = Ee(d);
      qe(g, {
        promote: 1,
        source: d,
        destination: w
      }).then((C) => {
        H("Launched promotion task"), C && C.taskid ? U(C.taskid, { verb: "Promote", destination: w, base: g }) : r && r();
      });
      return;
    }
    const V = t.closest(".scenario_theme");
    if (V) {
      o.preventDefault();
      const d = D(V), w = V.closest("[data-bs-target]"), g = w && w.getAttribute("data-bs-target");
      le(
        "/execute/launch/scenario_copy/",
        {
          method: "POST",
          body: new URLSearchParams({
            scenario: g || "",
            theme: V.getAttribute("data-theme") || ""
          })
        },
        a
      ).then(
        () => {
          if (d) {
            const C = d.querySelector(
              `[data-bs-target="${g}"] .dropdown-toggle`
            );
            C && (C.textContent = V.getAttribute("data-theme"));
          }
          a.database === g && window.location.reload();
        },
        () => {
        }
      );
      return;
    }
    if (t.closest("#addScenarioBtn")) {
      o.preventDefault(), Pe("add", a, r);
      return;
    }
    t.closest("#removeScenarioBtn") && (o.preventDefault(), Pe("delete", a, r));
  }
  function Z(o) {
    const t = o.target;
    if (!t) return;
    if (t.id === "loaddatacb2") {
      const l = document.getElementById("emptyvar");
      l && (l.value = t.checked);
      return;
    }
    if (t.id === "loaddatacb1") {
      const l = document.getElementById("regeneratevar");
      l && (l.value = t.checked);
      return;
    }
    if (t.id === "fileupload") {
      const l = D(t);
      l && j(l, t.files);
      return;
    }
    if (t.classList && t.classList.contains("scenariolabel")) {
      le(
        "/execute/launch/scenario_copy/",
        {
          method: "POST",
          body: new URLSearchParams({
            update: 1,
            scenario: t.getAttribute("data-bs-target") || "",
            description: t.value || ""
          })
        },
        a
      ).catch(() => {
      });
      return;
    }
    const e = D(t);
    e && (mt(t, e) || pt(t, e) || ht(t, e) || yt(t, e));
  }
  function M(o) {
    const t = o.target;
    if (!t || t.id !== "emails") return;
    const e = D(t);
    e && e.querySelector("[data-email-file]") && Ge(e);
  }
  function ee(o) {
    const t = o.target;
    !t || t.tagName !== "FORM" || o.defaultPrevented || t.action.includes("/execute/launch/exportworkbook/") || (o.preventDefault(), fetch(t.action, {
      method: "POST",
      credentials: "same-origin",
      headers: {
        "X-Requested-With": "XMLHttpRequest",
        "X-CSRFToken": P()
      },
      body: new FormData(t, o.submitter || void 0)
    }).then(async (e) => {
      if (e.status === 401) {
        window.location.reload();
        return;
      }
      if (!e.ok)
        throw new Error(
          await e.text().catch(() => `Request failed (${e.status})`)
        );
      s && s(), r && r();
    }).catch((e) => h(k("Error"), e && e.message || String(e), "error")));
  }
  function pe(o) {
    const t = o.target;
    !t || !t.closest || t.closest(".drophere") && o.preventDefault();
  }
  function ge(o) {
    const t = o.target;
    if (!t || !t.closest) return;
    const e = t.closest(".drophere");
    if (!e) return;
    o.preventDefault();
    const l = e.querySelector("#addfiles2import");
    l && l.classList.add("bg-info");
  }
  function te(o) {
    const t = o.target;
    if (!t || !t.closest) return;
    const e = t.closest(".drophere");
    if (!e) return;
    const l = e.querySelector("#addfiles2import");
    l && l.classList.remove("bg-info");
  }
  function ne(o) {
    const t = o.target;
    if (!t || !t.closest) return;
    const e = t.closest(".drophere");
    if (!e) return;
    o.preventDefault(), o.stopPropagation();
    const l = D(e), i = e.querySelector("#addfiles2import");
    i && i.classList.remove("bg-info"), l && o.dataTransfer && o.dataTransfer.files && j(l, o.dataTransfer.files);
  }
  function X(o) {
    Ve = o && typeof o == "object" ? o : {};
  }
  return {
    dialog: u,
    closeDialog: q,
    onCommandClick: z,
    onCommandChange: Z,
    onCommandInput: M,
    onCommandSubmit: ee,
    onGridData: G,
    onCommandDragOver: pe,
    onCommandDragEnter: ge,
    onCommandDragLeave: te,
    onCommandDrop: ne,
    setModelDependencies: X
  };
}
function T(n) {
  return window.gettext ? window.gettext(n) : n;
}
function xt(n, a, s) {
  const r = "<button class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%' onclick='cancelTask(" + s.id + ")'>" + T("Cancel") + "</button>";
  return n === "Failed" ? "<span class='bg-danger' style='display:block; margin:-5px; line-height:32px'>" + T("failed") + "</span>" : n === "Waiting" ? T("waiting") + "&nbsp;&nbsp;" + r : n === "Done" ? T("done") : n === "Canceled" ? T("canceled") : s.cancelable === "True" || s.cancelable === !0 ? n + "&nbsp;&nbsp;" + r : n;
}
function St(n) {
  window.jQuery.ajax({
    url: n,
    type: "POST",
    error: window.ajaxerror || function() {
    }
  });
}
function vt(n, a, s) {
  if (typeof n > "u" || n === null) return "";
  const r = s.id, u = "class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%'";
  return s.name === "backup" ? "<a " + u + ' href="' + window.url_prefix + "/execute/logdownload/" + r + '/">' + T("download") + "</a>&nbsp;<a " + u + ` onclick="deletebutton('` + window.url_prefix + "/execute/logdelete/" + r + `/')">` + T("Delete") + "</a>" : "<a " + u + ' href="' + window.url_prefix + "/execute/logfrepple/" + r + '/">' + T("view") + "</a>";
}
function Ct(n) {
  const a = window.interpolate ? window.interpolate(T("You are about to cancel task %s"), [n]) : T("You are about to cancel task") + " " + n;
  window.confirm(a) && window.jQuery.ajax({
    url: window.url_prefix + "/execute/cancel/" + n + "/",
    type: "POST",
    success: () => window.jQuery("#grid").trigger("reloadGrid", [{ current: !0 }]),
    error: (s) => {
      s.status === 401 ? window.location.reload() : window.alert(s.responseText);
    }
  });
}
function Et() {
  return { globals: { status: xt, logbutton: vt, cancelTask: Ct, deletebutton: St } };
}
const qt = (n, a) => {
  const s = n.__vccOpts || n;
  for (const [r, u] of a)
    s[r] = u;
  return s;
}, At = { class: "modal-content" }, Dt = { class: "modal-header" }, Lt = { class: "modal-title" }, _t = {
  key: 0,
  class: "mb-3"
}, Tt = { class: "mb-0" }, Bt = {
  key: 1,
  class: "mt-3"
}, $t = { class: "modal-footer justify-content-between" }, It = {
  key: 0,
  class: "modal-backdrop fade show"
}, Rt = {
  __name: "InfoDialog",
  props: {
    modelValue: {
      type: Boolean,
      default: !1
    },
    title: {
      type: String,
      default: "Warning"
    },
    message: {
      type: String,
      default: ""
    },
    details: {
      type: String,
      default: ""
    },
    type: {
      type: String,
      default: "info",
      // 'error', 'warning', 'info'
      validator: (n) => ["error", "warning", "info"].includes(n)
    },
    closable: {
      type: Boolean,
      default: !1
    },
    scrollable: {
      type: Boolean,
      default: !0
    },
    centered: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["update:modelValue", "close"],
  setup(n, { emit: a }) {
    const s = n, r = a, u = Ze({
      get: () => s.modelValue,
      set: (q) => r("update:modelValue", q)
    }), h = () => {
      u.value = !1, r("close");
    }, x = (q) => {
      q.target === q.currentTarget && h();
    };
    return (q, A) => (v(), E("div", null, [
      de(Ie, { name: "modal-fade" }, {
        default: Ae(() => [
          u.value ? (v(), E("div", {
            key: 0,
            class: "modal fade show",
            style: { display: "block", "z-index": "10000" },
            tabindex: "-1",
            role: "dialog",
            onClick: x
          }, [
            S("div", {
              class: Ne(["modal-dialog", { "modal-dialog-centered": n.centered }])
            }, [
              S("div", At, [
                S("div", Dt, [
                  S("h5", Lt, L(n.title), 1),
                  n.closable ? (v(), E("button", {
                    key: 0,
                    type: "button",
                    class: "btn-close",
                    "aria-label": "Close",
                    onClick: h
                  })) : B("", !0)
                ]),
                S("div", {
                  class: "modal-body",
                  style: et(n.scrollable ? { maxHeight: "350px", overflow: "auto" } : null)
                }, [
                  n.message ? (v(), E("div", _t, [
                    S("p", Tt, L(n.message), 1)
                  ])) : B("", !0),
                  n.details ? (v(), E("div", Bt, L(n.details), 1)) : B("", !0),
                  Re(q.$slots, "content", {}, void 0, !0)
                ], 4),
                S("div", $t, [
                  Re(q.$slots, "actions", {}, () => [
                    A[0] || (A[0] = S("div", null, null, -1)),
                    S("button", {
                      type: "button",
                      class: "btn btn-primary",
                      onClick: h
                    }, " Close ")
                  ], !0)
                ])
              ])
            ], 2)
          ])) : B("", !0)
        ]),
        _: 3
      }),
      de(Ie, { name: "modal-backdrop-fade" }, {
        default: Ae(() => [
          u.value ? (v(), E("div", It)) : B("", !0)
        ]),
        _: 1
      })
    ]));
  }
}, Ft = /* @__PURE__ */ qt(Rt, [["__scopeId", "data-v-541d02e5"]]), zt = {
  key: 0,
  class: "text-center mt-5"
}, Mt = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Ot = { class: "d-flex justify-content-end mb-1" }, Pt = {
  class: "row",
  id: "tasks"
}, Ht = { class: "col" }, jt = {
  key: 0,
  class: "row mb-2",
  id: "commandlist"
}, Nt = { class: "col-12" }, Xt = ["data-widget"], Vt = ["onClick"], Ut = { class: "fs-5 me-auto card-title" }, Gt = ["onClick"], Wt = ["data-task", "innerHTML"], Yt = { class: "d-flex gap-2 w-100" }, Qt = {
  __name: "ExecuteView",
  setup(n) {
    const a = () => Et(), s = Xe(), {
      dialog: r,
      closeDialog: u,
      onCommandClick: h,
      onCommandChange: x,
      onCommandInput: q,
      onCommandSubmit: A,
      onGridData: U,
      onCommandDragOver: G,
      onCommandDragEnter: W,
      onCommandDragLeave: j,
      onCommandDrop: Y,
      setModelDependencies: Q
    } = kt({ onDataChanged: te, onCommandsChanged: ee }), { meta: N, loading: J, error: $, isNotFound: ue, reload: K, origin: fe, search: me } = lt(["grid"]), I = Se({ column1: [], column2: [] }), R = je({}), z = Se(!0), Z = Se(!1);
    let M = null;
    async function ee() {
      try {
        const t = await le("/spa/api/execute/", {}, s);
        I.value = { column1: t.column1 || [], column2: t.column2 || [] }, Q(t.models || {}), Z.value = I.value.column1.length === 0 && I.value.column2.length === 0;
        for (const e of ["column1", "column2"])
          for (const l of I.value[e])
            l.name in R || (R[l.name] = !!l.collapsed);
      } catch {
      }
    }
    function pe(t) {
      R[t.name] = !R[t.name];
    }
    function ge(t) {
      window.open("/static/doc/" + t);
    }
    function te() {
      window.jQuery("#grid").length && window.jQuery("#grid").trigger("reloadGrid", [{ current: !0 }]);
    }
    function ne() {
      X(), M = setInterval(te, 5e3), z.value = !0;
    }
    function X() {
      M && clearInterval(M), M = null, z.value = !1;
    }
    function o() {
      z.value ? X() : ne();
    }
    return tt(async () => {
      await ee(), ne();
    }), nt(X), (t, e) => {
      const l = ot("tooltip");
      return v(), E("div", null, [
        m(J) ? (v(), E("div", zt, [...e[14] || (e[14] = [
          S("div", {
            class: "spinner-border",
            role: "status",
            "aria-hidden": "true"
          }, null, -1)
        ])])) : m(ue) ? (v(), at(m(ct), { key: 1 })) : m($) ? (v(), E("div", Mt, [
          rt(L(m(k)("Failed to load this report.")) + " ", 1),
          S("a", {
            href: "",
            class: "text-decoration-underline ms-2",
            onClick: e[0] || (e[0] = Fe((...i) => m(K) && m(K)(...i), ["prevent"]))
          }, L(m(k)("Retry")), 1)
        ])) : m(N) ? (v(), E(ve, { key: 3 }, [
          S("div", Ot, [
            ze((v(), E("button", {
              class: "btn btn-sm btn-primary",
              id: "autorefresh",
              type: "button",
              onClick: o
            }, [
              S("span", {
                class: Ne(["fa", z.value ? "fa-pause" : "fa-refresh"])
              }, null, 2)
            ])), [
              [l, m(O)(m(k)("autorefresh"))]
            ])
          ]),
          de(m(dt), {
            meta: m(N),
            origin: m(fe),
            search: m(me),
            "formatter-factory": a,
            onGridData: m(U)
          }, null, 8, ["meta", "origin", "search", "onGridData"]),
          S("div", Pt, [
            S("div", Ht, [
              S("h1", null, L(m(O)(m(k)("launch tasks"))), 1)
            ])
          ]),
          Z.value ? (v(), E("div", jt, [
            S("div", Nt, L(m(k)("Sorry, You don't have any execute permissions...")), 1)
          ])) : (v(), E("div", {
            key: 1,
            class: "row mb-2",
            id: "commandlist",
            onClick: e[1] || (e[1] = (...i) => m(h) && m(h)(...i)),
            onChange: e[2] || (e[2] = (...i) => m(x) && m(x)(...i)),
            onInput: e[3] || (e[3] = (...i) => m(q) && m(q)(...i)),
            onSubmit: e[4] || (e[4] = (...i) => m(A) && m(A)(...i)),
            onDragover: e[5] || (e[5] = (...i) => m(G) && m(G)(...i)),
            onDragenter: e[6] || (e[6] = (...i) => m(W) && m(W)(...i)),
            onDragleave: e[7] || (e[7] = (...i) => m(j) && m(j)(...i)),
            onDrop: e[8] || (e[8] = (...i) => m(Y) && m(Y)(...i))
          }, [
            (v(), E(ve, null, Me(["column1", "column2"], (i) => S("div", {
              key: i,
              class: "col-lg-6 col-12 widget-list"
            }, [
              (v(!0), E(ve, null, Me(I.value[i], (c) => (v(), E("div", {
                key: c.name,
                class: "card mb-2 widget",
                "data-widget": c.name
              }, [
                S("div", {
                  class: "card-header d-flex align-items-center",
                  role: "button",
                  onClick: (f) => pe(c)
                }, [
                  S("h5", Ut, L(m(O)(c.title)), 1),
                  c.help_url ? (v(), E("span", {
                    key: 0,
                    class: "fa fa-question align-middle w-auto me-2",
                    onClick: Fe((f) => ge(c.help_url), ["stop"])
                  }, null, 8, Gt)) : B("", !0)
                ], 8, Vt),
                ze(S("div", {
                  class: "card-body collapse show",
                  "data-task": "#" + c.name,
                  innerHTML: c.html
                }, null, 8, Wt), [
                  [st, !R[c.name]]
                ])
              ], 8, Xt))), 128))
            ])), 64))
          ], 32))
        ], 64)) : B("", !0),
        de(Ft, {
          modelValue: m(r).visible,
          "onUpdate:modelValue": e[12] || (e[12] = (i) => m(r).visible = i),
          title: m(r).title,
          message: m(r).message,
          type: m(r).type,
          closable: "",
          scrollable: !1,
          onClose: e[13] || (e[13] = (i) => m(u)(!1))
        }, {
          actions: Ae(() => [
            S("div", Yt, [
              m(r).confirmMode ? (v(), E("button", {
                key: 0,
                type: "button",
                class: "btn btn-secondary flex-fill",
                onClick: e[9] || (e[9] = (i) => m(u)(!1))
              }, L(m(O)(m(k)("Cancel"))), 1)) : B("", !0),
              m(r).confirmMode ? (v(), E("button", {
                key: 1,
                type: "button",
                class: "btn btn-danger flex-fill",
                onClick: e[10] || (e[10] = (i) => m(u)(!0))
              }, L(m(O)(m(k)("Confirm"))), 1)) : (v(), E("button", {
                key: 2,
                type: "button",
                class: "btn btn-primary flex-fill",
                onClick: e[11] || (e[11] = (i) => m(u)(!1))
              }, L(m(O)(m(k)("Close"))), 1))
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title", "message", "type"])
      ]);
    };
  }
}, Jt = [
  { path: "/execute/", name: "execute", component: Qt, meta: { app: "execute", reportKey: "freppledb.execute.views.TaskReport" } }
], Kt = "/spa/api/execute/context/", tn = { app: "execute", routes: Jt, contextPath: Kt };
export {
  Kt as contextPath,
  tn as default,
  Jt as routes
};
