# Next.js 15 + React: перенос сайта курса

Задание для локального ИИ (Ollama) и для человека, который будет его выполнять.
Документ самодостаточный: контекст из других чатов не нужен.

---

## 0. Как пользоваться

1. Передайте документ Ollama целиком.
2. Добавьте в начале: «Работаем по этому документу. Не пиши весь проект сразу. Идём по фазам, после каждой фазы жди моего подтверждения».
3. Выполняйте фазы по порядку. После каждой — проверяйте «Ожидаемый результат».
4. Если модель начинает выдумывать API — верните её к разделу «Подводные камни» и попросите свериться с файлами-образцами.

Документ рассчитан на модели 7B–14B. Для 7B дробите фазы ещё мельче: один файл за сообщение.

---

## 1. Контекст

Есть работающий сайт онлайн-курса игры на гитаре. Сначала он был на чистом HTML, затем переделан на Astro.
Теперь нужна вторая реализация — **Next.js 15 + React 19**, с тем же контентом, дизайном и структурой.

Зачем вторая версия:

- сравнить подходы на реальном проекте;
- получить вариант на React, если в будущем понадобятся личный кабинет, оплата, админка;
- потренироваться в переносе контентного сайта между фреймворками.

Обе версии должны сосуществовать в одном рабочем каталоге:

```
onlineS/
├── allModules/        старый сайт на HTML (не трогаем)
├── redesign/          версия на Astro (эталон контента и дизайна)
└── next-site/         версия на Next.js (то, что создаём)
```

Astro-версия — источник правды по контенту и вёрстке. Next-версия должна выглядеть так же.

---

## 2. Что уже сделано в Next-версии

Рабочий референс лежит в `next-site/`. Его можно открывать и копировать решения:

- 24 статических маршрута: главная, 16 модулей, 1 пример урока, 404, `robots.txt`, `sitemap.xml`; остальные уроки не перенесены — добавляются по `docs/STRUKTURA-UROKA.md`;
- контент читается из YAML на этапе сборки;
- клиентских компонентов нет, только серверные;
- статический экспорт в `out/`;
- тот же CSS, что в Astro;
- настроены Pages CMS (`.pages.yml`) и деплой на hoster.by (`.github/workflows/deploy.yml`).

Задача Ollama — повторить эту реализацию. Если что-то непонятно, смотрите соответствующий файл в `next-site/`.

---

## 3. Технологии

| Технология | Версия | Зачем |
|---|---|---|
| Next.js | 15.5.x | App Router, статическая генерация |
| React | 19.x | серверные компоненты |
| TypeScript | 5.x | типы и проверка на сборке |
| `output: 'export'` | — | статический экспорт в `out/` для обычного хостинга |
| `yaml` | 2.x | чтение контента из YAML |
| `zod` | 4.x | валидация контента на сборке |
| CSS | чистый | без Tailwind и UI-библиотек |

Node.js: 22 или новее.

Почему так:

- **App Router + серверные компоненты** — контент читается на сборке, в браузер не уходит лишний код.
- **`output: 'export'`** — сайт остаётся статическим, его можно выложить на hoster.by по FTP.
- **YAML + zod** — контент отдельно от кода, ошибка в данных роняет сборку, а не страницу.
- **Без UI-библиотек** — дизайн уже есть в CSS, лишние зависимости не нужны.

---

## 4. Архитектура

```
next-site/
├── app/
│   ├── layout.tsx                 html, шапка, подвал, metadata
│   ├── page.tsx                   главная «О курсе»
│   ├── not-found.tsx              404
│   ├── robots.ts                  robots.txt
│   ├── sitemap.ts                 sitemap.xml
│   ├── globals.css                весь CSS
│   ├── icon.svg                   иконка
│   └── modules/
│       ├── [module]/page.tsx      страница модуля
│       └── [module]/[lesson]/page.tsx  страница урока
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── LessonBlocks.tsx
├── lib/
│   ├── content.ts                 чтение YAML + схемы zod
│   └── plural.ts                  склонения
├── content/
│   ├── site/info.yaml
│   ├── modules/1..16.yaml
│   └── lessons/1-1.yaml
├── public/
│   ├── img/...                    картинки
│   └── .htaccess                  404 и редиректы
├── next.config.mjs
├── tsconfig.json
├── package.json
├── .pages.yml                     схема Pages CMS
└── .github/workflows/deploy.yml   сборка и FTP
```

Маршруты:

- `/` — главная;
- `/modules/1/` — модуль;
- `/modules/1/1/` — урок;
- `/404.html` — страница ошибки;
- `/robots.txt`, `/sitemap.xml` — генерируются.

