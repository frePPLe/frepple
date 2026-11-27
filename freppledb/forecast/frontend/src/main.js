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

import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from "pinia";
import { i18n } from '@/i18n/i18n.js'
import { tooltip } from '@common/directives/tooltip.js'
import './assets/editor.css'

/*
 * The forecast editor is mounted in two places: by the classic server
 * rendered page (forecast.html, which has the #app node in its document) and
 * by the SPA shell (freppledb/forecast/frontend/src/views/ForecastEditorView.vue).
 *
 * The SPA contract is request/response CustomEvents, because the bundle is
 * loaded only once while the #app node is recreated on every visit:
 * mount/unmount and reply with the requestId. Nothing is published on
 * window. The classic page simply mounts on DOM ready, as before.
 */

let app = null;
let mountedEl = null;

function mountWidget(target) {
  const el =
    target instanceof HTMLElement ? target : document.getElementById('app');
  if (!el) throw new Error('forecast editor host "#app" not found');

  // Re-mounting the exact same (still live) element is a no-op.
  if (app && mountedEl === el) return app;

  unmountWidget();
  const instance = createApp(App);
  instance.use(i18n);
  instance.use(createPinia());
  instance.directive('tooltip', tooltip);
  if (import.meta.env.DEV) {
    instance.config.devtools = true;
    instance.config.performance = true;
  }
  instance.mount(el);
  app = instance;
  mountedEl = el;
  return instance;
}

function unmountWidget() {
  if (app) {
    try {
      app.unmount();
    } catch (e) {
      /* best effort: keep app stale-free below */
    }
    app = null;
    mountedEl = null;
  }
}

function onMountRequest(e) {
  const detail = e && e.detail ? e.detail : {};
  const requestId = detail.requestId;
  let ok = true;
  let error = '';
  try {
    mountWidget(detail.target);
  } catch (err) {
    ok = false;
    error = (err && err.message) || String(err);
  }
  document.dispatchEvent(
    new CustomEvent('forecast:mounted', { detail: { requestId, ok, error } }),
  );
}

function onUnmountRequest(e) {
  const detail = e && e.detail ? e.detail : {};
  const requestId = detail.requestId;
  let ok = true;
  try {
    unmountWidget();
  } catch (err) {
    ok = false;
  }
  document.dispatchEvent(
    new CustomEvent('forecast:unmounted', { detail: { requestId, ok } }),
  );
}

document.addEventListener('forecast:mount-request', onMountRequest);
document.addEventListener('forecast:unmount-request', onUnmountRequest);

const mountOnReady = () => {
  try {
    mountWidget();
  } catch (e) {
    /* The classic page renders no editor if the host is missing. */
  }
};
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountOnReady);
} else {
  mountOnReady();
}

export { mountWidget, unmountWidget };
