/*
 * SPDX-FileCopyrightText: 2026 frePPLe bv
 * SPDX-License-Identifier: MIT
 */

/*
 * Helpers owned by the output app's pivot renderers.
 *
 * caret and the detail-mode sizing presets are currently consumed only
 * by output renderers, so they live here — not in the shared pivot
 * module (@spa/charts/pivot/shared.js), which is
 * reserved for helpers used by multiple apps. Promote them there if a
 * second app ever needs them.
 */

export function caret(href) {
  return `&nbsp;<a href="${href}"><span class="context cross fa fa-caret-right"></span></a>`;
}

/* Detail-mode sizing preset mirroring the Django template resize blocks
 * (width-60; tall when the window is very short or very high, else height
 * minus offset). Demand, operation and resource share the 800/550/360/450
 * variant; demand_forecast uses 800/480/400/420. */
export function standardSingleSize({
  high = 800,
  low = 550,
  tall = 360,
  short = 450,
} = {}) {
  return function singleSize() {
    if (typeof window === 'undefined' || !window.jQuery) return null;
    const h = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 60,
      height: h > high || h < low ? tall : h - short,
    };
  };
}
