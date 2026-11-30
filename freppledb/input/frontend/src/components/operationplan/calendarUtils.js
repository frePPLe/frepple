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
 * Ports of the legacy AngularJS operationplan calendar helpers.
 *
 * The reference implementation lives in the AngularJS source
 * freppledb/input/static/operationplandetail/src/calendar.js and the
 * operationplandetailCtrl.js filters. These functions reproduce its behaviour
 * verbatim (including quirks such as the month grid layout and ISO week
 * indexing) so the Vue calendar renders and behaves identically.
 */

const ONE_DAY = 86400000;

function momentLib() {
  return typeof window !== 'undefined' ? window.moment : undefined;
}

function enMoment(d) {
  const m = momentLib();
  if (!m) return null;
  const mm = m(d);
  // Legacy AngularJS dateFilter runs with the default en-US locale (no
  // angular-locale file is loaded by the legacy pages).
  return typeof mm.locale === 'function' ? mm.locale('en') : mm;
}

export function pad2(n) {
  return String(n).padStart(2, '0');
}

/**
 * Legacy calendar request date parameter.
 *
 * The AngularJS controller formats the range bounds with
 * `moment(date).format("YYYY-MM-DD HH:MM:SS")` — note `MM` is the month token
 * and `SS` the fractional-second token, so the result is
 * `hour:month:fraction` rather than `hour:minute:second`. This quirk shifts
 * the query window and is reproduced here so the fetched rows match.
 */
