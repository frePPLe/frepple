# SPDX-FileCopyrightText: 2007-2016 Frepple bv
# SPDX-License-Identifier: MIT

# Mark this app as an ERP integration module.
# Only one such app can be active on a frePPle instance.
ERP_module = True

# Metadata as a frepple app
frepple_app = {
    "summary": "Odoo integration",
    "description": """
        <p>This app enables two-way integration with the Odoo, a popular
        open source ERP and business management suite.</p>
        """,
    "documentation_url": "/apps/odoo.html",
    "ERP_integration": True,
}
