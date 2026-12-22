# SPDX-FileCopyrightText: 2014 frePPLe bv
# SPDX-License-Identifier: MIT

from django.http import HttpResponse
from django.utils.translation import gettext_lazy as _

from freppledb.common.dashboard import Dashboard, Widget


@Dashboard.register
class ExecuteWidget(Widget):
    name = "execute"
    title = _("Create a plan")
    permissions = (("auth.generate_plan", "Can generate plans"),)
    tooltip = _("Generate a constrained plan")
    asynchronous = True
    repeat = True
    size = "md"
    url = "/execute/#runplan"

    javascript_before_repeat = """
        var tmp = [];
        $("div.card[data-cockpit-widget='execute'] div.card-body").find("input:checkbox, input:radio").each( function(i) {
          tmp.push($(this).is(":checked"));
        });
        """

    javascript_after_repeat = """
        $("div.card[data-cockpit-widget='execute'] div.card-body").find("input:checkbox, input:radio").each( function(i) {
          $(this).prop("checked", tmp[i]);
        });
        """

    @staticmethod
    def render(request):
        from freppledb.execute.management.commands.runplan import Command

        return HttpResponse(Command.getHTML(request, widget=True))


@Dashboard.register
class ExecuteTaskGroupWidget(Widget):
    name = "executegroup"
    title = _("Group tasks")
    permissions = (("auth.generate_plan", "Can generate plans"),)
    tooltip = _("Run a sequence of tasks.")
    asynchronous = True
    repeat = True
    size = "md"
    url = "/execute/#scheduletasks"

    @staticmethod
    def render(request):
        from freppledb.execute.management.commands.scheduletasks import Command

        return HttpResponse(Command.getHTML(request, widget=True))
