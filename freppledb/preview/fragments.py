"""
Build content-only fragments from the real backend-rendered pages.

Each fragment view performs an internal sub-request to the original URL
(same session -> same user, permissions and scenario) and strips the
page chrome (navbar + breadcrumbs), returning everything else:
page content plus the scripts and styles that content needs.

Because the fragment executes inside the Vue shell at a different URL,
location-dependent code is redirected to the page's canonical origin:
  - grid data/edit URLs (base_site_grid.html builds them from location.*)
  - `location.href = ...` navigations become window.__previewNav(...)
  - onclick="location.href='...'" (admin add buttons) becomes window.open
All rewrites are anchored and fail loudly when the upstream template
drifts, instead of silently serving a broken page.
"""

import re
from functools import wraps

from django.core.cache import cache
from django.db import DEFAULT_DB_ALIAS
from django.http import HttpResponse, JsonResponse
from django.test import Client
from django.urls import resolve, Resolver404
from lxml import html as lxml_html

from .signals import menu_changed_key

# Response header advertising a stale menu to the shell (see signals.py).
MENU_HEADER = "X-Menu-Changed"

# Script/style sources already loaded by the Vue shell (shell.html loads
# these globally, and the theme CSS is lazy-loaded per user theme).
# Matching fragments must not re-emit them. Entries match basenames, so
# page-specific bundles like frepple-common.min.js (AngularJS app code)
# must NOT be shadowed: only the exact global frepple.js builds match.
# Production app entries (*/main.js) mount their own Vue root on the
# fragment's inner #app container (shell root is #preview-app), so they
# are safe to ship: page Vue logic needs its bundle.
SHELL_LIBS = (
    "jquery-3.6.0",
    "jquery-ui",
    "grid.locale",
    "jquery.jqgrid",
    "moment-with-locales",
    "typeahead.bundle",
    "js/frepple.min.js",
    "js/frepple.js",
    "Sortable",
    "d3.min",
    "bootstrap",
    "jsi18n",
)

NAV_IDS = ("nav-menu-header", "nav-breadcrumb-header")

# Global set by each fragment before its scripts run: the canonical
# backend URL the fragment was rendered from.
ORIGIN_VAR = "window.__FRAGMENT_ORIGIN__"
META_ATTR = "data-fragment-meta"

# base_site_grid.html builds the grid data URL from location.href.
# Whitespace-tolerant; keep in sync with that template.
GRID_URL_RE = re.compile(
    r"url:\s*\(location\.href\b.*?\"\?format=json\"\)\s*,",
    re.DOTALL,
)
GRID_URL_REPLACEMENT = 'url: window.__FRAGMENT_ORIGIN__ + "?format=json",'

# base_site_grid.html posts cell edits to location.pathname.
EDITURL_RE = re.compile(r"editurl:\s*location\.pathname\s*,")
EDITURL_REPLACEMENT = "editurl: window.__FRAGMENT_ORIGIN__ || location.pathname,"

# Navigations inside fragment scripts go through the shell router.
# Matches the whole assignment (including the right-hand side) so the
# replacement stays syntactically valid. Skips ==, === and .replace reads.
HREF_ASSIGN_RE = re.compile(
    r"(?:window\.)?location\.href\s*=(?![=])\s*([^;]+);"
)
HREF_ASSIGN_REPLACEMENT = r"window.__previewNav(\1);"

# onclick="location.href='...'" (admin add buttons): whole-attribute match.
ONCLICK_NAV_RE = re.compile(r"^location\.href='([^']+)'$")


class FragmentError(Exception):
    """Raised when the fetched page does not have the expected shape."""


def rewrite_script_text(text, origin):
    """Redirect location-dependent code in a fragment script to the origin."""
    text = GRID_URL_RE.sub(GRID_URL_REPLACEMENT, text)
    text = EDITURL_RE.sub(EDITURL_REPLACEMENT, text)
    text = HREF_ASSIGN_RE.sub(HREF_ASSIGN_REPLACEMENT, text)
    return text


