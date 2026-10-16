from django.urls import path

from . import views

# Automatically add these URLs when the application is installed
autodiscover = True

app_name = "spa"

urlpatterns = [
    # JSON bootstrap consumed by the Vue shell on first load and scenario switch.
    path("spa/api/bootstrap/", views.bootstrap_view, name="bootstrap"),
    # Dashboard layout / persistence for the Vue cockpit.
    path("spa/api/cockpit/", views.cockpit_view, name="cockpit"),
    # Launch-task commands for the Vue execute screen.
    path("spa/api/execute/", views.execute_view, name="execute"),
    # Saved state for the Vue execute-sql screen.
    path("spa/api/executesql/", views.executesql_view, name="executesql"),
    # Installed/installable extension apps for the Vue apps screen.
    path("spa/api/apps/", views.apps_view, name="apps"),
    # Saved SQL report fields for the Vue report-manager editor.
    path("spa/api/reportmanager/", views.reportmanager_view, name="reportmanager"),
    # Messages for the Vue inbox screen.
    path("spa/api/inbox/", views.inbox_view, name="inbox"),
    # SPA entry document (Vue Router takes over client-side).
    path("spa/", views.shell_view, name="shell"),
    # Deep links and page refreshes boot the Vue app.
    path("spa/<path:subpath>", views.shell_view, name="shell_subpath"),
]
