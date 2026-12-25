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
              <label for="id_new_password1">New password:</label>
              <input
                id="id_new_password1"
                v-model="password1"
                type="password"
                class="form-control"
                required
                autocomplete="new-password"
              />
            </p>
            <p>
              <label for="id_new_password2">New password confirmation:</label>
              <input
                id="id_new_password2"
                v-model="password2"
                type="password"
                class="form-control"
                required
                autocomplete="new-password"
              />
            </p>
          </div>
          <div class="pb-3 pt-3 form-group text-center">
            <input
              type="submit"
              class="btn btn-lg btn-primary"
              :disabled="loading"
              value="Change my password"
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
import { useRoute } from 'vue-router';
import { useSpaStore } from '@spa';

const route = useRoute();
const store = useSpaStore();
const prefix = store.prefix || '';
const password1 = ref('');
const password2 = ref('');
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
  try {
    const body = new URLSearchParams();
    body.set('new_password1', password1.value);
    body.set('new_password2', password2.value);
    const url =
      prefix +
      `/reset_password_confirm/${route.params.uidb64}-${route.params.token}/`;
    const resp = await fetch(url, {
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
      message.value = data.message || 'Password has been reset.';
      setTimeout(() => {
        window.location.href = data.redirect || prefix + '/data/login/';
      }, 1000);
      return;
    }
    error.value =
      (data.errors &&
        (data.errors.new_password2?.[0] ||
          data.errors.new_password1?.[0] ||
          data.errors[0] ||
          JSON.stringify(data.errors))) ||
      'Reset failed';
  } catch {
    error.value = 'Reset failed';
  } finally {
    loading.value = false;
  }
}
</script>
