// Единственная точка запуска. Тесты импортируют createApp без открытия постоянного порта.
const { createApp } = require('./src/app');
const env = process.env;
const port = Number(env.PORT || 3000);
async function start() {
  const app = await createApp({
    filename: env.SQLITE_PATH || 'data/tasks.sqlite', url: env.DATABASE_URL, redis: env.REDIS_URL,
    demo: env.DEMO_MODE === 'true' || Boolean(env.RENDER),
    staticDir: env.NODE_ENV === 'production' ? 'dist' : 'public'
  });
  const server = app.listen(port, '0.0.0.0', () => console.log('Task Manager запущен на порту ' + port));
  server.on('error', () => { console.error('Не удалось открыть порт'); process.exit(1); });
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.once(signal, () => server.close(async () => { await app.locals.close(); process.exit(0); }));
  }
}
start().catch(() => { console.error('Ошибка запуска. Проверьте настройки базы данных.'); process.exit(1); });
