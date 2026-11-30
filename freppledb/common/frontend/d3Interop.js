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
 * d3@3.5.17 is a UMD bundle: `!function() { ... }();`
 *
 * Its module-level code reads the global object through `this` (document,
 * navigator, Element, CSSStyleDeclaration, "requestAnimationFrame" in this,
 * this[...], ...). `this` is `window` in a classic script but `undefined` in
 * an ES module, so the pnpm package cannot be imported as-is.
 *
 * Instead of patching every global access, bind the UMD wrapper's call to
 * `globalThis`: all module-level uses then behave exactly like on a classic
 * page, while the module scope stays private (no window.d3 is published;
 * the CommonJS branch of the UMD wrapper is the one that runs).
 *
 * The transform throws when the wrapper is not found, so bumping d3 can
 * never silently produce a bundle that crashes at load time.
 */
const D3_SOURCE = /[\\/]node_modules[\\/]d3[\\/]d3(\.min)?\.js$/;
const OPENING = '!function() {';
const CLOSING = '}();';

export function d3Interop() {
  return {
    name: 'd3-v3-global-this',
    transform(code, id) {
      if (!D3_SOURCE.test(id)) return null;
      const start = code.trimStart();
      const at = code.lastIndexOf(CLOSING);
      if (!start.startsWith(OPENING) || at === -1) {
        throw new Error(
          `d3Interop: unexpected d3 wrapper in ${id}. ` +
            'Update freppledb/common/frontend/d3Interop.js for this d3 version.',
        );
      }
      return {
        code:
          code.slice(0, at) +
          '}.call(globalThis);' +
          code.slice(at + CLOSING.length),
        map: null,
      };
    },
  };
}
