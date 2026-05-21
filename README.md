# Akacia

Открытая платформа IT-курсов и дорожных карт. Контент хранится в Git, сайт рендерит его бесплатно.

## Стек

- **Frontend:** React, TypeScript, Vite, VKUI
- **Backend:** FastAPI, SQLAlchemy, Alembic
- **Database:** PostgreSQL
- **Infra:** Docker Compose

## Структура

```
akacia/
├── backend/     # FastAPI API
├── frontend/    # React SPA
├── content/     # Курсы и roadmaps (Git-as-CMS)
└── scripts/     # Утилиты (sync контента и т.д.)
```

## Быстрый старт

```bash
cp .env.example .env
docker compose up --build
```

- Frontend: http://localhost:5173
- API docs: http://localhost:8000/docs
- Postgres: localhost:5432

## Локальная разработка без Docker

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -e ".[dev]"
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Контент

Курсы и roadmaps лежат в `content/`. Чтобы добавить урок — создайте PR с Markdown/YAML файлами. Подробнее: [content/README.md](content/README.md).

## Лицензия

MIT
# akacia
