/*
 * SPDX-FileCopyrightText: 2026 frePPLe bv
 * SPDX-License-Identifier: MIT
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
