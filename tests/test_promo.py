import hashlib
import http.client
import json
import os
import tempfile
import threading
import time
import unittest
from http.server import ThreadingHTTPServer
from pathlib import Path
from unittest.mock import patch

from api.auth import database
from api.subscriptions import TEST_EXPIRES, subscription_payload
from server import Handler


class PromoTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temp = tempfile.TemporaryDirectory()
        cls.env = patch.dict(os.environ, {'AUTH_DB_PATH': str(Path(cls.temp.name) / 'auth.db')})
        cls.env.start()
        cls.server = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        cls.env.stop()
        cls.temp.cleanup()

    def request(self, action, data, token=None):
        conn = http.client.HTTPConnection('127.0.0.1', self.server.server_port)
        headers = {'Content-Type': 'application/json'}
        if token:
            headers['Cookie'] = 'greek_session=' + token
        conn.request('POST', '/api/auth?action=' + action, json.dumps(data), headers)
        response = conn.getresponse()
        result = response.status, json.loads(response.read())
        conn.close()
        return result

    def account(self, name):
        token = name + '-session'
        with database() as execute:
            execute('INSERT INTO users VALUES (?, ?, ?, ?)', (name, name + '@example.test', 'unused', int(time.time())))
            execute('INSERT INTO sessions VALUES (?, ?, ?)', (hashlib.sha256(token.encode()).hexdigest(), name, TEST_EXPIRES + 86400))
        return token

    def test_activation_limit_expiry_and_no_quota_reset(self):
        token = self.account('tester')
        self.assertEqual(self.request('redeem_promo', {'code': 'GREEKTEST300'})[0], 401)
        self.assertEqual(self.request('redeem_promo', {'code': 'wrong'}, token)[0], 400)
        status, result = self.request('redeem_promo', {'code': '  greektest300  '}, token)
        self.assertEqual(status, 200)
        self.assertEqual(result['subscription'], {'plan': 'plus', 'expiresAt': TEST_EXPIRES, 'dailyLimit': 300})
        for i in range(300):
            status, result = self.request('practice_access', {'operation': 'use', 'format': 'quiz', 'task': str(i)}, token)
            self.assertEqual(status, 200)
        self.assertEqual(result['access']['dailyRemaining'], 0)
        self.assertFalse(result['access']['unlimited'])
        # Replaying a task and redeeming twice must not consume or reset quota.
        self.assertEqual(self.request('practice_access', {'operation': 'use', 'format': 'quiz', 'task': '299'}, token)[0], 200)
        self.assertEqual(self.request('redeem_promo', {'code': 'GREEKTEST300'}, token)[0], 200)
        self.assertEqual(self.request('practice_access', {'operation': 'use', 'format': 'cards', 'task': 'over'}, token)[0], 403)
        with patch('api.auth.time.time', return_value=time.time() + 86400):
            status, result = self.request('practice_access', {'operation': 'use', 'format': 'quiz', 'task': 'new-day'}, token)
            self.assertEqual(status, 200)
            self.assertEqual(result['access']['dailyRemaining'], 299)
        with patch('api.auth.time.time', return_value=TEST_EXPIRES):
            self.assertEqual(self.request('redeem_promo', {'code': 'GREEKTEST300'}, token)[0], 400)
        with database() as execute:
            self.assertEqual(subscription_payload(execute, 'tester', TEST_EXPIRES)['plan'], 'free')

    def test_existing_pro_and_longer_plus_preserved(self):
        for name, plan in [('pro-user', 'pro'), ('plus-user', 'plus')]:
            token = self.account(name)
            with database() as execute:
                execute('INSERT INTO subscriptions VALUES (?, ?, ?)', (name, plan, TEST_EXPIRES + 86400))
            status, result = self.request('redeem_promo', {'code': 'GREEKTEST300'}, token)
            self.assertEqual(status, 200)
            self.assertEqual(result['subscription']['plan'], plan)
            self.assertEqual(result['subscription']['expiresAt'], TEST_EXPIRES + 86400)
            self.assertNotIn('dailyLimit', result['subscription'])


if __name__ == '__main__':
    unittest.main()
