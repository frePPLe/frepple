#
# Copyright (C) 2026 by frePPLe bv
#
# Permission is hereby granted, free of charge, to any person obtaining
# a copy of this software and associated documentation files (the
# "Software"), to deal in the Software without restriction, including
# without limitation the rights to use, copy, modify, merge, publish,
# distribute, sublicense, and/or sell copies of the Software, and to
# permit persons to whom the Software is furnished to do so, subject to
# the following conditions:
#
# The above copyright notice and this permission notice shall be
# included in all copies or substantial portions of the Software.
#
# THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
# EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
# MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
# NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
# LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
# OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
# WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
#

"""
Menu staleness signals.

The Vue shell renders its navbar from menu data embedded at page load
(`window.__NAV_DATA__`). Menu visibility depends on which tables have
data (see MenuNode.render in common/templatetags.py): an item whose
dependency tables are empty is hidden, and items on empty tables are
flagged `emptytable`.

Those signals watch the models referenced by the menu (the items' own
`model` and their `dependencies`) and flag the *database* as having a
potentially stale menu. Fragment responses then advertise the change to
the shell with an `X-Menu-Changed` header, and the shell re-fetches the
menu. See preview/fragments.py and preview/views.py (menu_data_view).

The flag is stored per database in the Django cache, so a data change
made by one user invalidates the menu for all users of that database.
The default LocMemCache is per-process; a shared backend (Redis,
memcached) extends the refresh to every process.
"""

from django.core.cache import cache

MENU_CHANGED_PREFIX = "preview_menu_changed_"


def menu_changed_key(database):
    """Cache key tracking menu staleness for a database alias."""
    return f"{MENU_CHANGED_PREFIX}{database}"


def mark_menu_stale(database):
    """Flag the database as having a potentially stale menu."""
    cache.set(menu_changed_key(database), True)


def _on_data_changed(sender, instance, using, **kwargs):
    mark_menu_stale(using)


def get_menu_models():
    """All model classes whose row counts gates menu visibility.

    Collected from the live menu singleton (each item's own `model` and
    the model-class entries of its `dependencies`), so this stays in
    sync with the app menu definitions automatically.
    """
    from freppledb.menu import menu

    models = set()
    for _, __, ___, items in menu._groups:
        for item in items:
            if item.separator:
                continue
            if isinstance(item.model, type):
                models.add(item.model)
            for dep in item.dependencies or ():
                # Callables are dynamic dependencies - only model classes
                # have a db_table whose emptiness can toggle menu items.
                if isinstance(dep, type):
                    models.add(dep)
    return models


def connect_menu_signals():
    """Connect post_save/post_delete on every menu-relevant model.

    Called from the app config ready() hook. Model classes are imported
    by then (app registry is populated), and the freppledb.menu module
    has registered all menu items.
    """
    from django.db.models.signals import post_delete, post_save

    for model in get_menu_models():
        post_save.connect(_on_data_changed, sender=model)
        post_delete.connect(_on_data_changed, sender=model)