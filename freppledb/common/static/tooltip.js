const w = { show: 500, hide: 100 };
function d(t) {
  return typeof t == "string" ? { title: t } : { ...t || {} };
}
function p(t, n) {
  return n.title ?? t.getAttribute("data-bs-title") ?? t.getAttribute("title") ?? "";
}
function u(t, n) {
  if (t.hasAttribute("data-bs-delay"))
    try {
      return JSON.parse(t.getAttribute("data-bs-delay"));
    } catch {
    }
  return n.delay !== void 0 ? n.delay : { ...w };
}
function c(t, n) {
  const o = d(n);
  return JSON.stringify([
    p(t, o),
    o.placement ?? t.getAttribute("data-bs-placement") ?? "top",
    o.trigger ?? "hover",
    u(t, o),
    o.html ?? t.getAttribute("data-bs-html") ?? "false"
  ]);
}
function b(t, n) {
  const o = d(n), i = p(t, o);
  i && t.setAttribute("data-bs-title", i);
  const e = t.getAttribute("data-bs-html");
  return window.bootstrap.Tooltip.getOrCreateInstance(t, {
    container: "body",
    trigger: o.trigger ?? "hover",
    placement: o.placement ?? t.getAttribute("data-bs-placement") ?? "top",
    delay: u(t, o),
    html: o.html ?? e === "true"
  });
}
function l(t) {
  return t == null || t === !1 ? !1 : typeof t == "string" ? t !== "" : t.title !== null && t.title !== void 0 && t.title !== "";
}
function g(t) {
  return f(t).some(
    (n) => n.classList.contains("show") || n.getAttribute("aria-expanded") === "true"
  );
}
function s(t, n) {
  var i;
  const o = window.bootstrap.Tooltip.getInstance(t);
  if (o && o.dispose(), t.removeAttribute("data-bs-original-title"), !l(n)) {
    t._vTooltipSig = null;
    return;
  }
  b(t, n), g(t) && ((i = window.bootstrap.Tooltip.getInstance(t)) == null || i.disable()), t._vTooltipSig = c(t, n);
}
function f(t) {
  var n;
  return (n = t.matches) != null && n.call(t, '[data-bs-toggle="dropdown"]') ? [t] : [...t.querySelectorAll('[data-bs-toggle="dropdown"]')];
}
function a(t) {
  const n = f(t);
  if (!n.length)
    return null;
  const o = () => {
    const e = window.bootstrap.Tooltip.getInstance(t);
    e && (e.hide(), e.disable());
  }, i = () => {
    var e;
    (e = window.bootstrap.Tooltip.getInstance(t)) == null || e.enable();
  };
  return n.forEach((e) => {
    e.addEventListener("show.bs.dropdown", o), e.addEventListener("hide.bs.dropdown", i);
  }), () => {
    n.forEach((e) => {
      e.removeEventListener("show.bs.dropdown", o), e.removeEventListener("hide.bs.dropdown", i);
    });
  };
}
function r(t) {
  typeof t._vTooltipDropdownCleanup == "function" && (t._vTooltipDropdownCleanup(), t._vTooltipDropdownCleanup = null);
}
const h = {
  mounted(t, n) {
    window.bootstrap && (s(t, n.value), r(t), t._vTooltipDropdownCleanup = a(t));
  },
  updated(t, n) {
    window.bootstrap && (c(t, n.value) !== t._vTooltipSig && s(t, n.value), r(t), t._vTooltipDropdownCleanup = a(t));
  },
  unmounted(t) {
    if (r(t), !window.bootstrap) return;
    const n = window.bootstrap.Tooltip.getInstance(t);
    n && n.dispose(), t._vTooltipSig = null;
  }
};
export {
  h as tooltip
};
