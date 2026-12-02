"""Private suggestions inbox; public submission and owner-only review."""
import hashlib
import json
import os
import secrets
import time
from api.auth import handler as AuthHandler, database


def schema(execute):
    execute('CREATE TABLE IF NOT EXISTS ideas (id TEXT PRIMARY KEY, category TEXT NOT NULL, title TEXT NOT NULL, message TEXT NOT NULL, contact TEXT NOT NULL, created_at BIGINT NOT NULL)')


class handler(AuthHandler):
    def do_GET(self):
        try:
            with database() as execute:
                account = execute("SELECT users.id FROM sessions JOIN users ON users.id = sessions.user_id JOIN user_roles ON user_roles.user_id = users.id WHERE sessions.token_hash = ? AND sessions.expires_at > ? AND user_roles.role = 'owner'", (hashlib.sha256(self.session_token().encode()).hexdigest(), int(time.time()))).fetchone()
                if not account:
                    return self.reply(403, {'error': 'forbidden'})
                schema(execute)
                rows = execute('SELECT id, category, title, message, contact, created_at FROM ideas ORDER BY created_at DESC LIMIT 200').fetchall()
            self.reply(200, {'ideas': [dict(zip(('id', 'category', 'title', 'message', 'contact', 'createdAt'), row)) for row in rows]})
        except Exception:
            self.reply(503, {'error': 'unavailable'})

    def do_POST(self):
        expected = os.environ.get('APP_ORIGIN', 'http://' + self.headers.get('Host', ''))
        if self.headers.get('Origin', expected) != expected or self.headers.get('Sec-Fetch-Site') == 'cross-site':
            return self.reply(403, {'error': 'forbidden'})
        if self.headers.get('Content-Type', '').split(';')[0] != 'application/json':
            return self.reply(415, {'error': 'invalid_request'})
        try:
            length = int(self.headers.get('Content-Length', '0'))
            if not 2 <= length <= 16000:
                raise ValueError()
            payload = json.loads(self.rfile.read(length))
            if not isinstance(payload, dict):
                raise ValueError()
            fields = [payload.get(key, '') for key in ('category', 'title', 'message', 'contact')]
            if not all(isinstance(value, str) for value in fields):
                raise ValueError()
            category, title, message, contact = [value.strip() for value in fields]
            if category not in ('idea', 'bug', 'wish') or not 3 <= len(title) <= 120 or not 10 <= len(message) <= 2500 or len(contact) > 160 or payload.get('website'):
                raise ValueError()
        except (ValueError, TypeError):
            return self.reply(400, {'error': 'invalid_request'})
        try:
            now = int(time.time())
            ip = self.headers.get('X-Real-IP') or self.client_address[0]
            key = 'ideas:' + hashlib.sha256(ip.encode()).hexdigest()[:32] + ':' + str(now // 3600)
            with database() as execute:
                schema(execute)
                execute('DELETE FROM auth_attempts WHERE expires_at < ?', (now,))
                count = execute('INSERT INTO auth_attempts (key, count, expires_at) VALUES (?, 1, ?) ON CONFLICT (key) DO UPDATE SET count = auth_attempts.count + 1 RETURNING count', (key, now + 3600)).fetchone()[0]
                if count <= 10:
                    identifier = secrets.token_hex(12)
                    execute('INSERT INTO ideas (id, category, title, message, contact, created_at) VALUES (?, ?, ?, ?, ?, ?)', (identifier, category, title, message, contact, now))
            if count > 10:
                return self.reply(429, {'error': 'rate_limited'})
            self.reply(201, {'id': identifier})
        except Exception:
            self.reply(503, {'error': 'unavailable'})
