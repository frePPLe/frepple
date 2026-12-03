/*
 * Copyright (C) 2026 by frePPLe bv
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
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