---

## 5. Модель контента

### 5.1. Страница «О курсе» — `content/site/info.yaml`

```yaml
meta: { title, subtitle, studio, site, community, youtube, phone, phoneRaw, address }
about: { lead, paragraphs: [string] }
audience: [{ title, text }]
outcomes: [{ title, text }]
lesson_steps: [{ title, text }]
formats: [{ tag, title, dark, text }]
cta: { title, text }
```

### 5.2. Модуль — `content/modules/N.yaml`

```yaml
number: 1
title: "Базовые лекции"
plannedLessons: 6
summary: "Длительности, ноты на грифе, перебор и бой."
topics: ["Длительности нот", "Цифровка открытых струн"]
```

### 5.3. Урок — `content/lessons/M-N.yaml`

```yaml
module: 1
order: 1
title: "Длительности нот"
quote: { text: "Цитата", author: "Автор" }
tasks:
  - { id: les1, title: "Длительности нот" }
blocks:
  - { type: heading, text: "Длительности нот", id: les1 }
  - { type: text, html: "Пояснение." }
  - { type: image, src: "/img/module1/photoLes1/1.jpg", alt: "Схема" }
  - { type: audio, src: "/audio/module1/1.mp3", title: "Диктант" }
  - { type: file, href: "/files/note.pdf", label: "Скачать PDF" }
  - { type: quiz, items: [{ q: "Вопрос?", a: "Ответ" }] }
```

Типы блоков: `heading`, `text`, `image`, `audio`, `file`, `quiz`.
Схема должна отклонять неизвестный тип — это защита от опечаток.

---

## 6. Фазы переноса

### Фаза 0. Проверка окружения

```powershell
node -v          # 22 или новее
npm -v
cd "E:\онлайн школа\onlineS"
Test-Path "redesign\src\content"
Test-Path "redesign\src\styles\global.css"
Test-Path "redesign\public\img"
```

**Ожидаемый результат:** Node 22+, все пути существуют.

### Фаза 1. Каркас проекта

Создать папку `next-site`, файлы `package.json`, `next.config.mjs`, `tsconfig.json`.

```bash
cd next-site
npm install
```

**Ожидаемый результат:** установлены `next@15`, `react@19`, `react-dom@19`, `yaml`, `zod`, TypeScript; появляется `package-lock.json`.

**Проверка:** `npm ls next react` показывает 15.x и 19.x.

### Фаза 2. Контент

1. Скопировать `redesign/src/content/site`, `modules`, `lessons` в `next-site/content`.
2. Создать `lib/content.ts` и `lib/plural.ts`.

Функции в `content.ts`:

- `getSite()`
- `getModules()`
- `getLessons()`
- `getModuleLessons(moduleNumber)`
- `getLesson(moduleNumber, order)`

**Ожидаемый результат:** TypeScript-функции читают YAML, валидируют zod и возвращают типизированные объекты.

**Проверка:** после фазы 4 выполнить `npm run build` — если данные читаются, сборка пройдёт; либо временно вывести количество модулей на главной.

### Фаза 3. Компоненты

Создать `components/Header.tsx`, `components/Footer.tsx`, `components/LessonBlocks.tsx` и `app/layout.tsx`.

Header: логотип, навигация (`/#about`, `/#program`, `/#format`, `/#start`), кнопка сообщества.
Footer: студия, адрес, соцсети.
LessonBlocks: рендер всех шести типов блоков.
Layout: `<html lang="ru">`, `globals.css`, шапка, `<main id="main">`, подвал.

**Ожидаемый результат:** любая страница получает общий каркас, шапка и подвал не дублируются.

### Фаза 4. Страницы

1. `app/page.tsx` — главная: hero, «О курсе», «Для кого», «Чему научитесь», «Как устроен урок», «Формат», программа из 16 модулей, CTA.
2. `app/modules/[module]/page.tsx` — модуль: заголовок, описание, карточки уроков или темы, если уроков ещё нет.
3. `app/modules/[module]/[lesson]/page.tsx` — урок: цитата, задачи, блоки, кнопки соседних уроков.
4. `app/not-found.tsx` — 404.
5. `app/robots.ts`, `app/sitemap.ts`.

Для динамических маршрутов:

```tsx
export function generateStaticParams() {
  return getModules().map((module) => ({ module: String(module.number) }));
}

export const dynamicParams = false;

export default async function ModulePage({ params }: { params: Promise<{ module: string }> }) {
  const { module: moduleParam } = await params;
  // ...
}
```

