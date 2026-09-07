#!/usr/bin/env python3
"""Show /preview/ in a headed Chromium window on the host display.

Runs inside the devcontainer with the VS Code-forwarded Wayland socket:
  WAYLAND_DISPLAY=<vscode-wayland-*.sock> XDG_RUNTIME_DIR=/tmp
Chromium uses Ozone/Wayland so the window appears on the host compositor.
Keeps the browser open for SHOW_SECONDS so you can look around.
"""
import os
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "freppledb.settings")
import django  # noqa: E402

django.setup()

from django.contrib.auth import get_user_model  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

BASE = os.environ.get("PREVIEW_BASE_URL", "http://127.0.0.1:8000")
SHOW_SECONDS = int(os.environ.get("SHOW_SECONDS", "180"))


def ensure_user():
    User = get_user_model()
    user, _ = User.objects.get_or_create(
        username="testuser", defaults={"email": "test@example.com"}
    )
    user.set_password("testpass")
    user.is_staff = True
    user.save()


def main():
    ensure_user()
    print(f"WAYLAND_DISPLAY={os.environ.get('WAYLAND_DISPLAY')}", flush=True)
    with sync_playwright() as p:
        browser = p.chromium.launch(
            headless=False,
            args=[
                "--no-sandbox",
                "--disable-dev-shm-usage",
                "--ozone-platform=wayland",
            ],
        )
        page = browser.new_page(viewport={"width": 1400, "height": 900})
        page.goto(f"{BASE}/data/login/?next=/preview/", timeout=30000)
        page.wait_for_timeout(1000)
        if page.query_selector('input[name="username"]'):
            page.fill('input[name="username"]', "testuser")
            page.fill('input[name="password"]', "testpass")
            page.click('input[type="submit"], button[type="submit"]')
            page.wait_for_load_state("networkidle", timeout=30000)
        page.goto(f"{BASE}/preview/", timeout=30000)
        page.wait_for_selector("#nav-menu-header", timeout=20000)
        page.wait_for_timeout(3000)
        print(f"OPENED {page.url} - window stays up for {SHOW_SECONDS}s", flush=True)
        print(f"Title: {page.title()}", flush=True)
        time.sleep(SHOW_SECONDS)
        browser.close()
        print("done", flush=True)


if __name__ == "__main__":
    main()
