/*
 * SPDX-FileCopyrightText: 2026 frePPLe bv
 * SPDX-License-Identifier: MIT
 */

export const appConfig = {
  get reportKey() {
    return window.reportkey || '';
  },
  get editable() {
    return window.editable || false;
  },
  get urlPrefix() {
    return window.url_prefix || '';
  },
  get serviceUrl() {
    return window.service_url || '';
  },
  get svcUrl() {
    return window.svc_url || window.service_url || '';
  },
  get preferences() {
    return window.preferences || {};
  },
  get datetimeFormat() {
    return window.datetimeformat || 'YYYY-MM-DDTHH:mm:ss';
  },
};
