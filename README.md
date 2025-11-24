# STARWARS

Короткий опис
- Проєкт на Vue + TypeScript, який витягує дані з API Star Wars (SWAPI) і відображає інформацію про фільми.
- Реалізація частин на Node/npm; код містить комбінацію TypeScript і JavaScript.

Технології
- TypeScript
- Vue
- Node.js
- npm
- Fetch API (використовується в `src/features/sagaSection/composables/api/films.ts`)

Початок роботи (локально)
1. Клонувати репозиторій:
   - `git clone https://github.com/PetroFx7/STARWARS.git`
2. Перейти в папку проєкту:
   - `cd STARWARS`
3. Встановити залежності:
   - `npm install`
4. Запустити у режимі розробки:
   - `npm run dev`
5. Зібрати для продакшну:
   - `npm run build`

Стандартні скрипти (приклади)
- `npm run dev` — запуск в режимі розробки
- `npm run build` — збірка проєкту
- `npm run lint` — перевірка лінтером
- `npm run test` — запуск тестів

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
