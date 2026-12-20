# SPDX-FileCopyrightText: 2019 frePPLe bv
# SPDX-License-Identifier: MIT

import os
from pathlib import Path

from django.apps import AppConfig
from django.conf import settings
from django.contrib.auth.signals import user_logged_in
from django.core.exceptions import ImproperlyConfigured
from django.utils.autoreload import autoreload_started


def watchDjangoSettings(sender, **kwargs):
    for f in ["djangosettings.py", "localsettings.py", "asgi_webserver.py"]:
        sender.extra_files.add(Path(os.path.join(settings.FREPPLE_CONFIGDIR, f)))


class CommonConfig(AppConfig):
    name = "freppledb.common"
    verbose_name = "common"

    def ready(self):
        autoreload_started.connect(watchDjangoSettings)

        # Validate all required modules are activated
        missing = []
        required_apps = [
            "django.contrib.auth",
            "django.contrib.contenttypes",
            "django.contrib.messages",
            "django.contrib.staticfiles",
            "freppledb.boot",
            "freppledb.input",
            "freppledb.output",
            "freppledb.execute",
            "freppledb.common",
            "freppledb.archive",
            "django_filters",
            "rest_framework",
            "django.contrib.admin",
        ]
        for app in required_apps:
            if app not in settings.INSTALLED_APPS:
                missing.append(app)
        if missing:
            raise ImproperlyConfigured(
                "Missing required apps in INSTALLED_APPS: %s" % ", ".join(missing)
            )

        user_logged_in.disconnect(dispatch_uid="update_last_login")

        # Menu staleness: any save/delete on a menu-relevant model bumps the
        # database menu version so the SPA shell refreshes its navbar across
        # tabs.
        from freppledb.common import spamenus

        try:
            spamenus.connect_menu_signals()
        except Exception as e:  # never break startup on menu wiring
            import logging

            logging.getLogger(__name__).warning(
                "Could not connect SPA menu signals: %s", e
            )
