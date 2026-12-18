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
 * Translation helpers.
 *
 * The Django JavaScriptCatalog is loaded by the SPA shell at /data/jsi18n/,
 * exposing global gettext()/ngettext()/interpolate(). We wrap them so
 * components never crash when the catalog is unavailable (e.g. unit tests).
 *
 * ttt() and interpolate() are reactive: they subscribe the calling render
 * effect to i18nVersion, so swapping the catalog (see reloadCatalog) after
 * a language change re-renders all translated labels in place, without a
 * full page reload and without losing component state.
 */
import { ref } from 'vue';
import {
  i18n,
  interpolate as translateInterpolate,
  ttt as translate,
} from './common/vueI18n.js';

export const i18nVersion = ref(0);

export function ttt(text) {
  if (!text) return '';
  // Track the catalog revision so templates re-render on language change.
  void i18nVersion.value;
  const locale =
    typeof document === 'undefined' ? '' : document.documentElement.lang;
  if (locale && i18n.global.locale.value !== locale)
    i18n.global.locale.value = locale;
  return translate(text);
}

export function interpolate(text, args) {
  // Track the catalog revision so templates re-render on language change.
  void i18nVersion.value;
  return translateInterpolate(text, args);
}

export function capfirst(text) {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Reload the gettext catalog in place after a language change, without a
 * full page reload.
 *
 * The Django JavaScriptCatalog is emitted as a block-scoped strict-mode
 * snippet (`'use strict'; { const globals = this; ... }`) that assigns
 * window.gettext et al. only when executed as a classic script (where
 * top-level `this` is window). Evaluating it or wrapping it in a function
 * leaves `this` undefined and throws, so the fresh copy (cache-busted) is
 * swapped in with a temporary <script> tag instead. Once loaded, the
 * catalog revision is bumped so every ttt()/interpolate() call site
 * re-renders in the new language. Anything rendered outside Vue (jqGrid
 * formatters, cached HTML) updates on next navigation.
 */
export async function reloadCatalog() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  await new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `/data/jsi18n/?_=${Date.now()}`;
    script.async = true;
    script.onload = () => {
      script.remove();
      resolve();
    };
    script.onerror = () => {
      script.remove();
      reject(new Error('catalog reload failed'));
    };
    document.head.appendChild(script);
  });
  // Notify every ttt()/interpolate() call site to re-render in the new
  // language. Reactive render effects re-run; anything rendered outside
  // Vue (jqGrid formatters, cached HTML) updates on next navigation.
  i18nVersion.value += 1;
}
