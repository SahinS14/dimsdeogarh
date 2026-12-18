from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from pathlib import Path
import os
import json
import re
import threading
import uuid
from datetime import datetime, timezone

APPLICATIONS = Path(__file__).resolve().parent / '.local-applications'
APPLICATION_LOCK = threading.Lock()

class SiteHandler(SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path != '/api/applications':
            self.send_error(404)
            return
        try:
            length = int(self.headers.get('Content-Length', '0'))
            if not 0 < length <= 16384:
                raise ValueError()
            data = json.loads(self.rfile.read(length))
            fields = {key: str(data.get(key, '')).strip() for key in
                      ('name', 'phone', 'email', 'programme', 'qualification', 'district')}
            if (not all(fields[key] for key in ('name', 'phone', 'email', 'programme', 'qualification'))
                    or fields['programme'] not in ('GNM', 'ANM')
                    or not re.fullmatch(r'[+0-9 ()-]{10,20}', fields['phone'])
                    or not re.fullmatch(r'[^\s@]+@[^\s@]+\.[^\s@]+', fields['email'])
                    or not data.get('consent')
                    or any(len(value) > 200 for value in fields.values())):
                raise ValueError()
        except (ValueError, TypeError, AttributeError):
            self.reply(400, {'error': 'Please check the application details.'})
            return
        reference = uuid.uuid4().hex[:10].upper()
        record = {**fields, 'reference': reference, 'submitted_at': datetime.now(timezone.utc).isoformat()}
        try:
            with APPLICATION_LOCK:
                APPLICATIONS.mkdir(mode=0o700, exist_ok=True)
                fd = os.open(APPLICATIONS / 'applications.jsonl', os.O_WRONLY | os.O_CREAT | os.O_APPEND, 0o600)
                with os.fdopen(fd, 'a') as output:
                    output.write(json.dumps(record) + '\n')
        except OSError:
            self.reply(500, {'error': 'Unable to save the application. Please try again.'})
            return
        self.reply(201, {'reference': reference})

    def reply(self, status, data):
        body = json.dumps(data).encode()
        self.send_response(status)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

os.chdir(Path(__file__).parent/'public')
ThreadingHTTPServer(('127.0.0.1',5173),SiteHandler).serve_forever()
