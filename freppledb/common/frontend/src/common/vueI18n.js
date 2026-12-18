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
 * Shared Vue I18n instance for app bundles. The per-app Vite plugin resolves
 * the virtual messages module using that app's locale files.
 */
import messages from '@intlify/unplugin-vue-i18n/messages';
import { createI18n } from 'vue-i18n';

export const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale:
    typeof document === 'undefined'
      ? 'en'
      : document.documentElement.lang || 'en',
  fallbackLocale: 'en',
  messages,
  missingWarn: false,
  fallbackWarn: false,
  silentTranslationWarn: true,
});

export function ttt(text, ...args) {
  if (!text) return '';
  const locale =
    typeof document === 'undefined' ? '' : document.documentElement.lang;
  if (locale && i18n.global.locale.value !== locale)
    i18n.global.locale.value = locale;
  const translated = i18n.global.t(text, ...args);
  if (translated !== text) return translated;
  if (typeof window !== 'undefined' && typeof window.gettext === 'function')
    return window.gettext(text);
  return text;
}

export function interpolate(text, args) {
  if (
    typeof window === 'undefined' ||
    typeof window.interpolate !== 'function' ||
    args == null
  )
    return text;
  // Django's JavaScriptCatalog uses a flag to distinguish named placeholders.
  return window.interpolate(text, args, !Array.isArray(args));
}
