#
# Copyright (C) 2026 by frePPLe bv
#
# Permission is hereby granted, free of charge, to any person obtaining
# a copy of this software and associated documentation files (the
# "Software"), to deal in the Software without restriction, including
# without limitation the rights to use, copy, modify, merge, publish,
# distribute, sublicense, and/or sell copies of the Software, and to
# permit persons to whom the Software is furnished to do so, subject to
# the following conditions:
#
# The above copyright notice and this permission notice shall be
# included in all copies or substantial portions of the Software.
#
# THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
# EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
# MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
# NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
# LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
# OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
# WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
#
"""The SPA consumes d3 as a plain module, never as a page global.

d3 is imported once (freppledb/common/frontend/src/d3/client.js) and passed
down to the renderers, which draw imperatively behind the Vue lifecycle
(useD3Chart / D3Chart / d3/lifecycle.js). These tests pin that contract:

- only the d3 module names the ``d3`` package (plus the two standalone
  widget bundles, which are not part of the SPA),
- no frontend file publishes or reads a ``window.d3``/``globalThis.d3``
  global,
- the provide/inject seam is gone,
- renderers expose the lifecycle methods only, without the legacy aliases.
"""

import re
from pathlib import Path

from django.test import SimpleTestCase

ROOT = Path(__file__).resolve().parents[3]

FRONTENDS = sorted(
    {path for path in ROOT.glob("freppledb/*/frontend/src/**/*") if path.is_file()}
)

# The only modules allowed to name the d3 package. The classic widget pages
# have their own bundles and their own d3 instance: they are not SPA screens.
D3_IMPORTERS = {
    "freppledb/common/frontend/src/d3/client.js",
    "freppledb/forecast/frontend/src/components/ForecastGraph.vue",
    "freppledb/input/frontend/src/components/InventoryGraphCard.vue",
}

D3_IMPORT = re.compile(r"""^\s*import\s+[^\n]*from\s+['"]d3['"]""", re.MULTILINE)

LEGACY_ALIASES = re.compile(r"\b(drawGraphs|afterLoad)\b")


def sources():
    for path in FRONTENDS:
        if path.suffix.lower() not in (".js", ".vue", ".mjs", ".ts"):
            continue
        yield path.relative_to(ROOT).as_posix(), path.read_text(errors="replace")


class D3ContractTest(SimpleTestCase):
    """d3 stays a module dependency of the Vue layer."""

    def test_only_the_d3_module_names_the_package(self):
        importers = {name for name, text in sources() if D3_IMPORT.search(text)}
        self.assertEqual(importers, D3_IMPORTERS)

    def test_no_d3_page_global(self):
        for name, text in sources():
            self.assertNotIn("window.d3", text, name)
            self.assertNotIn("globalThis.d3", text, name)

    def test_provide_inject_seam_is_gone(self):
        for name, text in sources():
            for symbol in ("useD3", "provideD3", "D3Key"):
                self.assertIsNone(
                    re.search(r"\b%s\b" % symbol, text),
                    "%s still references %s" % (name, symbol),
                )

    def test_no_legacy_renderer_aliases(self):
        # The renderer contract is mount/update/destroy (d3/lifecycle.js).
        for name, text in sources():
            if "/charts/" not in name:
                continue
            self.assertIsNone(
                LEGACY_ALIASES.search(text),
                "%s still uses a legacy renderer alias" % name,
            )
