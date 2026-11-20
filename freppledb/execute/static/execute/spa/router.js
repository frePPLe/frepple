import { reactive as $e, computed as Ne, openBlock as w, createElementBlock as S, createVNode as ee, Transition as Ee, withCtx as be, createElementVNode as x, normalizeClass as Ie, toDisplayString as _, createCommentVNode as L, normalizeStyle as Pe, renderSlot as Ce, ref as pe, onMounted as Ve, onBeforeUnmount as Ue, resolveDirective as je, unref as f, createBlock as Xe, createTextVNode as We, withModifiers as qe, Fragment as ye, withDirectives as Ae, renderList as De, vShow as Ye } from "vue";
import { useSpaStore as Te, apiFetch as J, t as k, getCsrfToken as K, apiPost as ge, useReportScreen as Ge, NotFound as Qe, capfirst as F, FreppleGrid as Je } from "@spa";
let Re = {};
function D(n) {
  return n && n.closest ? n.closest("#commandlist .card") : null;
}
function Ke(n) {
  const r = document.querySelector("#entity span");
  r && (r.textContent = n);
  const d = document.getElementById("loaddatafile");
  d && (d.value = n);
}
function Ze(n, r) {
  const d = document.querySelector("#weekstart1 span");
  d && (d.textContent = n);
  const i = document.getElementById("weekstart");
  i && (i.value = String(r));
}
function et(n, r) {
  if (n.classList.contains("chck_all")) {
    const d = n.getAttribute("name"), i = d === "alldata" ? "data" : d === "alladmin" ? "admin" : null;
    return i ? (r.querySelectorAll(`.chck_entity[data-tables="${i}"]`).forEach((m) => {
      m.checked = n.checked;
    }), !0) : !1;
  }
  if (n.classList.contains("chck_entity")) {
    const d = n.getAttribute("data-tables"), i = [...r.querySelectorAll(`.chck_entity[data-tables="${d}"]`)], m = r.querySelector(
      `.chck_all[name="${d === "data" ? "alldata" : "alladmin"}"]`
    );
    return m && (m.checked = i.length > 0 && i.every((g) => g.checked)), !0;
  }
  return !1;
}
function _e(n) {
  const r = n.querySelector("#erase");
  if (!r) return;
  const d = n.querySelector(".empty_entity[data-tables='data']:checked") || n.querySelector(".empty_entity[data-tables='admin']:checked") || n.querySelector(".empty_entity[data-tables='archive']:checked");
  r.disabled = !d;
}
function Fe(n, r, d = /* @__PURE__ */ new Set()) {
  if (d.has(r)) return;
  d.add(r);
  const i = Re[r] || [];
  if (!i.length) return;
  const m = [...n.querySelectorAll(".empty_entity[data-tables='data']")].filter(
    (g) => i.indexOf(g.value) >= 0
  );
  m.forEach((g) => {
    g.checked = !0;
  }), m.forEach((g) => Fe(n, g.value, d));
}
function tt(n, r) {
  if (n.classList.contains("empty_all")) {
    const d = n.getAttribute("name"), i = d === "alldata" ? "data" : d === "alladmin" ? "admin" : d === "allhistory" ? "archive" : null;
    return i ? (r.querySelectorAll(`.empty_entity[data-tables="${i}"]`).forEach((m) => {
      m.checked = n.checked;
    }), _e(r), !0) : !1;
  }
  if (n.classList.contains("empty_entity")) {
    const d = n.getAttribute("data-tables"), i = d === "data" ? "alldata" : d === "admin" ? "alladmin" : "allhistory", m = [...r.querySelectorAll(`.empty_entity[data-tables="${d}"]`)], g = r.querySelector(`.empty_all[name="${i}"]`);
    if (g && (g.checked = m.length > 0 && m.every((v) => v.checked)), n.checked && d === "data") {
      const v = n.getAttribute("id") || "";
      Fe(r, v.substring(6));
    }
    return _e(r), !0;
  }
  return !1;
}
const ot = /^([\w+-.%]+@[\w-.]+\.[A-Za-z]{2,},?)+$/;
function Me(n) {
  const d = [...n.querySelectorAll("[data-email-file]")].filter((C) => C.checked).map((C) => C.getAttribute("data-email-file")), i = n.querySelector("#report");
  i && (i.value = d.join(","));
  const m = n.querySelector("#emails"), g = n.querySelector("#emailreport");
  if (!m || !g) return;
  const v = m.value !== "" && ot.test(m.value);
  m.setAttribute(
    "data-bs-title",
    v ? m.dataset.msgEmpty || "" : m.dataset.msgInvalid || ""
  );
  const E = window.bootstrap && window.bootstrap.Tooltip;
  if (E)
    try {
      if (v) {
        const C = E.getInstance(m);
        C && C.hide();
      } else {
        const C = E.getInstance(m);
        C && C.dispose(), E.getOrCreateInstance(m).show();
      }
    } catch {
    }
  g.disabled = !(d.length > 0 && v);
}
function nt(n, r) {
  if (!r.querySelector("#emails")) return !1;
  const d = r.querySelectorAll("[data-email-file]");
  if (!d.length) return !1;
  if (n.id === "allcheckboxes")
    d.forEach((i) => {
      i.checked = n.checked;
    });
  else if (n.hasAttribute("data-email-file")) {
    const i = r.querySelector("#allcheckboxes");
    i && (i.checked = [...d].every((m) => m.checked));
  } else
    return !1;
  return Me(r), !0;
}
function at(n, r) {
  if (!r.querySelector("#upload_report")) return !1;
  const d = r.querySelectorAll("[data-upload-file]");
  if (!d.length) return !1;
  if (n.id === "upload_allcheckboxes")
    d.forEach((v) => {
      v.checked = n.checked;
    });
  else if (n.hasAttribute("data-upload-file")) {
    const v = r.querySelector("#upload_allcheckboxes");
    v && (v.checked = [...d].every((E) => E.checked));
  } else
    return !1;
  const i = [...d].filter((v) => v.checked).map((v) => v.getAttribute("data-upload-file")), m = r.querySelector("#upload_report");
  m && (m.value = i.join(","));
  const g = r.querySelector("#uploadreport");
  return g && (g.disabled = i.length === 0), !0;
}
function O(n) {
  const r = document.getElementById("scenariotoast");
  if (!r) return;
  const d = r.querySelector("span");
  d && (d.textContent = n);
  const i = window.bootstrap && window.bootstrap.Toast;
  if (i)
    try {
      i.getOrCreateInstance(r, { delay: 5e3 }).show();
    } catch {
    }
}
function he(n) {
  return !n || n === "default" ? "" : `/${n}`;
}
function Z(n, r) {
  const d = new URLSearchParams();
  for (const [i, m] of Object.entries(r))
    m != null && d.append(i, m);
  return fetch(n, {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": K()
    },
    body: d
  });
}
async function Le(n, r) {
  const d = r && r.prefix || "", i = await Z(`${d}/execute/scenario_${n}/`, {}).catch(
    () => null
  );
  if (i && i.status === 401) {
    window.location.reload();
    return;
  }
  i && i.ok ? (O(`Launched ${n} scenario task`), window.setTimeout(() => window.location.reload(), 1e3)) : O(`An error occurred while ${n}ing scenario`);
}
function Be(n, r, d) {
  const i = n && n.prefix || "", m = d === void 0 ? `${i}/execute/downloadfromfolder/${r}/` : `${i}/execute/downloadfromfolder/${r}/${encodeURIComponent(d)}/`;
  window.open(m, "_blank");
}
function st(n = {}) {
  const r = Te(), { onDataChanged: d } = n, i = $e({
    visible: !1,
    title: "",
    message: "",
    type: "info",
    confirmMode: !1,
    resolve: null
  });
  function m(o, e, t = "error") {
    i.title = o, i.message = e, i.type = t, i.confirmMode = !1, i.resolve = null, i.visible = !0;
  }
  function g(o, e) {
    return new Promise((t) => {
      i.title = o, i.message = e, i.type = "warning", i.confirmMode = !0, i.resolve = t, i.visible = !0;
    });
  }
  function v(o) {
    if (i.visible = !1, i.resolve) {
      const e = i.resolve;
      i.resolve = null, e(!!o);
    }
  }
  function E() {
    return {
      url: `${r && r.prefix || ""}/execute/launch/importworkbook/`,
      success(e) {
        const t = document.getElementById("uploadResponse");
        t && (t.innerHTML = e, t.getAttribute("data-scrolled") !== "true" && (t.scrollTop = t.scrollHeight - t.clientHeight));
        const s = document.getElementById("cancelbutton");
        s && (s.textContent = k("Close"));
        const a = document.getElementById("importbutton");
        a && (a.style.display = "none");
        const u = document.getElementById("animatedcog");
        u && (u.style.visibility = "hidden");
        const l = document.getElementById("cancelimportbutton");
        l && (l.style.display = "none");
        const p = document.getElementById("copytoclipboard");
        p && document.queryCommandSupported && document.queryCommandSupported("copy") && (p.style.display = ""), d && d();
      },
      xhrFields: {
        onprogress(e) {
          const t = document.getElementById("uploadResponse");
          if (!t || !e.currentTarget) return;
          t.innerHTML = e.currentTarget.response;
          const s = t.querySelectorAll(".recordcount"), a = s[s.length - 1], u = t.querySelectorAll("[data-cnt]"), l = u[u.length - 1];
          a && l && (a.textContent = k("%s records processed").replace(
            "%s",
            l.getAttribute("data-cnt")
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
        const s = document.getElementById("copytoclipboard");
        s && (s.style.display = "");
        const a = document.getElementById("animatedcog");
        a && (a.style.visibility = "hidden");
        const u = document.getElementById("uploadResponse");
        u && (u.scrollTop = u.scrollHeight);
      }
    };
  }
  async function C(o, e) {
    if (!e || !e.length) return;
    const t = o.querySelector("#fileuploadform"), s = o.querySelector("#fileuploadlabel"), a = o.querySelector("#fileuploadmsg1"), u = o.querySelector("#fileuploadmsg2"), l = o.querySelector("#fileuploadmsg3"), p = new FormData(t || void 0);
    if (t) {
      const y = t.querySelector("#fileupload");
      y && y.files && y.files.length && p.delete("fileupload");
    }
    for (const y of e) p.append(y.name, y);
    if (s && s.classList.add("d-none"), e.length === 1 && a) {
      const y = a.querySelector("span");
      y && (y.textContent = k("Uploading file %s").replace("%s", e[0].name)), a.classList.remove("d-none");
    } else if (u) {
      const y = u.querySelector("span");
      y && (y.textContent = k("Uploading %s files").replace("%s", e.length)), u.classList.remove("d-none");
    }
    try {
      const y = r && r.prefix || "", q = await fetch(`${y}/execute/uploadtofolder/0/`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "X-CSRFToken": K() },
        body: p
      });
      if (!q.ok) {
        const X = await q.text().catch(() => "");
        throw new Error(X || `Request failed (${q.status})`);
      }
      window.location.reload();
    } catch (y) {
      if (a && a.classList.add("d-none"), u && u.classList.add("d-none"), l) {
        const q = l.querySelector("span");
        q && (q.innerHTML = y && y.message || ""), l.classList.remove("d-none");
      }
      s && s.classList.remove("d-none");
    }
  }
  function N(o, e) {
    const t = o.closest(".row"), s = t && t.getAttribute("data-file");
    s && e.querySelectorAll(`[data-file="${CSS.escape(s)}"]`).forEach((a) => a.classList.toggle("d-none"));
  }
  function M(o) {
    const e = o.querySelector(".add-export-extension"), t = o.querySelector(".add-export-type");
    if (!e || !t) return;
    const s = e.textContent.trim(), a = s === ".json" || s === ".json.gz", u = t.nextElementSibling ? t.nextElementSibling.querySelector('[data-value="report"]') : null, l = u && u.closest("li");
    l && l.classList.toggle("d-none", a), a && t.getAttribute("data-value") === "report" && (t.textContent = "SQL query", t.setAttribute("data-value", "sql"), P(t));
  }
  function P(o) {
    const e = o.getAttribute("data-value"), t = o.closest(".col");
    t && t.querySelectorAll(".optional").forEach((s) => {
      s.classList.toggle("d-none", s.getAttribute("data-type") !== e);
    });
  }
  function H(o) {
    const e = o.closest(".dropdown"), t = e && e.querySelector(".dropdown-toggle");
    return t ? (t.textContent = o.textContent, t.setAttribute("data-value", o.getAttribute("data-value")), t) : null;
  }
  function B(o, e) {
    const t = o.querySelector(e);
    return t ? t.getAttribute("data-value") : null;
  }
  async function te(o, e) {
    const t = o.closest(".row");
    if (!t) return;
    const s = t.querySelector(".add-export-name"), a = t.querySelector(".add-export-extension"), u = {
      name: (s ? s.value : "") + (a ? a.textContent : ""),
      type: B(t, ".add-export-type")
    };
    if (t.getAttribute("data-file") !== "adding-a-new-export" && (u.currentname = t.getAttribute("data-file")), u.type === "sql") {
      const l = t.querySelector(".add-export-sql");
      u.sql = l ? l.value : "";
    } else if (u.type === "report") {
      u.report = B(t, ".add-export-report"), u.bucket = B(t, ".add-export-bucket");
      const l = t.querySelector(".add-export-horizon");
      u.horizon = l ? l.value : "", u.horizonbucket = B(t, ".add-export-horizonbucket");
    } else u.type === "customreport" && (u.report = B(t, ".add-export-customreport"));
    try {
      await ge("/execute/exports/", u, r), window.location.reload();
    } catch (l) {
      m(k("Error"), l && l.detail || String(l && l.message || l), "error");
    }
  }
  async function oe(o) {
    const e = o.closest(".row"), t = e && e.getAttribute("data-file");
    if (t)
      try {
        await ge("/execute/exports/", { delete: t }, r), window.location.reload();
      } catch (s) {
        m(k("Error"), s && s.detail || String(s && s.message || s), "error");
      }
  }
  async function V(o, e) {
    const t = e === void 0;
    if (await g(
      k("Delete file"),
      t ? k("You are about to delete all files") : k("You are about to delete file %s").replace("%s", e)
    ))
      try {
        const a = r && r.prefix || "", l = await fetch(
          `${a}/execute/deletefromfolder/${o}/${encodeURIComponent(t ? "AllFiles" : e)}/`,
          {
            method: "DELETE",
            credentials: "same-origin",
            headers: {
              "X-Requested-With": "XMLHttpRequest",
              "X-CSRFToken": K()
            }
          }
        );
        if (l.status === 401) {
          window.location.reload();
          return;
        }
        if (!l.ok) throw new Error(await l.text().catch(() => ""));
        window.location.reload();
      } catch {
      }
  }
  function ne(o) {
    return String(o || "").split(" ").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
      return t ? Number(t[1]) * 3600 + Number(t[2]) * 60 + Number(t[3] || 0) : -1;
    }).filter((e) => e >= 0 && e < 86400).sort((e, t) => e - t);
  }
  function ae(o) {
    const e = (u) => {
      const l = o.querySelector(u);
      return l ? l.value : "";
    }, t = (u) => {
      const l = o.querySelector(u);
      return l ? l.checked : !1;
    }, s = [...o.querySelectorAll(".data-task")].flatMap((u) => {
      const l = u.querySelector("[data-field='task-name']"), p = l && l.getAttribute("data-value");
      if (!p) return [];
      const y = u.querySelector("[data-field='task-arguments']"), q = u.querySelector("[data-field='task-abort-on-failure']");
      return [
        {
          name: p,
          arguments: y ? y.value : "",
          abort_on_failure: q ? q.checked : !1
        }
      ];
    }), a = o.querySelector("[data-field='task-timezone']");
    return {
      name: e("[data-field='name']"),
      oldname: o.getAttribute("data-schedule-name") || "",
      email_failure: e("[data-field='email_failure']"),
      email_success: e("[data-field='email_success']"),
      timezone: a ? a.textContent.trim() : "",
      data: {
        starttime: ne(e("[data-field='starttime']")),
        monday: t("[data-field='monday']"),
        tuesday: t("[data-field='tuesday']"),
        wednesday: t("[data-field='wednesday']"),
        thursday: t("[data-field='thursday']"),
        friday: t("[data-field='friday']"),
        saturday: t("[data-field='saturday']"),
        sunday: t("[data-field='sunday']"),
        tasks: s
      }
    };
  }
  async function $(o, e) {
    const t = o.closest("[data-schedule-name]");
    if (!t) return;
    const s = ae(t);
    try {
      const a = await ge("/execute/scheduletasks/", s, r), u = t.previousElementSibling;
      if (s.oldname === "") {
        const l = e.querySelector("#scheduledtask_headertemplate");
        if (l && u) {
          const p = l.cloneNode(!0);
          p.removeAttribute("id"), t.parentElement.insertBefore(p, t), p.classList.remove("d-none");
        }
      }
      if (u) {
        const l = u.querySelector("[data-field='name']");
        l && (l.textContent = s.name);
        const p = u.querySelector("[data-field='next-run']");
        p && (p.textContent = typeof a == "string" ? a : "");
        const y = u.querySelector("input[name='schedule']");
        y && (y.value = s.name), u.setAttribute("data-schedule-name", s.name), u.classList.remove("d-none");
      }
      t.setAttribute("data-schedule-name", s.name), t.classList.add("d-none");
    } catch (a) {
      if (a && a.status === 401) {
        window.location.reload();
        return;
      }
      m(k("Error"), a && a.detail || String(a && a.message || a), "error");
    }
  }
  function I(o) {
    const e = o.target;
    if (!e || !e.closest) return;
    const t = e.closest("#entityul a");
    if (t) {
      Ke(t.textContent.trim());
      return;
    }
    const s = e.closest("#weekstartul a");
    if (s) {
      const c = s.parentElement, h = c && c.parentElement ? [...c.parentElement.children] : [];
      Ze(s.textContent.trim(), h.indexOf(c));
      return;
    }
    const a = e.closest('[data-action="set-dropdown-value"]');
    if (a) {
      o.preventDefault(), H(a);
      return;
    }
    const u = e.closest('[data-action="set-export-type"]');
    if (u) {
      o.preventDefault();
      const c = H(u);
      c && P(c);
      return;
    }
    const l = e.closest('[data-action="set-export-extension"]');
    if (l) {
      o.preventDefault();
      const c = D(l), h = l.closest(".col"), b = h && h.querySelector(".add-export-extension");
      b && (b.textContent = l.getAttribute("data-extension")), h ? M(h) : c && c.querySelectorAll(".col").forEach(M);
      return;
    }
    const p = e.closest('[data-action="import-workbook"]');
    if (p) {
      o.preventDefault(), window.import_show && window.import_show(
        p.getAttribute("data-title") || "",
        null,
        !0,
        E()
      );
      return;
    }
    const y = e.closest('[data-action="toggle-export"]');
    if (y) {
      const c = D(y);
      c && N(y, c);
      return;
    }
    const q = e.closest('[data-action="save-export"]');
    if (q) {
      o.preventDefault(), D(q) && te(q);
      return;
    }
    const X = e.closest('[data-action="delete-export"]');
    if (X) {
      o.preventDefault(), oe(X);
      return;
    }
    const ie = e.closest('[data-action="download-export"]');
    if (ie) {
      Be(r, ie.getAttribute("data-folder") || "1", ie.getAttribute("data-file") || void 0);
      return;
    }
    const W = e.closest('[data-action="delete-export-file"]');
    if (W) {
      const c = W.hasAttribute("data-all");
      V(
        W.getAttribute("data-folder") || "1",
        c ? void 0 : W.getAttribute("data-file")
      );
      return;
    }
    const ce = e.closest('[data-action="download-import"]');
    if (ce) {
      Be(r, ce.getAttribute("data-folder") || "0", ce.getAttribute("data-file") || void 0);
      return;
    }
    const Y = e.closest('[data-action="delete-import"]');
    if (Y) {
      const c = Y.hasAttribute("data-all"), h = c ? void 0 : Y.getAttribute("data-file"), b = c ? k("You are about to delete all files") : k("You are about to delete file %s").replace("%s", h || "");
      g(k("Delete file"), b).then((A) => {
        if (!A) return;
        const He = r && r.prefix || "", ze = c ? "AllFiles" : h;
        fetch(
          `${He}/execute/deletefromfolder/${Y.getAttribute("data-folder") || "0"}/${encodeURIComponent(ze)}/`,
          {
            method: "DELETE",
            credentials: "same-origin",
            headers: {
              "X-Requested-With": "XMLHttpRequest",
              "X-CSRFToken": K()
            }
          }
        ).then(
          (Oe) => {
            Oe.status, window.location.reload();
          },
          () => {
          }
        );
      });
      return;
    }
    const ve = e.closest('[data-action="edit-schedule"]');
    if (ve) {
      o.preventDefault();
      const c = ve.closest("[data-schedule-name]");
      c && (c.classList.add("d-none"), c.nextElementSibling && c.nextElementSibling.classList.remove("d-none"));
      return;
    }
    const ke = e.closest('[data-action="close-schedule"]');
    if (ke) {
      o.preventDefault();
      const c = ke.closest("[data-schedule-name]");
      c && (c.classList.add("d-none"), c.previousElementSibling && c.previousElementSibling.classList.remove("d-none"));
      return;
    }
    const xe = e.closest('[data-action="delete-schedule"]');
    if (xe) {
      o.preventDefault();
      const c = xe.closest("[data-schedule-name]");
      if (!c) return;
      const h = c.getAttribute("data-schedule-name") || "";
      J(
        "/execute/scheduletasks/",
        { method: "DELETE", body: JSON.stringify({ name: h }) },
        r
      ).then(
        () => {
          c.previousElementSibling && c.previousElementSibling.remove(), c.remove();
        },
        (b) => {
          if (b && b.status === 401) {
            window.location.reload();
            return;
          }
          m(k("Error"), b && b.detail || String(b && b.message || b), "error");
        }
      );
      return;
    }
    const de = e.closest('[data-action="add-schedule"]');
    if (de) {
      o.preventDefault();
      const c = D(de), h = c && c.querySelector("#scheduledtask_template"), b = de.closest(".row");
      if (h && b) {
        const A = h.cloneNode(!0);
        A.removeAttribute("id"), b.parentElement.insertBefore(A, b), A.classList.remove("d-none");
      }
      return;
    }
    const we = e.closest('[data-action="delete-task"]');
    if (we) {
      o.preventDefault();
      const c = we.closest(".data-task");
      c && c.remove();
      return;
    }
    const G = e.closest('[data-action="move-task-down"]') || e.closest('[data-action="move-task-up"]');
    if (G) {
      o.preventDefault();
      const c = G.closest(".data-task");
      if (!c) return;
      G.hasAttribute("data-action") && G.getAttribute("data-action") === "move-task-down" ? c.nextElementSibling && c.nextElementSibling.after(c) : c.previousElementSibling && c.previousElementSibling.before(c);
      return;
    }
    const ue = e.closest('[data-action="add-task"]');
    if (ue) {
      o.preventDefault();
      const c = D(ue), h = c && c.querySelector("#scheduledtask_tasktemplate"), b = ue.closest(".row");
      if (h && b) {
        const A = h.cloneNode(!0);
        A.removeAttribute("id"), b.parentElement.insertBefore(A, b), A.classList.remove("d-none");
      }
      return;
    }
    const fe = e.closest('[data-action="save-schedule"]');
    if (fe) {
      o.preventDefault();
      const c = D(fe);
      c && $(fe, c);
      return;
    }
    const Q = e.closest(".scenariocopy");
    if (Q) {
      o.preventDefault();
      const c = Q.getAttribute("data-source"), h = Q.getAttribute("data-bs-target");
      Z(`${he(c)}/execute/launch/scenario_copy/`, {
        copy: 1,
        source: c,
        destination: h,
        dumpfile: Q.getAttribute("dumpfile")
      }).then(
        () => O("Launched copy task"),
        () => {
        }
      );
      return;
    }
    const Se = e.closest(".scenariorelease");
    if (Se) {
      o.preventDefault();
      const c = Se.getAttribute("data-bs-target"), h = he(c);
      Z(`${h}/execute/launch/scenario_copy/`, {
        release: 1,
        database: c
      }).then(
        () => {
          O("Launched releasing task"), h === (r.prefix || "") && (window.location.href = "/");
        },
        () => {
        }
      );
      return;
    }
    const me = e.closest(".scenariopromote");
    if (me) {
      o.preventDefault();
      const c = me.getAttribute("data-source");
      Z(`${he(c)}/execute/launch/scenario_copy/`, {
        promote: 1,
        source: c,
        destination: me.getAttribute("data-bs-target")
      }).then(
        () => O("Launched promotion task"),
        () => {
        }
      );
      return;
    }
    const z = e.closest(".scenario_theme");
    if (z) {
      o.preventDefault();
      const c = D(z), h = z.closest("[data-bs-target]"), b = h && h.getAttribute("data-bs-target");
      J(
        "/execute/launch/scenario_copy/",
        {
          method: "POST",
          body: new URLSearchParams({
            scenario: b || "",
            theme: z.getAttribute("data-theme") || ""
          })
        },
        r
      ).then(
        () => {
          if (c) {
            const A = c.querySelector(
              `[data-bs-target="${b}"] .dropdown-toggle`
            );
            A && (A.textContent = z.getAttribute("data-theme"));
          }
          r.database === b && window.location.reload();
        },
        () => {
        }
      );
      return;
    }
    if (e.closest("#addScenarioBtn")) {
      o.preventDefault(), Le("add", r);
      return;
    }
    e.closest("#removeScenarioBtn") && (o.preventDefault(), Le("delete", r));
  }
  function T(o) {
    const e = o.target;
    if (!e) return;
    if (e.id === "loaddatacb2") {
      const s = document.getElementById("emptyvar");
      s && (s.value = e.checked);
      return;
    }
    if (e.id === "loaddatacb1") {
      const s = document.getElementById("regeneratevar");
      s && (s.value = e.checked);
      return;
    }
    if (e.id === "fileupload") {
      const s = D(e);
      s && C(s, e.files);
      return;
    }
    if (e.classList && e.classList.contains("scenariolabel")) {
      J(
        "/execute/launch/scenario_copy/",
        {
          method: "POST",
          body: new URLSearchParams({
            update: 1,
            scenario: e.getAttribute("data-bs-target") || "",
            description: e.value || ""
          })
        },
        r
      ).catch(() => {
      });
      return;
    }
    const t = D(e);
    t && (et(e, t) || tt(e, t) || nt(e, t) || at(e, t));
  }
  function U(o) {
    const e = o.target;
    if (!e || e.id !== "emails") return;
    const t = D(e);
    t && t.querySelector("[data-email-file]") && Me(t);
  }
  function R(o) {
    const e = o.target;
    !e || !e.closest || e.closest(".drophere") && o.preventDefault();
  }
  function se(o) {
    const e = o.target;
    if (!e || !e.closest) return;
    const t = e.closest(".drophere");
    if (!t) return;
    o.preventDefault();
    const s = t.querySelector("#addfiles2import");
    s && s.classList.add("bg-info");
  }
  function re(o) {
    const e = o.target;
    if (!e || !e.closest) return;
    const t = e.closest(".drophere");
    if (!t) return;
    const s = t.querySelector("#addfiles2import");
    s && s.classList.remove("bg-info");
  }
  function le(o) {
    const e = o.target;
    if (!e || !e.closest) return;
    const t = e.closest(".drophere");
    if (!t) return;
    o.preventDefault(), o.stopPropagation();
    const s = D(t), a = t.querySelector("#addfiles2import");
    a && a.classList.remove("bg-info"), s && o.dataTransfer && o.dataTransfer.files && C(s, o.dataTransfer.files);
  }
  function j(o) {
    Re = o && typeof o == "object" ? o : {};
  }
  return {
    dialog: i,
    closeDialog: v,
    onCommandClick: I,
    onCommandChange: T,
    onCommandInput: U,
    onCommandDragOver: R,
    onCommandDragEnter: se,
    onCommandDragLeave: re,
    onCommandDrop: le,
    setModelDependencies: j
  };
}
const rt = (n, r) => {
  const d = n.__vccOpts || n;
  for (const [i, m] of r)
    d[i] = m;
  return d;
}, lt = { class: "modal-content" }, it = { class: "modal-header" }, ct = { class: "modal-title" }, dt = {
  key: 0,
  class: "mb-3"
}, ut = { class: "mb-0" }, ft = {
  key: 1,
  class: "mt-3"
}, mt = { class: "modal-footer justify-content-between" }, pt = {
  key: 0,
  class: "modal-backdrop fade show"
}, yt = {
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
  setup(n, { emit: r }) {
    const d = n, i = r, m = Ne({
      get: () => d.modelValue,
      set: (E) => i("update:modelValue", E)
    }), g = () => {
      m.value = !1, i("close");
    }, v = (E) => {
      E.target === E.currentTarget && g();
    };
    return (E, C) => (w(), S("div", null, [
      ee(Ee, { name: "modal-fade" }, {
        default: be(() => [
          m.value ? (w(), S("div", {
            key: 0,
            class: "modal fade show",
            style: { display: "block", "z-index": "10000" },
            tabindex: "-1",
            role: "dialog",
            onClick: v
          }, [
            x("div", {
              class: Ie(["modal-dialog", { "modal-dialog-centered": n.centered }])
            }, [
              x("div", lt, [
                x("div", it, [
                  x("h5", ct, _(n.title), 1),
                  n.closable ? (w(), S("button", {
                    key: 0,
                    type: "button",
                    class: "btn-close",
                    "aria-label": "Close",
                    onClick: g
                  })) : L("", !0)
                ]),
                x("div", {
                  class: "modal-body",
                  style: Pe(n.scrollable ? { maxHeight: "350px", overflow: "auto" } : null)
                }, [
                  n.message ? (w(), S("div", dt, [
                    x("p", ut, _(n.message), 1)
                  ])) : L("", !0),
                  n.details ? (w(), S("div", ft, _(n.details), 1)) : L("", !0),
                  Ce(E.$slots, "content", {}, void 0, !0)
                ], 4),
                x("div", mt, [
                  Ce(E.$slots, "actions", {}, () => [
                    C[0] || (C[0] = x("div", null, null, -1)),
                    x("button", {
                      type: "button",
                      class: "btn btn-primary",
                      onClick: g
                    }, " Close ")
                  ], !0)
                ])
              ])
            ], 2)
          ])) : L("", !0)
        ]),
        _: 3
      }),
      ee(Ee, { name: "modal-backdrop-fade" }, {
        default: be(() => [
          m.value ? (w(), S("div", pt)) : L("", !0)
        ]),
        _: 1
      })
    ]));
  }
}, gt = /* @__PURE__ */ rt(yt, [["__scopeId", "data-v-541d02e5"]]), ht = {
  key: 0,
  class: "text-center mt-5"
}, bt = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, vt = { class: "d-flex justify-content-end mb-1" }, kt = {
  class: "row",
  id: "tasks"
}, xt = { class: "col" }, wt = {
  key: 0,
  class: "row mb-2",
  id: "commandlist"
}, St = { class: "col-12" }, Et = ["data-widget"], Ct = ["onClick"], qt = { class: "fs-5 me-auto card-title" }, At = ["onClick"], Dt = ["data-task", "innerHTML"], _t = { class: "d-flex gap-2 w-100" }, Lt = {
  __name: "ExecuteView",
  setup(n) {
    const r = Te(), {
      dialog: d,
      closeDialog: i,
      onCommandClick: m,
      onCommandChange: g,
      onCommandInput: v,
      onCommandDragOver: E,
      onCommandDragEnter: C,
      onCommandDragLeave: N,
      onCommandDrop: M,
      setModelDependencies: P
    } = st({ onDataChanged: j }), { meta: H, loading: B, error: te, isNotFound: oe, reload: V, origin: ne, search: ae } = Ge(["grid"]), $ = pe({ column1: [], column2: [] }), I = $e({}), T = pe(!0), U = pe(!1);
    let R = null;
    async function se() {
      try {
        const s = await J("/spa/api/execute/", {}, r);
        $.value = { column1: s.column1 || [], column2: s.column2 || [] }, P(s.models || {}), U.value = $.value.column1.length === 0 && $.value.column2.length === 0;
        for (const a of ["column1", "column2"])
          for (const u of $.value[a]) I[u.name] = !!u.collapsed;
      } catch {
      }
    }
    function re(s) {
      I[s.name] = !I[s.name];
    }
    function le(s) {
      window.open("/static/doc/" + s);
    }
    function j() {
      window.jQuery("#grid").length && window.jQuery("#grid").trigger("reloadGrid", [{ current: !0 }]);
    }
    function o() {
      e(), R = setInterval(j, 5e3), T.value = !0;
    }
    function e() {
      R && clearInterval(R), R = null, T.value = !1;
    }
    function t() {
      T.value ? e() : o();
    }
    return Ve(async () => {
      await se(), o();
    }), Ue(e), (s, a) => {
      const u = je("tooltip");
      return w(), S("div", null, [
        f(B) ? (w(), S("div", ht, [...a[13] || (a[13] = [
          x("div", {
            class: "spinner-border",
            role: "status",
            "aria-hidden": "true"
          }, null, -1)
        ])])) : f(oe) ? (w(), Xe(f(Qe), { key: 1 })) : f(te) ? (w(), S("div", bt, [
          We(_(f(k)("Failed to load this report.")) + " ", 1),
          x("a", {
            href: "",
            class: "text-decoration-underline ms-2",
            onClick: a[0] || (a[0] = qe((...l) => f(V) && f(V)(...l), ["prevent"]))
          }, _(f(k)("Retry")), 1)
        ])) : f(H) ? (w(), S(ye, { key: 3 }, [
          x("div", vt, [
            Ae((w(), S("button", {
              class: "btn btn-sm btn-primary",
              id: "autorefresh",
              type: "button",
              onClick: t
            }, [
              x("span", {
                class: Ie(["fa", T.value ? "fa-pause" : "fa-refresh"])
              }, null, 2)
            ])), [
              [u, f(F)(f(k)("autorefresh"))]
            ])
          ]),
          ee(f(Je), {
            meta: f(H),
            origin: f(ne),
            search: f(ae)
          }, null, 8, ["meta", "origin", "search"]),
          x("div", kt, [
            x("div", xt, [
              x("h1", null, _(f(F)(f(k)("launch tasks"))), 1)
            ])
          ]),
          U.value ? (w(), S("div", wt, [
            x("div", St, _(f(k)("Sorry, You don't have any execute permissions...")), 1)
          ])) : (w(), S("div", {
            key: 1,
            class: "row mb-2",
            id: "commandlist",
            onClick: a[1] || (a[1] = (...l) => f(m) && f(m)(...l)),
            onChange: a[2] || (a[2] = (...l) => f(g) && f(g)(...l)),
            onInput: a[3] || (a[3] = (...l) => f(v) && f(v)(...l)),
            onDragover: a[4] || (a[4] = (...l) => f(E) && f(E)(...l)),
            onDragenter: a[5] || (a[5] = (...l) => f(C) && f(C)(...l)),
            onDragleave: a[6] || (a[6] = (...l) => f(N) && f(N)(...l)),
            onDrop: a[7] || (a[7] = (...l) => f(M) && f(M)(...l))
          }, [
            (w(), S(ye, null, De(["column1", "column2"], (l) => x("div", {
              key: l,
              class: "col-lg-6 col-12 widget-list"
            }, [
              (w(!0), S(ye, null, De($.value[l], (p) => (w(), S("div", {
                key: p.name,
                class: "card mb-2 widget",
                "data-widget": p.name
              }, [
                x("div", {
                  class: "card-header d-flex align-items-center",
                  role: "button",
                  onClick: (y) => re(p)
                }, [
                  x("h5", qt, _(f(F)(p.title)), 1),
                  p.help_url ? (w(), S("span", {
                    key: 0,
                    class: "fa fa-question align-middle w-auto me-2",
                    onClick: qe((y) => le(p.help_url), ["stop"])
                  }, null, 8, At)) : L("", !0)
                ], 8, Ct),
                Ae(x("div", {
                  class: "card-body collapse show",
                  "data-task": "#" + p.name,
                  innerHTML: p.html
                }, null, 8, Dt), [
                  [Ye, !I[p.name]]
                ])
              ], 8, Et))), 128))
            ])), 64))
          ], 32))
        ], 64)) : L("", !0),
        ee(gt, {
          modelValue: f(d).visible,
          "onUpdate:modelValue": a[11] || (a[11] = (l) => f(d).visible = l),
          title: f(d).title,
          message: f(d).message,
          type: f(d).type,
          closable: "",
          scrollable: !1,
          onClose: a[12] || (a[12] = (l) => f(i)(!1))
        }, {
          actions: be(() => [
            x("div", _t, [
              f(d).confirmMode ? (w(), S("button", {
                key: 0,
                type: "button",
                class: "btn btn-secondary flex-fill",
                onClick: a[8] || (a[8] = (l) => f(i)(!1))
              }, _(f(F)(f(k)("Cancel"))), 1)) : L("", !0),
              f(d).confirmMode ? (w(), S("button", {
                key: 1,
                type: "button",
                class: "btn btn-danger flex-fill",
                onClick: a[9] || (a[9] = (l) => f(i)(!0))
              }, _(f(F)(f(k)("Confirm"))), 1)) : (w(), S("button", {
                key: 2,
                type: "button",
                class: "btn btn-primary flex-fill",
                onClick: a[10] || (a[10] = (l) => f(i)(!1))
              }, _(f(F)(f(k)("Close"))), 1))
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title", "message", "type"])
      ]);
    };
  }
}, Bt = [
  { path: "/execute/", name: "execute", component: Lt, meta: { app: "execute", reportKey: "freppledb.execute.views.TaskReport" } }
], $t = "/spa/api/execute/context/", Rt = { app: "execute", routes: Bt, contextPath: $t };
export {
  $t as contextPath,
  Rt as default,
  Bt as routes
};
