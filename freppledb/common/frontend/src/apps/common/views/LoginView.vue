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
  <div class="login-page">
    <div class="row" style="padding-bottom: 2rem; padding-top: 3rem">
      <div
        class="col-4 mx-auto d-flex justify-content-center"
        style="min-width: 13rem; max-width: 20rem; float: none"
      >
        <img
          :src="'/static/img/frepple.svg'"
          alt="frePPLe"
          style="max-width: 100%; height: auto"
        />
      </div>
    </div>

    <div class="row" id="content-main">
      <div
        id="row1"
        class="col-4 mx-auto text-center"
        style="min-width: 13rem; max-width: 20rem"
      >
        <form role="form" @submit.prevent="submit" id="login-form">
          <div class="mb-3">
            <label for="id_username" class="required mb-1">Username:</label>
            <input
              id="id_username"
              v-model="username"
              autofocus
              autocomplete="username"
              class="form-control"
              maxlength="254"
              name="username"
              type="text"
              required
            />
          </div>
          <div class="mb-3">
            <label for="id_password" class="required mb-1">Password:</label>
            <input
              id="id_password"
              v-model="password"
              class="form-control"
              autocomplete="current-password"
              name="password"
              type="password"
              required
            />
            <input type="hidden" name="next" :value="next" />
          </div>
          <div class="mb-3 text-center">
            <input
              type="submit"
              class="btn btn-lg btn-primary"
              :disabled="loading"
              value="Log in"
            />
          </div>
          <div v-if="sessionCookieAge" class="mb-3 text-center">
            <input
              class="form-check-input"
              type="checkbox"
              id="remember_me"
              v-model="remember"
            />&nbsp;
            <label for="remember_me">Remember Me</label>
          </div>
          <div class="mb-3 text-center">
            <a
              :href="prefix + '/reset_password/'"
              @click.prevent="$router.push(routeUrl('/reset_password/', store.prefix))"
              ><u>Forgot your password?</u></a
            >
          </div>
        </form>
      </div>
    </div>

    <div v-if="error" class="row gy-3">
      <div
        class="col-4 mx-auto text-center alert alert-success"
        role="alert"
        style="min-width: 13rem; max-width: 20rem"
      >
        {{ error }}
      </div>
    </div>

    <div v-if="recommendReset" class="row gy-3" id="row2">
      <div
        class="col-4 mx-auto text-center alert alert-success"
        role="alert"
        style="min-width: 13rem; max-width: 20rem"
      >
        The user "admin" has password "admin".<br />We suggest changing this
        password.
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { useSpaStore } from '@spa';
import { routeUrl } from '@spa/router/routeTitle.js';

const store = useSpaStore();
const prefix = store.prefix || '';
const username = ref('');
const password = ref('');
const remember = ref(false);
const loading = ref(false);
const error = ref('');
const next = ref('/');
const sessionCookieAge = ref(false);
const recommendReset = ref(false);

function getCookie(name) {
  const m = document.cookie.match('(^|;)\\s*' + name + '\\s*=\\s*([^;]+)');
  return m ? decodeURIComponent(m.pop()) : '';
}

async function load() {
  try {
    const resp = await fetch(prefix + '/data/login/', {
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
      credentials: 'same-origin',
    });
    const data = await resp.json();
    next.value = data.next || '/';
    sessionCookieAge.value = !!data.session_cookie_age;
    recommendReset.value = !!data.recommend_reset;
  } catch {
    /* ignore */
  }
}

async function submit() {
  loading.value = true;
  error.value = '';
  try {
    const body = new URLSearchParams();
    body.set('username', username.value);
    body.set('password', password.value);
    body.set('next', next.value);
    if (remember.value) body.set('remember_me', 'on');
    const resp = await fetch(prefix + '/data/login/', {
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
      window.location.href = data.redirect || next.value || prefix + '/';
      return;
    }
    error.value =
      (data.errors && data.errors[0]) || 'Invalid username or password';
  } catch {
    error.value = 'Login failed';
  } finally {
    loading.value = false;
  }
}

onMounted(load);
</script>