export function legacyCalendarParam(date) {
  const m = momentLib();
  if (m) return m(date).format('YYYY-MM-DD HH:MM:SS');
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} 00:00:00`;
}

export function startOfDay(d) {
  const c = new Date(d);
  c.setHours(0, 0, 0, 0);
  return c;
}

export function addDays(d, n) {
  const c = new Date(d);
  c.setDate(c.getDate() + n);
  return c;
}

export function sameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function dateKey(d) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

const VIEW_STEP = {
  calendarmonth: { months: 1 },
  calendarweek: { days: 7 },
  calendarday: { days: 1 },
};

/** Legacy `move(direction)` calendar date stepping (with month clamping). */
export function moveAnchor(mode, currentCalendarDate, direction) {
  const step = VIEW_STEP[mode] || { days: 1 };
  const current = new Date(currentCalendarDate);
  const year = current.getFullYear() + direction * (step.years || 0);
  const month = current.getMonth() + direction * (step.months || 0);
  const date = current.getDate() + direction * (step.days || 0);
  current.setFullYear(year, month, date);
  if (mode === 'calendarmonth') {
    const firstDayInNextMonth = new Date(year, month + 1, 1);
    if (firstDayInNextMonth.getTime() <= current.getTime()) {
      return new Date(firstDayInNextMonth - ONE_DAY);
    }
  }
  return current;
}

/** Legacy monthview `_getRange`. */
function monthRange(currentDate) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1);
  const difference = 1 - firstDayOfMonth.getDay();
  const numDisplayedFromPreviousMonth = difference > 0 ? 7 - difference : -difference;
  const startDate = new Date(firstDayOfMonth);
  if (numDisplayedFromPreviousMonth > 0) {
    startDate.setDate(-numDisplayedFromPreviousMonth + 1);
  }
  const endDate = new Date(startDate);
  endDate.setDate(endDate.getDate() + 42);
  return { start: startDate, end: endDate };
}

/** Legacy weekview `_getRange` (Sunday-first). */
function weekRange(currentDate) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const date = currentDate.getDate();
  const day = currentDate.getDay();
  const firstDayOfWeek = new Date(year, month, date - day);
  const enddate = new Date(year, month, date - day + 7);
  return { start: firstDayOfWeek, end: enddate };
}

/** Legacy dayview `_getRange`. */
function dayRange(currentDate) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const date = currentDate.getDate();
  return { start: new Date(year, month, date), end: new Date(year, month, date + 1) };
}

export function getRange(mode, currentDate) {
  if (mode === 'calendarmonth') return monthRange(currentDate);
  if (mode === 'calendarweek') return weekRange(currentDate);
  return dayRange(currentDate);
}

/** Legacy `getDates(startDate, n)` (noon anchoring to dodge DST). */
export function getDates(startDate, n) {
  const dates = new Array(n);
  const current = new Date(startDate);
  current.setHours(12);
  let i = 0;
  while (i < n) {
    dates[i++] = new Date(current);
    current.setDate(current.getDate() + 1);
  }
  return dates;
}

/* Legacy ISO week helpers (two distinct implementations, kept verbatim). */
export function isoWeekNumberMonth(date) {
  const dayOfWeekOnFirst = new Date(date.getFullYear(), 0, 1).getDay();
  const firstThurs = new Date(
    date.getFullYear(),
    0,
    (dayOfWeekOnFirst <= 4 ? 5 : 12) - dayOfWeekOnFirst
  );
  const thisThurs = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() + (4 - date.getDay())
  );
  const diff = thisThurs - firstThurs;
  return 1 + Math.round(diff / 6.048e8);
}

export function isoWeekNumber(date) {
  const checkDate = new Date(date);
  checkDate.setDate(checkDate.getDate() + 4 - (checkDate.getDay() || 7));
  const time = checkDate.getTime();
  checkDate.setMonth(0);
  checkDate.setDate(1);
  return Math.floor(Math.round((time - checkDate) / ONE_DAY) / 7) + 1;
}

/** Legacy monthview header title (`formatMonthTitle` = 'MMMM yyyy'). */
export function monthTitle(range) {
  const startDate = range.start;
  const date = startDate.getDate();
  const month = (startDate.getMonth() + (date !== 1 ? 1 : 0)) % 12;
  const year = startDate.getFullYear() + (date !== 1 && month === 0 ? 1 : 0);
  const headerDate = new Date(year, month, 1);
  const m = enMoment(headerDate);
  return m ? m.format('MMMM YYYY') : headerDate.toDateString();
}

/** AngularJS dateFilter `w` token (ISO week with a Thursday rollover). */
export function angularWeekNumber(date) {
  const d = new Date(date);
  const yearStart = new Date(d.getFullYear(), 0, 1);
  const thursday = new Date(d.getFullYear(), d.getMonth(), d.getDate() + (4 - d.getDay()));
  return 1 + Math.round((thursday - yearStart) / 604800000);
}

/** Legacy weekview title (`formatWeekTitle` = 'MMMM yyyy, Week w'). */
export function weekTitle(range) {
  const m = enMoment(range.start);
  const monthYear = m ? m.format('MMMM YYYY') : range.start.toDateString();
  // AngularJS renders the 'w' token itself (week of year); the legacy
  // `.replace('w', ...)` then finds no literal 'w' and is a no-op.
  return `${monthYear}, Week ${angularWeekNumber(range.start)}`;
}

/** Legacy dayview title (`formatDayTitle` = 'MMMM dd, yyyy'). */
export function dayTitle(range) {
  const m = enMoment(range.start);
  return m ? m.format('MMMM DD, YYYY') : range.start.toDateString();
}

export function calendarTitle(mode, range) {
  if (mode === 'calendarmonth') return monthTitle(range);
  if (mode === 'calendarweek') return weekTitle(range);
  return dayTitle(range);
}

export function weekdayLabel(date) {
  const m = enMoment(date);
  return m ? m.format('ddd') : date.toDateString().slice(0, 3);
}

export function monthDayLabel(date) {
  const m = enMoment(date);
  return m ? m.format('D') : String(date.getDate());
}

export function weekHeaderLabel(date) {
  const m = enMoment(date);
  return m ? m.format('ddd D') : date.toDateString();
}

/* ---- card value formatting (filters from operationplandetailCtrl/module) ---- */

export function formatDate(value) {
  if (!value) return '';
  const m = momentLib();
  if (!m) return new Date(value).toLocaleDateString();
  return m(value).format(window.dateformat || 'YYYY-MM-DD');
}

export function formatDateTime(value) {
  if (!value) return '';
  const m = momentLib();
  if (!m) return new Date(value).toLocaleString();
  const mm = m(value);
  return mm.year() > 1971 ? mm.format(window.datetimeformat || 'YYYY-MM-DD HH:mm:ss') : '';
}

export function formatNumber(value, maxdecimals = 6) {
  if (value === undefined || value === null || value === '') return '';
  const g = typeof window !== 'undefined' ? window.grid : undefined;
  if (g && typeof g.formatNumber === 'function') return g.formatNumber(value, maxdecimals);
  const n = Number(value);
  return Number.isNaN(n) ? String(value) : String(n);
}

/** Legacy formatInventoryStatus (operationplandetailCtrl.js). */
export function formatInventoryStatus(opplan) {
  if (opplan.color === undefined || opplan.color === '') return [undefined, ''];
  const thenumber = parseInt(opplan.color);

  if (opplan.inventory_item || opplan.leadtime) {
    if (!Number.isNaN(thenumber)) {
      if (thenumber >= 100 && thenumber < 999999) {
        return ['rgba(0,128,0,0.5)', Math.round(opplan.computed_color) + '%'];
      } else if (thenumber === 0) {
        return ['rgba(255,0,0,0.5)', Math.round(opplan.computed_color) + '%'];
      } else if (thenumber === 999999) {
        return [undefined, ''];
      } else {
        return [
          'rgba(255,' + Math.round((thenumber / 100) * 255) + ',0,0.5)',
          Math.round(opplan.computed_color) + '%',
        ];
      }
    }
  } else {
    let thedelay = Math.round(parseInt(opplan.delay) / 8640) / 10;
    if (Number.isNaN(thedelay))
      thedelay = Math.round(parseInt(opplan.operationplan__delay) / 8640) / 10;
    if (
      parseInt(opplan.criticality) === 999 ||
      parseInt(opplan.operationplan__criticality) === 999
    ) {
      return [undefined, ''];
    } else if (thedelay < 0) {
      return ['rgba(0,128,0,0.5)', -thedelay + ' ' + t('days early')];
    } else if (thedelay === 0) {
      return ['rgba(0,128,0,0.5)', t('on time')];
    } else if (thedelay > 0) {
      if (thenumber > 100 || thenumber < 0) {
        return ['rgba(255,0,0,0.5)', thedelay + ' ' + t('days late')];
      } else {
        return [
          'rgba(255,' + Math.round((thenumber / 100) * 255) + ',0,0.5)',
          thedelay + ' ' + t('days late'),
        ];
      }
    }
  }
  return [undefined, ''];
}

function t(s) {
  try {
    if (typeof window !== 'undefined' && typeof window.gettext === 'function')
      return window.gettext(s);
  } catch {
    /* ignore */
  }
  return s;
}

/* ---- per-day visibility (displayEvent / isStart / isEnd) ---- */

function eventStart(opplan) {
  return opplan.startdate || opplan.operationplan__startdate || null;
}

function eventEnd(opplan) {
  return opplan.enddate || opplan.operationplan__enddate || null;
}

export function isStart(opplan, dt) {
  const d = eventStart(opplan);
  if (!d) return false;
  const date = new Date(d);
  if (dt instanceof Date) return sameDay(date, dt);
  return sameDay(date, dt.date);
}

export function isEnd(opplan, dt) {
  let d = eventEnd(opplan);
  if (!d) return false;
  d = new Date(d);
  const s = eventStart(opplan);
  // Subtract 1 microsecond so an end at 00:00:00 is treated as the previous day.
  if (s && d > new Date(s)) d = new Date(d - 1);
  if (dt instanceof Date) return sameDay(d, dt);
  return sameDay(d, dt.date);
}

/** Legacy `displayEvent` for the calendar display mode. */
export function displayEvent(opplan, dt, calendarmode, range = null) {
  const day = dt instanceof Date ? dt : dt.date;
  const s = eventStart(opplan);
  const e = eventEnd(opplan);
  const adjustedEnd = () => {
    if (!e) return null;
    const end = new Date(e);
    return s && end > new Date(s) ? new Date(end - 1) : end;
  };
  switch (calendarmode) {
    case 'start':
      return s ? sameDay(new Date(s), day) : false;
    case 'end': {
      const end = adjustedEnd();
      return end ? sameDay(end, day) : false;
    }
    case 'start_end': {
      const end = adjustedEnd();
      return (s ? sameDay(new Date(s), day) : false) || (end ? sameDay(end, day) : false);
    }
    case 'duration': {
      // only insert the opplan into day cells it actually
      // spans; reproduce that here so it is not repeated on every day.
      const rangeStart = range && range.start ? new Date(range.start) : null;
      const effectiveStart = s ? new Date(s) : rangeStart ? new Date(rangeStart) : null;
      if (!effectiveStart) return false;
      const clampedStart =
        rangeStart && effectiveStart < rangeStart ? new Date(rangeStart) : effectiveStart;
      const end = e ? new Date(e) : new Date(effectiveStart);
      let adjusted = end;
      if (end > effectiveStart) adjusted = new Date(end.getTime() - 1);
      const startDay = startOfDay(clampedStart);
      const endDay = startOfDay(adjusted);
      const dayStart = startOfDay(new Date(day));
      return dayStart.getTime() >= startDay.getTime() && dayStart.getTime() <= endDay.getTime();
    }
    default:
      return true;
  }
}

/** True when an event overlaps the visible range. */
export function overlapsRange(opplan, range) {
  const s = eventStart(opplan) ? new Date(eventStart(opplan)) : null;
  const e = eventEnd(opplan) ? new Date(eventEnd(opplan)) : null;
  const start = range.start;
  const end = range.end;
  if ((e || s) <= start || (s || e) >= end) return false;
  return true;
}

export function sortByStart(a, b) {
  const sa = eventStart(a);
  const sb = eventStart(b);
  return (sa ? new Date(sa).getTime() : 0) - (sb ? new Date(sb).getTime() : 0);
}