**Ожидаемый результат:** все 16 модулей и пример урока открываются по адресам, 404 работает.

### Фаза 5. Стили и картинки

1. Скопировать `redesign/src/styles/global.css` в `app/globals.css`.
2. Скопировать `redesign/public/img` в `next-site/public/img`.
3. Скопировать `.htaccess` в `public/.htaccess`.
4. Иконку — в `app/icon.svg`.

**Ожидаемый результат:** внешний вид совпадает с Astro-версией на 1440 и 390 px.

### Фаза 6. Сборка

```bash
npm run build
```

**Ожидаемый результат:**

- сборка без ошибок;
- в `out/` появились `index.html`, `modules/1/index.html`, `modules/1/1/index.html`, `404.html`, `robots.txt`, `sitemap.xml`;
- внутренние ссылки не битые.

Проверка ссылок: пройтись по `out/**/*.html`, собрать `href`/`src`, начинающиеся с `/`, декодировать `%5B` и проверить существование файлов.

### Фаза 7. Публикация и редактирование

1. Workflow `.github/workflows/deploy.yml`: `npm ci`, `npm run build`, FTP-выкладка `out/`.
2. Секреты GitHub: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_SERVER_DIR`.
3. Pages CMS: `.pages.yml` с путями `content/...`.
4. Деплой в корень сайта, не в подпапку.

---

## 7. Ключевые файлы

### `package.json`

```json
{
  "name": "online-school-next",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "yaml": "^2.8.0",
    "zod": "^4.0.0"
  },
  "devDependencies": {
    "@types/node": "^22.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "typescript": "^5.6.0"
  }
}
```

### `next.config.mjs`

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
```

### `lib/content.ts` — основа

```ts
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { z } from 'zod';

const contentRoot = path.join(process.cwd(), 'content');

function readYaml<T>(relativePath: string, schema: z.ZodType<T>): T {
  const raw = parse(fs.readFileSync(path.join(contentRoot, relativePath), 'utf8'));
  const result = schema.safeParse(raw);
  if (!result.success) {
    throw new Error(`Ошибка в content/${relativePath}: ${result.error.message}`);
  }
  return result.data;
}
```

Схемы и функции — по образцу `next-site/lib/content.ts`.

### `app/layout.tsx` — каркас

```tsx
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getSite } from '@/lib/content';

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = getSite();
  return {
    title: { default: meta.title, template: `%s — ${meta.title}` },
    description: meta.subtitle,
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const { meta } = getSite();
  return (
    <html lang="ru">
      <body>
        <Header meta={meta} />
        <main id="main">{children}</main>
        <Footer meta={meta} />
      </body>
    </html>
  );
}
```

### `components/LessonBlocks.tsx` — схема рендера

```tsx
import type { Block } from '@/lib/content';

export default function LessonBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="blocks">
      {blocks.map((block, index) => {
        if (block.type === 'heading') return <h2 key={index} id={block.id}>{block.text}</h2>;
        if (block.type === 'text') return <p key={index} dangerouslySetInnerHTML={{ __html: block.html }} />;
        if (block.type === 'image') return <img key={index} src={block.src} alt={block.alt} loading="lazy" />;
        // audio, file, quiz — по аналогии
        return null;
      })}
    </div>
  );
}
```

---

## 8. Подводные камни

1. **`params` в Next 15 — это Promise.**
   Не `params.module`, а `const { module } = await params`.

2. **`output: 'export'` запрещает серверные функции.**
   Нельзя `cookies()`, `headers()`, API-роуты с побочными эффектами. Контент читается только на сборке.

3. **`next/image` в статическом экспорте.**
   Нужен `images.unoptimized: true` или обычный `<img>`. В референсе — `<img>`.

4. **`dynamicParams = false`.**
   Иначе Next попытается генерировать неизвестные адреса на лету и упадёт при экспорте.

5. **`trailingSlash: true`.**
   Нужен, чтобы получились `/modules/1/index.html`, а не `/modules/1.html`. Так проще для hoster.by и `.htaccess`.

6. **Абсолютные пути.**
   В HTML будут `/img/...` и `/_next/...`. Деплой в подпапку `/test/` сломает стили и картинки. Только корень сайта или отдельный поддомен.

7. **`package.json` без BOM.**
   Если сохранить файл в Windows PowerShell как UTF-8 с BOM, Next упадёт с `JSON.parse: Unexpected token '﻿'`. Используйте UTF-8 без BOM.

