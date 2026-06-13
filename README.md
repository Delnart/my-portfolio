# Портфоліо — Next.js + NestJS

Темний one-page сайт-портфоліо в термінальній естетиці: паралакс, друкарські анімації,
дві мови (UA/EN) та окрема сторінка адмінки `/admin` із входом за паролем.

## Структура

```
apps/
  web/   — Next.js 15: публічний сайт + /admin (вхід за паролем)
  api/   — NestJS 11: REST API, Prisma + PostgreSQL
docker-compose.yml      — прод: db + api + web
docker-compose.dev.yml  — лише PostgreSQL для розробки
```

- Увесь контент (профіль, стек, проєкти, досвід) живе в базі й редагується через адмінку.
- Повідомлення з форми звʼязку зберігаються в базі — читаються у вкладці «Пошта» адмінки.
- Неіснуючі сторінки (404) автоматично перекидають на головну.
- Посилання на адмінку ніде на сайті немає — заходь напряму: `/admin`.

## Швидкий старт (локальна розробка)

```powershell
# 1. Залежності
npm install

# 2. Налаштування
Copy-Item .env.example .env
# відкрий .env і запиши ADMIN_PASSWORD та JWT_SECRET

# 3. База даних (потрібен запущений Docker Desktop)
npm run db:up
npm run db:migrate     # створює/оновлює таблиці
npm run db:seed        # наповнює демо-контентом

# 4. Два термінали:
npm run dev:api        # API → http://localhost:4000/api
npm run dev:web        # сайт → http://localhost:3000
```

Адмінка: http://localhost:3000/admin — пароль із `ADMIN_PASSWORD` у `.env`.

## Деплой на VPS (Docker)

```bash
git clone <твій-репозиторій> && cd portfolio
cp .env.example .env   # заповни ADMIN_PASSWORD, JWT_SECRET, POSTGRES_PASSWORD
docker compose up -d --build
```

Сайт підніметься на порту **3000**. Далі постав перед ним reverse-proxy з HTTPS
(Caddy — найпростіше, автоматичні сертифікати):

```
# /etc/caddy/Caddyfile
your-domain.com {
    reverse_proxy localhost:3000
}
```

## Змінні оточення (.env)

| Змінна | Опис |
|---|---|
| `POSTGRES_PASSWORD` | Пароль PostgreSQL (для docker compose) |
| `DATABASE_URL` | Підключення до бази (локальна розробка) |
| `ADMIN_PASSWORD` | Пароль входу в адмінку `/admin` — постав довгий і випадковий |
| `JWT_SECRET` | Випадковий довгий рядок для підпису токенів |
| `API_URL` | URL API для фронтенду (локально `http://localhost:4000`) |

## Корисні команди

```powershell
npm run db:up        # підняти dev-базу (docker)
npm run db:migrate   # застосувати зміни схеми Prisma
npm run db:seed      # демо-дані (не перетирає існуючі)
npm run build        # збірка обох застосунків
```
