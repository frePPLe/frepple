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
