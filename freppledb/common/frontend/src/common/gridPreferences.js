/*
 * Copyright (C) 2026 by frePPLe bv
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
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
 */

/*
 * Applies report preference changes to an already initialized jqGrid.
 */

function columnOrder(colModel) {
  return colModel
    .filter(
      (c) =>
        c.name !== 'rn' &&
        c.name !== 'cb' &&
        c.name !== 'graph' &&
        c.name !== 'columns' &&
        !c.alwayshidden &&
        !c.hidden,
    )
    .map((c) => c.name);
}

export function applyGridColumnPreferences(jq, $grid, preferences) {
  if (!jq || !$grid || !$grid.length || !preferences) return false;
  const rows = Array.isArray(preferences.rows) ? preferences.rows : null;
  if (!rows || !rows.length) return false;
  let p;
  try {
    p = $grid.jqGrid('getGridParam');
  } catch {
    return false;
  }
  const colModel = (p && p.colModel) || [];
  if (!colModel.length) return false;
  const names = new Set(colModel.map((c) => c.name));
  const saved = rows.filter(
    (r) => Array.isArray(r) && typeof r[0] === 'string' && names.has(r[0]),
  );
  if (!saved.length) return false;

  const graph = colModel.some((c) => c.name === 'graph');
  const pivot = colModel.some((c) => c.name === 'columns');
  const currentOrder = columnOrder(colModel);
  const desiredOrder = saved
    .filter((r) => !r[1])
    .map((r) => r[0])
    .filter((name) => currentOrder.includes(name));
  let changed = false;

  try {
    if (!graph) $grid.jqGrid('destroyFrozenColumns');
  } catch {
    /* best effort */
  }

  for (const [name, hidden, width] of saved) {
    const column = colModel.find((c) => c.name === name);
    if (!column) continue;
    try {
      if (hidden) {
        if (!column.hidden) {
          $grid.jqGrid('hideCol', name);
          changed = true;
        }
      } else if (column.hidden) {
        $grid.jqGrid('showCol', name);
        changed = true;
      }
      if (typeof width === 'number' && width > 0 && column.width !== width) {
        $grid.jqGrid('setColWidth', name, width);
        changed = true;
      }
    } catch {
      /* best effort */
    }
  }

  const orderChanged =
    desiredOrder.length > 0 &&
    (desiredOrder.length !== currentOrder.length ||
      desiredOrder.some((name, i) => name !== currentOrder[i]));
  if (orderChanged) {
    const perm = [...desiredOrder];
    if (pivot) {
      for (const column of colModel) {
        if (!('counter' in column) && !perm.includes(column.name)) {
          perm.push(column.name);
        }
      }
    }
    for (const column of colModel) {
      if (!perm.includes(column.name) && column.name !== 'cb') {
        perm.push(column.name);
      }
    }
    try {
      $grid.jqGrid('remapColumnsByName', perm, true, false);
      changed = true;
    } catch {
      /* best effort */
    }
  }

  if (!graph) {
    try {
      $grid.jqGrid('setFrozenColumns');
    } catch {
      /* best effort */
    }
  }
  return changed;
}

function updateSortIcons(jq, $grid, sidx, sord) {
  try {
    const p = $grid.jqGrid('getGridParam');
    if (!p || !p.colModel) return;
    for (const column of p.colModel) {
      const headercell = jq('#' + p.id + '_' + column.name);
      headercell.find('span.s-ico').css('display', 'none');
      headercell.find('span.ui-grid-ico-sort').addClass('disabled');
      headercell.find('span.ui-jqgrid-sort-order').html('&nbsp;');
      column.lso = '';
    }
    const parts = String(sidx || '')
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean);
    parts.forEach((name, index) => {
      const headercell = jq('#' + p.id + '_' + name);
      headercell.find('span.s-ico').css('display', '');
      const order = String(sord || 'asc')
        .split(',')
        [index]?.trim()
        .toLowerCase();
      if (order === 'desc') {
        headercell.find('span.ui-icon-desc').removeClass('disabled');
        const i = p.iColByName && p.iColByName[name];
        if (i !== undefined && p.colModel[i]) p.colModel[i].lso = 'desc-asc';
      } else {
        headercell.find('span.ui-icon-asc').removeClass('disabled');
        const i = p.iColByName && p.iColByName[name];
        if (i !== undefined && p.colModel[i]) p.colModel[i].lso = 'asc-desc';
      }
      headercell.find('span.ui-jqgrid-sort-order').html(index + 1);
    });
  } catch {
    /* best effort */
  }
}

export function applyGridPreferenceChanges(jq, $grid, preferences, patch) {
  const result = { changed: false, reload: false };
  if (!jq || !$grid || !$grid.length || !preferences || !patch) return result;
  if (
    Object.prototype.hasOwnProperty.call(patch, 'rows') ||
    Object.prototype.hasOwnProperty.call(patch, 'frozen')
  ) {
    if (applyGridColumnPreferences(jq, $grid, preferences)) {
      result.changed = true;
    }
  }
  if (Object.prototype.hasOwnProperty.call(patch, 'filter')) {
    try {
      const filter = preferences.filter;
      if (filter && filter !== '') {
        const text =
          typeof filter === 'string' ? filter : JSON.stringify(filter);
        $grid.setGridParam({ postData: { filters: text }, search: true });
        if (typeof window.grid?.getFilterGroup === 'function') {
          window.grid.getFilterGroup(
            $grid,
            typeof filter === 'string' ? JSON.parse(filter) : filter,
            true,
            jq('#curfilter'),
          );
        }
      } else {
        $grid.setGridParam({ postData: { filters: '' }, search: true });
        jq('#curfilter').html('');
      }
      result.changed = true;
      result.reload = true;
    } catch {
      /* best effort */
    }
  }
  if (
    Object.prototype.hasOwnProperty.call(patch, 'sidx') ||
    Object.prototype.hasOwnProperty.call(patch, 'sord')
  ) {
    try {
      const sidx = preferences.sidx || '';
      const sord = preferences.sord || 'asc';
      $grid.setGridParam({ sortname: sidx, sortorder: sord });
      updateSortIcons(jq, $grid, sidx, sord);
      result.changed = true;
      result.reload = true;
    } catch {
      /* best effort */
    }
  }
  if (Object.prototype.hasOwnProperty.call(patch, 'page')) {
    try {
      const page = parseInt(preferences.page, 10);
      if (page > 0) $grid.setGridParam({ page });
      result.changed = true;
      result.reload = true;
    } catch {
      /* best effort */
    }
  }
  return result;
}
