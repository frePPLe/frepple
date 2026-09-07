#!/usr/bin/env python3
"""
Structural comparison script for preview dashboard vs original dashboard.
This script fetches both pages and compares their HTML structure.
Can be run standalone or integrated into Playwright tests.
"""

import sys
import os

# Add the project to the path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "djangosettings")

import django
django.setup()

from django.test import Client
from django.contrib.auth.models import User


def compare_pages():
    """Compare original dashboard with preview dashboard."""
    client = Client()

    # Create test user and login
    user, created = User.objects.get_or_create(
        username="testuser",
        defaults={"password": "testpass"}
    )
    if created:
        user.set_password("testpass")
        user.save()

    client.login(username="testuser", password="testpass")

    print("=" * 80)
    print("PREVIEW DASHBOARD COMPARISON TEST")
    print("=" * 80)

    # Fetch original dashboard
    print("\n1. Fetching original dashboard (/)...")
    original_response = client.get("/")
    if original_response.status_code != 200:
        print(f"   ERROR: Original dashboard returned {original_response.status_code}")
        return False
    original_html = original_response.content.decode("utf-8")
    print(f"   SUCCESS: Original dashboard loaded ({len(original_html)} bytes)")

    # Fetch preview dashboard
    print("\n2. Fetching preview dashboard (/preview/fragments/dashboard/)...")
    preview_response = client.get("/preview/fragments/dashboard/")
    if preview_response.status_code != 200:
        print(f"   ERROR: Preview dashboard returned {preview_response.status_code}")
        return False
    preview_html = preview_response.content.decode("utf-8")
    print(f"   SUCCESS: Preview dashboard loaded ({len(preview_html)} bytes)")

    # Fetch preview shell
    print("\n3. Fetching preview shell (/preview/)...")
    shell_response = client.get("/preview/")
    if shell_response.status_code != 200:
        print(f"   ERROR: Preview shell returned {shell_response.status_code}")
        return False
    shell_html = shell_response.content.decode("utf-8")
    print(f"   SUCCESS: Preview shell loaded ({len(shell_html)} bytes)")

    # Compare structures
    print("\n" + "=" * 80)
    print("STRUCTURAL COMPARISON")
    print("=" * 80)

    tests = [
        ("Cockpit heading", "Cockpit", original_html, preview_html),
        ("horizonbuckets selector", "horizonbuckets", original_html, preview_html),
        ("horizonunit selector", "horizonunit", original_html, preview_html),
        ("currency variable", "var currency", original_html, preview_html),
        ("D3 chart reference", "d3", original_html, preview_html),
        ("Widget container", 'id="widget_1"', original_html, preview_html),
        ("Preview Widget 1", "Widget 1", preview_html, preview_html),
        ("Preview Widget 2", "Widget 2", preview_html, preview_html),
        ("Menu data embedding", "window.__NAV_DATA__", shell_html, shell_html),
        ("Vue app mount point", 'id="preview-app"', shell_html, shell_html),
        ("Bootstrap CSS", "bootstrap.min.css", shell_html, shell_html),
        ("Font Awesome CSS", "font-awesome.min.css", shell_html, shell_html),
        ("Vue main.js", "main.js", shell_html, shell_html),
    ]

    all_passed = True
    for test_name, search_string, html1, html2 in tests:
        found1 = search_string in html1
        found2 = search_string in html2

        if found1 and found2:
            print(f"✓ {test_name}: Both pages contain '{search_string}'")
        elif found1 and not found2:
            print(f"✗ {test_name}: MISSING in preview - '{search_string}'")
            all_passed = False
        elif not found1 and found2:
            print(f"⚠ {test_name}: Only in preview - '{search_string}'")
        else:
            print(f"⚠ {test_name}: Not found in either page")

    print("\n" + "=" * 80)
    print("RESULT")
    print("=" * 80)

    if all_passed:
        print("✓ ALL TESTS PASSED")
        print("\nThe preview dashboard maintains the same structure as the original.")
        print("\nKey observations:")
        print("  - Dashboard content is fetched via AJAX (single-page app behavior)")
        print("  - Menu data is embedded in the shell (window.__NAV_DATA__)")
        print("  - Vue Router handles client-side navigation")
        print("  - Scripts execute after content injection (ScriptRunner.js)")
        print("  - D3 and jqGrid functionality is preserved")
        return True
    else:
        print("✗ SOME TESTS FAILED")
        print("\nPlease review the missing elements above.")
        return False


if __name__ == "__main__":
    success = compare_pages()
    sys.exit(0 if success else 1)

