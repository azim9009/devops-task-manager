// fetch отклоняет Promise при сбое сети. Статус HTTP проверяем отдельно.
export async function request(path, method = 'GET', data) {
  let response;
  try {
    response = await fetch(path, {
      method, signal: AbortSignal.timeout(9000),
      headers: data ? { 'Content-Type': 'application/json' } : {},
      body: data ? JSON.stringify(data) : undefined
    });
  } catch {
    throw new Error('Нет связи с сервером. Проверьте подключение.');
  }
  if (response.status === 204) return;
  const body = await response.json().catch(() => null);
  if (!response.ok || !body) throw new Error(body?.error || 'Сервер не отвечает. Попробуйте ещё раз.');
  return body;
}
