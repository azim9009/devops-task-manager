# Task Manager на Render

[Открыть приложение](https://devops-task-manager-t09j.onrender.com) · [Узнать текущий SHA](https://devops-task-manager-t09j.onrender.com/health) · [Посмотреть успешный запуск](https://github.com/azim9009/devops-task-manager/actions/runs/50606676246)

## Настройки работающего сервиса

Создан один Web Service devops-task-manager во Франкфурте. Тариф Free, среда Node 24, ветка main. Конфигурация соответствует render.yaml. Повторно создавать сервис или включать синхронизацию Blueprint не нужно.

- Сборка — `npm ci --include=dev && npm run build`. Зависимости разработки нужны для сборки интерфейса.
- Запуск — `npm start`. Порт задаёт Render. Проверка готовности — `/health`.
- Установлены NODE_ENV=production и DEMO_MODE=true. Данные находятся во временной SQLite. На Render не подключались внешние БД, диски или Redis.
- Автоматический запуск со стороны Render отключён. Только задание deploy из GitHub Actions инициирует последующие выпуски проекта.

## Почему сайт обновляется только после проверки

1. GitHub запускает verify для push и pull request. Установка, линтер, тесты, сборка, Chrome и Docker должны пройти успешно.
2. В .github/workflows/ci.yml задание deploy зависит от verify. Оно выполняется при push в main, если RENDER_ENABLED=true. Переменная RENDER_URL содержит https://devops-task-manager-t09j.onrender.com.
3. Секрет RENDER_DEPLOY_HOOK_URL хранится в GitHub → Settings → Secrets and variables → Actions. В нём находится Deploy Hook из настроек сервиса. Для замены скопируйте значение прямо в форму секрета. Не выводите его на экран во время защиты и не сохраняйте в проекте.
4. Задание сверяет текущую вершину main с GITHUB_SHA и передаёт проверенный SHA через параметр ref. Оно ждёт совпадения revision и проверяет деморежим. Затем scripts/smoke.js создаёт и удаляет тестовую задачу.
5. Чтобы приостановить публикацию, установите RENDER_ENABLED=false. Для диагностики сравните журнал verify, журнал deploy, события Render и /health.

## Результат проверки

[Сначала](https://github.com/azim9009/devops-task-manager/actions/runs/50599010098) опубликован b1e8d91. [После изменения HTML](https://github.com/azim9009/devops-task-manager/actions/runs/50606676246) Render получил 2d27760 через Deploy Hook. Проверены новый тег description, идентификатор коммита и маршруты API. [Хронология и ссылки на задания](evidence/github-actions.md).

После 15 минут без запросов сервис может уснуть. Откройте главную страницу заранее и дождитесь загрузки перед показом.

Бесплатная файловая система временная. SQLite может исчезнуть при остановке, перезапуске или новом выпуске. Демонстрационное разделение по cookie не предназначено для конфиденциальной информации. Для независимого хранения предусмотрен внешний PostgreSQL через DATABASE_URL. Его доступность, срок хранения и резервное копирование зависят от поставщика.

Официальные материалы — [Blueprint](https://render.com/docs/blueprint-spec), [Deploy Hooks](https://render.com/docs/deploy-hooks), [переменные](https://render.com/docs/environment-variables), [ограничения Free](https://render.com/docs/free).
