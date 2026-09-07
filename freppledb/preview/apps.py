from django.apps import AppConfig


class PreviewConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'freppledb.preview'
    label = 'preview'

    def ready(self):
        # Wire menu staleness signals: any save/delete on a menu-relevant
        # model flags its database so fragment responses can advertise a
        # menu refresh to the shell (X-Menu-Changed header).
        from . import signals

        try:
            signals.connect_menu_signals()
        except Exception as e:
            # Never break application startup on a menu wiring failure
            import logging

            logging.getLogger(__name__).warning(
                "Could not connect menu signals: %s", e
            )
