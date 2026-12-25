<!--
  SPDX-FileCopyrightText: 2026 Frepple bv
  SPDX-License-Identifier: MIT
-->

<template>
  <div>
    <div class="row" style="padding-bottom: 30px; padding-top: 50px">
      <div
        class="col-4 mx-auto text-center"
        style="min-width: 200px; max-width: 400px; float: none"
      >
        <img
          :src="'/static/img/frepple.svg'"
          alt="Frepple"
          style="max-width: 100%; height: auto"
        />
      </div>
    </div>
    <div class="row" id="content-main">
      <div
        id="row1"
        class="col-4 mx-auto"
        style="
          min-width: 200px;
          max-width: 400px;
          float: none;
          text-align: left;
        "
      >
        <form role="form" @submit.prevent="submit">
          <div class="form-group">
            <p>
              <label for="id_email_or_username">Email or username:</label>
              <input
                id="id_email_or_username"
                v-model="emailOrUsername"
                class="form-control"
                required
              />
            </p>
          </div>
          <div class="pb-3 pt-3 form-group text-center">
            <input
              type="submit"
              class="btn btn-lg btn-primary"
              :disabled="loading"
              value="Email me a password reset link"
            />
          </div>
        </form>
      </div>
    </div>
    <div v-if="message || error" class="row gy-3">
      <div class="pt-3 col-4 mx-auto" style="max-width: 400px">
        <div
          :class="['alert', message ? 'alert-success' : 'alert-danger']"
          role="alert"
        >
          {{ message || error }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useSpaStore } from '@spa';

const store = useSpaStore();
const prefix = store.prefix || '';
const emailOrUsername = ref('');
const loading = ref(false);
const error = ref('');
const message = ref('');

function getCookie(name) {
  const m = document.cookie.match('(^|;)\\s*' + name + '\\s*=\\s*([^;]+)');
  return m ? decodeURIComponent(m.pop()) : '';
}

async function submit() {
  loading.value = true;
  error.value = '';
  message.value = '';
  try {
    const body = new URLSearchParams();
    body.set('email_or_username', emailOrUsername.value);
    const resp = await fetch(prefix + '/reset_password/', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'X-CSRFToken': getCookie('csrftoken'),
      },
      body: body.toString(),
    });
    const data = await resp.json().catch(() => ({}));
    if (resp.ok && data.ok) {
      message.value = data.message || 'Password reset email sent.';
      return;
    }
    error.value =
      (data.errors && (data.errors[0] || JSON.stringify(data.errors))) ||
      'Request failed';
  } catch {
    error.value = 'Request failed';
  } finally {
    loading.value = false;
  }
}
</script>
