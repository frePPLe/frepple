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