8. **YAML и двоеточия.**
   Строка `text: Каждая задача: шаг` невалидна. Двоеточие с пробелом внутри значения нужно брать в кавычки.

9. **`robots.ts` и `sitemap.ts` при экспорте.**
   Добавьте `export const dynamic = 'force-static'`, иначе возможны предупреждения.

10. **404.**
    `app/not-found.tsx` даёт `out/404.html`, а `.htaccess` направляет на него `ErrorDocument 404 /404.html`.

---

## 9. Критерии приёмки

- [ ] `npm run build` завершается с кодом 0.
- [ ] В `out/` есть 16 страниц модулей и 6 страниц уроков.
- [ ] Главная, модуль и урок визуально совпадают с Astro-версией на 1440 и 390 px.
- [ ] Нет клиентских компонентов (`'use client'` отсутствует).
- [ ] Внутренние ссылки не битые (с учётом URL-кодирования `%5B`).
- [ ] `robots.txt` и `sitemap.xml` генерируются.
- [ ] `.htaccess` попал в `out/`.
- [ ] В `out/` нет `node_modules` и исходников.

### Метрики референса

| Показатель | Astro | Next.js |
|---|---|---|
| Маршрутов сборки | 19 | 24 |
| Клиентский JS | 0 | ~106 КБ |
| HTML главной | 20,7 КБ / 4,5 КБ gzip | 63,1 КБ / 8,6 КБ gzip |
| HTML урока (пример) | 5,1 КБ / 1,8 КБ gzip | 17,8 КБ / 4,0 КБ gzip |
| Вес `out`/`dist` | 1,0 МБ | 2,2 МБ |
| Сборка | ~0,5 с | ~10 с |

Вывод: Next тяжелее из-за React-рантайма и RSC-payload. Для контентного сайта Astro выигрывает по весу; Next оправдан, если дальше появятся кабинет, оплата и админка на React.

---

## 10. Промпты для Ollama

### Стартовый

```
Ты — senior Next.js разработчик. Ниже спецификация переноса сайта на Next.js 15 + React 19.
Работаем по фазам. Не пиши весь проект сразу. После каждой фазы спрашивай подтверждение.
Если API не уверен — сверься с разделом «Подводные камни» и файлами-образцами.
Начни с фазы 0: проверь окружение и структуру, задай вопросы.
```

### Фаза 1

```
Фаза 1. Выведи только package.json, next.config.mjs, tsconfig.json и команды установки.
Не пиши компоненты. После файлов перечисли, что должно появиться после npm install.
```

### Фаза 2

```
Фаза 2. Реализуй lib/content.ts и lib/plural.ts по спецификации.
Используй zod и yaml. Схемы: site, module, lesson, block (discriminated union).
Покажи файлы целиком и объясни, какие ошибки поймает валидация.
```

### Фаза 3

```
Фаза 3. Реализуй app/layout.tsx, components/Header.tsx, Footer.tsx, LessonBlocks.tsx.
Не меняй CSS и тексты. Используй серверные компоненты, без 'use client'.
```

### Фаза 4

```
Фаза 4. Реализуй app/page.tsx и динамические маршруты modules/[module] и modules/[module]/[lesson].
Учти: params в Next 15 — Promise, dynamicParams = false, generateStaticParams возвращает строки.
После каждого файла жди подтверждения.
```

### Фаза 6

```
Фаза 6. Запусти npm run build. Если ошибка — покажи её дословно, объясни причину и предложи минимальное исправление. Не выдумывай API.
```

### Проверка

```
Проверь проект по критериям приёмки из раздела 9. Составь таблицу: пункт — статус — чем подтверждено.
```

---

## 11. Что нельзя делать

- Менять тексты уроков и структуру контента.
- Добавлять Tailwind, UI-киты, Framer Motion, state-менеджеры.
- Использовать `'use client'` без необходимости.
- Использовать серверные функции при `output: 'export'`.
- Менять CSS-классы: вёрстка общая с Astro-версией.
- Класть `node_modules`, `.next`, `out` в Git.
- Деплоить в подпапку без `basePath`.

---

## 12. Чек-лист для человека

- [ ] Node 22+.
- [ ] Папка `next-site` создана.
- [ ] Контент скопирован из `redesign/src/content`.
- [ ] CSS и картинки на месте.
- [ ] `npm run build` зелёный.
- [ ] Страницы совпадают с Astro визуально.
- [ ] Ссылки проверены.
- [ ] `.htaccess` в `out/`.
- [ ] Секреты FTP добавлены.
- [ ] Pages CMS видит три раздела.
- [ ] Первый деплой проверен на сайте.
