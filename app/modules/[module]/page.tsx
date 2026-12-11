import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import LessonList, { type LessonRow } from '@/components/LessonList';
import { getModuleLessons, getModules, type Lesson } from '@/lib/content';
import { plural } from '@/lib/plural';

type Params = { module: string };

export function generateStaticParams() {
  return getModules().map((module) => ({ module: String(module.number) }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { module: moduleParam } = await params;
  const module = getModules().find((item) => item.number === Number(moduleParam));

  if (!module) {
    return {};
  }

  return {
    title: `Модуль ${module.number}. ${module.title}`,
    description: module.summary,
    alternates: { canonical: `/modules/${module.number}/` },
    robots: getModuleLessons(module.number).length === 0 ? { index: false, follow: false } : undefined,
  };
}

export default async function ModulePage({ params }: { params: Promise<Params> }) {
  const { module: moduleParam } = await params;
  const module = getModules().find((item) => item.number === Number(moduleParam));

  if (!module) {
    notFound();
  }

  const lessons = getModuleLessons(module.number);
  const byOrder = new Map<number, Lesson>(lessons.map((lesson) => [lesson.order, lesson]));
  const total = Math.max(module.topics.length, lessons.length);
  const planned = Math.max(module.plannedLessons, lessons.length);
  const hasLessons = lessons.length > 0;
  const openOrders = module.openLessons ?? [1];

  const rows: LessonRow[] = Array.from({ length: total }, (_, index) => {
    const num = index + 1;
    const lesson = byOrder.get(num);
    const title = lesson?.title ?? module.topics[index] ?? `Урок ${num}`;

    if (lesson && openOrders.includes(num)) {
      return { num, title, status: 'open', href: `/modules/${module.number}/${num}/` };
    }

    if (lesson || hasLessons) {
      return { num, title, status: 'locked' };
    }

    return { num, title, status: 'soon' };
  });

  const openRows = rows.filter((row) => row.status === 'open');
  const remaining = planned - rows.length;

  return (
    <div className="wrap page">
      <nav className="crumbs" aria-label="Хлебные крошки">
        <Link href="/">Главная</Link>
        <span aria-hidden="true">/</span>
        <span>Модуль {module.number}</span>
      </nav>

      <header className="page-head">
        <p className="eyebrow">Модуль {String(module.number).padStart(2, '0')}</p>
        <h1>{module.title}</h1>
        <p className="lead">{module.summary}</p>
        <div className="page-meta">
          <span>
            <b>{module.plannedLessons}</b> {plural(module.plannedLessons, ['урок', 'урока', 'уроков'])} по программе
          </span>
          {module.topics.length > 0 ? (
            <span>
              <b>{module.topics.length}</b> {plural(module.topics.length, ['тема', 'темы', 'тем'])}
            </span>
          ) : null}
          <Link href="/#program">Вся программа</Link>
        </div>
      </header>

      <div className="page-note">
        <span className="page-note__icon" aria-hidden="true">
          {openRows.length > 0 ? (
            <svg viewBox="0 0 20 20" focusable="false">
              <rect x="4.5" y="9" width="11" height="8" rx="2" />
              <path d="M7 9V6.5a3 3 0 016 0V9" />
            </svg>
          ) : (
            <svg viewBox="0 0 20 20" focusable="false">
              <circle cx="10" cy="10" r="7" />
              <path d="M10 6.5v4l2.5 1.5" />
            </svg>
          )}
        </span>
        <p>
          {openRows.length > 0
            ? `${
                openRows.length === 1
                  ? openRows[0].num === 1
                    ? 'Первый урок модуля'
                    : `Урок ${openRows[0].num} модуля`
                  : `Уроки ${openRows.map((row) => row.num).join(' и ')}`
              } ${openRows.length === 1 ? 'открыт' : 'открыты'} для всех. Остальные уроки доступны ученикам школы — доступ открывается после записи на курс.`
            : 'Уроки этого модуля ещё готовятся к публикации. Как только первый урок появится на сайте, он будет открыт для всех.'}
        </p>
      </div>

      <LessonList rows={rows} />

      {remaining > 0 && rows.length > 0 ? (
        <p className="lessons__more">
          Ещё {remaining} {plural(remaining, ['урок', 'урока', 'уроков'])} по программе появятся на сайте позже.
        </p>
      ) : null}
    </div>
  );
}
