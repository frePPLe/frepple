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
 * Theme handling: the SPA shell renders the theme stylesheets with stable
 * ids so switching theme in preferences can swap them in place without a
 * full page reload.
 */

export const THEME_BOOTSTRAP_ID = 'spa-theme-bootstrap';
export const THEME_FONTS_ID = 'spa-theme-fonts';

function staticUrl(path) {
  // SPA shell documents are served with STATIC_URL at /static/.
  return `/static/${path.replace(/^\/+/, '')}`;
}

export function applyTheme(theme) {
  if (!theme || typeof document === 'undefined') return;
  let bootstrap = document.getElementById(THEME_BOOTSTRAP_ID);
  if (!bootstrap) {
    bootstrap = document.createElement('link');
    bootstrap.id = THEME_BOOTSTRAP_ID;
    bootstrap.rel = 'stylesheet';
    document.head.appendChild(bootstrap);
  }
  bootstrap.href = staticUrl(`css/${theme}/bootstrap.min.css`);

  let fonts = document.getElementById(THEME_FONTS_ID);
  if (!fonts) {
    fonts = document.createElement('link');
    fonts.id = THEME_FONTS_ID;
    fonts.rel = 'stylesheet';
    document.head.appendChild(fonts);
  }
  fonts.href = staticUrl(`css/${theme}/fonts.css`);
}
