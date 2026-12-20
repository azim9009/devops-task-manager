# Task Manager

**[Открыть Task Manager](https://devops-task-manager-t09j.onrender.com)** · [Проверить версию](https://devops-task-manager-t09j.onrender.com/health) · [Публикация после CI](https://github.com/azim9009/devops-task-manager/actions/runs/50606676246) · [Все 38 заданий](docs/14-assignment-checklist.md)

Демоверсия разделяет списки по браузерам. После простоя первый запрос может занять около минуты. Хранилище временное, используйте только учебные данные.

[![CI](https://github.com/azim9009/devops-task-manager/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/azim9009/devops-task-manager/actions/workflows/ci.yml) · [Репозиторий](https://github.com/azim9009/devops-task-manager) · [Экспорт JSON, PR №1](https://github.com/azim9009/devops-task-manager/pull/1)

Учебный проект **devops-task-manager** объединяет управление задачами, практику Git, контейнеризацию и автоматическую публикацию на Render. Интерфейс на русском языке. Node.js и Express обслуживают страницу и JSON API. Для локальных данных используется SQLite, опционально доступны Redis и PostgreSQL.

![Главная страница](docs/evidence/home.png)

## Запуск в Windows

```powershell
Set-Location D:\DevOps-Project
npm.cmd ci
npm.cmd start
```

Установка нужна при первом запуске или изменении lock-файла. Откройте [локальный сайт](http://localhost:3000) и [состояние](http://localhost:3000/health). Остановить процесс можно через Ctrl+C в том же терминале. Для Linux и Git Bash используйте npm вместо npm.cmd. Нужен Node 24 или 26.

## Через Docker Desktop

```powershell
docker compose up --build -d
docker compose ps
docker compose logs --tail 10
```

Откройте [сайт через Nginx](http://localhost:8080). Остановка — `docker compose down`. При следующем старте достаточно `docker compose up -d`. Docker хранит данные в именованном томе отдельно от локального файла data/tasks.sqlite. В обоих режимах добавляется 14 примеров только при первом создании списка. Локальная версия без входа предназначена для доверенной среды, не публикуйте порт напрямую.

## Что показать

Создание, просмотр, изменение, приоритеты, поиск по названию и описанию, фильтры, сортировку, сроки, прогресс, возврат в работу и подтверждение удаления. Имя и тема сохраняются в браузере. Список на главной показывает задачи на сегодня и будущие даты. Для просроченных есть отдельный раздел.

```powershell
npm.cmd run lint
npm.cmd test
npm.cmd run build
npm.cmd run test:ui
```

Последняя команда требует Chrome и готовой папки dist. Исходный код опубликован на GitHub. [Проверка main](https://github.com/azim9009/devops-task-manager/actions/runs/50598281203) и [проверка PR №1](https://github.com/azim9009/devops-task-manager/actions/runs/50598396770) прошли успешно. Статус развёртывания указан в [таблице заданий](docs/14-assignment-checklist.md).

## Материалы

[Подготовка публикации и сопоставление 22 коммитов](docs/18-publication.md).

- [Структура и навигация](docs/02-project-structure.md) · [Установка](docs/01-installation.md) · [Команды](docs/15-commands.md)
- [Git](docs/03-git.md) · [Docker](docs/04-docker.md) · [CI/CD](docs/05-cicd.md) · [Render](docs/11-render.md)
- [Интерфейс](docs/06-frontend.md) · [Сервер](docs/07-backend.md) · [База](docs/08-database.md) · [API](docs/09-api.md)
- [Тесты](docs/10-testing.md) · [Ошибка CI](docs/17-ci-error-demo.md) · [38 заданий](docs/14-assignment-checklist.md)
- [Защита](docs/12-defense.md) · [Вопросы](docs/13-control-questions.md) · [Отчёт](docs/16-report.md) · [PDF](docs/pdf)
