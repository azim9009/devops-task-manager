# Команды для защиты

## 01  Локальный запуск

Windows PowerShell. npm.cmd ci требуется в новой копии и после изменений зависимостей. Остановка сервера — Ctrl+C в его терминале.

```
Set-Location D:\DevOps-Project
node -v
npm.cmd -v
npm.cmd ci
npm.cmd start
```

Адрес — http://localhost:3000. Во втором терминале из корня проекта выполните проверки.

```
curl.exe http://localhost:3000/health
curl.exe http://localhost:3000/api/tasks
curl.exe http://localhost:3000/api/statistics
npm.cmd run lint
npm.cmd test
npm.cmd run build
npm.cmd run test:ui
```

## 02  Основной Docker Compose

```
docker compose config -q
docker compose up --build -d
docker compose ps
docker compose logs --tail 10
docker compose exec nginx nginx -t
docker compose exec redis redis-cli PING
docker compose exec redis redis-cli INFO stats
curl.exe http://localhost:8080/health
docker volume inspect devops-task-manager_tasks
```

Открыть http://localhost:8080. Остановка сохраняет том, повторный запуск подключает его снова.

```
docker compose down
docker compose up -d --wait
```

## 03  История Git

```
git status -sb
git branch -v
git remote -v
git log --oneline --graph --all --decorate
git show --stat 81297b4
git show --cc 55c0c52
git diff
git diff --staged
git diff main...feature/export-json
git log -2 --oneline lab/ci-error
```

Во второй локальной копии shared указывает на основной проект. Первая команда только загружает ссылки. Последняя обновляет main, если можно продвинуть её без дополнительного слияния.

```
git -C D:\DevOps-Project-Lab fetch shared
git -C D:\DevOps-Project-Lab status -sb
git -C D:\DevOps-Project-Lab pull --ff-only shared main
```

## 04  Лабораторные примеры

```
docker image ls
docker run --rm ubuntu:24.04 ls /
docker build -t task-manager:local .
docker build -t tm-python docker-labs/python
docker run --rm tm-python
docker compose -f docker-labs/compose/docker-compose.yml up -d
curl.exe http://localhost:8082/
docker compose -f docker-labs/compose/docker-compose.yml down
```

## 05  Работа с GitHub

Отправку выполняйте только из копии с noreply. Перед push проверьте аккаунт, origin и адреса в истории. Подключение origin описано в главе 03.

```
Set-Location D:\DevOps-Project-Publish
git remote -v
git log -1 --format="%h %an %ae"
git ls-remote origin refs/heads/main
git log -2 origin/lab/ci-error
git diff origin/main...origin/feature/export-json
git fetch origin
git pull --ff-only origin main
```

Репозиторий — https://github.com/azim9009/devops-task-manager. В Actions сравните №2 и №5. В Pull requests откройте №1.

## 06  Проверка сайта на Render

Из папки проекта в PowerShell проверьте состояние сайта. При первом обращении после простоя дождитесь пробуждения сервиса.

```
$site = 'https://devops-task-manager-t09j.onrender.com'
$health = Invoke-RestMethod "$site/health" -TimeoutSec 120
$health
$repo = 'https://github.com/azim9009/devops-task-manager.git'
$head = (git ls-remote $repo refs/heads/main).Split()[0]
$health.revision -eq $head
node scripts/smoke.js $site
```

После успешной публикации сравнение возвращает True. Проверка smoke должна подтвердить HTML и все маршруты. Если получено False, откройте Actions и проверьте, завершился ли последний запуск deploy для main.

В запуске №9 код прошёл verify раньше, чем начался deploy. В /health вместо b1e8d91 появился 2d27760. Номер текущей версии меняется при каждом новом выпуске. На защите откройте последний успешный запуск и сравните полные SHA.
