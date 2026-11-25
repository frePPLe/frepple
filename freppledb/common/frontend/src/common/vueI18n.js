/*
 * Shared vue-i18n instance factory for widget bundles.
 *
 * input and forecast shipped byte-identical `src/i18n/i18n.js` files. The
 * canonical options live here; each app keeps its thin `src/i18n/i18n.js`
 * which supplies its own virtual `messages` (per-app
 * `vite.widget.config.js` `VueI18nPlugin.include`) and delegates here.
 * Imported via relative path so it bundles per-widget; `@spa` is
 * externalized in router builds and `shared.js` has no i18n plugin.
 */
import { createI18n } from 'vue-i18n'

export function createSharedI18n(messages) {
  return createI18n({
    legacy: false,
    globalInjection: true,
    locale: document.documentElement.lang,
    fallbackLocale: 'en',
    messages,
    missingWarn: false,
    fallbackWarn: false,
    silentTranslationWarn: true,
  })
}
