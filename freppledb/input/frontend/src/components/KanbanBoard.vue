<!--
  Copyright (C) 2025 by frePPLe bv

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

<script setup lang="js">
import { computed, onMounted, onBeforeUnmount, ref, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { useOperationplansStore } from '@input/stores/operationplansStore.js';
import KanbanCard from '@input/components/KanbanCard.vue';
import { setPreferences } from '@input/services/preferences.js';

const sortableInstances = new WeakMap();

const { t: ttt } = useI18n({
  useScope: 'global',
  inheritLocale: true,
});

const store = useOperationplansStore();
const editable = true;

const actions = window.actions;

function onPreferencesSynced(e) {
  const detail = e?.detail;
  if (!detail || detail.preferenceKey !== window.reportkey) return;
  const patch = detail.patch || {};
  if (Object.prototype.hasOwnProperty.call(patch, 'columns')) {
    const prefs = detail.document || {};
    if (Array.isArray(prefs.columns)) {
      store.kanbancolumns = [...prefs.columns];
    }
  }
}

onMounted(async () => {
  document.addEventListener('preferences:synced', onPreferencesSynced);
  window.setHeights();
  try {
    await store.loadKanbanData();
    await nextTick();
    window.setHeights();

    if (typeof window.Sortable !== 'undefined') {
      const columnBodies = document.querySelectorAll('.column-body');
      columnBodies.forEach((el) => {
        // Destroy previous instance if we created one earlier
        const prev = sortableInstances.get(el);
        if (prev && typeof prev.destroy === 'function') {
          try {
            prev.destroy();
          } catch {
            /* ignore */
          }
        }

        const inst = window.Sortable.create(el, {
          group: 'kanban',
          draggable: '.card-kanban',
          ghostClass: 'sortable-ghost',
          dragClass: 'sortable-drag',
          animation: 150,
          onMove: () => {
            // Prevent dragging to a different column
            if (Object.hasOwn(actions, 'erp_incr_export') || !editable) {
              return false;
            }
            return true;
          },
          onEnd: (evt) => {
            const rawReference = evt.item
              ?.querySelector('[data-reference]')
              ?.getAttribute('data-reference');
            const oldStatus = evt.from.getAttribute('data-column');
            const newStatus =
              evt.item.parentElement.getAttribute('data-column');
            if (!rawReference || !newStatus || !oldStatus) return;

            if (Object.hasOwn(actions, 'erp_incr_export') || !editable) return;
            // Mark data as unsaved for legacy UI buttons
            window.isDataSaved = false;

            const rows = store.kanbanoperationplans[oldStatus]?.rows;
            if (!rows) return;

            // The rendered data-reference is opplan.id when the report exposes an
            // id column, otherwise the operationplan reference. Resolve it to the
            // operationplan reference used everywhere else for change tracking.
            const cardIndex = rows.findIndex(
              (row) =>
                row.reference == rawReference ||
                row.operationplan__reference == rawReference ||
                row.id == rawReference,
            );
            if (cardIndex === -1) {
              console.error('Card not found in source column:', rawReference);
              return;
            }
            const reference =
              rows[cardIndex].reference ||
              rows[cardIndex].operationplan__reference ||
              rawReference;

            if (newStatus !== oldStatus) {
              // The status field is prefixed in the detail reports.
              const statusField = Object.prototype.hasOwnProperty.call(
                rows[cardIndex],
                'operationplan__status',
              )
                ? 'operationplan__status'
                : 'status';

              // Track change for save
              store.trackOperationplanChanges(
                reference,
                statusField,
                newStatus,
              );
              store.setKanbanStatus(
                oldStatus,
                evt.oldIndex,
                newStatus,
                evt.newIndex,
                reference,
              );

              // A status change applies to the whole operationplan: every card
              // sharing the reference moves along, landing at the drop position.
              store.moveKanbanCard(
                reference,
                oldStatus,
                newStatus,
                evt.newIndex,
              );
            } else {
              // Reorder inside same column
              const [moved] = rows.splice(evt.oldIndex, 1);
              rows.splice(evt.newIndex, 0, moved);
            }
          },
        });

        sortableInstances.set(el, inst);
      });

      const columnsContainer = document.querySelector(
        '#kanban .kanban-columns',
      );
      if (columnsContainer) {
        const prevCol = sortableInstances.get(columnsContainer);
        if (prevCol && typeof prevCol.destroy === 'function') {
          try {
            prevCol.destroy();
          } catch {
            /* ignore */
          }
        }

        const instCols = window.Sortable.create(columnsContainer, {
          animation: 150,
          draggable: '.kanban-col', // direct children of the row
          handle: '.card-header', // drag columns by their header
          ghostClass: 'sortable-ghost',
          dragClass: 'sortable-drag',
          onEnd: (evt) => {
            if (evt.oldIndex === evt.newIndex) return;

            // Reorder only the visible columns (those rendered in the v-for)
            const visible = [...visibleKanbancolumns.value];
            const [moved] = visible.splice(evt.oldIndex, 1);
            visible.splice(evt.newIndex, 0, moved);

            // Rebuild full list: visible first, then any hidden columns (keep their order)
            const hidden = store.kanbancolumns.filter(
              (c) => hiddenColumns.value.includes(c) && !visible.includes(c),
            );
            store.kanbancolumns = [...visible, ...hidden];
            setPreferences({ columns: [...visible] });
          },
        });

        sortableInstances.set(columnsContainer, instCols);
      }
    }
  } catch (error) {
    console.error('Failed to load kanban data:', error);
  }
});

const kanbancolumns = computed(() => store.kanbancolumns);
const visibleKanbancolumns = computed(() => {
  return kanbancolumns.value.filter(
    (col) => !hiddenColumns.value.includes(col),
  );
});

const hiddenColumns = ref([]);

const kanbanoperationplans = computed(() => {
  const result = {};
  kanbancolumns.value.forEach((col) => {
    const tmp = store.kanbanoperationplans[col];
    if (tmp && tmp.rows) {
      for (const x of tmp.rows) {
        x.type =
          x.operationplan__type || x.type || window.default_operationplan_type;
        x.reference = x.operationplan__reference || x.reference;
        if (Object.prototype.hasOwnProperty.call(x, 'quantity'))
          x.quantity = parseFloat(x.quantity);
        if (Object.prototype.hasOwnProperty.call(x, 'operationplan__quantity'))
          x.operationplan__quantity = parseFloat(x.operationplan__quantity);
        if (Object.prototype.hasOwnProperty.call(x, 'quantity_completed'))
          x.quantity_completed = parseFloat(x.quantity_completed);
        if (
          Object.prototype.hasOwnProperty.call(
            x,
            'operationplan__quantity_completed',
          )
        )
          x.operationplan__quantity_completed = parseFloat(
            x.operationplan__quantity_completed,
          );
        if (Object.prototype.hasOwnProperty.call(x, 'operationplan__status'))
          x.status = x.operationplan__status;
        if (Object.prototype.hasOwnProperty.call(x, 'operationplan__origin'))
          x.origin = x.operationplan__origin;
        [x.color, x.inventory_status] = formatInventoryStatus(x);
      }
    }
    result[col] = tmp;
  });
  return result;
});

function hideColumn(col) {
  hiddenColumns.value.push(col);
  setPreferences({ columns: [...visibleKanbancolumns.value] });
}

function formatInventoryStatus(opplan) {
  if (opplan.color === undefined || opplan.color === '') return [undefined, ''];
  const thenumber = parseInt(opplan.color);

  if (opplan.inventory_item || opplan.leadtime) {
    if (!isNaN(thenumber)) {
      if (thenumber >= 100 && thenumber < 999999)
        return ['rgba(0,128,0,0.5)', Math.round(opplan.computed_color) + '%'];
      else if (thenumber === 0)
        return ['rgba(255,0,0,0.5)', Math.round(opplan.computed_color) + '%'];
      else if (thenumber === 999999) return [undefined, ''];
      else
        return [
          'rgba(255,' + Math.round((thenumber / 100) * 255) + ',0,0.5)',
          Math.round(opplan.computed_color) + '%',
        ];
    }
  } else {
    let thedelay = Math.round(parseInt(opplan.delay) / 8640) / 10;
    if (isNaN(thedelay))
      thedelay = Math.round(parseInt(opplan.operationplan__delay) / 8640) / 10;
    if (
      parseInt(opplan.criticality) === 999 ||
      parseInt(opplan.operationplan__criticality) === 999
    )
      return [undefined, ''];
    else if (thedelay < 0)
      return ['rgba(0,128,0,0.5)', -thedelay + ' ' + ttt('days early')];
    else if (thedelay === 0) return ['rgba(0,128,0,0.5)', ttt('on time')];
    else if (thedelay > 0) {
      if (thenumber > 100 || thenumber < 0)
        return ['rgba(255,0,0,0.5)', thedelay + ' ' + ttt('days late')];
      else
        return [
          'rgba(255,' + Math.round((thenumber / 100) * 255) + ',0,0.5)',
          thedelay + ' ' + ttt('days late'),
        ];
    }
  }
  return [undefined, ''];
}

function selectCard(opplan) {
  if (
    store.operationplan.reference &&
    store.operationplan.reference == opplan.reference &&
    opplan.selected
  )
    return;
  if (
    store.operationplan.operationplan__reference &&
    store.operationplan.operationplan__reference == opplan.reference &&
    opplan.selected
  )
    return;
  opplan.selected = true;
  store.loadOperationplans([opplan.reference], true, [opplan.reference], true);
}

onBeforeUnmount(() => {
  document.removeEventListener('preferences:synced', onPreferencesSynced);
});
</script>

<template>
  <Teleport to="#kanban" v-if="store.mode === 'kanban'">
    <div class="row kanban-columns">
      <!-- added kanban-columns -->
      <div
        v-for="col in visibleKanbancolumns"
        :key="col"
        :data-column="col"
        class="col gy-3 kanban-col"
      >
        <div
          class="card kanbancolumn"
          :class="{ hidden: hiddenColumns.includes(col) }"
        >
          <div draggable="true" class="card-header">
            <!-- used as Sortable handle -->
            <div class="dropdown float-end">
              <a
                class="dropdown-toggle"
                style="cursor: pointer"
                data-bs-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="true"
                ><i class="fa fa-ellipsis-h"></i
              ></a>
              <ul
                class="dropdown-menu dropdown-menu-right"
                style="min-width: 0"
              >
                <li>
                  <a
                    class="dropdown-item text-capitalize"
                    @click="hideColumn(col)"
                  >
                    {{ ttt('hide') }}
                  </a>
                </li>
              </ul>
            </div>
            <h3 class="card-title text-capitalize">
              {{ col }}&nbsp;&nbsp;
              <span class="badge"
                >{{ kanbanoperationplans[col]?.records }}
                <span
                  style="font-size: 65%"
                  v-if="
                    kanbanoperationplans[col]?.records >
                    kanbanoperationplans[col]?.rows.length
                  "
                  >{{ kanbanoperationplans[col]?.rows.length }}
                  {{ ttt('shown') }}</span
                >
              </span>
            </h3>
          </div>
          <div
            class="card-body column-body"
            style="overflow-y: auto"
            :data-column="col"
          >
            <template v-if="kanbanoperationplans[col]">
              <div
                class="card-kanban"
                v-for="(opplan, index) in kanbanoperationplans[col].rows"
                :key="opplan.id || opplan.reference"
                :data-index="index"
                @click="selectCard(opplan)"
              >
                <KanbanCard :opplan="opplan" :opplan_index="index" />
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
