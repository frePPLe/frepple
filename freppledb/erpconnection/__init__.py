# SPDX-FileCopyrightText: 2017 Frepple bv
# SPDX-License-Identifier: MIT

# Mark this app as an ERP integration module.
# Only one such app can be active on a frePPle instance.
ERP_module = True

# Metadata as a frepple app
frepple_app = {
    "summary": "Generic ERP connector",
    "description": """
        <p>This app provides a skeleton for two-way integration
        with your custom ERP system.</p>
        <p>Clone and customize this app to suit your needs.</p>
        """,
    "documentation_url": "/apps/erpconnection.html",
    "ERP_integration": True,
}
