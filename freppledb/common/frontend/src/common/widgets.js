/*
 * SPDX-FileCopyrightText: 2026 Frepple bv
 * SPDX-License-Identifier: MIT
 */

/*
 * Request/reply bridge to standalone Vue widget bundles.
 *
 * Some apps ship their screen as an independently built Vue bundle (the
 * operationplan board, the forecast editor) that the SPA shell mounts
 * inside a report view. The shell cannot call into the bundle directly
 * (an ES module executes once per URL and keeps its instance private),
 * so both sides talk through CustomEvents: the shell dispatches a
 * request event carrying a requestId and awaits the matching reply
 * event. A timeout rejects the promise, so a missing or crashed widget
 * surfaces as an error instead of hanging the screen.
 */
export function callWidget(type, replyType, payload = {}, timeout = 8000) {
  return new Promise((resolve, reject) => {
    const requestId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let timer = null;

    function onReply(e) {
      const d = e && e.detail ? e.detail : {};
      if (d.requestId !== requestId) return;
      if (timer) clearTimeout(timer);
      document.removeEventListener(replyType, onReply);
      if (d.ok) resolve(d);
      else reject(new Error(d.error || `widget ${type} failed`));
    }
    document.addEventListener(replyType, onReply);
    timer = setTimeout(() => {
      document.removeEventListener(replyType, onReply);
      reject(new Error(`widget ${type} timed out`));
    }, timeout);
    document.dispatchEvent(
      new CustomEvent(type, { detail: { ...payload, requestId } }),
    );
  });
}
