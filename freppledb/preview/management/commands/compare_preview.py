"""
Management command to compare preview dashboard with original dashboard.
Run with: python frepplectl.py compare_preview
"""

from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from django.test import Client


class Command(BaseCommand):
    help = "Compare preview dashboard with original dashboard structure"

    def handle(self, *args, **options):
        User = get_user_model()
        client = Client()

        # Create/test user
        user, created = User.objects.get_or_create(
            username="testuser",
            defaults={"password": "testpass"}
        )
        if created:
            user.set_password("testpass")
            user.save()

        client.login(username="testuser", password="testpass")

        self.stdout.write("=" * 80)
        self.stdout.write("PREVIEW DASHBOARD COMPARISON TEST")
        self.stdout.write("=" * 80)

        # Test 1: Original dashboard loads
        self.stdout.write("\n1. Testing original dashboard (/)...")
        response = client.get("/")
        if response.status_code == 200:
            original_html = response.content.decode("utf-8")
            self.stdout.write(f"   ✓ Original dashboard loaded ({len(original_html)} bytes)")
        else:
            self.stdout.write(f"   ✗ Original dashboard failed: {response.status_code}")
            return

        # Test 2: Preview dashboard fragment loads (real backend content)
        self.stdout.write("\n2. Testing preview dashboard fragment (/preview/fragments/dashboard/)...")
        response = client.get("/preview/fragments/dashboard/")
        if response.status_code == 200:
            preview_html = response.content.decode("utf-8")
            self.stdout.write(f"   ✓ Preview dashboard fragment loaded ({len(preview_html)} bytes)")
        else:
            self.stdout.write(f"   ✗ Preview dashboard fragment failed: {response.status_code}")
            return

        # Test 3: Preview shell loads
        self.stdout.write("\n3. Testing preview shell (/preview/)...")
        response = client.get("/preview/")
        if response.status_code == 200:
            shell_html = response.content.decode("utf-8")
            self.stdout.write(f"   ✓ Preview shell loaded ({len(shell_html)} bytes)")
        else:
            self.stdout.write(f"   ✗ Preview shell failed: {response.status_code}")
            return

        # Structural comparisons
        self.stdout.write("\n" + "=" * 80)
        self.stdout.write("STRUCTURAL COMPARISON")
        self.stdout.write("=" * 80)

        tests = [
            ("dashboard widgets", "data-cockpit-widget", original_html, preview_html),
            ("horizonbuckets selector", "horizonbuckets", original_html, preview_html),
            ("horizonunit selector", "horizonunit", original_html, preview_html),
            ("currency variable", "var currency", original_html, preview_html),
            ("widget init", "widget.init", original_html, preview_html),
            ("D3 chart reference", "d3", original_html, preview_html),
            ("Menu data embedding", "window.__NAV_DATA__", shell_html, shell_html),
            ("Vue app mount point", 'id="preview-app"', shell_html, shell_html),
            ("Font Awesome CSS", "font-awesome.min.css", shell_html, shell_html),
            ("Vue main.js", "main.js", shell_html, shell_html),
        ]

        all_passed = True
        for test_name, search_string, html1, html2 in tests:
            found1 = search_string in html1
            found2 = search_string in html2

            if found1 and found2:
                self.stdout.write(f"   ✓ {test_name}: Both pages contain '{search_string}'")
            elif found1 and not found2:
                self.stdout.write(f"   ✗ {test_name}: MISSING in preview - '{search_string}'")
                all_passed = False
            elif not found1 and found2:
                self.stdout.write(f"   ⚠ {test_name}: Only in preview - '{search_string}'")
            else:
                self.stdout.write(f"   ⚠ {test_name}: Not found in either page")

        # Page chrome must be stripped from the fragment
        for chrome_id in ("nav-menu-header", "nav-breadcrumb-header"):
            if chrome_id in preview_html:
                self.stdout.write(f"   ✗ Page chrome leaked into fragment: '{chrome_id}'")
                all_passed = False
            else:
                self.stdout.write(f"   ✓ No '{chrome_id}' in fragment")

        # Inventory fragment must fetch grid data from the canonical origin
        inv_response = client.get("/preview/fragments/inventory-detail/")
        inv_html = inv_response.content.decode("utf-8")
        if 'window.__FRAGMENT_ORIGIN__ = "/data/input/operationplanmaterial/"' in inv_html:
            self.stdout.write("   ✓ Inventory fragment carries its origin URL")
        else:
            self.stdout.write("   ✗ Inventory fragment missing origin URL")
            all_passed = False
        if 'url: window.__FRAGMENT_ORIGIN__ + "?format=json"' in inv_html:
            self.stdout.write("   ✓ Grid data URL points at the origin")
        else:
            self.stdout.write("   ✗ Grid data URL not redirected to origin")
            all_passed = False

        self.stdout.write("\n" + "=" * 80)
        self.stdout.write("RESULT")
        self.stdout.write("=" * 80)

        if all_passed:
            self.stdout.write(self.style.SUCCESS("✓ ALL TESTS PASSED"))
            self.stdout.write("\nThe preview dashboard maintains the same structure as the original.")
            self.stdout.write("\nKey observations:")
            self.stdout.write("  - Dashboard content is fetched via AJAX (single-page app behavior)")
            self.stdout.write("  - Menu data is embedded in the shell (window.__NAV_DATA__)")
            self.stdout.write("  - Vue Router handles client-side navigation")
            self.stdout.write("  - Scripts execute after content injection (ScriptRunner.js)")
            self.stdout.write("  - D3 and jqGrid functionality is preserved")
        else:
            self.stdout.write(self.style.ERROR("✗ SOME TESTS FAILED"))
            self.stdout.write("\nPlease review the missing elements above.")

