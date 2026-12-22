/*
 * SPDX-FileCopyrightText: 2026 frePPLe bv
 * SPDX-License-Identifier: MIT
 */

/*
 * Persists the preferences of the current report.
 *
 * The object `window.preferences`, the object Django published in the
 * report template (admin/base_site_grid.html). This service owns it, persists it
 * and exposes no API of its own: callers talk to it with CustomEvents
 *
 *   preferences:get     in    detail: {key, fallback}   answer: detail.value
 *   preferences:set     in    detail: {patch}
 *
 * The preferences are read fresh on every call rather than cached.
 */
window.PreferencesService = (function (w) {
  'use strict';

  /* Coalesces bursts of writes into a single POST. */
  var PERSIST_DELAY = 150;
  var timer = null;

  function prefData() {
    if (!w.preferences || typeof w.preferences !== 'object') w.preferences = {};
    return w.preferences;
  }

  function persist() {
    if (timer || !w.reportkey) return;
    timer = setTimeout(function () {
      timer = null;
      var payload = {};
      payload[w.reportkey] = prefData();
      $.ajax({
        url: (w.url_prefix || '') + '/settings/',
        type: 'POST',
        contentType: 'application/json; charset=utf-8',
        data: JSON.stringify(payload),
        /* X-CSRFToken is attached to every same-origin POST by the global
         * ajaxSend handler in frepple.js. */
        error: w.ajaxerror,
      });
    }, PERSIST_DELAY);
  }

  document.addEventListener('preferences:get', function (e) {
    if (!e.detail) return;
    var value = prefData()[e.detail.key];
    e.detail.value = value === undefined ? e.detail.fallback : value;
  });

  document.addEventListener('preferences:set', function (e) {
    if (!e.detail || !e.detail.patch) return;
    var d = prefData();
    var patch = e.detail.patch;
    Object.keys(patch).forEach(function (key) {
      d[key] = patch[key];
    });
    persist();
  });

  return {};
})(window);
