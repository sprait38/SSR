# Skillbox M9 — оптимизация загрузки страницы и SSR

Набор практических заданий по оптимизации загрузки React-приложения и переносу
на серверный рендеринг (Next.js). Источник данных — бесплатное API
[JSONPlaceholder](https://jsonplaceholder.typicode.com).

## Структура проекта

| Каталог            | Описание                                                                                     | Стек                                                                    |
| ------------------ | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Корень             | Базовое SPA: страницы рендерятся на клиенте, данные загружаются через `fetch` в `useEffect`  | React 18, TypeScript, Vite 5, Ant Design 5, React Router 6              |
| `Task_1/`          | То же SPA с code splitting: страницы подгружаются через `React.lazy()` + `Suspense`           | React 18, TypeScript, Vite 5, Ant Design 5                               |
| `Task_2/next_app/` | Приложение на серверном рендеринге: серверные компоненты сами запрашивают данные              | Next.js 16, React 19, TypeScript, Ant Design 6                           |

## Страницы

- `/` — главная (Home)
- `/posts` — список постов
- `/albums` — альбомы пользователя 1 с фотографиями
- `/todos` — задачи пользователя 1

Используемые эндпоинты JSONPlaceholder: `/posts`, `/users/1/albums`,
`/albums/:id/photos`, `/users/1/todos`.

## Запуск

### Базовое приложение (корень) и Task_1

```bash
npm install
npm run dev        # режим разработки, http://localhost:5173
```

### Task_2 (Next.js)

```bash
cd Task_2/next_app
npm install
npm run dev        # режим разработки, http://localhost:3000
```

## Скрипты

| Команда                                    | Назначение                                              |
| ------------------------------------------ | ------------------------------------------------------- |
| `npm run dev`                              | запуск dev-сервера (Vite / Next.js)                     |
| `npm run build`                            | production-сборка (`tsc` + `vite build` / `next build`) |
| `npm run lint`                             | проверка кода ESLint                                    |
| `npm run preview` / `npm start`            | запуск собранного приложения                            |

## Особенности Task_2 (Next.js)

- **App Router** — маршруты `app/posts`, `app/albums`, `app/todos`; списки
  рендерятся серверными компонентами (`async`), данные приходят сразу в HTML.
- **`src/proxy.ts`** — добавляет заголовок `x-next-pathname` с текущим путём,
  чтобы серверная разметка подсвечивала активный пункт меню
  (в Next.js 16 соглашение `middleware.ts` переименовано в `proxy.ts`).
- **`AntdRegistry`** — корректная стилизация Ant Design при SSR.
- **`loading.tsx` / `error.tsx`** — fallback-состояния и экран ошибки
  с кнопкой «Попробовать снова».
- **React Compiler** включён (`reactCompiler: true` в `next.config.ts`).
