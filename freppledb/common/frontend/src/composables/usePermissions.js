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

/**
 * Pure list check, usable without a store (unit tests, non-setup code).
 * `isSuperuser` short-circuits to true, mirroring Django's has_perm().
 */
export function hasPermissionInList(permList, perm, isSuperuser = false) {
  if (isSuperuser) return true;
  const normalized = normalizePermission(perm);
  if (!normalized) return false;
  if (!Array.isArray(permList) || permList.length === 0) return false;
  return permList.includes(normalized);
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
