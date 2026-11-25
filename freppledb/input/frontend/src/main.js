/*
 * Copyright (C) 2025 by frePPLe bv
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
 */

import { createApp } from 'vue';
import App from './App.vue';
import { createPinia } from 'pinia';
import { i18n } from '@/i18n/i18n.js';
import { tooltip } from '@common/directives/tooltip.js';
import {
  OP_MOUNT,
  OP_MOUNTED,
  OP_UNMOUNT,
  OP_UNMOUNTED,
} from './operationplan/protocol.js';

let app = null;
let mountedEl = null;

// Single live-instance invariant: mounting a new container unmounts the
// previous one first. Callers may pass the element to mount or omit it to
// use the #app node that legacy pages render.
function mountWidget(target) {
  const el =
    target instanceof HTMLElement ? target : document.getElementById('app');
  if (!el) throw new Error('operationplan widget host "#app" not found');

  // Re-mounting the exact same (still live) element is a no-op so we never
  // bind two Vue instances to one DOM node during back-to-back navigation.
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

// SPA contract: mount/unmount are request/response CustomEvents. Nothing is
// published on `window` — the Vue instance stays module-private.
function onMountRequest(e) {
  const detail = e && e.detail ? e.detail : {};
  const requestId = detail.requestId;
  const target = detail.target;
  let ok = true;
  let error = '';
  try {
    mountWidget(target);
  } catch (err) {
    ok = false;
    error = (err && err.message) || String(err);
  }
  document.dispatchEvent(
    new CustomEvent(OP_MOUNTED, { detail: { requestId, ok, error } }),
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
    new CustomEvent(OP_UNMOUNTED, { detail: { requestId, ok } }),
  );
}

document.addEventListener(OP_MOUNT, onMountRequest);
document.addEventListener(OP_UNMOUNT, onUnmountRequest);

const mountOnReady = () => {
  try {
    mountWidget();
  } catch (e) {
    /* Legacy pages fall through to the no-widget state; no crash. */
  }
};
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountOnReady);
} else {
  mountOnReady();
}

export { mountWidget, unmountWidget };
