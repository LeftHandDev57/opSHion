import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
export function database() {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../drizzle/0000_class_data.sql', import.meta.url), 'utf8'));
  const stmt = (sql, args = []) => ({ bind: (...a) => stmt(sql, a), async first() { return db.prepare(sql).get(...args) ?? null; }, async all() { return { results: db.prepare(sql).all(...args) }; }, run() { const r = db.prepare(sql).run(...args); return { meta: { changes: Number(r.changes) } }; } });
  // D1 batches are atomic. Do not yield to another HTTP request on this same connection mid-transaction.
  return { prepare: sql => stmt(sql), async batch(list) { db.exec('BEGIN'); try { const out = list.map(s => s.run()); db.exec('COMMIT'); return out; } catch (e) { db.exec('ROLLBACK'); throw e; } }, close: () => db.close() };
}
