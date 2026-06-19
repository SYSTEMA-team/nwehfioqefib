# MAISON LUMIÈRE

Статический прототип витрины модельного агентства — чистый HTML/CSS/JS, без сборки.

## Локальный запуск
Открыть `index.html` напрямую, либо поднять локальный сервер:

```bash
node .claude/static-server.js
# → http://localhost:4321
```

## Деплой
Хостится на GitHub Pages из ветки `main` (корень репозитория). Роутинг — hash-based,
пути относительные, поэтому работает и в подкаталоге `/<repo>/`.

## Структура
- `index.html` — оболочка
- `assets/css/styles.css` — стили
- `assets/js/{data.js, app.js}` — данные и логика (SPA, hash-роутер)
- `assets/photos/` — фотографии анкет
