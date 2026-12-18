<!--
  Copyright (C) 2026 by frePPLe bv

  Permission is hereby granted, free of charge, to any person obtaining
  a copy of this software and associated documentation files (the
  "Software"), to deal in the Software without restriction, including
  without limitation the rights to use, copy, modify, merge, publish,
  distribute, sublicense, and/or sell copies of the Software, and to
  permit persons to whom the Software is furnished to do so, subject to
  the following conditions:

  The above copyright notice and this permission notice shall be
  included in all copies or substantial portions of the Software.

  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
  EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
  MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
  NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
  LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
  OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
  WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
-->

<template>
  <div class="col d-flex align-items-stretch">
    <div class="card w-100">
      <div class="card-body d-flex flex-column">
        <h5 class="mb-2 fw-bold row align-items-center">
          <div class="col">
            <span v-html="app.summary"></span>
            <span v-if="app.version" class="fs-6 fw-normal"
              >&nbsp;&nbsp;v{{ app.version }}</span
            >
          </div>
          <div v-if="superuser" class="col-auto">
            <button
              type="button"
              class="btn btn-danger btn-sm"
              :disabled="busy"
              @click="$emit('run', app, action)"
            >
              <span
                class="fa fa-cog fa-spin"
                :class="{ 'd-none': !busy }"
              ></span>
              {{
                capfirst(action === 'install' ? ttt('install') : ttt('uninstall'))
              }}
            </button>
          </div>
        </h5>
        <div
          v-if="app.description"
          class="row mb-1"
          v-html="app.description"
        ></div>
        <div class="row mt-auto mb-0">
          <div v-if="app.documentation_url" class="col">
            <a
              role="button"
              rel="noopener"
              :href="'/static/doc/' + app.documentation_url"
              target="_blank"
              class="btn btn-primary btn-sm float-end"
              >{{ capfirst(ttt('documentation')) }}</a
            >
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ttt, capfirst } from '../i18n';

defineProps({
  app: { type: Object, required: true },
  action: { type: String, required: true },
  superuser: { type: Boolean, default: false },
  busy: { type: Boolean, default: false },
});
defineEmits(['run']);
</script>
