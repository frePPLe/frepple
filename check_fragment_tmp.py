#!/usr/bin/env python3
"""Dump fragment and check exact assertions."""
import django, os, sys
sys.path.insert(0, '/workspaces/frepple-community')
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'freppledb.settings')
django.setup()
from django.test import Client
from django.contrib.auth import get_user_model
c = Client()
User = get_user_model()
user, _ = User.objects.get_or_create(username='previewtester', defaults={'email': 't@example.com', 'password': 'testpass'})
user.set_password('testpass')
user.is_superuser = True
user.save()
c.login(username='previewtester', password='testpass')
frag_html = c.get('/preview/fragments/inventory-detail/').content.decode()
checks = [
    'window.__FRAGMENT_ORIGIN__ = "/data/input/operationplanmaterial/"',
    'url: window.__FRAGMENT_ORIGIN__ + "?format=json",',
    'editurl: window.__FRAGMENT_ORIGIN__ || location.pathname,',
]
for pattern in checks:
    found = pattern in frag_html
    print(f'FOUND: {found} | PATTERN: {pattern}')
    if not found:
        # find first 100 chars of pattern
        idx = frag_html.find(pattern[:30])
        if idx > 0:
            print(f'  Context: ...{frag_html[max(0,idx-20):idx+100]}...')
        else:
            print(f'  Pattern not found at all')
print(f'Fragment size: {len(frag_html)}')
print('--- HEAD (first 1000 chars) ---')
print(frag_html[:1000])
