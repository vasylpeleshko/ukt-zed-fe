# UKT-ZED Classifier — Frontend

React UI для класифікації товарів за кодом **УКТ ЗЕД**.

**Backend:** [https://ukt-zed.onrender.com](https://ukt-zed.onrender.com)

## Стек

- Vite · React 19 · TypeScript
- TanStack Query
- CSS

## Локальний запуск

```bash
cp .env.example .env
npm install
npm run dev
```

[http://localhost:5173](http://localhost:5173) — Vite proxy `/api` → `localhost:3001`.

Для роботи з production API локально:

```env
VITE_UKTZED_API_URL=https://ukt-zed.onrender.com/api/v1
```

## Деплой (безкоштовно) — Vercel

1. Зайдіть на [vercel.com](https://vercel.com) → **Add New Project** → імпортуйте `vasylpeleshko/ukt-zed-fe`
2. Framework Preset: **Vite** (авто)
3. Environment Variables:
   - `VITE_UKTZED_API_URL` = `https://ukt-zed.onrender.com/api/v1`
   - (опційно) `VITE_UKTZED_API_KEY` = ваш ключ
4. **Deploy**

Альтернативи: [Netlify](https://netlify.com), [Cloudflare Pages](https://pages.cloudflare.com), Render Static Site.

## Змінні оточення

| Змінна | Опис |
|--------|------|
| `VITE_UKTZED_API_URL` | Base URL API (`…/api/v1`) |
| `VITE_UKTZED_API_KEY` | `X-API-Key`, якщо увімкнено на бекенді |

## Скрипти

```bash
npm run dev
npm run build
npm run preview
```
