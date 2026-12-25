/*
 * SPDX-FileCopyrightText: 2025 Frepple bv
 * SPDX-License-Identifier: MIT
 */

import { api } from './api.js';
import { usePostBackendData } from '@common/useBackend.js';

export const operationplanService = {
  async getOperationplanDetails(params) {
    return api.get(
      'operationplan/?reference=' + encodeURIComponent(params.reference),
      {},
    );
  },

  async getOperationplanDetailsBatch(references) {
    const params = references
      .map((r) => 'reference=' + encodeURIComponent(r))
      .join('&');
    return api.get('operationplan/?' + params, {});
  },

  async postToEngine(postData) {
    const defaultHeaders = {
      Authorization: 'Bearer ' + window.service_token,
    };
    const { backendError } = await usePostBackendData(
      (window.svc_url || window.service_url) + 'operationplan/',
      postData,
      defaultHeaders,
    );
    if (backendError.value) {
      throw new Error(backendError.value);
    }
  },

  async postOperationplanDetails(postData) {
    return api.wspost('operationplan/', postData);
  },

  async exportToERP(postData) {
    return api.post('erp/upload/', JSON.stringify(postData));
  },

  async getKanbanData(params) {
    const searchParams = new URLSearchParams(params).toString();
    const endpoint =
      (location.pathname.startsWith(window.url_prefix)
        ? location.pathname.substring(window.url_prefix.length)
        : location.pathname) +
      '?' +
      searchParams;
    return api.get(
      endpoint.startsWith('/') ? endpoint.substring(1) : endpoint,
      {},
    );
  },

  async getCalendarData(endpoint) {
    return api.get(endpoint, {});
  },
};
