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
    <div class="row mb-3">
      <div class="col-auto">
        <div class="btn-group" role="group">
          <button
            type="button"
            class="btn btn-primary"
            :class="{ active: !unread }"
            @click="setFilter(false)"
          >
            {{ ttt('All') }}
          </button>
          <button
            type="button"
            class="btn btn-primary"
            :class="{ active: unread }"
            @click="setFilter(true)"
          >
            {{ ttt('Unread') }}
          </button>
        </div>
      </div>
      <div id="tabs" class="col-auto form-inline ms-auto mb-1">
        <ul class="nav nav-tabs">
          <li class="nav-item" role="presentation">
            <a
              class="nav-link active"
              :href="store.prefix + '/inbox/'"
              target="_self"
              >{{ capfirst(ttt('inbox')) }}</a
            >
          </li>
          <li role="nav-item">
            <a
              class="nav-link"
              :href="store.prefix + '/data/common/follower/'"
              target="_self"
              >{{ capfirst(ttt('following')) }}</a
            >
          </li>
        </ul>
      </div>
    </div>

    <div id="content-main">
      <div class="row mb-3">
        <div class="col">
          <div class="card">
            <table v-if="messages.length" class="table table-sm table-hover">
              <thead style="display: table-header-group">
                <tr>
                  <td>
                    <input
                      class="form-check-input"
                      type="checkbox"
                      :checked="allSelected"
                      @change="toggleAll"
                    />
                  </td>
                  <td colspan="3">
                    <button
                      class="btn btn-sm btn-primary"
                      @click="markSelected('R')"
                    >
                      <i class="fa fa-envelope-open-o"></i>
                    </button>
                    &nbsp;
                    <button
                      class="btn btn-sm btn-primary"
                      @click="markSelected('U')"
                    >
                      <i class="msg-status fa fa-envelope-o"></i>
                    </button>
                    &nbsp;
                    <button
                      class="btn btn-sm btn-primary"
                      @click="markSelected('D')"
                    >
                      <i class="msg-status fa fa-trash"></i>
                    </button>
                  </td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
              </thead>
              <tbody id="messagelist">
                <tr
                  v-for="msg in messages"
                  :key="msg.id"
                  :data-message="msg.id"
                >
                  <td>
                    <input
                      class="form-check-input"
                      type="checkbox"
                      :checked="selected.has(msg.id)"
                      @change="toggle(msg.id)"
                    />
                  </td>
                  <td class="text-center msg-status">
                    <span
                      class="btn btn-sm fa"
                      :class="
                        msg.status === 'R'
                          ? 'fa-envelope-open-o'
                          : 'fa-envelope-o'
                      "
                      @click="markOne(msg)"
                    ></span>
                  </td>
                  <td>
                    <i class="fa" :class="typeIcon(msg.type)"></i>&nbsp;
                    <span class="small">{{ capfirst(msg.model_name) }}</span
                    >&nbsp;
                    <a class="text-decoration-underline" :href="msg.url">{{
                      msg.object_repr
                    }}</a>
                  </td>
                  <td>{{ msg.comment }}</td>
                  <td>
                    <a
                      v-if="msg.attachment_url"
                      class="text-decoration-underline"
                      :href="msg.attachment_url"
                      target="_blank"
                      >{{ msg.attachment_name }}&nbsp;<i
                        class="fa fa-paperclip"
                      ></i
                    ></a>
                  </td>
                  <td>
                    <span v-tooltip="msg.full_name">
                      <img
                        v-if="msg.avatar"
                        class="avatar-sm"
                        :src="msg.avatar"
                      />
                      {{ msg.username }}
                    </span>
                  </td>
                  <td>{{ msg.lastmodified }}</td>
                </tr>
              </tbody>
            </table>
            <div v-else-if="empty" class="card-body">
              <h2>{{ ttt('Your inbox is empty') }}</h2>
              <br />
              {{
                ttt(
                  'You will get messages in your inbox when there is any activity on objects you follow.',
                )
              }}
            </div>
            <div v-else class="card-body">
              <div class="pull-left">
                <i class="fa fa-5x fa-trophy" style="color: gold"></i
                >&nbsp;&nbsp;
              </div>
              <h2>{{ ttt('Congrats!') }}</h2>
              {{ ttt('You read all messages.') }}
            </div>
          </div>

          <nav v-if="messages.length" aria-label="pagination">
            <div class="mt-3 text-center">
              <ul class="pagination pagination-sm justify-content-center">
                <li class="page-item">
                  <a
                    class="page-link"
                    href="#"
                    @click.prevent="goto(previousPage)"
                  >
                    <i class="fa fa-chevron-left" aria-hidden="true"></i>
                  </a>
                </li>
                <li
                  v-for="p in pageRange"
                  :key="p"
                  class="page-item"
                  :class="{ active: page === p }"
                >
                  <a class="page-link" href="#" @click.prevent="goto(p)">{{
                    p
                  }}</a>
                </li>
                <li class="page-item">
                  <a class="page-link" href="#" @click.prevent="goto(nextPage)">
                    <i class="fa fa-chevron-right" aria-hidden="true"></i>
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import { useSpaStore } from '@spa';
import { apiFetch, apiGet } from '@spa';
import { ttt, capfirst } from '@spa';

const store = useSpaStore();
const messages = ref([]);
const unread = ref(false);
const empty = ref(false);
const page = ref(1);
const numPages = ref(1);
const previousPage = ref(1);
const nextPage = ref(1);
const pageRange = ref([1]);
const selected = reactive(new Set());

const allSelected = computed(
  () => messages.value.length > 0 && selected.size === messages.value.length,
);

function typeIcon(type) {
  return (
    {
      add: 'fa-plus',
      change: 'fa-pencil',
      delete: 'fa-minus',
      comment: 'fa-comment-o',
      follower: 'fa-users',
    }[type] || 'fa-comment-o'
  );
}

async function load() {
  const params = new URLSearchParams();
  params.set('unread', unread.value ? 'true' : 'false');
  params.set('page', page.value);
  const data = await apiGet('/spa/api/inbox/?' + params.toString(), store);
  messages.value = data.messages || [];
  empty.value = !!data.empty;
  page.value = data.page;
  numPages.value = data.num_pages;
  previousPage.value = data.previous_page_number;
  nextPage.value = data.next_page_number;
  pageRange.value = data.page_range || [1];
  selected.clear();
}

function setFilter(value) {
  unread.value = value;
  page.value = 1;
  load();
}

function goto(p) {
  page.value = p;
  load();
}

function toggle(id) {
  if (selected.has(id)) selected.delete(id);
  else selected.add(id);
}

function toggleAll(e) {
  if (e.target.checked) messages.value.forEach((m) => selected.add(m.id));
  else selected.clear();
}

async function update(entries) {
  if (!entries.length) return;
  try {
    await apiFetch(
      '/inbox/',
      { method: 'POST', body: JSON.stringify(entries) },
      store,
    );
    await load();
    await store.refreshUnread();
  } catch {
    /* ignore */
  }
}

function markOne(msg) {
  update([{ id: msg.id, status: msg.status === 'U' ? 'R' : 'U' }]);
}

function markSelected(status) {
  update([...selected].map((id) => ({ id, status })));
}

onMounted(load);
</script>
