# Практика Docker

## 1. Образы

Загружен, показан и удалён новый учебный тег. Расположение — Ubuntu 24.04.

`docker pull ubuntu:24.04 / docker image ls / docker image rm ubuntu:24.04`

Объяснить загрузку слоя и удаление тега. Deleted sha256:b70dd3c4c010…. **Выполнено и проверено**.

## 2. Первый контейнер

Повторная загрузка и запуск ls с автоматическим завершением. Расположение — tm-lab-ubuntu.

`docker run --rm ubuntu:24.04 ls /`

Найти bin, etc, usr, var. Команда завершилась успешно. **Выполнено и проверено**.

## 3. Жизненный цикл Nginx

Запуск, ps, Chrome, остановка и удаление. Расположение — tm-lab-web.

`docker run -d --name tm-lab-web -p 127.0.0.1:8081:80 nginx:alpine`

Открыть снимок nginx.png. Welcome to nginx!, stop и rm. **Выполнено и проверено**.

## 4. Свой образ

Два этапа сборки, запуск от node, проверка HTTP. Расположение — Dockerfile.

`docker build -t task-manager:local .`

Показать USER и /health. tm-own, uid=1000, status ok. **Выполнено и проверено**.

## 5. Python

Расчёт процента по трём задачам. Расположение — docker-labs/python.

`docker build -t tm-python docker-labs/python`

Выполнить docker run --rm tm-python. Выполнено 2 из 3 задач (67%). **Выполнено и проверено**.

## 6. Первый Compose

Простой Nginx на 8082 запущен и остановлен. Расположение — docker-labs/compose.

`docker compose -f docker-labs/compose/docker-compose.yml up -d`

Показать ответ, затем down с тем же -f. Welcome to nginx!, сеть удалена. **Выполнено и проверено**.

## 7. Несколько сервисов

Nginx, приложение, Redis, сеть и том, перезапуск без потерь. Расположение — docker-compose.yml, nginx/.

`docker compose up --build -d`

Проверить ps, PING и GET после down/up. 3 healthy, keyspace_hits 1, задача 15 сохранена. **Выполнено и проверено**.

## Воспроизведение

Перед заданием 1 проверить docker image ls. Удалять только собственный учебный тег, если до работы его не было. После удаления docker run снова скачал Ubuntu и напечатал содержимое корня. Флаг --rm убрал завершённый контейнер. Никакие чужие контейнеры не удалялись.

```powershell
docker ps
docker stop tm-lab-web
docker rm tm-lab-web
docker run -d --name tm-own -p 127.0.0.1:8083:3000 task-manager:local
docker exec tm-own id
curl.exe http://localhost:8083/health
docker stop tm-own
docker rm tm-own
docker compose -f docker-labs/compose/docker-compose.yml down
```

Эти команды продолжают соответствующие опыты после запуска. Первый запрос к 8083 попал в окно запуска и вернул Empty reply. После готовности /health вернул ok. В CI добавлен повтор при временных ошибках.

## Основная схема

Браузер → 127.0.0.1:8080 → nginx:80 → app:3000 → SQLite в /app/data. Только приложение читает Redis по имени redis:6379. Порты app и redis не публикуются. В Dockerfile FROM выбирает Node 24, WORKDIR задаёт /app, COPY переносит исходники, RUN устанавливает зависимости и собирает dist. Второй слой запускает node через CMD. EXPOSE описывает порт. Маппинг выполняет Compose.

```powershell
docker compose up --build -d
docker compose ps
docker compose logs --tail 20
docker compose exec nginx nginx -t
docker compose exec redis redis-cli PING
docker compose exec redis redis-cli INFO stats
docker volume inspect devops-task-manager_tasks
docker compose down
docker compose up -d --wait
```

[Состояние сервисов](evidence/services.txt). Создана отдельная проверочная запись №15. После PUT и PATCH список отражал изменения. Redis показал keyspace_hits:1, keyspace_misses:4. После down и повторного up запись сохранила текст tm-volume-edit и статус «Выполнено». После DELETE её уже не было. Основной том сохранять при остановке. Если порт занят, проверить docker ps, не останавливая чужие сервисы.
