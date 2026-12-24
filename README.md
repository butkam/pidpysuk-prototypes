# Прототипи Підписюка

Клікабельні HTML-прототипи на вигаданих даних. Репозиторій публічний, тож справжніх даних і ключів тут бути не повинно.

| Прототип | Посилання |
| --- | --- |
| Підпис через Дію, телефон | https://butkam.github.io/pidpysuk-prototypes/signing/ |
| Створення маршруту, комп’ютер | https://butkam.github.io/pidpysuk-prototypes/route/ |
| Твоя черга підписувати, комп’ютер | https://butkam.github.io/pidpysuk-prototypes/turn/ |

## Як додати прототип

1. Створи папку з `index.html`.
2. Додай рядок у головний `index.html` і в цю таблицю.
3. Запуш у `main`: GitHub Pages оновиться сам.

## Локально

```bash
python3 -m http.server 8000
```

Маршрут збирається з `route/source`, черга з `turn/source`: `npm install`, потім `bash build.sh`.
