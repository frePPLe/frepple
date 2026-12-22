/*
 * SPDX-FileCopyrightText: 2026 frePPLe bv
 * SPDX-License-Identifier: MIT
 */

/*
 * Permission checks for Vue screens, mirroring the legacy Django
 * `{% if perms.app_label.codename %}` template checks.
 *
 * The bootstrap payload carries `user.permissions` (a list of
 * "app_label.codename" strings for the current scenario) plus the
 * `user.is_superuser` flag. A superuser passes every check, exactly
 * like Django's `has_perm()`.
 *
 * Usage in `<script setup>`:
 *   import { usePermissions } from '../composables/usePermissions';
 *   const { hasPerm } = usePermissions();
 *
 * Usage in the template:
 *   <button :disabled="!hasPerm('input.change_operation')">Save</button>
 *   <input :readonly="!hasPerm('input.change_operation')" />
 */

import { computed } from 'vue';
import { useSpaStore } from '../stores/spaStore';

/**
 * Normalize a permission string to the "app_label.codename" form used
 * by Django (`perms.app_label.codename` in templates). Returns null
 * for anything that cannot be a permission.
 */
export function normalizePermission(perm) {
  if (typeof perm !== 'string') return null;
  const value = perm.trim();
  if (!value || !value.includes('.')) return null;
  return value;
}

export function usePermissions(store = null) {
  const spaStore = store || useSpaStore();

  const permissions = computed(() =>
    Array.isArray(spaStore.user?.permissions) ? spaStore.user.permissions : [],
  );
  const isSuperuser = computed(() => !!spaStore.user?.is_superuser);

  // A Set per evaluation keeps repeated checks on one screen O(1).
  // Rebuilt only when the underlying list (or scenario) changes.
  const permSet = computed(() => new Set(permissions.value));

  function hasPerm(perm) {
    if (isSuperuser.value) return true;
    const normalized = normalizePermission(perm);
    if (!normalized) return false;
    return permSet.value.has(normalized);
  }

  function hasAnyPerm(perms) {
    if (isSuperuser.value) return true;
    if (!Array.isArray(perms)) return hasPerm(perms);
    return perms.some((p) => hasPerm(p));
  }

  function hasAllPerms(perms) {
    if (isSuperuser.value) return true;
    if (!Array.isArray(perms)) return hasPerm(perms);
    return perms.every((p) => hasPerm(p));
  }

  return { hasPerm, hasAnyPerm, hasAllPerms, isSuperuser, permissions };
}
