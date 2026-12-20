/*
 * SPDX-FileCopyrightText: 2026 frePPLe bv
 * SPDX-License-Identifier: MIT
 */

export const OP_MOUNT = 'operationplan:mount-request';
export const OP_MOUNTED = 'operationplan:mounted';
export const OP_UNMOUNT = 'operationplan:unmount-request';
export const OP_UNMOUNTED = 'operationplan:unmounted';

// Event names owned by the input app. The request/reply bridge itself
// (callWidget) is shared via @spa; see common/frontend/src/common/widgets.js.
