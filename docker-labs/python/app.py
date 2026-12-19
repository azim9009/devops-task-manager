"""Мини-отчёт по трём демонстрационным задачам."""
tasks = [
    ("Изучить команды Git", "Выполнено"),
    ("Создать Dockerfile", "Выполнено"),
    ("Настроить GitHub Actions", "К выполнению"),
]
done = sum(status == "Выполнено" for _, status in tasks)
print(f"Выполнено {done} из {len(tasks)} задач ({done / len(tasks):.0%})")
