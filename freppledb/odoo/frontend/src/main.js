/*
 * SPDX-FileCopyrightText: 2026 Frepple bv
 * SPDX-License-Identifier: MIT
 */

import { markRaw } from 'vue';
import { useSpaStore } from '@spa';
import OdooLink from './components/odoo_link.vue';

// Customize the navigation bar
useSpaStore().navbarSlots.extra_user_context = markRaw(OdooLink);

export const app = 'odoo';
export const order = 0;
export const routes = [];
export default { app, order, routes };
