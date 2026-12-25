# SPDX-FileCopyrightText: 2007-2013 Frepple bv
# SPDX-License-Identifier: MIT

from django.urls import path, re_path

from freppledb import mode

# Automatically add these URLs when the application is installed
autodiscover = True

if mode == "webserver":
    from . import views

    urlpatterns = [
        path("execute/", views.TaskReport.as_view(), name="execute"),
        re_path(
            r"^execute/logfrepple/(.+)/$",
            views.logfile,
            name="execute_view_log",
        ),
        re_path(
            r"^execute/launch/(.+)/$",
            views.LaunchTask,
            name="execute_launch",
        ),
        re_path(
            r"^execute/cancel/(.+)/$",
            views.CancelTask,
            name="execute_cancel",
        ),
        re_path(
            r"^execute/logdownload/(.+)/$",
            views.DownloadLogFile,
            name="execute_download_log",
        ),
        re_path(
            r"^execute/logdelete/(.+)/$",
            views.DeleteLogFile,
            name="execute_delete_log",
        ),
        re_path(r"^execute/api/(.+)/$", views.APITask, name="execute_api"),
        re_path(
            r"^execute/uploadtofolder/(.+)/$",
            views.FileManager.uploadFiletoFolder,
            name="copy_file_to_folder",
        ),
        re_path(
            r"^execute/downloadfromfolder/(.+)/(.+)/$",
            views.FileManager.downloadFilefromFolder,
            name="download_file_from_folder",
        ),
        re_path(
            r"^execute/downloadfromfolder/(.+)/$",
            views.FileManager.downloadFilefromFolder,
            name="download_all_files_from_folder",
        ),
        re_path(
            r"^execute/deletefromfolder/(.+)/(.+)/$",
            views.FileManager.deleteFilefromFolder,
            name="delete_file_from_folder",
        ),
        path(
            "execute/exports/",
            views.exports,
            name="exports",
        ),
        path(
            "execute/scheduletasks/",
            views.scheduletasks,
            name="scheduletasks",
        ),
        path(
            "execute/scenario_add/",
            views.scenario_add,
            name="scenario_add",
        ),
        path(
            "execute/scenario_delete/",
            views.scenario_delete,
            name="scenario_delete",
        ),
        path("spa/api/execute/", views.execute_api, name="spa_execute"),
    ]
