#!/usr/bin/env python3
"""One entry point for current count/status/conflict reports.
Usage: python3 generate_reports.py [--check]
--check regenerates in an isolated copy and fails on stale report content.
Check ignores generation times and base-commit identity (a release records its parent).
--with-retrieval measures retrieval in Chrome; --check validates its input fingerprint.
Retrieval results are never invented or copied forward as a fresh measurement.
"""
import argparse
from retrieval_report import inputs_fingerprint
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parent
OUTPUTS = ('dev-data.json', 'current_status.json', 'CURRENT_STATUS.md',
           'db_quality_current.json', 'CONFLICT_REPORT.md')


def generate(root):
    for script in ('devgen.py', 'conflict_report.py', 'report_gen.py'):
        subprocess.run([sys.executable, script], cwd=root, check=True)


def stable(path):
    text = path.read_text(encoding='utf-8')
    if path.suffix == '.json':
        data = json.loads(text)
        for key in ('generated_at', 'updated', 'base_commit'):
            data.pop(key, None)
        return data
    text = re.sub(r'base commit [0-9a-f]{12}', 'base commit [sha]', text)
    return re.sub(r'^Generated \S+ by report_gen.py\.',
                  'Generated [time] by report_gen.py.', text, flags=re.M)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    parser.add_argument('--with-retrieval', action='store_true', help='Measure Chrome retrieval and regenerate all reports')
    args = parser.parse_args()
    if args.check and args.with_retrieval:
        parser.error('--check cannot be combined with --with-retrieval')
    if not args.check:
        generate(ROOT)
        if args.with_retrieval:
            subprocess.run([sys.executable, 'retrieval_report.py'], cwd=ROOT, check=True)
        print('REPORTS GENERATED: ' + ', '.join(OUTPUTS))
        return 0
    with tempfile.TemporaryDirectory(prefix='inverter-reports-') as temp:
        work = Path(temp) / 'repo'
        shutil.copytree(ROOT, work, ignore=shutil.ignore_patterns('.git', 'node_modules', '__pycache__'))
        # Report metadata must name the real base commit, not the temporary copy.
        env = os.environ.copy()
        gitdir = subprocess.run(['git', 'rev-parse', '--absolute-git-dir'], cwd=ROOT,
                                capture_output=True, text=True, check=True).stdout.strip()
        env.update(GIT_DIR=gitdir, GIT_WORK_TREE=str(ROOT))
        for script in ('devgen.py', 'conflict_report.py', 'report_gen.py'):
            subprocess.run([sys.executable, script], cwd=work, env=env, check=True)
        stale = [name for name in OUTPUTS if not (ROOT / name).exists()
                 or stable(ROOT / name) != stable(work / name)]
        measured = json.loads((ROOT / 'retrieval_metrics.json').read_text())
        if measured.get('input_sha256') != inputs_fingerprint(ROOT):
            stale.append('retrieval_metrics.json (run --with-retrieval)')
        if stale:
            print('REPORTS STALE: ' + ', '.join(stale))
            return 1
    print('REPORTS CURRENT: ' + ', '.join(OUTPUTS))
    return 0


if __name__ == '__main__':
    sys.exit(main())
