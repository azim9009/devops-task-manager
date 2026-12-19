const fs = require('node:fs');
const path = require('node:path');
const { samples } = require('./tasks');
const { randomUUID } = require('node:crypto');

// Оба драйвера используют $1, $2, ... . Значения передаются отдельно от SQL.
async function openDatabase({ filename, url, seed = true }) {
  let query, close;
  if (url) {
    const { Pool } = require('pg');
    const pool = new Pool({ connectionString: url, connectionTimeoutMillis: 5000 });
    pool.on('error', () => console.warn('Соединение PostgreSQL прервано'));
    query = async (sql, values = []) => (await pool.query(sql, values)).rows;
    close = () => pool.end();
  } else {
    const { DatabaseSync } = require('node:sqlite');
    fs.mkdirSync(path.dirname(filename), { recursive: true });
    const db = new DatabaseSync(filename);
    db.exec('PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL;');
    query = async (sql, values = []) => {
      const params = Object.fromEntries(values.map((v, i) => ['$' + (i + 1), v]));
      return db.prepare(sql).all(params);
    };
    close = () => db.close();
  }
  // Версия списка нужна для кеша. Запись о создании списка остаётся и после удаления всех задач.
  await query('CREATE TABLE IF NOT EXISTS lists (owner TEXT PRIMARY KEY, version TEXT NOT NULL)');
  const idType = url ? 'SERIAL PRIMARY KEY' : 'INTEGER PRIMARY KEY AUTOINCREMENT';
  await query(`CREATE TABLE IF NOT EXISTS tasks (
    id ${idType}, owner TEXT NOT NULL REFERENCES lists(owner),
    title TEXT NOT NULL, description TEXT NOT NULL, category TEXT NOT NULL,
    priority TEXT NOT NULL, status TEXT NOT NULL, "dueDate" TEXT,
    "createdAt" TEXT NOT NULL, "updatedAt" TEXT NOT NULL)`);
  await query('CREATE INDEX IF NOT EXISTS tasks_owner ON tasks(owner)');
  const fields = 'title, description, category, priority, status, "dueDate"';
  const columns = 'id, ' + fields + ', "createdAt", "updatedAt"';
  const values = t => [t.title, t.description, t.category, t.priority, t.status, t.dueDate];
  const stamp = () => new Date().toISOString();

  async function insert(owner, items) {
    const args = [];
    const groups = items.map(t => {
      const now = stamp();
      const params = [owner, ...values(t), now, now].map(v => '$' + args.push(v));
      return '(' + params.join(',') + ')';
    });
    return query(`INSERT INTO tasks(owner, ${fields}, "createdAt", "updatedAt")
      VALUES ${groups.join(',')} RETURNING ${columns}`, args);
  }

  // Параллельные запросы одного браузера ждут одну инициализацию.
  const pending = new Map();
  async function initialize(owner) {
    const [list] = await query('SELECT version FROM lists WHERE owner=$1', [owner]);
    if (list) return list.version;
    const version = randomUUID();
    const created = await query('INSERT INTO lists VALUES ($1,$2) ON CONFLICT(owner) DO NOTHING RETURNING version', [owner, version]);
    if (created.length && seed) await insert(owner, samples());
    return created.length ? version : (await query('SELECT version FROM lists WHERE owner=$1', [owner]))[0].version;
  }
  function ensure(owner) {
    if (!pending.has(owner)) pending.set(owner, initialize(owner).finally(() => pending.delete(owner)));
    return pending.get(owner);
  }
  return {
    ensure, close, ping: () => query('SELECT 1'),
    // Новый ключ делает предыдущую копию недоступной даже при временном отказе Redis.
    invalidate: owner => query('UPDATE lists SET version=$2 WHERE owner=$1', [owner, randomUUID()]),
    all: owner => query(`SELECT ${columns} FROM tasks WHERE owner=$1 ORDER BY id`, [owner]),
    one: async (owner, id) => (await query(`SELECT ${columns} FROM tasks WHERE owner=$1 AND id=$2`, [owner, id]))[0],
    create: async (owner, task) => (await insert(owner, [task]))[0],
    edit: async (owner, id, task) => (await query(`UPDATE tasks SET title=$3, description=$4, category=$5,
      priority=$6, status=$7, "dueDate"=$8, "updatedAt"=$9 WHERE owner=$1 AND id=$2 RETURNING ${columns}`,
      [owner, id, ...values(task), stamp()]))[0],
    changeStatus: async (owner, id, status) => (await query(`UPDATE tasks SET status=$3, "updatedAt"=$4
      WHERE owner=$1 AND id=$2 RETURNING ${columns}`, [owner, id, status, stamp()]))[0],
    remove: async (owner, id) => (await query('DELETE FROM tasks WHERE owner=$1 AND id=$2 RETURNING id', [owner, id]))[0]
  };
}
module.exports = { openDatabase };
