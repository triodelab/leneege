#!/usr/bin/env python3
"""Apply additive local SQLite schema changes, with a mandatory backup."""
import argparse
import os
import re
import sqlite3
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument('database', type=Path)
parser.add_argument('backup', type=Path)
args = parser.parse_args()
if not args.database.is_file() or args.backup.exists():
    parser.error('The database must exist and the backup must not already exist.')
directory = Path(__file__).resolve().parent.parent / 'cms/migrations'
names = ['20261217_130247_blog_posts', '20261217_130432_remaining_pages', '20261217_130502_about_cv', '20261217_130600_treatment_details', '20261217_130653_additional_heroes', '20261217_131022_contact_pricing', '20261217_131341_booking_images', '20261217_131746_new_treatments']
db = sqlite3.connect(args.database)
with sqlite3.connect(args.backup) as backup:
    db.backup(backup)
os.chmod(args.backup, 0o600)
try:
    db.execute('BEGIN IMMEDIATE')
    for name in names:
        source = (directory / f'{name}.ts').read_text().split('export async function down')[0]
        for table, body in re.findall(r'CREATE TABLE "([^"]+)" \((.*?)\);', source, re.S):
            fields = []
            for field, kind in re.findall(r'"([^"]+)" (serial|varchar|jsonb|integer|timestamp|boolean|"enum_[^"]+")', body):
                typ = 'INTEGER PRIMARY KEY' if kind == 'serial' else 'INTEGER' if kind in ('integer', 'boolean') else 'TEXT'
                if field.endswith('_image_id') or field == 'image_id': typ += ' REFERENCES media(id) ON DELETE SET NULL'
                if field == 'parent_id' and table == '_blog_posts_v': typ += ' REFERENCES blog_posts(id) ON DELETE SET NULL'
                if field in ('_status', 'version__status'): typ += " DEFAULT 'draft'"
                fields.append(f'"{field}" {typ}')
            db.execute(f'CREATE TABLE IF NOT EXISTS "{table}" ({", ".join(fields)})')
        for table, column, kind in re.findall(r'ALTER TABLE "([^"]+)" ADD COLUMN "([^"]+)" (varchar|jsonb|integer)', source):
            existing = {row[1] for row in db.execute(f'PRAGMA table_info("{table}")')}
            if column not in existing:
                typ = 'INTEGER' if kind == 'integer' else 'TEXT'
                if column.endswith('_image_id'): typ += ' REFERENCES media(id) ON DELETE SET NULL'
                if column == 'blog_posts_id': typ += ' REFERENCES blog_posts(id) ON DELETE CASCADE'
                db.execute(f'ALTER TABLE "{table}" ADD COLUMN "{column}" {typ}')
    db.execute('CREATE UNIQUE INDEX IF NOT EXISTS blog_posts_slug_idx ON blog_posts(slug)')
    if db.execute('PRAGMA integrity_check').fetchone()[0] != 'ok':
        raise RuntimeError('Database integrity check failed')
    db.commit()
except BaseException:
    db.rollback()
    raise
finally:
    db.close()
print(f'Local editor schema updated. Backup: {args.backup}')
