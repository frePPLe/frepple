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
  <div>
    <div class="row mt-3">
      <div class="col">
        <h1>
          {{ capfirst(t('My preferences')) }}
          <span v-if="saving" class="badge bg-primary ms-2">{{
            t('Saving…')
          }}</span>
          <span v-if="saveError" class="badge bg-danger ms-2">{{
            t('Save failed')
          }}</span>
          <span v-else-if="savedTick > 0" class="badge bg-success ms-2">{{
            t('Saved')
          }}</span>
        </h1>
      </div>
      <div class="col-auto">
        <h1>
          <a
            href="/static/doc/user-interface/getting-around/user-preferences.html"
            target="_blank"
            v-tooltip="capfirst(t('help'))"
          >
            <span class="fa fa-question"></span>
          </a>
        </h1>
      </div>
    </div>

    <div v-if="loading" class="text-center mt-5">
      <div class="spinner-border" role="status" aria-hidden="true"></div>
    </div>
    <div v-else-if="loadError" class="alert alert-danger" role="alert">
      {{ t('Failed to load preferences.') }}
      <a href="" class="text-decoration-underline ms-2" @click.prevent="load">{{
        t('Retry')
      }}</a>
    </div>
    <div v-else id="content-main">
      <div v-if="formError" class="alert alert-danger" style="max-width: 500px">
        {{ formError }}
      </div>

      <div v-if="languages.length > 1" class="row pb-3">
        <div class="col-3" style="max-width: 200px; text-align: right">
          <label class="col-form-label" for="language-select">{{
            capfirst(t('language'))
          }}</label>
        </div>
        <div class="col-9" style="max-width: 260px">
          <select
            id="language-select"
            v-model="form.language"
            class="form-control"
            @change="saveField('language')"
          >
            <option v-for="l in languages" :key="l.code" :value="l.code">
              {{ l.name }}
            </option>
          </select>
        </div>
      </div>

      <div class="row pb-3">
        <div class="col-3" style="max-width: 200px; text-align: right">
          <label class="col-form-label" for="pagesize-input">{{
            capfirst(t('page size'))
          }}</label>
        </div>
        <div class="col-9" style="max-width: 260px">
          <input
            id="pagesize-input"
            v-model.number="form.pagesize"
            class="form-control"
            type="number"
            min="25"
            max="10000"
            @change="saveField('pagesize')"
          />
          <div v-if="fieldErrors.pagesize" class="text-danger small mt-1">
            {{ fieldErrors.pagesize }}
          </div>
        </div>
      </div>

      <div v-if="themes.length > 1" class="row pb-3 align-items-center">
        <div class="col-3" style="max-width: 200px; text-align: right">
          <label class="col-form-label" for="theme-select">{{
            capfirst(t('theme'))
          }}</label>
        </div>
        <div class="col-9" style="max-width: 260px">
          <select
            id="theme-select"
            v-model="form.theme"
            class="form-control"
            @change="saveField('theme')"
          >
            <option v-for="th in themes" :key="th" :value="th">{{ th }}</option>
          </select>
        </div>
        <div v-if="themeOverridden" class="col-3 col">
          <div>
            {{ t('This choice has been overridden in this scenario.') }}
          </div>
        </div>
      </div>

      <div v-if="scenarios.length > 1" class="row pb-3">
        <div class="col-3" style="max-width: 200px; text-align: right">
          <label class="col-form-label" for="scenario-select">{{
            capfirst(t('default scenario'))
          }}</label>
        </div>
        <div class="col-9" style="max-width: 260px">
          <select
            id="scenario-select"
            v-model="form.default_scenario"
            class="form-control"
            @change="saveField('default_scenario')"
          >
            <option v-for="sc in scenarios" :key="sc.name" :value="sc.name">
              {{ sc.description || sc.name }}
            </option>
          </select>
        </div>
      </div>

      <div class="row pb-3">
        <div class="col-3" style="max-width: 200px; text-align: right">
          <label class="col-form-label" for="avatar-input">{{
            capfirst(t('avatar'))
          }}</label>
        </div>
        <div class="col-9" style="max-width: 260px">
          <div class="text-center">
            <img
              v-if="avatarUrl"
              :src="avatarUrl"
              style="
                margin-bottom: 1rem;
                border-radius: 50%;
                width: 100px;
                height: 100px;
              "
            />
            <i
              v-else
              style="margin-bottom: 1rem; font-size: 8em"
              class="fa fa-user-circle-o"
            ></i>
          </div>
          <input
            class="form-control"
            type="file"
            accept="image/*"
            id="avatar-input"
            @change="uploadAvatar"
          />
          <div v-if="fieldErrors.avatar" class="text-danger small mt-1">
            {{ fieldErrors.avatar }}
          </div>
        </div>
      </div>

      <div class="row pb-3">
        <div class="col-3" style="max-width: 200px; text-align: right">
          <label class="col-form-label" for="cur-password">{{
            capfirst(t('Change password'))
          }}</label>
        </div>
        <div class="col-9" style="max-width: 260px">
          <input
            id="cur-password"
            v-model="password.cur_password"
            class="form-control"
            type="password"
            autocomplete="off"
            :placeholder="t('Old password')"
            style="margin-bottom: 10px"
          />
          <input
            v-model="password.new_password1"
            class="form-control"
            type="password"
            autocomplete="off"
            :placeholder="t('New password')"
            style="margin-bottom: 10px"
          />
          <input
            v-model="password.new_password2"
            class="form-control"
            type="password"
            autocomplete="off"
            :placeholder="t('New password confirmation')"
            style="margin-bottom: 10px"
          />
          <button
            type="button"
            class="btn btn-sm btn-primary"
            :disabled="passwordSaving"
            @click="savePassword"
          >
            {{ passwordSaving ? t('Saving…') : t('Save password') }}
          </button>
          <div v-if="passwordError" class="text-danger small mt-1">
            {{ passwordError }}
          </div>
          <div v-if="passwordOk" class="text-success small mt-1">
            {{ t('Successfully updated your password') }}
          </div>
        </div>
      </div>

      <div class="row pb-3">
        <div class="col-3" style="max-width: 200px; text-align: right">
          <label class="col-form-label" for="personalization-select">{{
            capfirst(t('reset personalizations'))
          }}</label>
        </div>
        <div class="col-9" style="max-width: 400px">
          <select
            id="personalization-select"
            v-model="personalization"
            class="form-control"
            @change="savePersonalization"
          >
            <option value="nochange">{{ t('no change') }}</option>
            <option value="resetall">{{ t('reset all') }}</option>
            <optgroup
              v-if="otherScenarios.length"
              :label="t('copy from scenario')"
            >
              <option
                v-for="sc in otherScenarios"
                :key="sc.name"
                :value="'scenario-' + sc.name"
              >
                {{ t('copy from scenario') }} {{ sc.description || sc.name }}
              </option>
            </optgroup>
            <optgroup v-if="copyUsers.length" :label="t('copy from user')">
              <option v-for="u in copyUsers" :key="u" :value="'user-' + u">
                {{ t('copy from user') }} {{ u }}
              </option>
            </optgroup>
          </select>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { useSpaStore } from '@spa';
