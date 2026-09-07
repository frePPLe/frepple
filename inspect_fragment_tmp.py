#!/usr/bin/env python3
"""Inspect fragment for exact editurl string."""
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

# Find all editurl occurrences
import re
matches = list(re.finditer(r'editurl:\s*[^\n]+', frag_html))
print(f"Found {len(matches)} editurl occurrences:")
for i, m in enumerate(matches):
    print(f"  {i}: {repr(m.group(0))}")

# Check exact test patterns
patterns = [
    'window.__FRAGMENT_ORIGIN__ = "/data/input/operationplanmaterial/"',
    'url: window.__FRAGMENT_ORIGIN__ + "?format=json",',
    'editurl: window.__FRAGMENT_ORIGIN__ || location.pathname,',
]
print("\nTest patterns:")
for p in patterns:
    found = p in frag_html
    print(f"  {found}: {repr(p)}")
    if not found:
        # Find similar
        idx = frag_html.find(p[:30])
        if idx > 0:
            print(f"    Near: {repr(frag_html[max(0,idx-10):idx+60])}")
