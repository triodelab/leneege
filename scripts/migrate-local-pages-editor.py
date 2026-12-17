#!/usr/bin/env python3
"""Apply the local SQLite editor additions after making a separate backup."""
import argparse
import os
import re
import secrets
import sqlite3
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument('database', type=Path)
parser.add_argument('backup', type=Path)
args = parser.parse_args()
if not args.database.is_file() or args.backup.exists():
    parser.error('The database must exist and the backup must not already exist.')
schema = Path(__file__).resolve().parent.parent / 'cms/migrations/20261217_125308_pages_editor.ts'
sql = schema.read_text().split('export async function down')[0]
db = sqlite3.connect(args.database)
with sqlite3.connect(args.backup) as backup:
    db.backup(backup)
os.chmod(args.backup, 0o600)
try:
    db.execute('BEGIN IMMEDIATE')
    for table, body in re.findall(r'CREATE TABLE "([^"]+)" \((.*?)\);', sql, re.S):
        fields = []
        for field, kind in re.findall(r'"([^"]+)" (serial|varchar|jsonb|integer|timestamp)', body):
            typ = 'INTEGER PRIMARY KEY' if kind == 'serial' else 'INTEGER' if kind == 'integer' else 'TEXT'
            if field == 'featured_image_id': typ += ' REFERENCES media(id) ON DELETE SET NULL'
            fields.append(f'"{field}" {typ}')
        db.execute(f'CREATE TABLE IF NOT EXISTS "{table}" ({", ".join(fields)})')
    for table, column, kind in re.findall(r'ALTER TABLE "(behandling_[^"]+)" ADD COLUMN "([^"]+)" (varchar|integer)', sql):
        existing = {row[1] for row in db.execute(f'PRAGMA table_info("{table}")')}
        if column not in existing:
            typ = 'INTEGER REFERENCES media(id) ON DELETE SET NULL' if kind == 'integer' else 'TEXT'
            db.execute(f'ALTER TABLE "{table}" ADD COLUMN "{column}" {typ}')
    logo = '/media/manuvision-certificeret-chok-traumeterapeut.png'
    parent = db.execute('SELECT id FROM forside_introduktion LIMIT 1').fetchone()
    if parent and not db.execute('SELECT 1 FROM forside_introduktion_credential_logos WHERE _parent_id = ? AND legacy_src = ?', (parent[0], logo)).fetchone():
        order = db.execute('SELECT COALESCE(MAX(_order), 0) + 1 FROM forside_introduktion_credential_logos WHERE _parent_id = ?', (parent[0],)).fetchone()[0]
        db.execute('INSERT INTO forside_introduktion_credential_logos (_order, _parent_id, id, legacy_src, alt) VALUES (?, ?, ?, ?, ?)', (order, parent[0], secrets.token_hex(12), logo, 'Certificeret Manuvision chok- og traumeterapeut'))
    db.commit()
except BaseException:
    db.rollback()
    raise
finally:
    db.close()
print(f'Local editor schema updated. Backup: {args.backup}')
