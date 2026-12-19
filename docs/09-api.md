# HTTP API

Локальный адрес — http://localhost:3000. Для Compose замените порт на 8080. Отправляйте JSON с Content-Type application/json. В демонстрации сохраняйте cookie между запросами. В примерах номер 15 условный, используйте id из POST.

| Метод и путь | Параметр или тело | Результат |
|---|---|---|
| GET / | Без параметров | 200, HTML с заголовком Task Manager |
| GET /health | Без параметров | 200, {"status":"ok","demo":false,"revision":"local","cache":"disabled"} |
| GET /api/tasks | ?q=Git&category=DevOps | 200, массив задач или [] |
| GET /api/tasks/15 | Положительный id | 200, одна задача |
| POST /api/tasks | {"title":"Проверить сайт"} | 201, полная запись с id |
| PUT /api/tasks/15 | {"title":"Проверить API","priority":"Высокий"} | 200, обновлённая запись |
| PATCH /api/tasks/15/status | {"status":"Выполнено"} | 200, запись с новым статусом |
| DELETE /api/tasks/15 | Без тела | 204, пустое тело |
| GET /api/statistics | ?today=2026-12-19 | 200, {"total":14,"active":9,"done":5,"overdue":2,"percent":36} для исходного набора в день проверки |

Пример формы ответа POST с условными датами и номером.

```json
{
  "id": 15, "title": "Проверить сайт", "description": "",
  "category": "Другое", "priority": "Средний", "status": "К выполнению",
  "dueDate": null, "createdAt": "2026-12-19T12:00:00.000Z",
  "updatedAt": "2026-12-19T12:00:00.000Z"
}
```

Список также принимает status и priority. q ищет подстроку без учёта регистра. PUT заменяет редактируемые поля, пропущенные получают значения по умолчанию. Даты создания и id менять нельзя. Статус выбирается из «К выполнению», «В процессе», «Выполнено». Ошибка 400 означает некорректный запрос, 403 — запрещённую межсайтовую запись, 404 — отсутствие записи или пути, 413 — превышение размера, 500 — внутреннюю ошибку. Пример ответа при неизвестном номере — `{"error":"Задача не найдена"}`.

## Пример полного цикла в PowerShell

```powershell
$base = 'http://localhost:3000/api/tasks'
$data = @{title='API demo'} | ConvertTo-Json
$t = Invoke-RestMethod -Uri $base -Method Post -ContentType 'application/json' -Body $data
$path = "$base/$($t.id)"
Invoke-RestMethod -Uri $path
Invoke-RestMethod -Uri $path -Method Put -ContentType 'application/json' -Body '{"title":"API demo 2"}'
$status = [Text.Encoding]::UTF8.GetBytes('{"status":"Выполнено"}')
Invoke-RestMethod -Uri "$path/status" -Method Patch -ContentType 'application/json' -Body $status
Invoke-RestMethod -Uri $path -Method Delete
```

Сценарий удаляет только созданный им пример. В scripts/smoke.js аналогичная проверка для изолированного деморежима.