def _is_shell_lib(src):
    return any(lib in src for lib in SHELL_LIBS)


def fetch_original(request, path):
    """
    Internal sub-request to the original page URL, authenticated as the
    current user. Query string is forwarded so filter state is preserved.
    Returns the Django test response.
    """
    client = Client(HTTP_HOST=request.get_host())
    if request.COOKIES:
        client.cookies.load(request.COOKIES)
    # Page templates consume flash messages; snapshot them so the fragment
    # fetch does not swallow messages meant for the user's next full page.
    saved_messages = request.session.get("_messages")
    try:
        url = path
        query = request.GET.urlencode()
        if query:
            url = f"{path}?{query}" if "?" not in path else f"{path}&{query}"
        response = client.get(url)
        # Follow same-app redirects (e.g. APPEND_SLASH), but never into login.
        for _ in range(3):
            if response.status_code not in (301, 302, 303):
                break
            location = response.get("Location", "")
            if not location or "login" in location:
                break
            response = client.get(location)
    finally:
        if saved_messages is not None:
            request.session["_messages"] = saved_messages
    return response


def strip_chrome(page_html, origin_path, require_grid_urls=False):
    """
    Remove navbar + breadcrumbs from a full backend-rendered page and
    redirect location-dependent code to origin_path.

    Returns the fragment HTML: meta script, kept <link> tags, kept <head>
    scripts (in order), then all non-nav <body> content with body scripts
    in place. This preserves the original global execution order
    (head scripts before body scripts).
    """
    doc = lxml_html.fromstring(page_html)

    for nav_id in NAV_IDS:
        for el in doc.xpath(f'//*[@id="{nav_id}"]'):
            el.drop_tree()

    kept_links = []
    for link in doc.xpath("//head/link"):
        href = link.get("href") or ""
        rel = (link.get("rel") or "").lower()
        if "stylesheet" in rel and "bootstrap" in href:
            continue  # theme CSS is lazy-loaded by the shell
        kept_links.append(lxml_html.tostring(link, encoding="unicode"))

    # Inline <style> blocks in <head> (page-specific CSS such as the
    # forecast table styling): keep them in place, like the links above.
    kept_styles = [
        lxml_html.tostring(style, encoding="unicode")
        for style in doc.xpath("//head/style")
    ]

    # Rewrite inline scripts BEFORE snapshotting head scripts below:
    # kept_head_scripts serializes the (already rewritten) elements.
    grid_urls_found = 0
    for script in doc.xpath("//script[not(@src)]"):
        if script.text:
            new_text, n = GRID_URL_RE.subn(GRID_URL_REPLACEMENT, script.text)
            grid_urls_found += n
            new_text = EDITURL_RE.sub(EDITURL_REPLACEMENT, new_text)
            new_text = HREF_ASSIGN_RE.sub(HREF_ASSIGN_REPLACEMENT, new_text)
            script.text = new_text
    if require_grid_urls and not grid_urls_found:
        raise FragmentError(
            "Grid data URL pattern not found - base_site_grid.html may have changed"
        )

    kept_head_scripts = []
    for script in doc.xpath("//head/script"):
        src = script.get("src") or ""
        if src and _is_shell_lib(src):
            continue
        kept_head_scripts.append(lxml_html.tostring(script, encoding="unicode"))

    # Admin add buttons navigate away: open in a new tab, shell stays intact.
    for el in doc.xpath("//*[@onclick]"):
        match = ONCLICK_NAV_RE.match((el.get("onclick") or "").strip())
        if match:
            el.set("onclick", f"window.open('{match.group(1)}','_blank')")

    bodies = doc.xpath("//body")
    if bodies:
        # Everything in <body> except the navbar + breadcrumbs: page
        # content, report modal dialogs and footer scripts, in order.
        content = "".join(
            lxml_html.tostring(child, encoding="unicode")
            for child in bodies[0].iterchildren()
            if child.get("id") not in NAV_IDS
        )
    else:
        content = page_html

    origin_escaped = origin_path.replace("\\", "\\\\").replace('"', '\\"').replace("<", "\\\\/")
    meta = (
        f'<script {META_ATTR}>window.__FRAGMENT_ORIGIN__ = "{origin_escaped}";</script>'
    )
    return meta + "".join(kept_links + kept_styles + kept_head_scripts) + content


