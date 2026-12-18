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
  <TitleRow
    :title="ttt('My preferences')"
    help-url="user-interface/getting-around/user-preferences.html"
  />
  <div v-if="loading" class="text-center mt-5">
    <div class="spinner-border" role="status" aria-hidden="true"></div>
  </div>
  <div v-else-if="loadError" class="alert alert-danger" role="alert">
    {{ ttt('Failed to load preferences.') }}
    <a href="" class="text-decoration-underline ms-2" @click.prevent="load">{{
      ttt('Retry')
    }}</a>
  </div>
  <div v-else id="content-main">
    <div v-if="formError" class="alert alert-danger" style="max-width: 500px">
      {{ formError }}
    </div>

    <div v-if="languages.length > 1" class="row pb-3">
      <div class="col-3" style="max-width: 200px; text-align: right">
        <label
          v-tooltip="
            ttt(
              'Language for the user interface<br>By default the language setting of your browser is used.',
            )
          "
          id="language-label"
          class="col-form-label"
          for="language-select"
          data-bs-html="true"
          data-bs-placement="right"
        >
          {{ capfirst(ttt('language')) }}
          <span class="fa fa-question-circle"></span>
        </label>
      </div>
      <div class="col-9" style="max-width: 260px">
        <div class="dropdown">
          <button
            id="language-select"
            class="form-control dropdown-toggle"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            aria-labelledby="language-label language-select"
          >
            {{ languages.find((l) => l.code === form.language)?.name || '' }}
          </button>
          <ul class="dropdown-menu w-100">
            <li v-for="l in languages" :key="l.code">
              <button
                type="button"
                class="dropdown-item"
                :class="{ active: l.code === form.language }"
                :aria-current="l.code === form.language ? 'true' : undefined"
                @click="selectField('language', l.code)"
              >
                {{ l.name }}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="row pb-3">
      <div class="col-3" style="max-width: 200px; text-align: right">
        <label
          v-tooltip="ttt('Number of records per page (between 25 and 10000)')"
          class="col-form-label"
          for="pagesize-input"
          data-bs-placement="right"
        >
          {{ capfirst(ttt('Page size')) }}
          <span class="fa fa-question-circle"></span>
        </label>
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
      </div>
    </div>

    <div v-if="themes.length > 1" class="row pb-3 align-items-center">
      <div class="col-3" style="max-width: 200px; text-align: right">
        <label
          v-tooltip="
            ttt(
              'Choose a styling theme.<br>Note that this setting can be overridden per scenario.',
            )
          "
          id="theme-label"
          class="col-form-label"
          for="theme-select"
          data-bs-html="true"
          data-bs-placement="right"
        >
          {{ capfirst(ttt('theme')) }}
          <span class="fa fa-question-circle"></span>
        </label>
      </div>
      <div class="col-9" style="max-width: 260px">
        <div class="dropdown">
          <button
            id="theme-select"
            class="form-control dropdown-toggle"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            aria-labelledby="theme-label theme-select"
          >
            {{ themes.includes(form.theme) ? form.theme : '' }}
          </button>
          <ul class="dropdown-menu w-100">
            <li v-for="th in themes" :key="th">
              <button
                type="button"
                class="dropdown-item"
                :class="{ active: th === form.theme }"
                :aria-current="th === form.theme ? 'true' : undefined"
                @click="selectField('theme', th)"
              >
                {{ th }}
              </button>
            </li>
          </ul>
        </div>
      </div>
      <div v-if="themeOverridden" class="col-3 col">
        <div>
          {{ ttt('This choice has been overridden in this scenario.') }}
        </div>
      </div>
    </div>

    <div v-if="scenarios.length > 1" class="row pb-3">
      <div class="col-3" style="max-width: 200px; text-align: right">
        <label
          v-tooltip="
            ttt('After login you will be directed to the selected scenario')
          "
          id="scenario-label"
          class="col-form-label"
          for="scenario-select"
          data-bs-placement="right"
        >
          {{ capfirst(ttt('default scenario')) }}
          <span class="fa fa-question-circle"></span>
        </label>
      </div>
      <div class="col-9" style="max-width: 260px">
        <div class="dropdown">
          <button
            id="scenario-select"
            class="form-control dropdown-toggle"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            aria-labelledby="scenario-label scenario-select"
          >
            {{ selectedScenario?.description || selectedScenario?.name || '' }}
          </button>
          <ul class="dropdown-menu w-100">
            <li v-for="sc in scenarios" :key="sc.name">
              <button
                type="button"
                class="dropdown-item"
                :class="{ active: sc.name === form.default_scenario }"
                :aria-current="
                  sc.name === form.default_scenario ? 'true' : undefined
                "
                @click="selectField('default_scenario', sc.name)"
              >
                {{ sc.description || sc.name }}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="row pb-3">
      <div class="col-3" style="max-width: 200px; text-align: right">
        <label
          v-tooltip="ttt('Give your user name a face')"
          class="col-form-label"
          for="avatar-input"
          data-bs-placement="right"
        >
          {{ capfirst(ttt('avatar')) }}
          <span class="fa fa-question-circle"></span>
        </label>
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
        <div v-if="fieldErrors.avatar" class="text-danger mt-1">
          {{ fieldErrors.avatar }}
        </div>
      </div>
    </div>

    <div class="row pb-3">
      <div class="col-3" style="max-width: 200px; text-align: right">
        <label
          v-tooltip="
            ttt(
              'Change your password.<br>You can also do this on the login page.',
            )
          "
          class="col-form-label"
          for="cur-password"
          data-bs-html="true"
          data-bs-placement="right"
        >
          {{ capfirst(ttt('Change password')) }}
          <span class="fa fa-question-circle"></span>
        </label>
      </div>
      <div class="col-9" style="max-width: 260px">
        <input
          id="cur-password"
          v-model="password.cur_password"
          class="form-control"
          type="password"
          autocomplete="off"
          :placeholder="ttt('Old password')"
          style="margin-bottom: 10px"
        />
        <input
          v-model="password.new_password1"
          class="form-control"
          type="password"
          autocomplete="off"
          :placeholder="ttt('New password')"
          style="margin-bottom: 10px"
        />
        <input
          v-model="password.new_password2"
          class="form-control"
          type="password"
          autocomplete="off"
          :placeholder="ttt('New password confirmation')"
          style="margin-bottom: 10px"
        />
        <button
          type="button"
          class="btn btn-sm btn-primary"
          :disabled="passwordSaving"
          @click="savePassword"
        >
          {{ passwordSaving ? ttt('Saving…') : ttt('Save password') }}
        </button>
        <div v-if="passwordError" class="text-danger mt-1">
          {{ passwordError }}
        </div>
        <div v-if="passwordOk" class="text-success mt-1">
          {{ ttt('Successfully updated your password') }}
        </div>
      </div>
      <div v-if="passwordValidatorsHelpHtml" class="col-3 col">
        <div v-html="passwordValidatorsHelpHtml"></div>
      </div>
    </div>

    <div class="row pb-3">
      <div class="col-3" style="max-width: 200px; text-align: right">
        <label
          v-tooltip="
            ttt(
              'The layout of each screen can be personalized using the <span class=\'fa fa-wrench\'></span> icon.<br>Here you can (re-)initiliaize your personalizations.',
            )
          "
          id="personalization-label"
          class="col-form-label"
          for="personalization-select"
          data-bs-html="true"
          data-bs-placement="right"
        >
          {{ capfirst(ttt('reset personalizations')) }}
          <span class="fa fa-question-circle"></span>
        </label>
      </div>
      <div class="col-9" style="max-width: 400px">
        <div class="dropdown">
          <button
            id="personalization-select"
            class="form-control dropdown-toggle"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            aria-labelledby="personalization-label personalization-select"
          >
            {{ personalizationLabel }}
          </button>
          <ul class="dropdown-menu w-100">
            <li>
              <button
                type="button"
                class="dropdown-item"
                :class="{ active: personalization === 'nochange' }"
                :aria-current="
                  personalization === 'nochange' ? 'true' : undefined
                "
                @click="selectPersonalization('nochange')"
              >
                {{ ttt('no change') }}
              </button>
            </li>
            <li>
              <button
                type="button"
                class="dropdown-item"
                :class="{ active: personalization === 'resetall' }"
                :aria-current="
                  personalization === 'resetall' ? 'true' : undefined
                "
                @click="selectPersonalization('resetall')"
              >
                {{ ttt('reset all') }}
              </button>
            </li>
            <li v-for="sc in otherScenarios" :key="'scenario-' + sc.name">
              <button
                type="button"
                class="dropdown-item"
                :class="{ active: personalization === 'scenario-' + sc.name }"
                :aria-current="
                  personalization === 'scenario-' + sc.name ? 'true' : undefined
                "
                @click="selectPersonalization('scenario-' + sc.name)"
              >
                {{ ttt('copy from scenario') }} {{ sc.description || sc.name }}
              </button>
            </li>
            <li v-for="u in copyUsers" :key="'user-' + u">
              <button
                type="button"
                class="dropdown-item"
                :class="{ active: personalization === 'user-' + u }"
                :aria-current="
                  personalization === 'user-' + u ? 'true' : undefined
                "
                @click="selectPersonalization('user-' + u)"
              >
                {{ ttt('copy from user') }} {{ u }}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { useSpaStore } from '@spa';
