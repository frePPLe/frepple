/*
 * SPDX-FileCopyrightText: 2026 frePPLe bv
 * SPDX-License-Identifier: MIT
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