def _anonymous_challenge(request):
    """Fragments are XHR-only: anonymous callers get JSON (the shell
    redirects the whole window to login), never a login page as content."""
    if request.user.is_authenticated:
        return None
    return JsonResponse(
        {"login": f"/data/login/?next={request.path}"}, status=401
    )


def _login_redirected(response):
    location = response.get("Location", "")
    return response.status_code in (301, 302, 303) and "login" in location


def menu_changed_header(view):
    """Advertise a menu change to the shell on every fragment response.

    Reads (and clears) the per-database staleness flag set by the menu
    signals. The flag lookup is an O(1) cache read - the expensive menu
    recompute only happens client-side, after the shell sees the header.
    """
    @wraps(view)
    def wrapper(request, *args, **kwargs):
        response = view(request, *args, **kwargs)
        db = getattr(request, "database", DEFAULT_DB_ALIAS)
        if cache.get(menu_changed_key(db)):
            cache.delete(menu_changed_key(db))
            response[MENU_HEADER] = "1"
        return response

    return wrapper


@menu_changed_header
def content_fragment(request, path, require_grid_urls=False):
    """Sub-request the original page and return its content-only fragment."""
    challenge = _anonymous_challenge(request)
    if challenge is not None:
        return challenge
    # Re-inject the scenario path prefix ("" or "/<dbname>") so the
    # sub-request and the rewritten __FRAGMENT_ORIGIN__ target the same
    # scenario as the current request (generic_fragment does this too).
    prefix = getattr(request, "prefix", "") or ""
    full_path = f"{prefix}{path}"
    response = fetch_original(request, full_path)
    if _login_redirected(response):
        return JsonResponse({"login": response.get("Location")}, status=401)
    content_type = response.get("Content-Type", "")
    if response.status_code != 200 or "text/html" not in content_type:
        return HttpResponse(
            response.content,
            status=response.status_code,
            content_type=content_type or "text/html",
        )
    page_html = response.content.decode(response.charset or "utf-8")
    return HttpResponse(strip_chrome(page_html, full_path, require_grid_urls))


@menu_changed_header
def generic_fragment(request, backend_path):
    """
    Fragment for an arbitrary backend path (generic in-shell navigation).

    Returns 200 + fragment HTML, or JSON status codes the shell handles:
    401 (session expired -> whole-window login redirect),
    404 (unknown path), 409 (non-HTML target -> native navigation).
    """
    if request.method != "GET":
        return JsonResponse({"error": "GET only"}, status=405)
    if backend_path.startswith("preview/"):
        # Never fragment the shell itself (infinite regress).
        return JsonResponse({"error": "not found"}, status=404)
    try:
        resolve("/" + backend_path)
    except Resolver404:
        return JsonResponse({"error": "not found"}, status=404)

    prefix = getattr(request, "prefix", "") or ""
    origin = f"{prefix}/{backend_path}"
    response = fetch_original(request, origin)
    if _login_redirected(response):
        return JsonResponse({"login": response.get("Location")}, status=401)
    content_type = response.get("Content-Type", "")
    if response.status_code != 200:
        return JsonResponse({"error": f"backend returned {response.status_code}"}, status=502)
    if "text/html" not in content_type:
        return JsonResponse({"url": origin}, status=409)
    page_html = response.content.decode(response.charset or "utf-8")
    return HttpResponse(strip_chrome(page_html, origin))


def normalize_text(fragment):
    """Whitespace-normalized visible text of a fragment (for parity tests)."""
    doc = lxml_html.fromstring(f"<div>{fragment}</div>")
    for script in doc.xpath("//script|//style"):
        script.drop_tree()
    return re.sub(r"\s+", " ", doc.text_content()).strip()
