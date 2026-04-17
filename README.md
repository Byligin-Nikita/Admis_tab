## AI dating (React + Express + PostgreSQL + Prisma)

Полноценное веб‑приложение:

- **Публичная страница**: `http://localhost:5173/` — таблица всех записей, автообновление (polling) каждые 5 секунд (можно отключить).
- **Админка**: `http://localhost:5173/admin` — создание/редактирование/удаление записей.
- **Сквозная нумерация**: 1, 2, 3… по порядку записей (**сортировка по `id ASC`** на бэке).

### Стек (как требовалось)

- **Frontend**: React 18 + Vite, JavaScript (без TypeScript), `fetch`
- **Backend**: Express.js (порт `5001`)
- **DB**: PostgreSQL
- **ORM**: Prisma Client
- **Стили**: CSS Modules (+ небольшой global CSS)

## Структура

```text
project-root/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── routes/
│   │   └── entries.js
│   ├── index.js
│   ├── prismaClient.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── EntryForm.jsx
│   │   │   ├── EntryTable.jsx
│   │   │   └── PublicTable.jsx
│   │   ├── pages/
│   │   │   ├── Admin.jsx
│   │   │   └── Public.jsx
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Быстрый старт (Windows/Linux/macOS)

### Запуск всего проекта одной командой (Docker Compose)

В корне проекта выполните:

```bash
docker compose up --build
```

После старта будут доступны:

- `http://localhost:5173/` — frontend
- `http://localhost:5173/admin` — админка
- `http://localhost:5001/health` — backend healthcheck

Остановка:

```bash
docker compose down
```

Остановка с удалением тома базы:

```bash
docker compose down -v
```

### 1) PostgreSQL

Нужна база `ai_dating` (можно создать вручную в pgAdmin / psql).

### 2) Backend (Express + Prisma)

Откройте терминал в `backend/`:

```bash
npm install
```

Проверьте `backend/.env` (пример уже создан):

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/ai_dating?schema=public"
```

Сгенерируйте Prisma Client и сделайте миграцию:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

Запуск бэка:

```bash
npm run dev
```

Проверка:

- `GET` `http://localhost:5001/health`
- `GET` `http://localhost:5001/api/entries`

### 3) Frontend (Vite + React)

Откройте терминал в `frontend/`:

```bash
npm install
npm run dev
```

Открыть в браузере:

- `http://localhost:5173/`
- `http://localhost:5173/admin`

## API (порт 5001)

- **GET** `/api/entries` → массив записей, сортировка `id ASC`
- **POST** `/api/entries` → `{ theme, example, tool }` (все поля обязательны) → созданная запись
- **PUT** `/api/entries/:id` → `{ theme, example, tool }` → обновлённая запись
- **DELETE** `/api/entries/:id` → `{ success: true }`

Ошибки возвращаются JSON‑ом: `{ "error": "..." }` со статусами **400/404/500**.

## Примечания

- **CORS** на бэке разрешает `http://localhost:5173` и `http://localhost:3000`.
- Фронтенд по умолчанию ходит на API `http://localhost:5001`. При необходимости можно переопределить:

```bash
# в frontend/ (PowerShell)
$env:VITE_API_BASE="http://localhost:5001"
npm run dev
```

```bash
# в frontend/ (cmd.exe)
set VITE_API_BASE=http://localhost:5001 && npm run dev
```

```bash
# в frontend/ (macOS/Linux)
VITE_API_BASE="http://localhost:5001" npm run dev
```

