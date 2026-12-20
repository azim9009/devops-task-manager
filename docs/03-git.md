# Практика Git

## 1. Инициализация

Сохранён существующий .git, master переименована в main. Расположение — .git.

`git status`

Показать ветку и состояние. Изначально No commits yet, затем чистая main. **Выполнено и проверено**.

## 2. Первый коммит

Записаны описание и исключения. Расположение — README.md, .gitignore.

`git show 5c2a3ab`

Открыть первый снимок. 5c2a3ab. **Выполнено и проверено**.

## 3. Отслеживание

Новое имя сначала неизвестно Git, после add попало в индекс. Расположение — .env.example.

`git status --short`

Сравнить ?? и A. evidence/tracking.txt. **Выполнено и проверено**.

## 4. Настройка

Проверены имя и почта, изменения не нужны. Расположение — Настройки Git.

`git config user.name / git config user.email`

Показать имя, почту не публиковать отдельно. azim9009, оба значения заданы. **Выполнено и проверено**.

## 5. История

Описание дополнено инструкцией запуска, затем документацией. Расположение — README.md.

`git log --oneline -- README.md`

Сопоставить версии одного файла. 5c2a3ab и ded3858. **Выполнено и проверено**.

## 6. Анализ изменений

Сохранены различия до и после индексирования. Расположение — docs/evidence.

`git diff / git diff --staged`

Сравнить добавленные строки. before.txt и staged.txt. **Выполнено и проверено**.

## 7. Ветки

Код, экран, тесты, контейнеры и CI разнесены по веткам. Расположение — feature/*.

`git branch -v`

Открыть backend. cf72c69. **Выполнено и проверено**.

## 8. Переключение

Проверено отсутствие src/app.js в main перед слиянием. Расположение — main и feature/backend.

`git diff --name-status ded3858 cf72c69`

Найти добавленный файл. Backend absent on main. **Выполнено и проверено**.

## 9. Слияние

Реальные merge-коммиты с двумя родителями. Расположение — main.

`git show --stat 81297b4`

Показать появление маршрутов. 81297b4. **Выполнено и проверено**.

## 10. Граф истории

Сохранён снимок графа до сдачи документов. Расположение — docs/evidence/graph.txt.

`git log --oneline --graph --all --decorate`

Найти разветвление и слияние. Граф содержит пять feature-слияний. **Выполнено и проверено**.

## 11. Создание GitHub

Создан публичный репозиторий, подключён origin. GitHub и Publish/.git/config.

`git remote -v`

Сверить владельца и адрес. [Репозиторий](https://github.com/azim9009/devops-task-manager). **Выполнено и проверено**.

## 12. Публикация

Отправлена main с адресом noreply. origin/main.

`git push -u origin main`

Сравнить SHA. [Первый push 62543c6](https://github.com/azim9009/devops-task-manager/commit/62543c6). **Выполнено и проверено**.

## 13. Клонирование с GitHub

Клон GitHub проверен через fsck и ls-files. D:\DevOps-Project-Clone.

`git clone https://github.com/azim9009/devops-task-manager.git D:\DevOps-Project-Clone`

Показать README, src, Dockerfile и PDF. HEAD 62543c6 совпал с GitHub. **Выполнено и проверено**.

## 14. Синхронизация с GitHub

Ссылки и значок CI добавлены в README. main и клон.

`git push origin main`

Сравнить git rev-parse HEAD и git ls-remote origin main. [Синхронизация d347bb5](https://github.com/azim9009/devops-task-manager/commit/d347bb5). **Выполнено и проверено**.

## 15. Получение изменений

Во второй копии fetch обновил shared/main, pull переместил локальную main. Расположение — D:\DevOps-Project-Lab.

`git fetch shared / git pull --ff-only shared main`

Показать состояние до pull и после. behind 3, затем 55c0c52. **Выполнено и проверено**.

## 16. Совместная работа

Две локальные копии одного проекта, один автор, обмен через shared. Расположение — lab/second-copy и main.

`git log --graph --all --oneline`

Сравнить предложения обеих копий. afb9330 и 43bd230, общий итог 55c0c52. **Выполнено и проверено**.

## 17. Конфликт

Оба предложения объединены в одной строке. Расположение — docs/merge-example.txt.

`git show --cc 55c0c52`

Сравнить с evidence/conflict.txt. UU и отдельный коммит 55c0c52. **Выполнено и проверено**.

## 18. Pull Request

Открыт черновик выгрузки JSON в main. feature/export-json.

`git diff main...feature/export-json`

Открыть Files changed и Checks. [PR №1](https://github.com/azim9009/devops-task-manager/pull/1). **Выполнено и проверено**.

## Как читать доказательства

В [первом статусе](evidence/tracking.txt) два вопросительных знака указывают на новый файл. Буква A в первом столбце означает, что он подготовлен к коммиту. [Обычный diff](evidence/before.txt) сравнивает рабочий каталог с индексом, [staged](evidence/staged.txt) сравнивает индекс с HEAD. В обоих сохранённых выводах добавлены одинаковые четыре строки про локальный запуск, поскольку между проверками был только git add.

В [графе](evidence/graph.txt) звёздочка означает коммит. Разветвление показывает независимую работу. В 415dc59 соединились прежняя main и 26c22ed. Ветки экспорта и демонстрации ошибки остались отдельно. Граф снят перед коммитом отчёта.

### Симуляция без второго автора

В корне проекта выполнено `git clone --no-hardlinks -o shared . D:\DevOps-Project-Lab`. В копии создана ветка lab/second-copy, предложение о Redis отправлено командой `git push shared lab/second-copy`. В основной папке та же строка изменена на SQLite. При `git merge lab/second-copy` появились [маркеры конфликта](evidence/conflict.txt). Маркеры убраны, в строке оставлены обе темы. После git add и git commit обе истории сохранены. В копии выполнены git switch main, git fetch shared, git status -sb, git pull --ff-only shared main. Fetch обновил ссылки без изменения файлов. Pull передвинул локальную ветку до 55c0c52. Это симуляция двух рабочих мест одного студента.

### Проверка удалённой синхронизации

Публикация выполнена из D:\DevOps-Project-Publish. Перед отправкой сверены все 22 пары деревьев и адреса noreply. Идентификаторы для GitHub приведены в [таблице](18-publication.md). В основной папке сохранилась исходная история. Удалённые команды выполняются из публикационной копии или клона.

После первого push команда git ls-remote origin refs/heads/main вернула 62543c6. Отдельный клон на D получил тот же SHA. В README добавлены ссылки на подтверждённые проверки. После отправки d347bb5 во второй папке git fetch origin показал обновление origin/main. Команда git status -sb вернула behind 1. Только после git pull --ff-only origin main рабочая ветка перешла на d347bb5. Проверена идентичность с удалённой main.

[Черновик PR №1](https://github.com/azim9009/devops-task-manager/pull/1) содержит коммит f53d4ac, 13 добавленных строк в public/js/app.js. Изменение оставлено для проверки, без слияния. Ошибочная версия в lab/ci-error не затронула main.
