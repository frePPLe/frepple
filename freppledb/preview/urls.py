from django.urls import path
from . import views

# Automatically add these URLs when the application is installed
autodiscover = True

app_name = 'preview'

urlpatterns = [
    path('preview/', views.shell_view, name='shell'),
    # AJAX content fragments (fetched by the Vue components, no shell)
    path('preview/fragments/dashboard/', views.content_dashboard, name='content_dashboard'),
    path('preview/fragments/inventory-detail/', views.content_inventory_detail, name='content_inventory_detail'),
    # Fresh menu JSON for the shell's nav refresh (fetched when a fragment
    # response advertises X-Menu-Changed). Must sit before the generic
    # backend-path catch-all below.
    path('preview/fragments/menu-data/', views.menu_data_view, name='menu-data'),
    # Generic fragment for arbitrary backend pages (in-shell navigation)
    path('preview/fragments/<path:backend_path>', views.content_backend_path, name='content_backend_path'),
    # SPA fallback: any other /preview/* path serves the shell, so deep
    # links and page refreshes boot the Vue app and the router takes over.
    # Must stay last - fragment endpoints above take precedence.
    path('preview/<path:subpath>', views.shell_view, name='shell_subpath'),
]
