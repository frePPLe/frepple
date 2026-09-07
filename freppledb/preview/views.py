from django.shortcuts import render
from django.contrib.auth.decorators import login_required
from freppledb.menu import menu
from .fragments import content_fragment, generic_fragment


@login_required
def shell_view(request, subpath=None):
    """Render the Vue shell with embedded menu and user data."""
    # Build menu data
    menu_data = []
    for group in menu.getMenu(request.LANGUAGE_CODE):
        group_items = []
        for item in group[1]:
            menu_item = item[2]  # MenuItem object is at index 2
            if menu_item.has_permission(request.user):
                group_items.append([
                    item[1],  # label (getMenu items are (index, label, MenuItem))
                    {
                        'url': menu_item.url,
                        'separator': menu_item.separator,
                        'window': menu_item.window,
                        'identifier': menu_item.identifier,
                        'prefix': menu_item.prefix,
                        'data_populated': None,
                    },
                    True,  # can_add (simplified)
                    True,  # emptytable (simplified)
                    True,  # ok (simplified)
                ])
        if group_items:
            menu_data.append([group[0], group_items, True])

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

