# Публикация на GitHub Pages

Сайт — статический экспорт Next.js, поэтому его можно бесплатно разместить на GitHub
Pages и открывать по адресу `https://ЛОГИН.github.io/ИМЯ-РЕПОЗИТОРИЯ/`.

## Что уже подготовлено в проекте

- `lib/basePath.ts` — добавляет префикс к картинкам, аудио и ссылкам футера;
- `next.config.mjs` — читает `NEXT_PUBLIC_BASE_PATH`;
- `public/.nojekyll` — чтобы GitHub Pages не выкидывал папки `_next`;
- `.github/workflows/pages.yml` — сборка и публикация на Pages;
- `meta.preview` в `content/site/info.yaml` — ссылка «Бета-версия» в футере сайта.

## Шаги

### 1. Создать репозиторий

На GitHub: **New repository** → имя `next-site` → **Public** → без README.

### 2. Загрузить код

Из папки `next-site`:

```powershell
git remote add origin https://github.com/ЛОГИН/next-site.git
git push -u origin main
```

Если git ещё не авторизован, GitHub попросит токен или откроет вход в браузере.

### 3. Включить Pages

В репозитории: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

После этого каждый push в `main` будет собирать сайт и публиковать его.
Первый запуск — вкладка **Actions → GitHub Pages**.

### 4. Забрать ссылку

Она появится в Actions и в Pages:

```
https://ЛОГИН.github.io/next-site/
```

### 5. Подключить ссылку к основному сайту

В `content/site/info.yaml` заполните:

```yaml
meta:
  preview: "https://ЛОГИН.github.io/next-site/"
```

После пересборки в футере `gitaramania.by` появится ссылка **«Бета-версия»**.
Если поле оставить пустым — ссылки не будет.

## Если репозиторий называется иначе

Workflow берёт имя репозитория автоматически:

```yaml
NEXT_PUBLIC_BASE_PATH: /${{ github.event.repository.name }}
```

Для репозитория вида `ЛОГИН.github.io` (сайт в корне поддомена) префикс не нужен —
замените в `pages.yml` на пустое значение:

```yaml
NEXT_PUBLIC_BASE_PATH: ""
```

## Что на Pages не работает

- `.htaccess` — это Apache-файл, GitHub Pages его игнорирует. Старые адреса
  `/allModules/...` работать не будут; при необходимости делаем редиректы через
  `meta refresh`.
- Формы, PHP и база данных — только статика.
- Репозиторий должен быть публичным на бесплатном тарифе.

## Проверка после публикации

- главная, модуль, урок открываются по адресу `.../next-site/...`;
- картинки и аудио грузятся (без префикса они бы ломались);
- в футере есть ссылка «Бета-версия» на основной сайт.