import { apiGet, apiPost, apiFetch } from '@spa';
import { t as ttt, capfirst, reloadCatalog } from '@spa';
import TitleRow from '../../../components/TitleRow.vue';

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
const passwordValidatorsHelpHtml = ref('');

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
const selectedScenario = computed(() =>
  scenarios.value.find((sc) => sc.name === form.value.default_scenario),
);
const personalizationLabel = computed(() => {
  if (personalization.value === 'nochange') return ttt('no change');
  if (personalization.value === 'resetall') return ttt('reset all');
  const scenario = otherScenarios.value.find(
    (sc) => `scenario-${sc.name}` === personalization.value,
  );
  if (scenario)
    return `${ttt('copy from scenario')} ${scenario.description || scenario.name}`;
  const user = copyUsers.value.find(
    (u) => `user-${u}` === personalization.value,
  );
  return user ? `${ttt('copy from user')} ${user}` : '';
});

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
    const data = await apiGet('/preferences/', store);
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
  passwordValidatorsHelpHtml.value = data.password_validators_help_html || '';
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
  if (u.language && u.language !== 'auto') {
    const previousLanguage = store.ui && store.ui.language;
    store.ui = { ...store.ui, language: u.language };
    if (previousLanguage && previousLanguage !== u.language) {
      // Report meta holds server-translated titles: drop the cache so a
      // revisit refetches format=meta in the new language.
      store.reportMeta = {};
    }
  }
}

function selectField(field, value) {
  if (form.value[field] === value) return;
  form.value[field] = value;
  saveField(field);
}

async function saveField(field) {
  saving.value = true;
  saveError.value = false;
  formError.value = '';
  try {
    const data = await apiPost(
      '/preferences/',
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
      '/preferences/',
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

function selectPersonalization(value) {
  if (personalization.value === value) return;
  personalization.value = value;
  savePersonalization();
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
      '/preferences/',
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
