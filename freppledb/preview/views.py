from django.shortcuts import render
from django.http import JsonResponse
from django.db import connections
from django.contrib.auth.decorators import login_required
from freppledb.menu import menu
from .fragments import content_fragment, generic_fragment


def _populated_tables(request):
    """Names of all tables with at least one row in the scenario database.

    Single SQL query, identical to MenuNode.render (common/templatetags.
    py). Determines which menu entries are visible (dependencies) and
    enabled (the item's own model).
    """
    with connections[request.database].cursor() as cursor:
        cursor.execute(
            """
            select tablename from (
              select c.relname as tablename,
                query_to_xml(
                  format('select 1 as cnt from %I.%I limit 1', n.nspname, c.relname),
                  false, true, ''
                  ) as xml_count
              from pg_class c
              inner join pg_namespace n on n.oid = c.relnamespace
              where n.nspname = 'public'
                and c.relkind = 'r' -- only ordinary tables
                and pg_get_userbyid(c.relowner) = current_user
              ) s
            where xml_count is document;
            """
        )
        return set(i[0] for i in cursor)


def build_menu_data(request):
    """Serialize the navigation menu for the Vue shell.

    Faithfully mirrors MenuNode.render (common/templatetags.py): an item
    is visible (ok) only when all its dependency tables are populated,
    items on empty tables are flagged `emptytable`, and groups without a
    single visible item are dropped entirely. This is what hides menu
    entries when their data tables are empty and brings them back as soon
    as data arrives.
    """
    present = _populated_tables(request)

    def generator(items):
        for j in items:
            if callable(j[2].callback):
                # Dynamic items defined by a callback function
                for x in j[2].callback(request):
                    yield x
            else:
                yield j

    o = []
    for i in menu.getMenu(request.LANGUAGE_CODE):
        group = [i[0], [], False]
        empty = True
        kept_back = None
        for j in generator(i[1]):
            if j[2].has_permission(request.user):
                ok = True
                if j[2].dependencies:
                    for dep in j[2].dependencies:
                        if not isinstance(dep, type) and callable(dep):
                            ok = dep(request)
                            if not ok:
                                break
                        elif dep._meta.db_table not in present:
                            ok = False
                            break
                emptytable = not j[2].model or j[2].model._meta.db_table in present
                if j[2].separator:
                    if group[2]:
                        kept_back = (
                            j[1], j[2], j[2].can_add(request.user), emptytable, ok
                        )
                else:
                    if kept_back:
                        group[1].append(kept_back)
                        kept_back = None
                    group[1].append(
                        (j[1], j[2], j[2].can_add(request.user), emptytable, ok)
                    )
                    if not group[2] and ok:
                        group[2] = True
                    empty = False
        if not empty:
            o.append(group)
    return _serialize_menu(o)


def _serialize_menu(groups):
    serialized = []
    for group in groups:
        items = []
        for label, item, can_add, emptytable, ok in group[1]:
            items.append([
                label,
                {
                    'url': item.url,
                    'separator': item.separator,
                    'window': item.window,
                    'identifier': item.identifier,
                    'prefix': item.prefix,
                    'data_populated': emptytable,
                },
                can_add,
                emptytable,
                ok,
            ])
        serialized.append([group[0], items, group[2]])
    return serialized


@login_required
def menu_data_view(request):
    """Fresh menu JSON for the shell's navigation refresh.

    The shell fetches this when a fragment response carries the
    X-Menu-Changed header (set when data changes made the embedded
    __NAV_DATA__ stale).
    """
    return JsonResponse(build_menu_data(request), safe=False)


@login_required
def shell_view(request, subpath=None):
    """Render the Vue shell with embedded menu and user data."""
    menu_data = build_menu_data(request)

    # Get user scenarios
    user_scenarios = []
    if hasattr(request.user, 'scenarios'):
        scenarios = request.user.scenarios.all()
        user_scenarios = []
        for sc in scenarios:
            user_scenarios.append({
                'name': sc.name,
                'tag': sc.tag,  # Use property
                'description': sc.description or sc.name,
                'help_url': sc.help_url,
            })

    # Get breadcrumbs
    breadcrumbs = request.session.get('crumbs', {}).get(request.prefix, [])
    breadcrumbs_data = [{'title': t, 'url': u} for t, u, _ in breadcrumbs]

    # Get user info
    user_avatar_url = ''
    if hasattr(request.user, 'avatar') and request.user.avatar:
        user_avatar_url = request.user.avatar.url

    # Get theme from user model
    theme = request.user.theme or 'earth'

    return render(request, 'preview/shell.html', {
        'menu_json': menu_data,
        'user_scenarios': user_scenarios,
        'current_scenario': {
            'name': request.scenario.name if hasattr(request, 'scenario') else '',
            'description': request.scenario.description if hasattr(request, 'scenario') else '',
            'tag': request.scenario.tag if hasattr(request, 'scenario') else '',
        },
        'user_is_staff': request.user.is_staff,
        'user_messages': 0,
        'user_first_name': request.user.first_name or '',
        'user_username': request.user.username,
        'user_avatar_url': user_avatar_url,
        'breadcrumbs_data': breadcrumbs_data,
        'theme': theme,
        # Scenario prefix ("" or "/<dbname>"): the shell base URL is
        # "<prefix>/preview", so all shell links stay in-scenario.
        'shell_base': f"{getattr(request, 'prefix', '') or ''}/preview",
    })


def content_dashboard(request):
    """Content-only fragment of the real dashboard (cockpit) page."""
    return content_fragment(request, "/")


def content_inventory_detail(request):
    """Content-only fragment of the real inventory detail report."""
    return content_fragment(
        request, "/data/input/operationplanmaterial/", require_grid_urls=True
    )


def content_backend_path(request, backend_path):
    """Content-only fragment of an arbitrary backend page (generic
    in-shell navigation). Anonymous callers get a JSON 401 challenge
    (handled inside generic_fragment), not a redirect."""
    return generic_fragment(request, backend_path)

