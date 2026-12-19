const express = require('express');
const { randomBytes } = require('node:crypto');
const { openDatabase } = require('./database');
const { createCache, cachedList } = require('./cache');
const { validate, statistics, statuses, invalid, day, checkDate } = require('./tasks');

// Фабрика позволяет тестам передавать отдельный путь к базе.
async function createApp(options = {}) {
  const app = express();
  const db = await openDatabase({ filename: 'data/tasks.sqlite', ...options });
  const cache = createCache(options.redis);
  app.locals.close = async () => {
    if (cache?.isOpen) cache.destroy();
    await db.close();
  };
  app.disable('x-powered-by');
  app.use((req, res, next) => {
    res.set('Content-Security-Policy', "default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'");
    res.set('X-Content-Type-Options', 'nosniff');
    next();
  });
  app.get('/health', async (req, res) => {
    await db.ping();
    res.json({ status: 'ok', demo: Boolean(options.demo), revision: process.env.RENDER_GIT_COMMIT || 'local',
      cache: !cache ? 'disabled' : cache.isReady ? 'ready' : 'offline' });
  });
  // index.html обслуживает GET /. В production отдаём собранные файлы.
  app.use(express.static(options.staticDir || 'public'));
  app.use('/api', express.json({ limit: '32kb' }), async (req, res, next) => {
    res.set('Cache-Control', 'no-store');
    if (req.headers['sec-fetch-site'] === 'cross-site' && req.method !== 'GET') return res.status(403).json({ error: 'Запрос отклонён' });
    req.owner = 'local';
    if (options.demo) {
      // В публичной демонстрации отдельный список для каждой случайной cookie.
      const id = req.headers.cookie?.match(/(?:^|; *)tm=([a-f0-9]{64})(?:;|$)/)?.[1];
      req.owner = id || randomBytes(32).toString('hex');
      if (!id) res.cookie('tm', req.owner, { httpOnly: true, sameSite: 'strict', secure: Boolean(process.env.RENDER), maxAge: 86400000 });
    }
    req.version = await db.ensure(req.owner);
    next();
  });
  app.param('id', (req, res, next, id) => {
    if (!/^[1-9]\d*$/.test(id) || Number(id) > 2147483647) invalid('Некорректный номер задачи');
    req.taskId = Number(id);
    next();
  });
  const list = req => cachedList(db, req.owner, req.version, cache);
  const missing = res => res.status(404).json({ error: 'Задача не найдена' });
  app.get('/api/tasks', async (req, res) => {
    const search = String(req.query.q || '').toLowerCase();
    const items = (await list(req)).filter(t =>
      ['status', 'priority', 'category'].every(k => !req.query[k] || req.query[k] === t[k]) &&
      (t.title + ' ' + t.description).toLowerCase().includes(search));
    res.json(items);
  });
  app.get('/api/statistics', async (req, res) => {
    res.json(statistics(await list(req), req.query.today === undefined ? day() : checkDate(req.query.today)));
  });
  app.get('/api/tasks/:id', async (req, res) => {
    const task = await db.one(req.owner, req.taskId);
    return task ? res.json(task) : missing(res);
  });
  // После успешной записи меняем версию списка, чтобы следующий GET читал свежие данные.
  async function finish(req, res, task, code = 200) {
    if (!task) return missing(res);
    await db.invalidate(req.owner);
    if (code === 204) return res.status(204).end();
    res.status(code).json(task);
  }
  app.post('/api/tasks', async (req, res) => {
    const task = await db.create(req.owner, validate(req.body));
    return finish(req, res, task, 201);
  });
  app.put('/api/tasks/:id', async (req, res) => {
    const task = await db.edit(req.owner, req.taskId, validate(req.body));
    return finish(req, res, task);
  });
  app.patch('/api/tasks/:id/status', async (req, res) => {
    const status = req.body?.status;
    if (!statuses.includes(status)) invalid('Неизвестный статус');
    return finish(req, res, await db.changeStatus(req.owner, req.taskId, status));
  });
  app.delete('/api/tasks/:id', async (req, res) => {
    return finish(req, res, await db.remove(req.owner, req.taskId), 204);
  });
  app.use((req, res) => res.status(404).json({ error: 'Маршрут не найден' }));
  // Текст исключений библиотек может содержать адрес базы или части запроса.
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Некорректный JSON' });
    if (err.status === 400) return res.status(400).json({ error: err.message });
    if (err.status === 413) return res.status(413).json({ error: 'Слишком большой запрос' });
    res.status(500).json({ error: 'Ошибка сервера' });
  });
  return app;
}
module.exports = { createApp };
