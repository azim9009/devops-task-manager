# Таблица выполнения 38 заданий

Проверено 27 из 38. Остаётся 11. Git 15–17 выполнены через локальную вторую копию. GitHub, Actions и Render требуют внешнего доступа и отдельного разрешения.

| № | Раздел | Требование | Реализация | Где | Команда или действие | Показ | Подтверждение | Статус |
|---|---|---|---|---|---|---|---|---|
| 1 | Git | Инициализация | Сохранён существующий .git, master переименована в main | .git | `git status` | Показать ветку и состояние | Изначально No commits yet, затем чистая main | Выполнено и проверено |
| 2 | Git | Первый коммит | Записаны описание и исключения | README.md, .gitignore | `git show a62f50c` | Открыть первый снимок | a62f50c | Выполнено и проверено |
| 3 | Git | Отслеживание | Новое имя сначала неизвестно Git, после add попало в индекс | .env.example | `git status --short` | Сравнить ?? и A | evidence/tracking.txt | Выполнено и проверено |
| 4 | Git | Настройка | Проверены имя и почта, изменения не нужны | Настройки Git | `git config user.name / git config user.email` | Показать имя, почту не публиковать отдельно | azim9009, оба значения заданы | Выполнено и проверено |
| 5 | Git | История | Описание дополнено инструкцией запуска, затем документацией | README.md | `git log --oneline -- README.md` | Сопоставить версии одного файла | a62f50c и 9cd8f20 | Выполнено и проверено |
| 6 | Git | Анализ изменений | Сохранены различия до и после индексирования | docs/evidence | `git diff / git diff --staged` | Сравнить добавленные строки | before.txt и staged.txt | Выполнено и проверено |
| 7 | Git | Ветки | Код, экран, тесты, контейнеры и CI разнесены по веткам | feature/* | `git branch -v` | Открыть backend | deb3b19 | Выполнено и проверено |
| 8 | Git | Переключение | Проверено отсутствие src/app.js в main перед слиянием | main и feature/backend | `git diff --name-status 9cd8f20 deb3b19` | Найти добавленный файл | Backend absent on main | Выполнено и проверено |
| 9 | Git | Слияние | Реальные merge-коммиты с двумя родителями | main | `git show --stat d0d7c3e` | Показать появление маршрутов | d0d7c3e | Выполнено и проверено |
| 10 | Git | Граф истории | Сохранён снимок графа до сдачи документов | docs/evidence/graph.txt | `git log --oneline --graph --all --decorate` | Найти разветвление и слияние | Граф содержит пять feature-слияний | Выполнено и проверено |
| 11 | Git | Создание GitHub | Выбрано имя azim9009/devops-task-manager, подключений нет | GitHub и .git/config | `git remote -v` | После разрешения создать пустой репозиторий | Связь отсутствует | Требуется авторизация |
| 12 | Git | Публикация | Подготовлена main, push в интернет не выполнялся | Будущий origin | `git push -u origin main` | Проверить файлы на GitHub | Публичной ссылки нет | Требуется авторизация |
| 13 | Git | Клонирование с GitHub | Сделан локальный клон, опубликованного пока нет | D:\DevOps-Project-Clone (план) | `git clone URL D:\DevOps-Project-Clone` | Показать remote и log клона | Локальная копия не засчитана как GitHub | Требуется авторизация |
| 14 | Git | Синхронизация с GitHub | Есть изменения и коммиты для отправки | main | `git push origin main` | Сравнить SHA на сайте и локально | Внешнего push нет | Требуется авторизация |
| 15 | Git | Получение изменений | Во второй копии fetch обновил shared/main, pull переместил локальную main | D:\DevOps-Project-Lab | `git fetch shared / git pull --ff-only shared main` | Показать состояние до pull и после | behind 3, затем 2dd2d8d | Выполнено и проверено |
| 16 | Git | Совместная работа | Две локальные копии одного проекта, один автор, обмен через shared | lab/second-copy и main | `git log --graph --all --oneline` | Сравнить предложения обеих копий | 6f0cc9f и ac818f7, общий итог 2dd2d8d | Выполнено и проверено |
| 17 | Git | Конфликт | Оба предложения объединены в одной строке | docs/merge-example.txt | `git show --cc 2dd2d8d` | Сравнить с evidence/conflict.txt | UU и отдельный коммит 2dd2d8d | Выполнено и проверено |
| 18 | Git | Pull Request | В отдельной ветке добавлена выгрузка JSON, слияния нет | feature/export-json | `git diff main...feature/export-json` | После публикации открыть PR в main | 238847b, ссылки на PR нет | Требуется авторизация |
| 1 | Docker | Образы | Загружен, показан и удалён новый учебный тег | Ubuntu 24.04 | `docker pull ubuntu:24.04 / docker image ls / docker image rm ubuntu:24.04` | Объяснить загрузку слоя и удаление тега | Deleted sha256:b70dd3c4c010… | Выполнено и проверено |
| 2 | Docker | Первый контейнер | Повторная загрузка и запуск ls с автоматическим завершением | tm-lab-ubuntu | `docker run --rm ubuntu:24.04 ls /` | Найти bin, etc, usr, var | Команда завершилась успешно | Выполнено и проверено |
| 3 | Docker | Жизненный цикл Nginx | Запуск, ps, Chrome, остановка и удаление | tm-lab-web | `docker run -d --name tm-lab-web -p 127.0.0.1:8081:80 nginx:alpine` | Открыть снимок nginx.png | Welcome to nginx!, stop и rm | Выполнено и проверено |
| 4 | Docker | Свой образ | Два этапа сборки, запуск от node, проверка HTTP | Dockerfile | `docker build -t task-manager:local .` | Показать USER и /health | tm-own, uid=1000, status ok | Выполнено и проверено |
| 5 | Docker | Python | Расчёт процента по трём задачам | docker-labs/python | `docker build -t tm-python docker-labs/python` | Выполнить docker run --rm tm-python | Выполнено 2 из 3 задач (67%) | Выполнено и проверено |
| 6 | Docker | Первый Compose | Простой Nginx на 8082 запущен и остановлен | docker-labs/compose | `docker compose -f docker-labs/compose/docker-compose.yml up -d` | Показать ответ, затем down с тем же -f | Welcome to nginx!, сеть удалена | Выполнено и проверено |
| 7 | Docker | Несколько сервисов | Nginx, приложение, Redis, сеть и том, перезапуск без потерь | docker-compose.yml, nginx/ | `docker compose up --build -d` | Проверить ps, PING и GET после down/up | 3 healthy, keyspace_hits 1, задача 15 сохранена | Выполнено и проверено |
| 1 | CI/CD | Понятия | Пять ответов с примерами | docs/13-control-questions.md | `Открыть раздел CI/CD` | Объяснить CI и оба смысла CD | Ответы 25–29 | Выполнено и проверено |
| 2 | CI/CD | Среда | Проверены версии, рабочая папка и lock-файл | docs/01-installation.md | `node -v / npm.cmd -v` | Сверить с отчётом | v26.15.1 и 11.21.3 | Выполнено и проверено |
| 3 | CI/CD | Первый проект | Сервер стартует и выводит порт | index.js | `npm.cmd start` | Показать лог | Task Manager запущен на порту 3000 | Выполнено и проверено |
| 4 | CI/CD | Веб-сервер | Express раздаёт страницу и ассеты | src/app.js, public | `curl.exe http://localhost:3000/` | Открыть главную | Chrome и HTML 200 | Выполнено и проверено |
| 5 | CI/CD | API | HTML, задачи, статистика, здоровье | src/app.js | `curl.exe http://localhost:3000/api/tasks` | Сравнить HTML и JSON | Тесты Supertest и smoke | Выполнено и проверено |
| 6 | CI/CD | GitHub | README и ветка готовы к публикации | README.md | `git remote -v` | Получить реальный URL после push | Ссылка отсутствует | Требуется авторизация |
| 7 | CI/CD | Автотесты | Отдельные временные базы, проверки API и Chrome | tests | `npm.cmd test` | Открыть результат | 21 из 21 в main | Выполнено и проверено |
| 8 | CI/CD | GitHub Actions | Workflow создан, YAML разобран, локальные этапы пройдены | .github/workflows/ci.yml | `git show f7836e4` | Показать verify и deploy | Нужен реальный запуск Actions | Реализовано, требуется проверка |
| 9 | CI/CD | Анализ CI | Этапы разобраны локально | docs/05-cicd.md | `git push origin main` | Открыть Actions и журналы | Ссылки на прогон нет | Требуется авторизация |
| 10 | CI/CD | Обработка ошибок | Изолированное неверное ожидание и исправление | lab/ci-error | `git log -2 lab/ci-error` | Сравнить результаты в docs/17-ci-error-demo.md | Локально 21/22 и 22/22, Actions не запущен | Реализовано, требуется проверка |
| 11 | CI/CD | Подготовка | Переменные, сборка, production и тест деморежима на 3101 | render.yaml, .env.example | `node scripts/smoke.js http://127.0.0.1:3101` | Показать настройки и результаты проверки | HTML и все маршруты проверены локально | Выполнено и проверено |
| 12 | CI/CD | Render | Подготовлен бесплатный Web Service, деморежим | render.yaml | `npm ci --include=dev && npm run build` | После подключения открыть URL и /health | Сервиса и ссылки нет | Требуется авторизация |
| 13 | CI/CD | Полный цикл | После verify предусмотрены hook, проверка SHA и smoke | .github/workflows/ci.yml | `git push origin main` | Сравнить revision с коммитом | Облачная цепочка не запускалась | Реализовано, требуется проверка |
