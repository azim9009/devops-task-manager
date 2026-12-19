// Правила предметной области общие для всех маршрутов записи.
const statuses = ['К выполнению', 'В процессе', 'Выполнено'];
const priorities = ['Низкий', 'Средний', 'Высокий'];
const categories = ['Учёба', 'Работа', 'Личные', 'DevOps', 'Другое'];

function invalid(message) {
  throw Object.assign(new Error(message), { status: 400 });
}

function day(date = new Date()) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function checkDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
      !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0, 10) !== value) {
    invalid('Некорректная дата');
  }
  return value;
}

function validate(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) invalid('Нужен объект JSON');
  const { title, description = '', category = 'Другое', priority = priorities[1],
    status = statuses[0], dueDate = null } = input;
  if (typeof title !== 'string' || !title.trim() || title.trim().length > 120) invalid('Название должно содержать от 1 до 120 символов');
  if (typeof description !== 'string' || description.length > 2000) invalid('Описание должно быть не длиннее 2000 символов');
  if (!categories.includes(category)) invalid('Неизвестная категория');
  if (!priorities.includes(priority)) invalid('Неизвестный приоритет');
  if (!statuses.includes(status)) invalid('Неизвестный статус');
  return { title: title.trim(), description: description.trim(), category, priority, status,
    dueDate: dueDate === null ? null : checkDate(dueDate) };
}

function statistics(tasks, today) {
  const total = tasks.length;
  const active = tasks.filter(t => t.status !== statuses[2]);
  const done = total - active.length;
  const overdue = active.filter(t => t.dueDate && t.dueDate < today).length;
  return { total, active: active.length, done, overdue, percent: total ? Math.round(done * 100 / total) : 0 };
}

// Сроки примеров привязаны к первому запуску, чтобы на главной сразу были разные состояния.
function samples() {
  return [
    ['Подготовить отчёт по DevOps', 0, 3, 2, 1, 'Приложить граф Git и результаты тестирования.'],
    ['Сдать лабораторную работу', 0, 0, 1, 0, 'Проверить вывод команд Docker.'],
    ['Обновить макет главной страницы', 1, 1, 0, 1, 'Проверить контрастность обеих тем.'],
    ['Настроить GitHub Actions', 1, 3, 2, 0, 'Запустить CI в ветке с изменениями.'],
    ['Записаться в библиотеку', 2, 2, 0, 0, 'Взять студенческий билет.'],
    ['Развернуть приложение на Render', 3, 3, 1, 0, 'Включить демонстрационный режим.'],
    ['Подготовиться к защите проекта', 5, 0, 2, 0, 'Повторить контрольные вопросы.'],
    ['Отправить конспект группе', -1, 0, 1, 0, 'Добавить примеры запросов.'],
    ['Согласовать план на неделю', -2, 1, 2, 1, 'Сверить сроки с календарём.'],
    ['Изучить команды Git', -4, 3, 1, 2, 'Потренироваться с ветками.'],
    ['Создать Dockerfile', -3, 3, 2, 2, 'Проверить настройки порта.'],
    ['Разобрать заметки', -2, 4, 0, 2, 'Разделить по темам.'],
    ['Купить блокнот', -1, 2, 0, 2, 'Выбрать формат А5.'],
    ['Прочитать главу про REST', 0, 0, 1, 2, 'Повторить методы HTTP.']
  ].map(([title, offset, c, p, s, description]) => {
    const date = new Date();
    date.setDate(date.getDate() + offset);
    return { title, description, category: categories[c], priority: priorities[p], status: statuses[s], dueDate: day(date) };
  });
}

module.exports = { validate, statistics, samples, statuses, invalid, day, checkDate };
