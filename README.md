# STARWARS

Короткий опис
- Проєкт на Vue + TypeScript, який витягує дані з API Star Wars (SWAPI) і відображає інформацію про фільми.
- Реалізація частин на Node/pnpm; код містить комбінацію TypeScript і JavaScript.

Технології
- TypeScript
- Vue
- Tailwind CSS
- pnpm
- Fetch API (використовується в `src/features/sagaSection/composables/api/films.ts`)

Початок роботи (локально)
1. Клонувати репозиторій:
   - `git clone https://github.com/PetroFx7/STARWARS.git`
2. Перейти в папку проєкту:
   - `cd STARWARS`
3. Встановити залежності:
   - `pnpm install`
4. Запустити у режимі розробки:
   - `pnpm run dev`
5. Зібрати для продакшну:
   - `pnpm run build`

Стандартні скрипти (приклади)
- `pnpm run dev` — запуск в режимі розробки
- `pnpm run build` — збірка проєкту
- `pnpm run lint` — перевірка лінтером
- `pnpm run test` — запуск тестів

Структура проекту (важливі файли/папки)
- `src/` — основний код
- `src/features/` — функціональні модулі
- `src/features/sagaSection/composables/api/films.ts` — зв\'язок з SWAPI для фільмів
- `package.json` — скрипти та залежності
- `tsconfig.json` — налаштування TypeScript

API
- Використовується офіційний SWAPI: `https://swapi.dev/api/films/`
- Основні функції (див. `src/features/sagaSection/composables/api/films.ts`):
  - отримання всіх фільмів
  - отримання фільму за id
    
Контакти
- Репозиторій: `https://github.com/PetroFx7/STARWARS`
