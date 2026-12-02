#!/usr/bin/env python3
"""Measure synthetic code-lookup retrieval with the real page in local Chrome.
No external AI requests. Keep the previous report as historical evidence.
"""
import datetime
import functools
import hashlib
import http.server
import json
from pathlib import Path
import re
import subprocess
import threading

ROOT = Path(__file__).resolve().parent
REPORT = ROOT / 'retrieval_metrics.json'


def _canonical_db_bytes(path):
    # Byte-identical content hash for the db: sqlite file bytes may differ across builds
    # (sqlite version), so hash the canonical row content in fixed order instead.
    import sqlite3
    db = sqlite3.connect(str(path))
    out = []
    for table, cols in (('sources', 'source_id,name,doc,url,extra,manual_version,manual_date,meta_basis'),
                        ('faults', 'id,source_id,code,name,category,cause,model,source_page,verification,has_aliases,uid,model_confirmed,review_method'),
                        ('steps', 'fault_id,pos,text'),
                        ('aliases', 'fault_id,pos,alias')):
        for row in db.execute('SELECT %s FROM %s ORDER BY 1,2' % (cols, table)):
            out.append(repr(row))
    db.close()
    return ('\n'.join(out)).encode('utf-8')


def inputs_fingerprint(root=ROOT):
    names = sorted(set(['app.js', 'index.html', 'dbload.js', 'steps-ar.js', 'retrieval_metrics_gen.js',
                        'retrieval_report.py', 'verif.js', 'source_meta.json']
                       + [p.name for p in root.glob('data*.js')]))
    h = hashlib.sha256()
    for name in names:
        h.update(name.encode() + b'\0' + (root / name).read_bytes() + b'\0')
    h.update(b'inverterfix.db\0' + _canonical_db_bytes(root / 'inverterfix.db') + b'\0')
    return h.hexdigest()


def measure():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass
    handler = functools.partial(Quiet, directory=str(ROOT))
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        url = 'http://127.0.0.1:%d/index.html' % server.server_port
        run = subprocess.run(['node', 'retrieval_metrics_gen.js', url, '3'],
                             cwd=ROOT, capture_output=True, text=True, timeout=300)
        if run.returncode:
            raise RuntimeError('Retrieval measurement failed: ' + run.stderr[-1000:])
        lines = [line[8:] for line in run.stdout.splitlines() if line.startswith('METRICS ')]
        if len(lines) != 1:
            raise RuntimeError('Expected exactly one METRICS result')
        metrics = json.loads(lines[0])
        if not isinstance(metrics.get('n'), int) or metrics['n'] < 1:
            raise RuntimeError('Measurement returned no queries')
        return metrics
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=5)


def main():
    before = inputs_fingerprint()
    metrics = measure()
    if before != inputs_fingerprint():
        raise RuntimeError('Inputs changed during measurement; report not written')
    old = json.loads(REPORT.read_text())
    release = json.loads((ROOT / 'dev-data.json').read_text())
    sha = subprocess.run(['git', 'rev-parse', 'HEAD'], cwd=ROOT,
                         capture_output=True, text=True, check=True).stdout.strip()
    now = datetime.datetime.now().astimezone().isoformat(timespec='seconds')
    # Keep prior historical runs once, without nesting an ever-growing chain.
    history = old.get('historical_runs', [])
    previous = {k: v for k, v in old.items() if k != 'historical_runs'}
    previous['_status'] = 'HISTORICAL, superseded by the measurement at ' + now
    history.append(previous)
    report = {
        '_status': 'CURRENT measured retrieval report; earlier runs are HISTORICAL below.',
        'generated_at': now,
        'version': release['version'], 'build': release['build'],
        'base_commit': sha,
        'input_sha256': before,
        'method': 'Real local headless Chrome page, no AI. Every third short-code record, source full name plus code, no brand filter. Single-digit misses retry with first brand word. Synthetic code lookup only, not real-photo or free-text accuracy. No device test.',
        'set_B_synthetic_code_lookup': {k: metrics[k] for k in
            ('n', 'P_at_1', 'Hit_at_3', 'Hit_at_5', 'MRR', 'not_found')},
        'records': metrics['records'], 'brands': metrics['brands'],
        'found_only_with_short_brand_word': metrics['found_only_with_short_brand_word'],
        'not_found_examples': metrics['not_found_examples'],
        'historical_runs': history
    }
    REPORT.write_text(json.dumps(report, ensure_ascii=False, indent=1) + '\n')
    print('RETRIEVAL MEASURED ' + json.dumps(report['set_B_synthetic_code_lookup']))


if __name__ == '__main__':
    main()