import { apiFetch, apiGet, apiPost } from '@spa';
import { t, capfirst, reloadCatalog } from '@spa';

const store = useSpaStore();

const loading = ref(true);
const loadError = ref(false);
const saving = ref(false);
const saveError = ref(false);
const savedTick = ref(0);
const formError = ref('');
const fieldErrors = ref({});

const languages = ref([]);
const themes = ref([]);
const scenarios = ref([]);
const copyUsers = ref([]);
const themeOverridden = ref(false);

const form = ref({
  language: 'auto',
  theme: '',
  pagesize: 100,
  default_scenario: '',
});
const avatarUrl = ref('');
const personalization = ref('nochange');
const otherScenarios = computed(() =>
  scenarios.value.filter((sc) => sc.name !== store.database),
);

const password = ref({
  cur_password: '',
  new_password1: '',
  new_password2: '',
});
const passwordSaving = ref(false);
const passwordError = ref('');
const passwordOk = ref(false);

let saveTimer = null;

function markSaved() {
  savedTick.value += 1;
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    savedTick.value = 0;
  }, 3000);
}

async function load() {
  loading.value = true;
  loadError.value = false;
  formError.value = '';
  try {
    const data = await apiGet('/spa/api/preferences/', store);
    applyDocument(data);
  } catch {
    loadError.value = true;
  } finally {
    loading.value = false;
  }
}

function applyDocument(data) {
  const u = data.user || {};
  form.value = {
    language: u.language || 'auto',
    theme: u.theme || '',
    pagesize: u.pagesize || 100,
    default_scenario: u.default_scenario || '',
  };
  avatarUrl.value = u.avatar || '';
  languages.value = data.languages || [];
  themes.value = data.themes || [];
  scenarios.value = data.scenarios || [];
  copyUsers.value = data.users || [];
  themeOverridden.value = !!data.theme_overridden;
  if (data.errors) applyErrors(data.errors);
}

