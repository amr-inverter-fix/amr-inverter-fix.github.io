#!/usr/bin/env python3
"""Regression controls for DB metadata verification. Never edit the real DB."""
from pathlib import Path
import shutil
import sqlite3
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parent
CASES = {
    'model': "UPDATE faults SET model='unsubstantiated' WHERE id=1",
    'model flag': 'UPDATE faults SET model_confirmed=1 WHERE id=1',
    'cause': "UPDATE faults SET cause='unsubstantiated' WHERE id=1",
    'source page': "UPDATE faults SET source_page='999' WHERE id=1",
    'stable uid': "UPDATE faults SET uid='wrong-uid' WHERE id=1",
    'review method': "UPDATE faults SET review_method='device_test' WHERE id=1",
    'manual version': "UPDATE sources SET manual_version='invented' WHERE source_id=(SELECT source_id FROM sources LIMIT 1)",
    'manual date': "UPDATE sources SET manual_date='1900-01-01' WHERE source_id=(SELECT source_id FROM sources LIMIT 1)",
    'source basis': "UPDATE sources SET meta_basis='unsupported' WHERE source_id=(SELECT source_id FROM sources LIMIT 1)",
    'schema version': 'PRAGMA user_version=999',
}


def main():
    with tempfile.TemporaryDirectory(prefix='db-verifier-controls-') as temp:
        snapshot = str(Path(temp) / 'snapshot.json')
        subprocess.run(['node', 'db_export_js.js', snapshot], cwd=ROOT, check=True)
        clean = subprocess.run([sys.executable, 'db_verify.py', snapshot, 'inverterfix.db'],
                               cwd=ROOT, capture_output=True, text=True)
        if clean.returncode:
            print('FAIL clean production DB: ' + clean.stdout)
            return 1
        print('PASS clean production DB')
        for name, sql in CASES.items():
            copy = Path(temp) / 'tampered.db'
            shutil.copyfile(ROOT / 'inverterfix.db', copy)
            with sqlite3.connect(copy) as db:
                db.execute(sql)
            run = subprocess.run([sys.executable, 'db_verify.py', snapshot, str(copy)],
                                 cwd=ROOT, capture_output=True, text=True)
            if run.returncode != 1 or 'MISMATCH' not in run.stdout:
                print('FAIL tampering not rejected: ' + name)
                return 1
            print('PASS rejected tampering: ' + name)
    print('DB METADATA CONTROLS PASS 11/11')
    return 0


if __name__ == '__main__':
    sys.exit(main())
