# Структура репозитория

Полный перечень отслеживаемых файлов даёт `git ls-files`. Точное дерево на момент отчёта см. в [evidence/tree.txt](evidence/tree.txt).

- index.js запускает сервер, читает среду, обрабатывает завершение.
- package.json описывает команды и библиотеки. package-lock.json фиксирует точные версии. eslint.config.mjs задаёт правила проверки.
- .env.example показывает настройки. .gitattributes сохраняет PDF, PNG и шрифты без преобразования строк. .gitignore и .dockerignore исключают данные, секреты и временные материалы.
- public/index.html содержит постоянные элементы страницы. css/style.css определяет сетку, цвета и адаптивность. js/app.js управляет действиями, js/api.js передаёт HTTP-запросы.
- public/assets содержит собственные logo.svg и summit.svg, спрайт Lucide, шрифты Manrope и их лицензии.
- src/app.js связывает Express и базу. tasks.js проверяет поля и создаёт примеры. database.js реализует SQL. cache.js отвечает за Redis.
- scripts/build.js собирает dist. scripts/smoke.js проверяет работающую демоверсию.
- tests/api.test.js проверяет API, tests/browser.js запускает Chrome.
- Dockerfile описывает образ. docker-compose.yml объединяет сервисы. nginx/nginx.conf задаёт обратное проксирование.
- docker-labs/python содержит программу, Dockerfile и README. docker-labs/compose содержит первый Compose.
- .github/workflows/ci.yml включает проверку и зависимую публикацию. render.yaml описывает бесплатный веб-сервис.
- docs содержит 17 глав, merge-example.txt для конфликта, evidence с доказательствами и pdf с печатными материалами.
- data, dist, test-results, node_modules, .cache и .tmp создаются локально и не входят в Git.
