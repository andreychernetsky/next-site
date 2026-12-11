# Сайт онлайн-школы «СЭП» — Next.js 15 + React 19

Статический сайт онлайн-школы гитары: главная с программой из 16 модулей, страницы модулей
и уроков, слайдер направлений, окна доступа и полноэкранный просмотр иллюстраций.

Контент хранится в YAML-файлах и проверяется схемой zod при сборке. На хостинге нет базы
данных и серверной программы — публикуются готовые файлы из `out/`.

## Команды

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # статический экспорт в out/
```

Просмотр готовой сборки без Node:

```bash
python -m http.server 4180 --directory out   # http://127.0.0.1:4180/
```

## Что работает

- `/` — главная: первый экран со слайдером направлений, «О курсе», «Для кого», программа,
  блок записи, подвал.
- `/modules/N/` — модуль: первый урок открыт, остальные закрыты.
- `/modules/N/M/` — урок: цитата, задачи, разделы с иллюстрациями, самопроверка.
- Кнопки «Войти» и замки уроков открывают модальные окна.
- Клик по картинке в уроке разворачивает её на весь экран.
- `robots.txt`, `sitemap.xml`, страница 404.
- Валидация контента zod на сборке.

## Структура

```
next-site/
├── app/
│   ├── layout.tsx, page.tsx, not-found.tsx
│   ├── globals.css, icon.svg, robots.ts, sitemap.ts
│   └── modules/[module]/page.tsx
│       modules/[module]/[lesson]/page.tsx
├── components/              Header, Footer, HeroSlider, LessonBlocks,
│                            LessonList, Modal, LoginButton
├── lib/                     content.ts (YAML + zod), plural.ts
├── content/
│   ├── site/info.yaml       тексты главной, направления, контакты
│   ├── modules/1..16.yaml   описания модулей
│   └── lessons/1-1.yaml, 2-1.yaml, 3-1.yaml, 4-1.yaml
├── public/                  img, audio, files, .htaccess
├── templates/lesson.yaml    шаблон урока
├── docs/                    инструкции (см. ниже)
├── .pages.yml               схема Pages CMS
└── .github/workflows/deploy.yml
```

## Как добавить урок

1. Скопировать `templates/lesson.yaml` в `content/lessons/<модуль>-<урок>.yaml`.
2. Заполнить `module`, `order`, `title`, `quote`, `tasks`, `blocks`.
3. Положить картинки в `public/img/...`, аудио в `public/audio/...`, PDF в `public/files/...`.
4. Собрать: `npm run build`, открыть `/modules/<модуль>/<урок>/`.

Подробно: [docs/STRUKTURA-UROKA.md](docs/STRUKTURA-UROKA.md).

Важно: при `output: 'export'` Next требует хотя бы один урок для динамического маршрута.
Последний урок удалять нельзя, пока не добавлен новый.

## Публикация

Репозиторий — содержимое этой папки. Секреты GitHub: `FTP_SERVER`, `FTP_USERNAME`,
`FTP_PASSWORD`, `FTP_SERVER_DIR`. Workflow собирает `out/` и выкладывает по FTP на hoster.by
в корень сайта, не в подпапку. `public/.htaccess` задаёт 404 и редиректы со старых адресов.

Pages CMS читает `.pages.yml`; после сохранения запускается пересборка.

## Документация

- [Рекомендации: что сделано и как работать](docs/РЕКОМЕНДАЦИИ.md) — начните отсюда
- [Как добавлять лекции без кода](docs/КАК-ДОБАВЛЯТЬ-ЛЕКЦИИ.md)
- [Технологии сайта и что почитать](docs/ТЕХНОЛОГИИ-САЙТА.md)
- [Структура урока](docs/STRUKTURA-UROKA.md)
- [Перенос проекта на Next.js (задание для Ollama)](docs/nextjs-15-perenos-dlya-ollama.md)
