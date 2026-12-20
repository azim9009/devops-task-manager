# Практика CI/CD

## 1. Понятия

Пять ответов с примерами. Расположение — docs/13-control-questions.md.

`Открыть раздел CI/CD`

Объяснить CI и оба смысла CD. Ответы 25–29. **Выполнено и проверено**.

## 2. Среда

Проверены версии, рабочая папка и lock-файл. Расположение — docs/01-installation.md.

`node -v / npm.cmd -v`

Сверить с отчётом. v26.15.1 и 11.21.3. **Выполнено и проверено**.

## 3. Первый проект

Сервер стартует и выводит порт. Расположение — index.js.

`npm.cmd start`

Показать лог. Task Manager запущен на порту 3000. **Выполнено и проверено**.

## 4. Веб-сервер

Express раздаёт страницу и ассеты. Расположение — src/app.js, public.

`curl.exe http://localhost:3000/`

Открыть главную. Chrome и HTML 200. **Выполнено и проверено**.

## 5. API

HTML, задачи, статистика, здоровье. Расположение — src/app.js.

`curl.exe http://localhost:3000/api/tasks`

Сравнить HTML и JSON. Тесты Supertest и smoke. **Выполнено и проверено**.

## 6. GitHub

Код и README доступны на GitHub. README.md.

`git remote get-url origin`

Открыть вкладку Code. [GitHub](https://github.com/azim9009/devops-task-manager). **Выполнено и проверено**.

## 7. Автотесты

Отдельные временные базы, проверки API и Chrome. Расположение — tests.

`npm.cmd test`

Открыть результат. 21 из 21 в main. **Выполнено и проверено**.

## 8. GitHub Actions

Проверены события push и pull_request. .github/workflows/ci.yml.

`git push origin main`

Показать verify. Успешны [запуск №1](https://github.com/azim9009/devops-task-manager/actions/runs/50598281203) и [запуск №4](https://github.com/azim9009/devops-task-manager/actions/runs/50598396770). **Выполнено и проверено**.

## 9. Анализ CI

Изменён README, все шаги разобраны. docs/evidence/github-actions.md.

`git show d347bb5`

Показать время и статус шагов. [запуск №6](https://github.com/azim9009/devops-task-manager/actions/runs/50598530605) · verify 48 с. **Выполнено и проверено**.

## 10. Обработка ошибок

Ожидание 503 исправлено на 200. lab/ci-error.

`git log -2 lab/ci-error`

Сравнить npm test. [запуск №2](https://github.com/azim9009/devops-task-manager/actions/runs/50598296037) и [запуск №5](https://github.com/azim9009/devops-task-manager/actions/runs/50598472146). **Выполнено и проверено**.

## 11. Подготовка

Переменные, сборка, production и тест деморежима на 3101. Расположение — render.yaml, .env.example.

`node scripts/smoke.js http://127.0.0.1:3101`

Показать настройки и результаты проверки. HTML и все маршруты проверены локально. **Выполнено и проверено**.

## 12. Render

[Сервис Free](https://devops-task-manager-t09j.onrender.com) создан по параметрам render.yaml. После успешного [запуска №8](https://github.com/azim9009/devops-task-manager/actions/runs/50599010098) опубликована версия b1e8d91. Браузер показал 14 задач. Проверены /health, HTML, статистика и все операции с задачами. **Выполнено и проверено**.

## 13. Полный цикл

[Запуск №9](https://github.com/azim9009/devops-task-manager/actions/runs/50606676246) получил изменение public/index.html в main. После verify задание deploy передало SHA 2d27760 в Render. Новая версия подтверждена по /health, HTML и тесту scripts/smoke.js. **Выполнено и проверено**.

## Как читать журнал запуска №6

В Actions открыть CI, выбрать SHA, затем verify. Checkout получает исходники в чистом каталоге. Setup-node выбирает Node 24 и кеширует пакеты. npm ci воспроизводит версии из lock-файла. ESLint выявляет ошибки переменных. Node Test Runner проверяет API и хранение. esbuild формирует dist. Chrome тестирует собранный интерфейс. Compose проверяет YAML, Docker строит образ, запускает его и запрашивает здоровье, HTML и 14 задач. Последний шаг убирает временный контейнер даже при ошибке.

Зависимость needs: verify блокирует публикацию при неуспешной проверке. deploy работает только на push в main после явного включения. Перед вызовом проверяется актуальная вершина main. В hook указывается ref проверенного коммита. После обновления /health должен показать именно этот SHA, затем запускается scripts/smoke.js. Настройка описана в [инструкции Render](11-render.md).

Подробные результаты и длительность этапов приведены в [отчёте Actions](evidence/github-actions.md). Подготовка к публикации описана в [главе 18](18-publication.md).
