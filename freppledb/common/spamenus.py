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
Server-side serialization of the navigation menu for the Vue SPA shell.

This module is the single source of truth used by the SPA app. It mirrors
MenuNode.render (common/templatetags.py) exactly: an item is visible
(ok) only when all its dependency tables are populated, items on empty
tables are flagged `emptytable`, and groups without a single visible item
are dropped entirely.

Menu visibility depends on which tables have data, so the module also
watches the models referenced by the menu and flags the *database* as
having a potentially stale menu whenever data changes. The SPA shell reads
the monotonic menu version to refresh its navbar across tabs.
"""

import time

from django.core.cache import cache
from django.db import connections, DEFAULT_DB_ALIAS

MENU_CHANGED_PREFIX = "spa_menu_changed_"
MENU_VERSION_PREFIX = "spa_menu_version_"
POPULATED_TABLES_PREFIX = "spa_populated_tables_"

MENU_HEADER = "X-Menu-Changed"
MENU_VERSION_HEADER = "X-Menu-Version"


def menu_changed_key(database):
    """Cache key tracking menu staleness for a database alias."""
    return f"{MENU_CHANGED_PREFIX}{database}"


def menu_version_key(database):
    """Cache key tracking monotonic menu version for a database alias."""
    return f"{MENU_VERSION_PREFIX}{database}"


def populated_tables_key(database):
    """Cache key storing the set of non-empty table names for a database."""
    return f"{POPULATED_TABLES_PREFIX}{database}"


def get_menu_version(database):
    """Return the current menu version integer for `database`."""
    ver = cache.get(menu_version_key(database))
    if ver is None:
        ver = int(time.time() * 1000)
        cache.set(menu_version_key(database), ver, None)
    return ver


def current_menu_version(request):
    """Menu version the client should have, in milliseconds.

    The maximum of the cached invalidation version and the latest
    successfully completed background task. Tasks are stored in the database,
    so engine runs and data imports bump the version in every process —
    the cache alone is per-process (LocMemCache) and ORM signals never fire
    for engine/import writes.
    """
    from django.db.models import Max

    db = getattr(request, "database", DEFAULT_DB_ALIAS)
    version = get_menu_version(db) or 0
    try:
        from freppledb.execute.models import Task

        latest = (
            Task.objects.using(db)
            .filter(status="Done", finished__isnull=False)
            .aggregate(latest=Max("finished"))["latest"]
        )
        if latest is not None:
            version = max(version, int(latest.timestamp() * 1000))
    except Exception:
        pass
    return version


def menu_sync_payload(request):
    """Menu data for the SPA shell to stay in sync without extra calls.

    The client sends its version as X-Menu-Version (see apiFetch). A fresh
    client only gets the version echo; a stale or unknown client gets the
    rebuilt menu, which also refreshes the populated-tables cache — engine
    runs and imports bypass the ORM signals that would invalidate it.
    """
    from freppledb.common.spa_views import get_spa_apps

    db = getattr(request, "database", DEFAULT_DB_ALIAS)
    try:
        client_version = int(request.headers.get("X-Menu-Version") or 0)
    except (TypeError, ValueError):
        client_version = 0
    current = current_menu_version(request)
    if client_version and client_version >= current:
        return {"menu_version": current}
    cache.delete(populated_tables_key(db))
    return {
        "menu_version": current,
        "menu": build_menu_data(request),
        "spa_apps": get_spa_apps(request),
    }


def mark_menu_stale(database):
    """Flag the database as having a potentially stale menu and bump version."""
    cache.set(menu_changed_key(database), True, None)
    cache.set(menu_version_key(database), int(time.time() * 1000), None)
    cache.delete(populated_tables_key(database))


def _populated_tables(request):
    """Names of all tables with at least one row in the scenario database.

    Cached per database and invalidated by mark_menu_stale whenever a
    menu-relevant model is saved or deleted.
    """
    db = getattr(request, "database", DEFAULT_DB_ALIAS)
    cache_key = populated_tables_key(db)
    cached = cache.get(cache_key)
    if cached is not None:
        return cached

    with connections[db].cursor() as cursor:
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
        present = set(i[0] for i in cursor)
    cache.set(cache_key, present, 300)
    return present


def _serialize_menu(groups):
    serialized = []
    for group in groups:
        items = []
        for label, item, can_add, emptytable, ok in group[1]:
            items.append(
                [
                    label,
                    {
                        "url": item.url,
                        "javascript": item.javascript,
                        "separator": item.separator,
                        "window": item.window,
                        "identifier": item.identifier,
                        "prefix": item.prefix,
                        "data_populated": emptytable,
                    },
                    can_add,
                    emptytable,
                    ok,
                ]
            )
        serialized.append([group[0], items, group[2]])
    return serialized


def build_menu_data(request):
    """Serialize the navigation menu for the Vue shell."""
    from freppledb.menu import menu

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
                            j[1],
                            j[2],
                            j[2].can_add(request.user),
                            emptytable,
                            ok,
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


def get_menu_models():
    """All model classes whose row counts gate menu visibility."""
    from freppledb.menu import menu

    models = set()
    for _, __, ___, items in menu._groups:
        for item in items:
            if item.separator:
                continue
            if isinstance(item.model, type):
                models.add(item.model)
            for dep in item.dependencies or ():
                if isinstance(dep, type):
                    models.add(dep)
    return models


def _on_data_changed(sender, instance, using, **kwargs):
    mark_menu_stale(using or DEFAULT_DB_ALIAS)


def connect_menu_signals():
    """Connect post_save/post_delete on every menu-relevant model.

    Safe to call more than once: mark_menu_stale is idempotent.
    """
    from django.db.models.signals import post_delete, post_save

    for model in get_menu_models():
        post_save.connect(_on_data_changed, sender=model, weak=False)
        post_delete.connect(_on_data_changed, sender=model, weak=False)
