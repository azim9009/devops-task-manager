# Подготовка публикации и защита данных

## Что проверено 20 декабря 2026 года

Сравнены деревья файлов для всех 22 исходных коммитов. Содержимое совпало во всех 22 парах. Исходники, дизайн, тексты коммитов, порядок родителей, ветвление, слияния и даты сохранены. История в D:\DevOps-Project остаётся локальной. Только в D:\DevOps-Project-Publish адрес автора и коммитера заменён на GitHub noreply. Из-за изменения метаданных идентификаторы отличаются. Проверена целостность через git fsck --full.

Просмотрены имена файлов в истории, сообщения коммитов, текст исходников и документов, метаданные PDF и четыре снимка. Даты PDF распознаны как числовые совпадения. Личные контакты автора исключены из метаданных публикационной копии. В её истории не обнаружено паролей, приватных ключей, токенов, персональных адресов, файлов .env или пользовательских баз. .env.example содержит только примеры. Сохранён публичный логин GitHub. Автоматический поиск по шаблонам не даёт абсолютной гарантии.

Чистая установка на D, ESLint, все 21 тест API, esbuild, Chrome (9 разделов на 5 ширинах), docker compose config и сборка образа прошли. В отдельном контейнере с DEMO_MODE=true на порту 3104 проверены HTML и все маршруты. Контейнер остановлен. Workflow проверен actionlint 1.7.12. Это локальные результаты. Ссылки на удалённые проверки добавляются после их завершения.

## Сравнение версий

В документации основной папки указаны локальные номера, в копии для GitHub — номера после замены адреса. Для сверки выполните git show --stat с идентификатором из соответствующего столбца.

| Исходная история | Для GitHub | Описание |
|---|---|---|
| a62f50c | 5c2a3ab | docs:init-task-manager |
| 323de29 | b906ff8 | config: document local environment |
| 9cd8f20 | ded3858 | docs: explain local startup on Windows |
| deb3b19 | cf72c69 | feat: persist validated tasks in SQLite or PostgreSQL with optional Redis |
| d0d7c3e | 81297b4 | merge: integrate REST API |
| d9201f6 | 26c22ed | feat: build responsive Russian dashboard, task forms and preferences |
| 081cb64 | 415dc59 | merge: dashboard and task management |
| 9abf9d0 | d25018d | test: cover API, persistence and responsive browser flows with production build |
| b17d130 | 959dae4 | merge: automated checks and asset build |
| 2072a0b | 7de24b2 | feat: package Task Manager with Nginx, Redis and Docker labs |
| c775c52 | cd27c16 | merge: Docker services and labs |
| d54972e | 7740087 | ci: gate Render deploy on tests, image and SHA validation |
| 6ddb633 | 72c7007 | merge: build and release workflow |
| 35b2994 | 12630c8 | docs: set the initial lab demonstration topic |
| ac818f7 | 43bd230 | docs: propose persistence test for the demonstration |
| 6f0cc9f | afb9330 | docs: propose a cache demo from the second copy |
| 2dd2d8d | 55c0c52 | merge: resolve demo conflict by showing persistence and caching |
| f7836e4 | 2370db4 | ci: retry health probe during container startup |
| 59f030c | 7f273ad | test: demonstrate an incorrect health expectation on isolated branch |
| f6934aa | 241dfc4 | test: match health contract to HTTP 200 |
| 238847b | f53d4ac | feat: download tasks as JSON from the sidebar |
| 1506851 | d7be8b9 | docs: add Russian lab reports, screenshots, verification logs and defense PDFs |

## Перед первой отправкой

Рабочая папка для внешних операций — D:\DevOps-Project-Publish. В ней проверить git remote -v, git status и git log --all --format="%h %an %ae". Отправлять только нужные ветки. Оригинальную историю и локальную учебную копию не подключать к GitHub. Для будущих изменений работать в копии с noreply. После отправки проверить SHA на сервере и в новом клоне. Подробности — [Git](03-git.md) и [CI](17-ci-error-demo.md).