function applyErrors(errors) {
  fieldErrors.value = {};
  const messages = [];
  for (const [key, message] of Object.entries(errors || {})) {
    if (
      [
        'language',
        'theme',
        'pagesize',
        'default_scenario',
        'avatar',
        'personalization',
      ].includes(key)
    ) {
      fieldErrors.value[key] = message;
    } else {
      messages.push(message);
    }
  }
  formError.value = messages.join('; ');
}

function applyUserToStore(data) {
  const u = (data && data.user) || {};
  if (!u || !u.username) return;
  store.user = { ...store.user, ...u };
  // Apply instantly without a page reload: theme swaps stylesheets in
  // place, page size and avatar are reactive store state.
  if (u.theme) store.setTheme(u.theme);
  if (typeof u.pagesize !== 'undefined')
    store.ui = { ...store.ui, pagesize: u.pagesize };
  if (u.language && u.language !== 'auto')
    store.ui = { ...store.ui, language: u.language };
}

async function saveField(field) {
  saving.value = true;
  saveError.value = false;
  formError.value = '';
  try {
    const data = await apiPost(
      '/spa/api/preferences/',
      { [field]: form.value[field] },
      store,
    );
    applyUserToStore(data);
    applyErrors(data.errors || {});
    if (field === 'language') await applyLanguage(data);
    markSaved();
    // Refresh the option lists (scenarios, users, resolved values).
    if (data.scenarios) scenarios.value = data.scenarios;
    if (data.users) copyUsers.value = data.users;
    if (typeof data.theme_overridden !== 'undefined')
      themeOverridden.value = !!data.theme_overridden;
  } catch {
    saveError.value = true;
    await load();
  } finally {
    saving.value = false;
  }
}

async function applyLanguage(data) {
  // Swap the gettext catalog in place and refresh the bootstrap (menu and
  // resolved language) without reloading the page. The i18nVersion bump in
  // reloadCatalog re-renders all translated labels; the catalog itself must
  // load first so the re-render picks up the new strings.
  try {
    await reloadCatalog(store);
  } catch {
    /* best-effort: labels update on next navigation */
  }
  try {
    await store.load();
  } catch {
    /* best-effort */
  }
  try {
    if (typeof document !== 'undefined' && store.ui.language) {
      document.documentElement.lang = store.ui.language;
    }
  } catch {
    /* best-effort */
  }
  if (data && data.user) {
    if (data.user.avatar) avatarUrl.value = data.user.avatar;
  }
}

async function uploadAvatar(event) {
  const file =
    event && event.target && event.target.files && event.target.files[0];
  if (!file) return;
  saving.value = true;
  saveError.value = false;
  try {
    const body = new FormData();
    body.append('avatar', file);
    const data = await apiFetch(
      '/spa/api/preferences/',
      { method: 'POST', body },
      store,
    );
    applyUserToStore(data);
    applyErrors(data.errors || {});
    if (data.user && data.user.avatar) avatarUrl.value = data.user.avatar;
    markSaved();
  } catch {
    saveError.value = true;
  } finally {
    saving.value = false;
    event.target.value = '';
  }
}

async function savePersonalization() {
  if (!personalization.value || personalization.value === 'nochange') return;
  form.value.personalization = personalization.value;
  await saveField('personalization');
}

async function savePassword() {
  passwordSaving.value = true;
  passwordError.value = '';
  passwordOk.value = false;
  try {
    const data = await apiPost(
      '/spa/api/preferences/',
      {
        cur_password: password.value.cur_password,
        new_password1: password.value.new_password1,
        new_password2: password.value.new_password2,
      },
      store,
    );
    const errors = data.errors || {};
    if (
      errors.cur_password ||
      errors.new_password1 ||
      errors.new_password2 ||
      errors.__all__
    ) {
      passwordError.value =
        errors.cur_password ||
        errors.new_password1 ||
        errors.new_password2 ||
        errors.__all__ ||
        'Save failed';
      return;
    }
    passwordOk.value = true;
    password.value = { cur_password: '', new_password1: '', new_password2: '' };
    markSaved();
  } catch (e) {
    let errors = e?.data?.errors;
    if (!errors) {
      try {
        errors = JSON.parse(e?.detail || '').errors;
      } catch {
        /* not a JSON error payload */
      }
    }
    if (
      errors &&
      (errors.cur_password ||
        errors.new_password1 ||
        errors.new_password2 ||
        errors.__all__)
    ) {
      passwordError.value =
        errors.cur_password ||
        errors.new_password1 ||
        errors.new_password2 ||
        errors.__all__ ||
        'Save failed';
    } else {
      passwordError.value = e?.message || 'Save failed';
    }
  } finally {
    passwordSaving.value = false;
  }
}

// saveField('personalization') reads from form.value; keep it in sync.
watch(personalization, (value) => {
  form.value.personalization = value;
});

onMounted(load);
</script>
