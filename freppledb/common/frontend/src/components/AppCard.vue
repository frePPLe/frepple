<!--
  SPDX-FileCopyrightText: 2026 Frepple bv
  SPDX-License-Identifier: MIT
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
                capfirst(
                  action === 'install' ? ttt('install') : ttt('uninstall'),
                )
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
