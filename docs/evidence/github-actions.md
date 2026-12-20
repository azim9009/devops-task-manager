# GitHub Actions • 20 декабря 2026 года

[Репозиторий](https://github.com/azim9009/devops-task-manager) · [Проверки](https://github.com/azim9009/devops-task-manager/actions) · [Черновик PR №1](https://github.com/azim9009/devops-task-manager/pull/1)

| Запуск | Ветка | SHA | Событие | Итог |
|---|---|---|---|---|
| [№1](https://github.com/azim9009/devops-task-manager/actions/runs/50598281203) | main | 62543c6 | push | success |
| [№2](https://github.com/azim9009/devops-task-manager/actions/runs/50598296037) | lab/ci-error | 7f273ad | push | failure |
| [№3](https://github.com/azim9009/devops-task-manager/actions/runs/50598299011) | feature/export-json | f53d4ac | push | success |
| [№4](https://github.com/azim9009/devops-task-manager/actions/runs/50598396770) | feature/export-json | f53d4ac | pull_request | success |
| [№5](https://github.com/azim9009/devops-task-manager/actions/runs/50598472146) | lab/ci-error | 241dfc4 | push | success |
| [№6](https://github.com/azim9009/devops-task-manager/actions/runs/50598530605) | main | d347bb5 | push | success |
| [№7](https://github.com/azim9009/devops-task-manager/actions/runs/50598692717) | main | 4b0237e | push | success |

## Разбор запуска №6

Отдельный коммит d347bb5 добавил в README ссылки на проверки и PR. Push инициировал [проверку main](https://github.com/azim9009/devops-task-manager/actions/runs/50598530605). Задание verify прошло за 50 с. Продолжительность шагов указана с точностью до секунды. Значение 0 означает, что отметки начала и конца попали в одну секунду.

| Шаг | Секунды | Статус |
|---|---:|---|
| Set up job | 0 | success |
| Run actions/checkout@v4 | 1 | success |
| Run actions/setup-node@v4 | 4 | success |
| Run npm ci | 4 | success |
| Run npm run lint | 1 | success |
| Run npm test | 2 | success |
| Run npm run build | 1 | success |
| Run npm run test:ui | 13 | success |
| Run docker compose config -q | 0 | success |
| Run docker build -t task-manager:ci . | 19 | success |
| Проверить готовность контейнера | 3 | success |
| Остановить временный контейнер | 0 | success |
| Post Run actions/setup-node@v4 | 0 | success |
| Post Run actions/checkout@v4 | 0 | success |
| Complete job | 0 | success |

В этом запуске deploy пропущен, так как интеграция с Render ещё не включалась. Проверки Docker выполнили запросы к локальному контейнеру на runner GitHub. Предупреждение об устаревшей среде Node 20 для checkout и setup-node устранено в коммите 4b0237e. Версии действий закреплены по SHA, повторная проверка №7 успешна.

## Демонстрация ошибки

В [журнале №2](https://github.com/azim9009/devops-task-manager/actions/runs/50598296037/job/156127251950) шаг npm test завершился кодом 1. Приведён фрагмент без служебных путей.

~~~text
CI demo: health contract
tests 22
pass 21
fail 1
Error: expected 503 "Service Unavailable", got 200 "OK"
Process completed with exit code 1.
~~~

Задание deploy пропущено. В [повторном запуске №5](https://github.com/azim9009/devops-task-manager/actions/runs/50598472146/job/156127805957) прошли тесты, сборка и проверка контейнера. Ветка lab/ci-error не сливалась с main.
