/*
 * Publishes the preferences of a report as the globals that frepple.js and
 * the legacy preference services expect.
 *
 * The favorites are part of the preference document: both globals point at
 * the same object, so that writing the preferences does not drop a favorite
 * that was stored in the other one.
 */

export function publishPreferences(meta) {
  const preferences = (meta && meta.preferences) || {}
  const favorites = preferences.favorites || (meta && meta.favorites) || {}
  preferences.favorites = favorites
  window.preferences = preferences
  // Read the favorites back from the preferences: both globals must point at
  // the same object, or a preference write drops a stored favorite.
  window.favorites = preferences.favorites
  return { preferences, favorites: preferences.favorites }
}
