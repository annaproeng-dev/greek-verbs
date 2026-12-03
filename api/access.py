"""Transactional free practice allowances, separate from resettable learning progress."""
import hashlib
import json
import os
import re
from datetime import datetime
from zoneinfo import ZoneInfo
from api.learning import learning_request
from api.subscriptions import subscription_payload

FORMATS = ('cards', 'quiz', 'match', 'tense', 'conj', 'change', 'situation', 'fill', 'phrases')
# One knob for subsequent product experiments; never accept limits from the browser.
DAILY_LIMIT = 10
INTRO_LIMIT = 3
DAY_ZONE = 'Europe/Nicosia'


def access_request(request, execute, payload, now):
    operation = payload.get('operation', 'status')
    if operation not in ('status', 'use'):
        return 400, {'error': 'invalid_request'}, None
    if operation == 'use' and (payload.get('format') not in FORMATS or not isinstance(payload.get('task'), str) or not re.fullmatch(r'[a-zA-Z0-9:_-]{1,160}', payload['task'])):
        return 400, {'error': 'invalid_request'}, None
    status, identity, cookie = learning_request(request, execute, {'operation': 'load'}, now)
    if status != 200:
        return status, identity, cookie
    public_owner = identity['owner']
    if public_owner == 'guest':
        # learning_request established the same HttpOnly guest identity.
        from http.cookies import SimpleCookie
        cookies = SimpleCookie()
        cookies.load(cookie or request.headers.get('Cookie', ''))
        owner = 'guest:' + hashlib.sha256(cookies['greek_learning_guest'].value.encode()).hexdigest()
    else:
        owner = public_owner
    if payload.get('owner', public_owner) != public_owner:
        return 409, {'error': 'account_changed'}, cookie
    # Practice has no introductory or daily quotas. Preserve the learning identity.
    access = {'owner': public_owner, 'unlimited': True, 'introRemaining': {},
              'dailyLimit': None, 'dailyRemaining': None, 'timezone': DAY_ZONE}
    return 200, {'access': access, 'error': None}, cookie
