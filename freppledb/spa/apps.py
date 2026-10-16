from django.apps import AppConfig


class SpaConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "freppledb.spa"
    label = "spa"

    def ready(self):
        # Track menu staleness: any save/delete on a menu-relevant model
        # bumps the database menu version so the SPA shell refreshes its
        # navbar across tabs.
        from freppledb.common import spamenus

        try:
            spamenus.connect_menu_signals()
        except Exception as e:  # never break startup on menu wiring
            import logging

            logging.getLogger(__name__).warning(
                "Could not connect SPA menu signals: %s", e
            )
