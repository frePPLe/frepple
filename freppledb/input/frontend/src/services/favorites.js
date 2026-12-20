/*
 * SPDX-FileCopyrightText: 2026 frePPLe bv
 * SPDX-License-Identifier: MIT
 */

/*
 * Reads and writes the report's favorites.
 */

/* One favorite's stored configuration, or undefined when there is none. */
export function getFavorite(name) {
  const detail = { name };
  document.dispatchEvent(new CustomEvent('favorites:get', { detail }));
  return detail.value;
}

/* Every favorite name, sorted. */
export function favoriteNames() {
  const detail = {};
  document.dispatchEvent(new CustomEvent('favorites:names', { detail }));
  return detail.value;
}

export function setFavorite(name, config) {
  document.dispatchEvent(
    new CustomEvent('favorites:set', { detail: { name, config } }),
  );
}

/* Delete a favorite. */
export function removeFavorite(name) {
  document.dispatchEvent(
    new CustomEvent('favorites:remove', { detail: { name } }),
  );
}
