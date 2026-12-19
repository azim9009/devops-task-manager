// Кеш необязателен. При сбое читаем из БД и не ждём повторного подключения.
function createCache(url) {
  if (!url) return null;
  const client = require('redis').createClient({
    url, disableOfflineQueue: true, socket: { connectTimeout: 1000, reconnectStrategy: () => 2000 }
  });
  client.on('error', () => {});
  client.connect().catch(() => {});
  return client;
}
async function cachedList(db, owner, version, cache) {
  const key = 'tm:tasks:' + version;
  if (cache?.isReady) {
    try {
      const value = await cache.get(key);
      if (value) return JSON.parse(value);
    } catch { /* запросим исходные данные */ }
  }
  const items = await db.all(owner);
  if (cache?.isReady) await cache.set(key, JSON.stringify(items), { EX: 60 }).catch(() => {});
  return items;
}
module.exports = { createCache, cachedList };
