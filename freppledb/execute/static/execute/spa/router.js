import { reactive as je, computed as Ze, openBlock as v, createElementBlock as E, createVNode as ce, Transition as Ie, withCtx as Ae, createElementVNode as S, normalizeClass as Ne, toDisplayString as L, createCommentVNode as B, normalizeStyle as et, renderSlot as Re, provide as tt, ref as Se, onMounted as nt, onBeforeUnmount as ot, resolveDirective as at, unref as m, createBlock as rt, createTextVNode as st, withModifiers as Fe, Fragment as ve, withDirectives as ze, renderList as Me, vShow as it } from "vue";
import { useSpaStore as Xe, getCsrfToken as P, t as k, apiFetch as ie, apiGet as lt, apiPost as Ce, FormatterCreatorKey as ct, useReportScreen as dt, NotFound as ut, capfirst as O, FreppleGrid as ft } from "@spa";
let Ve = {};
function D(o) {
  return o && o.closest ? o.closest("#commandlist .card") : null;
}
function mt(o) {
  const a = document.querySelector("#entity span");
  a && (a.textContent = o);
  const s = document.getElementById("loaddatafile");
  s && (s.value = o);
}
function pt(o, a) {
  const s = document.querySelector("#weekstart1 span");
  s && (s.textContent = o);
  const i = document.getElementById("weekstart");
  i && (i.value = String(a));
}
function gt(o, a) {
  if (o.classList.contains("chck_all")) {
    const s = o.getAttribute("name"), i = s === "alldata" ? "data" : s === "alladmin" ? "admin" : null;
    return i ? (a.querySelectorAll(`.chck_entity[data-tables="${i}"]`).forEach((c) => {
      c.checked = o.checked;
    }), !0) : !1;
  }
  if (o.classList.contains("chck_entity")) {
    const s = o.getAttribute("data-tables"), i = [...a.querySelectorAll(`.chck_entity[data-tables="${s}"]`)], c = a.querySelector(
      `.chck_all[name="${s === "data" ? "alldata" : "alladmin"}"]`
    );
    return c && (c.checked = i.length > 0 && i.every((h) => h.checked)), !0;
  }
  return !1;
}
function Oe(o) {
  const a = o.querySelector("#erase");
  if (!a) return;
  const s = o.querySelector(".empty_entity[data-tables='data']:checked") || o.querySelector(".empty_entity[data-tables='admin']:checked") || o.querySelector(".empty_entity[data-tables='archive']:checked");
  a.disabled = !s;
}
function Ue(o, a, s = /* @__PURE__ */ new Set()) {
  if (s.has(a)) return;
  s.add(a);
  const i = Ve[a] || [];
  if (!i.length) return;
  const c = [...o.querySelectorAll(".empty_entity[data-tables='data']")].filter(
    (h) => i.indexOf(h.value) >= 0
  );
  c.forEach((h) => {
    h.checked = !0;
  }), c.forEach((h) => Ue(o, h.value, s));
}
function ht(o, a) {
  if (o.classList.contains("empty_all")) {
    const s = o.getAttribute("name"), i = s === "alldata" ? "data" : s === "alladmin" ? "admin" : s === "allhistory" ? "archive" : null;
    return i ? (a.querySelectorAll(`.empty_entity[data-tables="${i}"]`).forEach((c) => {
      c.checked = o.checked;
    }), Oe(a), !0) : !1;
  }
  if (o.classList.contains("empty_entity")) {
    const s = o.getAttribute("data-tables"), i = s === "data" ? "alldata" : s === "admin" ? "alladmin" : "allhistory", c = [...a.querySelectorAll(`.empty_entity[data-tables="${s}"]`)], h = a.querySelector(`.empty_all[name="${i}"]`);
    if (h && (h.checked = c.length > 0 && c.every((x) => x.checked)), o.checked && s === "data") {
      const x = o.getAttribute("id") || "";
      Ue(a, x.substring(6));
    }
    return Oe(a), !0;
  }
  return !1;
}
const yt = /^([\w+-.%]+@[\w-.]+\.[A-Za-z]{2,},?)+$/;
function Ge(o) {
  const s = [...o.querySelectorAll("[data-email-file]")].filter((A) => A.checked).map((A) => A.getAttribute("data-email-file")), i = o.querySelector("#report");
  i && (i.value = s.join(","));
  const c = o.querySelector("#emails"), h = o.querySelector("#emailreport");
  if (!c || !h) return;
  const x = c.value !== "" && yt.test(c.value);
  c.setAttribute(
    "data-bs-title",
    x ? c.dataset.msgEmpty || "" : c.dataset.msgInvalid || ""
  );
  const q = window.bootstrap && window.bootstrap.Tooltip;
  if (q)
    try {
      if (x) {
        const A = q.getInstance(c);
        A && A.hide();
      } else {
        const A = q.getInstance(c);
        A && A.dispose(), q.getOrCreateInstance(c).show();
      }
    } catch {
    }
  h.disabled = !(s.length > 0 && x);
}
function bt(o, a) {
  if (!a.querySelector("#emails")) return !1;
  const s = a.querySelectorAll("[data-email-file]");
  if (!s.length) return !1;
  if (o.id === "allcheckboxes")
    s.forEach((i) => {
      i.checked = o.checked;
    });
  else if (o.hasAttribute("data-email-file")) {
    const i = a.querySelector("#allcheckboxes");
    i && (i.checked = [...s].every((c) => c.checked));
  } else
    return !1;
  return Ge(a), !0;
}
function wt(o, a) {
  if (!a.querySelector("#upload_report")) return !1;
  const s = a.querySelectorAll("[data-upload-file]");
  if (!s.length) return !1;
  if (o.id === "upload_allcheckboxes")
    s.forEach((x) => {
      x.checked = o.checked;
    });
  else if (o.hasAttribute("data-upload-file")) {
    const x = a.querySelector("#upload_allcheckboxes");
    x && (x.checked = [...s].every((q) => q.checked));
  } else
    return !1;
  const i = [...s].filter((x) => x.checked).map((x) => x.getAttribute("data-upload-file")), c = a.querySelector("#upload_report");
  c && (c.value = i.join(","));
  const h = a.querySelector("#uploadreport");
  return h && (h.disabled = i.length === 0), !0;
}
function H(o) {
  const a = document.getElementById("scenariotoast");
  if (!a) return;
  a.style.position = "absolute", a.style.left = "50%", a.style.zIndex = "1";
  const s = a.querySelector("span");
  s && (s.textContent = o);
  const i = window.bootstrap && window.bootstrap.Toast;
  if (i)
    try {
      i.getOrCreateInstance(a, { delay: 5e3 }).show();
    } catch {
    }
}
function Ee(o) {
  return !o || o === "default" ? "" : `/${o}`;
}
function We(o, a) {
  const s = new URLSearchParams();
  for (const [i, c] of Object.entries(a))
    c != null && s.append(i, c);
  return fetch(o, {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": P()
    },
    body: s
  });
}
async function Pe(o, a, s) {
  const i = a && a.prefix || "", c = await We(
    `${i}/execute/scenario_${o}/`,
    {}
  ).catch(() => null);
  if (c && c.status === 401) {
    window.location.reload();
    return;
  }
  c && c.ok ? (H(`Launched ${o} scenario task`), s && s(), Ye(a)) : H(`An error occurred while ${o}ing scenario`);
}
const kt = 1800 * 1e3, _ = /* @__PURE__ */ new Map(), se = /* @__PURE__ */ new Set();
let De = 0;
async function le(o) {
  try {
    const a = await lt("/spa/api/bootstrap/", o);
    if (a && a.scenario)
      return o.scenario = a.scenario, !0;
  } catch {
  }
  return !1;
}
function Ye(o, a = 3) {
  De = a, le(o).catch(() => {
  });
}
async function xt(o, a) {
  try {
    const s = await fetch(
      `${o || ""}/execute/api/status/?id=${encodeURIComponent(a)}`,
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
    const i = await s.json();
    return i && (i[a] || i[String(a)]) || null;
  } catch {
    return null;
  }
}
async function qe(o, a) {
  let s = null;
  try {
    s = await We(`${o}/execute/api/scenario_copy/`, a);
  } catch {
    return { error: "Request failed" };
  }
  if (s.status === 401)
    return window.location.reload(), { error: "Session expired" };
  try {
    const i = await s.json();
    if (i && i.taskid) return { taskid: i.taskid };
    if (i && i.message) return { message: i.message };
  } catch {
  }
  return {};
}
function He(o, a, s) {
  const i = o && o.prefix || "", c = s === void 0 ? `${i}/execute/downloadfromfolder/${a}/` : `${i}/execute/downloadfromfolder/${a}/${encodeURIComponent(s)}/`;
  window.open(c, "_blank");
}
function St(o = {}) {
  const a = Xe(), { onDataChanged: s, onCommandsChanged: i } = o, c = je({
    visible: !1,
    title: "",
    message: "",
    type: "info",
    confirmMode: !1,
    resolve: null
  });
  function h(n, e, t = "error") {
    c.title = n, c.message = e, c.type = t, c.confirmMode = !1, c.resolve = null, c.visible = !0;
  }
  function x(n, e) {
    return new Promise((t) => {
      c.title = n, c.message = e, c.type = "warning", c.confirmMode = !0, c.resolve = t, c.visible = !0;
    });
  }
  function q(n) {
    if (c.visible = !1, c.resolve) {
      const e = c.resolve;
      c.resolve = null, e(!!n);
    }
  }
  async function A(n) {
    try {
      i && await i();
    } catch {
    }
    await le(a);
    for (const e of n)
      e.status === "Done" ? H(
        e.destination ? `${e.verb} finished: ${e.destination}` : `${e.verb} finished`
      ) : h(k("Error"), e.message || `${e.verb} failed`, "error");
  }
  function j(n, e) {
    return n ? (_.set(n, { ...e, launchedAt: Date.now() }), !0) : !1;
  }
  function G(n) {
    if (De > 0) {
      De -= 1;
      try {
        i && i();
      } catch {
      }
      le(a).catch(() => {
      });
    }
    if (_.size === 0) return;
    const e = Date.now();
    for (const [d, f] of [..._])
      e - f.launchedAt > kt && _.delete(d);
    if (_.size === 0) return;
    const t = n && n.rows || [], r = n && n.lastcompleted || 0, u = [];
    for (const [d, f] of [..._]) {
      const b = t.find((y) => String(y.id) === String(d)), p = b && b.status;
      p === "Done" || p === "Failed" || p === "Canceled" ? u.push({ taskid: d, status: p, message: b.message, ...f }) : !b && r && Number(d) === Number(r) ? u.push({ taskid: d, status: "Done", ...f }) : !b && !se.has(d) && (se.add(d), xt(f.base, d).then(
        (y) => {
          if (se.delete(d), !!_.has(d) && y) {
            if (y.httpError === 401) {
              window.location.reload();
              return;
            }
            if (y.httpError) {
              _.delete(d), i && i(), le(a).catch(() => {
              });
              return;
            }
            (y.status === "Done" || y.status === "Failed" || y.status === "Canceled") && (_.delete(d), A([
              { taskid: d, status: y.status, message: y.message, ...f }
            ]));
          }
        },
        () => se.delete(d)
      ));
    }
    if (u.length) {
      for (const d of u) _.delete(d.taskid);
      A(u);
    }
  }
  function W() {
    return {
      url: `${a && a.prefix || ""}/execute/launch/importworkbook/`,
      success(e) {
        const t = document.getElementById("uploadResponse");
        t && (t.innerHTML = e, t.getAttribute("data-scrolled") !== "true" && (t.scrollTop = t.scrollHeight - t.clientHeight));
        const r = document.getElementById("cancelbutton");
        r && (r.textContent = k("Close"));
        const u = document.getElementById("importbutton");
        u && (u.style.display = "none");
        const d = document.getElementById("animatedcog");
        d && (d.style.visibility = "hidden");
        const f = document.getElementById("cancelimportbutton");
        f && (f.style.display = "none");
        const b = document.getElementById("copytoclipboard");
        b && document.queryCommandSupported && document.queryCommandSupported("copy") && (b.style.display = ""), s && s();
      },
      xhrFields: {
        onprogress(e) {
          const t = document.getElementById("uploadResponse");
          if (!t || !e.currentTarget) return;
          t.innerHTML = e.currentTarget.response;
          const r = t.querySelectorAll(".recordcount"), u = r[r.length - 1], d = t.querySelectorAll("[data-cnt]"), f = d[d.length - 1];
          u && f && (u.textContent = k("%s records processed").replace(
            "%s",
            f.getAttribute("data-cnt")
          )), t.getAttribute("data-scrolled") !== "true" && (t.setAttribute("data-scrolled", t.scrollHeight - t.clientHeight), t.scrollTop = t.scrollHeight - t.clientHeight);
        }
      },
      error(e) {
        if (e && e.status == 401) {
          window.location.reload();
          return;
        }
        const t = document.getElementById("cancelimportbutton");
        t && (t.style.display = "none");
        const r = document.getElementById("copytoclipboard");
        r && (r.style.display = "");
        const u = document.getElementById("animatedcog");
        u && (u.style.visibility = "hidden");
        const d = document.getElementById("uploadResponse");
        d && (d.scrollTop = d.scrollHeight);
      }
    };
  }
  async function N(n, e) {
    if (!e || !e.length) return;
    const t = n.querySelector("#fileuploadform"), r = n.querySelector("#fileuploadlabel"), u = n.querySelector("#fileuploadmsg1"), d = n.querySelector("#fileuploadmsg2"), f = n.querySelector("#fileuploadmsg3"), b = new FormData(t || void 0);
    if (t) {
      const p = t.querySelector("#fileupload");
      p && p.files && p.files.length && b.delete("fileupload");
    }
    for (const p of e) b.append(p.name, p);
    if (r && r.classList.add("d-none"), e.length === 1 && u) {
      const p = u.querySelector("span");
      p && (p.textContent = k("Uploading file %s").replace("%s", e[0].name)), u.classList.remove("d-none");
    } else if (d) {
      const p = d.querySelector("span");
      p && (p.textContent = k("Uploading %s files").replace("%s", e.length)), d.classList.remove("d-none");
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
      if (u && u.classList.add("d-none"), d && d.classList.add("d-none"), f) {
        const y = f.querySelector("span");
        y && (y.innerHTML = p && p.message || ""), f.classList.remove("d-none");
      }
      r && r.classList.remove("d-none");
    }
  }
  function de(n, e) {
    const t = n.closest(".row"), r = t && t.getAttribute("data-file");
    r && e.querySelectorAll(`[data-file="${CSS.escape(r)}"]`).forEach((u) => u.classList.toggle("d-none"));
  }
  function X(n) {
    const e = n.querySelector(".add-export-extension"), t = n.querySelector(".add-export-type");
    if (!e || !t) return;
    const r = e.textContent.trim(), u = r === ".json" || r === ".json.gz", d = t.nextElementSibling ? t.nextElementSibling.querySelector('[data-value="report"]') : null, f = d && d.closest("li");
    f && f.classList.toggle("d-none", u), u && t.getAttribute("data-value") === "report" && (t.textContent = "SQL query", t.setAttribute("data-value", "sql"), Y(t));
  }
  function Y(n) {
    const e = n.getAttribute("data-value"), t = n.closest(".col");
    t && t.querySelectorAll(".optional").forEach((r) => {
      r.classList.toggle("d-none", r.getAttribute("data-type") !== e);
    });
  }
  function Q(n) {
    const e = n.closest(".dropdown"), t = e && e.querySelector(".dropdown-toggle");
    return t ? (t.textContent = n.textContent, t.setAttribute("data-value", n.getAttribute("data-value")), t) : null;
  }
  function $(n, e) {
    const t = n.querySelector(e);
    return t ? t.getAttribute("data-value") : null;
  }
  async function K(n, e) {
    const t = n.closest(".row");
    if (!t) return;
    const r = t.querySelector(".add-export-name"), u = t.querySelector(".add-export-extension"), d = {
      name: (r ? r.value : "") + (u ? u.textContent : ""),
      type: $(t, ".add-export-type")
    };
    if (t.getAttribute("data-file") !== "adding-a-new-export" && (d.currentname = t.getAttribute("data-file")), d.type === "sql") {
      const f = t.querySelector(".add-export-sql");
      d.sql = f ? f.value : "";
    } else if (d.type === "report") {
      d.report = $(t, ".add-export-report"), d.bucket = $(t, ".add-export-bucket");
      const f = t.querySelector(".add-export-horizon");
      d.horizon = f ? f.value : "", d.horizonbucket = $(t, ".add-export-horizonbucket");
    } else d.type === "customreport" && (d.report = $(t, ".add-export-customreport"));
    try {
      await Ce("/execute/exports/", d, a), window.location.reload();
    } catch (f) {
      h(k("Error"), f && f.detail || String(f && f.message || f), "error");
    }
  }
  async function ue(n) {
    const e = n.closest(".row"), t = e && e.getAttribute("data-file");
    if (t)
      try {
        await Ce("/execute/exports/", { delete: t }, a), window.location.reload();
      } catch (r) {
        h(k("Error"), r && r.detail || String(r && r.message || r), "error");
      }
  }
  async function fe(n, e) {
    const t = e === void 0;
    if (await x(
      k("Delete file"),
      t ? k("You are about to delete all files") : k("You are about to delete file %s").replace("%s", e)
    ))
      try {
        const u = a && a.prefix || "", f = await fetch(
          `${u}/execute/deletefromfolder/${n}/${encodeURIComponent(t ? "AllFiles" : e)}/`,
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
  function I(n) {
    return String(n || "").split(" ").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
      return t ? Number(t[1]) * 3600 + Number(t[2]) * 60 + Number(t[3] || 0) : -1;
    }).filter((e) => e >= 0 && e < 86400).sort((e, t) => e - t);
  }
  function R(n) {
    const e = (d) => {
      const f = n.querySelector(d);
      return f ? f.value : "";
    }, t = (d) => {
      const f = n.querySelector(d);
      return f ? f.checked : !1;
    }, r = [...n.querySelectorAll(".data-task")].flatMap((d) => {
      const f = d.querySelector("[data-field='task-name']"), b = f && f.getAttribute("data-value");
      if (!b) return [];
      const p = d.querySelector("[data-field='task-arguments']"), y = d.querySelector("[data-field='task-abort-on-failure']");
      return [
        {
          name: b,
          arguments: p ? p.value : "",
          abort_on_failure: y ? y.checked : !1
        }
      ];
    }), u = n.querySelector("[data-field='task-timezone']");
    return {
      name: e("[data-field='name']"),
      oldname: n.getAttribute("data-schedule-name") || "",
      email_failure: e("[data-field='email_failure']"),
      email_success: e("[data-field='email_success']"),
      timezone: u ? u.textContent.trim() : "",
      data: {
        starttime: I(e("[data-field='starttime']")),
        monday: t("[data-field='monday']"),
        tuesday: t("[data-field='tuesday']"),
        wednesday: t("[data-field='wednesday']"),
        thursday: t("[data-field='thursday']"),
        friday: t("[data-field='friday']"),
        saturday: t("[data-field='saturday']"),
        sunday: t("[data-field='sunday']"),
        tasks: r
      }
    };
  }
  async function z(n, e) {
    const t = n.closest("[data-schedule-name]");
    if (!t) return;
    const r = R(t);
    try {
      const u = await Ce("/execute/scheduletasks/", r, a), d = typeof u == "string" ? u : "";
      if (r.oldname === "") {
        const f = e.querySelector("#scheduledtask_headertemplate");
        if (f) {
          const b = f.cloneNode(!0);
          b.removeAttribute("id"), b.setAttribute("data-schedule-name", r.name);
          const p = b.querySelector("[data-field='name']");
          p && (p.textContent = r.name);
          const y = b.querySelector("[data-field='next-run']");
          y && (y.textContent = d);
          const F = b.querySelector("input[name='schedule']");
          F && (F.value = r.name), t.parentElement.insertBefore(b, t), b.classList.remove("d-none");
        }
      } else {
        const f = t.previousElementSibling;
        if (f) {
          const b = f.querySelector("[data-field='name']");
          b && (b.textContent = r.name);
          const p = f.querySelector("[data-field='next-run']");
          p && (p.textContent = d);
          const y = f.querySelector("input[name='schedule']");
          y && (y.value = r.name), f.setAttribute("data-schedule-name", r.name), f.classList.remove("d-none");
        }
      }
      t.setAttribute("data-schedule-name", r.name), t.classList.add("d-none");
    } catch (u) {
      if (u && u.status === 401) {
        window.location.reload();
        return;
      }
      h(k("Error"), u && u.detail || String(u && u.message || u), "error");
    }
  }
  function J(n) {
    const e = n.target;
    if (!e || !e.closest) return;
    const t = e.closest("#entityul a");
    if (t) {
      mt(t.textContent.trim());
      return;
    }
    const r = e.closest("#weekstartul a");
    if (r) {
      const l = r.parentElement, w = l && l.parentElement ? [...l.parentElement.children] : [];
      pt(r.textContent.trim(), w.indexOf(l));
      return;
    }
    const u = e.closest('[data-action="set-dropdown-value"]');
    if (u) {
      n.preventDefault(), Q(u);
      return;
    }
    const d = e.closest('[data-action="set-export-type"]');
    if (d) {
      n.preventDefault();
      const l = Q(d);
      l && Y(l);
      return;
    }
    const f = e.closest('[data-action="set-export-extension"]');
    if (f) {
      n.preventDefault();
      const l = D(f), w = f.closest(".col"), g = w && w.querySelector(".add-export-extension");
      g && (g.textContent = f.getAttribute("data-extension")), w ? X(w) : l && l.querySelectorAll(".col").forEach(X);
      return;
    }
    const b = e.closest('[data-action="import-workbook"]');
    if (b) {
      n.preventDefault(), window.import_show && window.import_show(
        b.getAttribute("data-title") || "",
        null,
        !0,
        W()
      );
      return;
    }
    const p = e.closest('[data-action="toggle-export"]');
    if (p) {
      const l = D(p);
      l && de(p, l);
      return;
    }
    const y = e.closest('[data-action="save-export"]');
    if (y) {
      n.preventDefault(), D(y) && K(y);
      return;
    }
    const F = e.closest('[data-action="delete-export"]');
    if (F) {
      n.preventDefault(), ue(F);
      return;
    }
    const he = e.closest('[data-action="download-export"]');
    if (he) {
      He(a, he.getAttribute("data-folder") || "1", he.getAttribute("data-file") || void 0);
      return;
    }
    const ne = e.closest('[data-action="delete-export-file"]');
    if (ne) {
      const l = ne.hasAttribute("data-all");
      fe(
        ne.getAttribute("data-folder") || "1",
        l ? void 0 : ne.getAttribute("data-file")
      );
      return;
    }
    const ye = e.closest('[data-action="download-import"]');
    if (ye) {
      He(a, ye.getAttribute("data-folder") || "0", ye.getAttribute("data-file") || void 0);
      return;
    }
    const oe = e.closest('[data-action="delete-import"]');
    if (oe) {
      const l = oe.hasAttribute("data-all"), w = l ? void 0 : oe.getAttribute("data-file"), g = l ? k("You are about to delete all files") : k("You are about to delete file %s").replace("%s", w || "");
      x(k("Delete file"), g).then((C) => {
        if (!C) return;
        const Qe = a && a.prefix || "", Ke = l ? "AllFiles" : w;
        fetch(
          `${Qe}/execute/deletefromfolder/${oe.getAttribute("data-folder") || "0"}/${encodeURIComponent(Ke)}/`,
          {
            method: "DELETE",
            credentials: "same-origin",
            headers: {
              "X-Requested-With": "XMLHttpRequest",
              "X-CSRFToken": P()
            }
          }
        ).then(
          (Je) => {
            Je.status, window.location.reload();
          },
          () => {
          }
        );
      });
      return;
    }
    const Le = e.closest('[data-action="edit-schedule"]');
    if (Le) {
      n.preventDefault();
      const l = Le.closest("[data-schedule-name]");
      l && (l.classList.add("d-none"), l.nextElementSibling && l.nextElementSibling.classList.remove("d-none"));
      return;
    }
    const _e = e.closest('[data-action="close-schedule"]');
    if (_e) {
      n.preventDefault();
      const l = _e.closest("[data-schedule-name]");
      if (!l) return;
      !l.getAttribute("data-schedule-name") && !l.getAttribute("id") ? l.remove() : l.getAttribute("data-schedule-name") && (l.classList.add("d-none"), l.previousElementSibling && l.previousElementSibling.classList.remove("d-none"));
      return;
    }
    const Te = e.closest('[data-action="delete-schedule"]');
    if (Te) {
      n.preventDefault();
      const l = Te.closest("[data-schedule-name]");
      if (!l) return;
      const w = l.getAttribute("data-schedule-name") || "";
      ie(
        "/execute/scheduletasks/",
        { method: "DELETE", body: JSON.stringify({ name: w }) },
        a
      ).then(
        () => {
          l.previousElementSibling && l.previousElementSibling.remove(), l.remove();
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
    const be = e.closest('[data-action="add-schedule"]');
    if (be) {
      n.preventDefault();
      const l = D(be), w = l && l.querySelector("#scheduledtask_template"), g = be.closest(".row");
      if (w && g) {
        const C = w.cloneNode(!0);
        C.removeAttribute("id"), g.parentElement.insertBefore(C, g), C.classList.remove("d-none");
      }
      return;
    }
    const Be = e.closest('[data-action="delete-task"]');
    if (Be) {
      n.preventDefault();
      const l = Be.closest(".data-task");
      l && l.remove();
      return;
    }
    const ae = e.closest('[data-action="move-task-down"]') || e.closest('[data-action="move-task-up"]');
    if (ae) {
      n.preventDefault();
      const l = ae.closest(".data-task");
      if (!l) return;
      ae.hasAttribute("data-action") && ae.getAttribute("data-action") === "move-task-down" ? l.nextElementSibling && l.nextElementSibling.after(l) : l.previousElementSibling && l.previousElementSibling.before(l);
      return;
    }
    const we = e.closest('[data-action="add-task"]');
    if (we) {
      n.preventDefault();
      const l = D(we), w = l && l.querySelector("#scheduledtask_tasktemplate"), g = we.closest(".row");
      if (w && g) {
        const C = w.cloneNode(!0);
        C.removeAttribute("id"), g.parentElement.insertBefore(C, g), C.classList.remove("d-none");
      }
      return;
    }
    const ke = e.closest('[data-action="save-schedule"]');
    if (ke) {
      n.preventDefault();
      const l = D(ke);
      l && z(ke, l);
      return;
    }
    const re = e.closest(".scenariocopy");
    if (re) {
      n.preventDefault();
      const l = re.getAttribute("data-source"), w = re.getAttribute("data-bs-target"), g = Ee(l);
      qe(g, {
        copy: 1,
        source: l,
        destination: w,
        dumpfile: re.getAttribute("dumpfile")
      }).then((C) => {
        H("Launched copy task"), C && C.taskid ? j(C.taskid, { verb: "Copy", destination: w, base: g }) : i && i();
      });
      return;
    }
    const $e = e.closest(".scenariorelease");
    if ($e) {
      n.preventDefault();
      const l = $e.getAttribute("data-bs-target"), w = Ee(l);
      qe(w, {
        release: 1,
        database: l
      }).then((g) => {
        if (g && g.error && g.error !== "Session expired") {
          h(k("Error"), g.error, "error");
          return;
        }
        H("Launched releasing task"), w === (a.prefix || "") ? window.location.href = "/" : (i && i(), Ye(a, 12));
      });
      return;
    }
    const xe = e.closest(".scenariopromote");
    if (xe) {
      n.preventDefault();
      const l = xe.getAttribute("data-source"), w = xe.getAttribute("data-bs-target"), g = Ee(l);
      qe(g, {
        promote: 1,
        source: l,
        destination: w
      }).then((C) => {
        H("Launched promotion task"), C && C.taskid ? j(C.taskid, { verb: "Promote", destination: w, base: g }) : i && i();
      });
      return;
    }
    const U = e.closest(".scenario_theme");
    if (U) {
      n.preventDefault();
      const l = D(U), w = U.closest("[data-bs-target]"), g = w && w.getAttribute("data-bs-target");
      ie(
        "/execute/launch/scenario_copy/",
        {
          method: "POST",
          body: new URLSearchParams({
            scenario: g || "",
            theme: U.getAttribute("data-theme") || ""
          })
        },
        a
      ).then(
        () => {
          if (l) {
            const C = l.querySelector(
              `[data-bs-target="${g}"] .dropdown-toggle`
            );
            C && (C.textContent = U.getAttribute("data-theme"));
          }
          a.database === g && window.location.reload();
        },
        () => {
        }
      );
      return;
    }
    if (e.closest("#addScenarioBtn")) {
      n.preventDefault(), Pe("add", a, i);
      return;
    }
    e.closest("#removeScenarioBtn") && (n.preventDefault(), Pe("delete", a, i));
  }
  function M(n) {
    const e = n.target;
    if (!e) return;
    if (e.id === "loaddatacb2") {
      const r = document.getElementById("emptyvar");
      r && (r.value = e.checked);
      return;
    }
    if (e.id === "loaddatacb1") {
      const r = document.getElementById("regeneratevar");
      r && (r.value = e.checked);
      return;
    }
    if (e.id === "fileupload") {
      const r = D(e);
      r && N(r, e.files);
      return;
    }
    if (e.classList && e.classList.contains("scenariolabel")) {
      ie(
        "/execute/launch/scenario_copy/",
        {
          method: "POST",
          body: new URLSearchParams({
            update: 1,
            scenario: e.getAttribute("data-bs-target") || "",
            description: e.value || ""
          })
        },
        a
      ).catch(() => {
      });
      return;
    }
    const t = D(e);
    t && (gt(e, t) || ht(e, t) || bt(e, t) || wt(e, t));
  }
  function Z(n) {
    const e = n.target;
    if (!e || e.id !== "emails") return;
    const t = D(e);
    t && t.querySelector("[data-email-file]") && Ge(t);
  }
  function me(n) {
    const e = n.target;
    !e || e.tagName !== "FORM" || n.defaultPrevented || e.action.includes("/execute/launch/exportworkbook/") || (n.preventDefault(), fetch(e.action, {
      method: "POST",
      credentials: "same-origin",
      headers: {
        "X-Requested-With": "XMLHttpRequest",
        "X-CSRFToken": P()
      },
      body: new FormData(e, n.submitter || void 0)
    }).then(async (t) => {
      if (t.status === 401) {
        window.location.reload();
        return;
      }
      if (!t.ok)
        throw new Error(
          await t.text().catch(() => `Request failed (${t.status})`)
        );
      s && s(), i && i();
    }).catch((t) => h(k("Error"), t && t.message || String(t), "error")));
  }
  function pe(n) {
    const e = n.target;
    !e || !e.closest || e.closest(".drophere") && n.preventDefault();
  }
  function ee(n) {
    const e = n.target;
    if (!e || !e.closest) return;
    const t = e.closest(".drophere");
    if (!t) return;
    n.preventDefault();
    const r = t.querySelector("#addfiles2import");
    r && r.classList.add("bg-info");
  }
  function te(n) {
    const e = n.target;
    if (!e || !e.closest) return;
    const t = e.closest(".drophere");
    if (!t) return;
    const r = t.querySelector("#addfiles2import");
    r && r.classList.remove("bg-info");
  }
  function V(n) {
    const e = n.target;
    if (!e || !e.closest) return;
    const t = e.closest(".drophere");
    if (!t) return;
    n.preventDefault(), n.stopPropagation();
    const r = D(t), u = t.querySelector("#addfiles2import");
    u && u.classList.remove("bg-info"), r && n.dataTransfer && n.dataTransfer.files && N(r, n.dataTransfer.files);
  }
  function ge(n) {
    Ve = n && typeof n == "object" ? n : {};
  }
  return {
    dialog: c,
    closeDialog: q,
    onCommandClick: J,
    onCommandChange: M,
    onCommandInput: Z,
    onCommandSubmit: me,
    onGridData: G,
    onCommandDragOver: pe,
    onCommandDragEnter: ee,
    onCommandDragLeave: te,
    onCommandDrop: V,
    setModelDependencies: ge
  };
}
function T(o) {
  return window.gettext ? window.gettext(o) : o;
}
function vt(o, a, s) {
  const i = "<button class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%' onclick='cancelTask(" + s.id + ")'>" + T("Cancel") + "</button>";
  return o === "Failed" ? "<span class='bg-danger' style='display:block; margin:-5px; line-height:32px'>" + T("failed") + "</span>" : o === "Waiting" ? T("waiting") + "&nbsp;&nbsp;" + i : o === "Done" ? T("done") : o === "Canceled" ? T("canceled") : s.cancelable === "True" || s.cancelable === !0 ? o + "&nbsp;&nbsp;" + i : o;
}
function Ct(o) {
  window.jQuery.ajax({
    url: o,
    type: "POST",
    error: window.ajaxerror || function() {
    }
  });
}
function Et(o, a, s) {
  if (typeof o > "u" || o === null) return "";
  const i = s.id, c = "class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%'";
  return s.name === "backup" ? "<a " + c + ' href="' + window.url_prefix + "/execute/logdownload/" + i + '/">' + T("download") + "</a>&nbsp;<a " + c + ` onclick="deletebutton('` + window.url_prefix + "/execute/logdelete/" + i + `/')">` + T("Delete") + "</a>" : "<a " + c + ' href="' + window.url_prefix + "/execute/logfrepple/" + i + '/">' + T("view") + "</a>";
}
function qt(o) {
  const a = window.interpolate ? window.interpolate(T("You are about to cancel task %s"), [o]) : T("You are about to cancel task") + " " + o;
  window.confirm(a) && window.jQuery.ajax({
    url: window.url_prefix + "/execute/cancel/" + o + "/",
    type: "POST",
    success: () => window.jQuery("#grid").trigger("reloadGrid", [{ current: !0 }]),
    error: (s) => {
      s.status === 401 ? window.location.reload() : window.alert(s.responseText);
    }
  });
}
function At() {
  return { globals: { status: vt, logbutton: Et, cancelTask: qt, deletebutton: Ct } };
}
const Dt = (o, a) => {
  const s = o.__vccOpts || o;
  for (const [i, c] of a)
    s[i] = c;
  return s;
}, Lt = { class: "modal-content" }, _t = { class: "modal-header" }, Tt = { class: "modal-title" }, Bt = {
  key: 0,
  class: "mb-3"
}, $t = { class: "mb-0" }, It = {
  key: 1,
  class: "mt-3"
}, Rt = { class: "modal-footer justify-content-between" }, Ft = {
  key: 0,
  class: "modal-backdrop fade show"
}, zt = {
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
      validator: (o) => ["error", "warning", "info"].includes(o)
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
  setup(o, { emit: a }) {
    const s = o, i = a, c = Ze({
      get: () => s.modelValue,
      set: (q) => i("update:modelValue", q)
    }), h = () => {
      c.value = !1, i("close");
    }, x = (q) => {
      q.target === q.currentTarget && h();
    };
    return (q, A) => (v(), E("div", null, [
      ce(Ie, { name: "modal-fade" }, {
        default: Ae(() => [
          c.value ? (v(), E("div", {
            key: 0,
            class: "modal fade show",
            style: { display: "block", "z-index": "10000" },
            tabindex: "-1",
            role: "dialog",
            onClick: x
          }, [
            S("div", {
              class: Ne(["modal-dialog", { "modal-dialog-centered": o.centered }])
            }, [
              S("div", Lt, [
                S("div", _t, [
                  S("h5", Tt, L(o.title), 1),
                  o.closable ? (v(), E("button", {
                    key: 0,
                    type: "button",
                    class: "btn-close",
                    "aria-label": "Close",
                    onClick: h
                  })) : B("", !0)
                ]),
                S("div", {
                  class: "modal-body",
                  style: et(o.scrollable ? { maxHeight: "350px", overflow: "auto" } : null)
                }, [
                  o.message ? (v(), E("div", Bt, [
                    S("p", $t, L(o.message), 1)
                  ])) : B("", !0),
                  o.details ? (v(), E("div", It, L(o.details), 1)) : B("", !0),
                  Re(q.$slots, "content", {}, void 0, !0)
                ], 4),
                S("div", Rt, [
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
      ce(Ie, { name: "modal-backdrop-fade" }, {
        default: Ae(() => [
          c.value ? (v(), E("div", Ft)) : B("", !0)
        ]),
        _: 1
      })
    ]));
  }
}, Mt = /* @__PURE__ */ Dt(zt, [["__scopeId", "data-v-541d02e5"]]), Ot = {
  key: 0,
  class: "text-center mt-5"
}, Pt = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Ht = { class: "d-flex justify-content-end mb-1" }, jt = {
  class: "row",
  id: "tasks"
}, Nt = { class: "col" }, Xt = {
  key: 0,
  class: "row mb-2",
  id: "commandlist"
}, Vt = { class: "col-12" }, Ut = ["data-widget"], Gt = ["onClick"], Wt = { class: "fs-5 me-auto card-title" }, Yt = ["onClick"], Qt = ["data-task", "innerHTML"], Kt = { class: "d-flex gap-2 w-100" }, Jt = {
  __name: "ExecuteView",
  setup(o) {
    tt(ct, At);
    const a = Xe(), {
      dialog: s,
      closeDialog: i,
      onCommandClick: c,
      onCommandChange: h,
      onCommandInput: x,
      onCommandSubmit: q,
      onGridData: A,
      onCommandDragOver: j,
      onCommandDragEnter: G,
      onCommandDragLeave: W,
      onCommandDrop: N,
      setModelDependencies: de
    } = St({ onDataChanged: ee, onCommandsChanged: Z }), { meta: X, loading: Y, error: Q, isNotFound: $, reload: K, origin: ue, search: fe } = dt(["grid"]), I = Se({ column1: [], column2: [] }), R = je({}), z = Se(!0), J = Se(!1);
    let M = null;
    async function Z() {
      try {
        const n = await ie("/spa/api/execute/", {}, a);
        I.value = { column1: n.column1 || [], column2: n.column2 || [] }, de(n.models || {}), J.value = I.value.column1.length === 0 && I.value.column2.length === 0;
        for (const e of ["column1", "column2"])
          for (const t of I.value[e])
            t.name in R || (R[t.name] = !!t.collapsed);
      } catch {
      }
    }
    function me(n) {
      R[n.name] = !R[n.name];
    }
    function pe(n) {
      window.open("/static/doc/" + n);
    }
    function ee() {
      window.jQuery("#grid").length && window.jQuery("#grid").trigger("reloadGrid", [{ current: !0 }]);
    }
    function te() {
      V(), M = setInterval(ee, 5e3), z.value = !0;
    }
    function V() {
      M && clearInterval(M), M = null, z.value = !1;
    }
    function ge() {
      z.value ? V() : te();
    }
    return nt(async () => {
      await Z(), te();
    }), ot(V), (n, e) => {
      const t = at("tooltip");
      return v(), E("div", null, [
        m(Y) ? (v(), E("div", Ot, [...e[14] || (e[14] = [
          S("div", {
            class: "spinner-border",
            role: "status",
            "aria-hidden": "true"
          }, null, -1)
        ])])) : m($) ? (v(), rt(m(ut), { key: 1 })) : m(Q) ? (v(), E("div", Pt, [
          st(L(m(k)("Failed to load this report.")) + " ", 1),
          S("a", {
            href: "",
            class: "text-decoration-underline ms-2",
            onClick: e[0] || (e[0] = Fe((...r) => m(K) && m(K)(...r), ["prevent"]))
          }, L(m(k)("Retry")), 1)
        ])) : m(X) ? (v(), E(ve, { key: 3 }, [
          S("div", Ht, [
            ze((v(), E("button", {
              class: "btn btn-sm btn-primary",
              id: "autorefresh",
              type: "button",
              onClick: ge
            }, [
              S("span", {
                class: Ne(["fa", z.value ? "fa-pause" : "fa-refresh"])
              }, null, 2)
            ])), [
              [t, m(O)(m(k)("autorefresh"))]
            ])
          ]),
          ce(m(ft), {
            meta: m(X),
            origin: m(ue),
            search: m(fe),
            onGridData: m(A)
          }, null, 8, ["meta", "origin", "search", "onGridData"]),
          S("div", jt, [
            S("div", Nt, [
              S("h1", null, L(m(O)(m(k)("launch tasks"))), 1)
            ])
          ]),
          J.value ? (v(), E("div", Xt, [
            S("div", Vt, L(m(k)("Sorry, You don't have any execute permissions...")), 1)
          ])) : (v(), E("div", {
            key: 1,
            class: "row mb-2",
            id: "commandlist",
            onClick: e[1] || (e[1] = (...r) => m(c) && m(c)(...r)),
            onChange: e[2] || (e[2] = (...r) => m(h) && m(h)(...r)),
            onInput: e[3] || (e[3] = (...r) => m(x) && m(x)(...r)),
            onSubmit: e[4] || (e[4] = (...r) => m(q) && m(q)(...r)),
            onDragover: e[5] || (e[5] = (...r) => m(j) && m(j)(...r)),
            onDragenter: e[6] || (e[6] = (...r) => m(G) && m(G)(...r)),
            onDragleave: e[7] || (e[7] = (...r) => m(W) && m(W)(...r)),
            onDrop: e[8] || (e[8] = (...r) => m(N) && m(N)(...r))
          }, [
            (v(), E(ve, null, Me(["column1", "column2"], (r) => S("div", {
              key: r,
              class: "col-lg-6 col-12 widget-list"
            }, [
              (v(!0), E(ve, null, Me(I.value[r], (u) => (v(), E("div", {
                key: u.name,
                class: "card mb-2 widget",
                "data-widget": u.name
              }, [
                S("div", {
                  class: "card-header d-flex align-items-center",
                  role: "button",
                  onClick: (d) => me(u)
                }, [
                  S("h5", Wt, L(m(O)(u.title)), 1),
                  u.help_url ? (v(), E("span", {
                    key: 0,
                    class: "fa fa-question align-middle w-auto me-2",
                    onClick: Fe((d) => pe(u.help_url), ["stop"])
                  }, null, 8, Yt)) : B("", !0)
                ], 8, Gt),
                ze(S("div", {
                  class: "card-body collapse show",
                  "data-task": "#" + u.name,
                  innerHTML: u.html
                }, null, 8, Qt), [
                  [it, !R[u.name]]
                ])
              ], 8, Ut))), 128))
            ])), 64))
          ], 32))
        ], 64)) : B("", !0),
        ce(Mt, {
          modelValue: m(s).visible,
          "onUpdate:modelValue": e[12] || (e[12] = (r) => m(s).visible = r),
          title: m(s).title,
          message: m(s).message,
          type: m(s).type,
          closable: "",
          scrollable: !1,
          onClose: e[13] || (e[13] = (r) => m(i)(!1))
        }, {
          actions: Ae(() => [
            S("div", Kt, [
              m(s).confirmMode ? (v(), E("button", {
                key: 0,
                type: "button",
                class: "btn btn-secondary flex-fill",
                onClick: e[9] || (e[9] = (r) => m(i)(!1))
              }, L(m(O)(m(k)("Cancel"))), 1)) : B("", !0),
              m(s).confirmMode ? (v(), E("button", {
                key: 1,
                type: "button",
                class: "btn btn-danger flex-fill",
                onClick: e[10] || (e[10] = (r) => m(i)(!0))
              }, L(m(O)(m(k)("Confirm"))), 1)) : (v(), E("button", {
                key: 2,
                type: "button",
                class: "btn btn-primary flex-fill",
                onClick: e[11] || (e[11] = (r) => m(i)(!1))
              }, L(m(O)(m(k)("Close"))), 1))
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title", "message", "type"])
      ]);
    };
  }
}, Zt = [
  { path: "/execute/", name: "execute", component: Jt, meta: { app: "execute", reportKey: "freppledb.execute.views.TaskReport" } }
], en = "/spa/api/execute/context/", on = { app: "execute", routes: Zt, contextPath: en };
export {
  en as contextPath,
  on as default,
  Zt as routes
};
