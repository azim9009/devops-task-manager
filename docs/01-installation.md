# Подготовка среды

Рабочая система — Windows 11 Pro x64. В D:\DevOps-Project до работы уже были .git без коммитов, package.json, package-lock.json и node_modules с Express. Репозиторий сохранён. Имя и почта Git уже заданы. Повторная установка системных программ не понадобилась.

## Проверенные версии

- Git 2.56.1.windows.2. Редактор — VS Code по описанию среды.
- Node v26.15.1, npm 11.21.3. Для контейнера и CI выбран Node 24.
- Docker CLI 29.10.2, Docker Compose v5.8.1. Данные Docker Desktop расположены в D:\DockerData\disk\docker_data.vhdx. Переноса не было.
- Google Chrome найден, использован для автоматических проверок.

## Если развернуть на другом ПК

Установите Git for Windows, Node 24 или 26 с npm, VS Code и Chrome. Для контейнерной части установите Docker Desktop с WSL 2, запустите Linux-контейнеры и дождитесь доступности docker info. Для обычного запуска Docker не обязателен. Загрузите копию проекта с lock-файлом в отдельный каталог и откройте терминал в корне.

```powershell
git --version
git status
node -v
npm.cmd -v
docker --version
docker compose version
docker info
npm.cmd ci
npm.cmd start
```

В PowerShell используйте npm.cmd. В среде автоматизации PowerShell завершался с ошибкой CET, команды выполнены через cmd.exe. Политика выполнения не менялась. При отсутствии .env сообщение Node о пропущенном файле допустимо. Для изменения настроек скопируйте .env.example в новый .env и укажите только нужные параметры. Для NODE_ENV=production сначала выполните npm.cmd run build. Не меняйте глобальные параметры Git при наличии верных значений.

Если старт не удался, проверьте доступность порта через `netstat -ano | findstr :3000`, права на каталог data и версию Node. При необходимости выберите другой PORT в .env.
