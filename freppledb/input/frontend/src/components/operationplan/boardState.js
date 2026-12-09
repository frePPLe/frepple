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

import { reactive } from 'vue';

/*
 * Shared dirty-state for the SPA operationplan calendar board.
 *
 * CalendarBoard records user edits here; the report composable
 * (useOperationPlanReport) collects boardDirtyRows() and posts them to the
 * planning engine through the same saveData path the table mode uses, while
 * OperationPlanView watches boardState.dirty to reflect unsaved changes on
 * the Save/Undo buttons.
 */

export const boardState = reactive({
  dirty: {},
});

function pad(n) {
  return String(n).padStart(2, '0');
}

/** Format a Date as 'YYYY-MM-DD HH:mm:ss' for the planning engine. */
export function formatEngineDate(d) {
  const dt = d instanceof Date ? d : new Date(d);
  return (
    `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())} ` +
    `${pad(dt.getHours())}:${pad(dt.getMinutes())}:${pad(dt.getSeconds())}`
  );
}

/**
 * Record one field change for an operationplan.
 * Dates are stored engine-formatted; everything else is stored raw.
 *
 * Mirrors the legacy calendar `getDirtyCards`: the row is keyed by `id`
 * (card id or reference) and carries `operationplan__reference` only when the
 * source card exposes that field.
 */
export function recordChange(reference, field, value, opts = {}) {
  if (!reference || !field) return;
  const stored = value instanceof Date ? formatEngineDate(value) : value;
  const existing = boardState.dirty[reference] || { id: reference };
  if (opts.hasOperationplanReference)
    existing.operationplan__reference = reference;
  existing[field] = stored;
  boardState.dirty[reference] = existing;
}

export function clearBoardChanges() {
  boardState.dirty = {};
}

export function boardDirtyRows() {
  return Object.values(boardState.dirty);
}

export function hasBoardChanges() {
  return Object.keys(boardState.dirty).length > 0;
}

/**
 * Normalize one ?format=calendar response row: coerce start/end dates to
 * Date and quantities to float, accepting both prefixed
 * (operationplan__*) and plain field names.
 */
export function normalizeRow(x) {
  const row = { ...(x.cell || x) };
  if (row.id === undefined && row.operationplan__reference !== undefined) {
    row.id = row.operationplan__reference;
  }
  const pick = (...names) => {
    for (const n of names) {
      if (row[n] !== undefined && row[n] !== null && row[n] !== '')
        return row[n];
    }
    return undefined;
  };
  const start = pick('operationplan__startdate', 'startdate');
  const end = pick('operationplan__enddate', 'enddate');
  const qty = pick('operationplan__quantity', 'quantity');
  if (start !== undefined) row.startdate = new Date(start);
  if (end !== undefined) row.enddate = new Date(end);
  if (qty !== undefined) row.quantity = parseFloat(qty);
  const status = pick('operationplan__status', 'status');
  if (status !== undefined) row.status = status;
  const ref = pick('operationplan__reference', 'reference');
  if (ref !== undefined) {
    row.reference = ref;
    if (row.id === undefined) row.id = ref;
  }
  return row;
}
