# SPDX-FileCopyrightText: 2026 frePPLe bv
# SPDX-License-Identifier: MIT

import os
import sys

# Assure frePPLe is found in the Python path.
sys.path.append(os.path.join(os.path.dirname(__file__), ".."))
os.environ["LC_ALL"] = "en_US.UTF-8"
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "freppledb.settings")

from django.core.asgi import get_asgi_application

application = get_asgi_application()

# If running via Django's development server, also spin up the background scheduler
if "runserver" in sys.argv:
    import freppledb
    import subprocess
    from pathlib import Path

    bg_script = Path(freppledb.__file__).parent / "scheduler.py"
    venv = os.environ.get("VIRTUAL_ENV")
    python = os.path.join(venv, "bin", "python3") if venv else sys.executable
    worker = subprocess.Popen([python, str(bg_script)])
