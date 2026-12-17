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
 * Publishes the preferences of a report as the globals that frepple.js and
 * the legacy preference services expect.
 *
 * The favorites are part of the preference document: both globals point at
 * the same object, so that writing the preferences does not drop a favorite
 * that was stored in the other one.
 */

export function resetReportGlobals(database, prefix) {
  if (typeof window === 'undefined') return;
  window.reportkey = undefined;
  window.preferences = {};
  window.favorites = {};
  window.initialfilter = undefined;
  window.default_sort = '';
  window.currency = '';
  window.actions = {};
  window.mode = undefined;
  if (typeof database !== 'undefined') window.database = database || 'default';
  if (typeof prefix !== 'undefined') window.url_prefix = prefix || '';
}

export function publishPreferences(meta) {
  const preferences = (meta && meta.preferences) || {};
  const favorites = preferences.favorites || (meta && meta.favorites) || {};
  preferences.favorites = favorites;
  window.preferences = preferences;
  // Read the favorites back from the preferences: both globals must point at
  // the same object, or a preference write drops a stored favorite.
  window.favorites = preferences.favorites;
  return { preferences, favorites: preferences.favorites };
}

function isPlainObject(value) {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

export function applyPreferencesPatch(current, patch) {
  const target = current && typeof current === 'object' ? current : {};
  if (!patch || typeof patch !== 'object') return target;
  for (const key of Object.keys(patch)) {
    const value = patch[key];
    if (value === null) {
      delete target[key];
    } else if (
      key === 'favorites' &&
      isPlainObject(value) &&
      target.favorites &&
      typeof target.favorites === 'object'
    ) {
      const favorites = target.favorites;
      for (const name of Object.keys(favorites)) {
        if (!Object.prototype.hasOwnProperty.call(value, name)) {
          delete favorites[name];
        }
      }
      for (const name of Object.keys(value)) {
        favorites[name] = value[name];
      }
      target.favorites = favorites;
    } else {
      target[key] = value;
    }
  }
  return target;
}

export function preferenceVersionHeaders(store, preferenceKey) {
  const headers = {};
  if (!store || !preferenceKey) return headers;
  const version =
    (typeof store.getPreferenceVersion === 'function' &&
      store.getPreferenceVersion(preferenceKey)) ||
    (store.preferenceVersions && store.preferenceVersions[preferenceKey]);
  if (version) headers['X-Preferences-Version'] = String(version);
  return headers;
}

export function applyPreferenceEnvelope(store, preferenceKey, data, options = {}) {
  if (!preferenceKey || !data || typeof data !== 'object') return null;
  const changed = Object.prototype.hasOwnProperty.call(data, 'preferences');
  const patch = changed ? data.preferences : undefined;
  let doc =
    store && store.preferences ? store.preferences[preferenceKey] : undefined;
  if (changed && store) {
    const current = store.preferences || {};
    if (patch === null) {
      const next = { ...current };
      delete next[preferenceKey];
      store.preferences = next;
      doc = undefined;
    } else if (
      options.replace === true ||
      !isPlainObject(patch) ||
      !isPlainObject(current[preferenceKey])
    ) {
      if (isPlainObject(patch) && isPlainObject(current[preferenceKey])) {
        doc = applyPreferencesPatch(current[preferenceKey], patch);
      } else {
        doc = patch;
      }
      store.preferences = { ...current, [preferenceKey]: doc };
    } else {
      doc = applyPreferencesPatch(current[preferenceKey], patch);
      store.preferences = { ...current, [preferenceKey]: doc };
    }
  }
  if (store && data.preferences_version) {
    if (typeof store.setPreferenceVersion === 'function') {
      store.setPreferenceVersion(preferenceKey, data.preferences_version);
    } else {
      store.preferenceVersions = {
        ...(store.preferenceVersions || {}),
        [preferenceKey]: data.preferences_version,
      };
    }
  }
  if (
    changed &&
    typeof globalThis.document !== 'undefined' &&
    typeof CustomEvent !== 'undefined'
  ) {
    try {
      globalThis.document.dispatchEvent(
        new CustomEvent('preferences:synced', {
          detail: {
            preferenceKey,
            patch,
            document: doc,
          },
        }),
      );
    } catch {
      /* best effort */
    }
  }
  return doc;
}

export function applyPreferencesResponse(store, reportKey, patch, version) {
  if (!reportKey) return null;
  const data = {};
  if (patch !== undefined) data.preferences = patch;
  if (version) data.preferences_version = version;
  const merged = applyPreferenceEnvelope(store, reportKey, data);
  if (patch !== undefined && patch !== null) {
    publishPreferences({
      preferences: merged || {},
      favorites: (merged && merged.favorites) || {},
    });
    if (
      Object.prototype.hasOwnProperty.call(patch, 'favorites') &&
      typeof globalThis.document !== 'undefined' &&
      typeof CustomEvent !== 'undefined'
    ) {
      try {
        globalThis.document.dispatchEvent(new CustomEvent('favorites:refresh'));
      } catch {
        /* best effort */
      }
    }
  }
  return merged;
}
