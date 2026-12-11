import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import LessonBlocks from '@/components/LessonBlocks';
import { getLesson, getLessons, getModuleLessons, getModules } from '@/lib/content';
import { plural } from '@/lib/plural';

type Params = { module: string; lesson: string };

export function generateStaticParams() {
  return getLessons().map((lesson) => ({
    module: String(lesson.module),
    lesson: String(lesson.order),
  }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { module: moduleParam, lesson: lessonParam } = await params;
  const lesson = getLesson(Number(moduleParam), Number(lessonParam));

  if (!lesson) {
    return {};
  }

  const parentModule = getModules().find((item) => item.number === lesson.module);
  const openOrders = parentModule?.openLessons ?? [1];
  const isOpen = openOrders.includes(lesson.order);

  return {
    title: `Урок ${lesson.order}. ${lesson.title}`,
    description: lesson.title,
    alternates: { canonical: `/modules/${lesson.module}/${lesson.order}/` },
    robots: isOpen ? undefined : { index: false, follow: false },
  };
}

export default async function LessonPage({ params }: { params: Promise<Params> }) {
  const { module: moduleParam, lesson: lessonParam } = await params;
  const lesson = getLesson(Number(moduleParam), Number(lessonParam));

  if (!lesson) {
    notFound();
  }

  const siblings = getModuleLessons(lesson.module);
  const index = siblings.findIndex((item) => item.order === lesson.order);
  const previous = index > 0 ? siblings[index - 1] : undefined;
  const next = index < siblings.length - 1 ? siblings[index + 1] : undefined;
  const parentModule = getModules().find((item) => item.number === lesson.module);
  const openOrders = parentModule?.openLessons ?? [1];

  const anchorIds = new Set<string>();
  for (const block of lesson.blocks) {
    if (block.type === 'heading' && block.id) {
      anchorIds.add(block.id);
    }
  }

  if (!openOrders.includes(lesson.order)) {
    return (
      <div className="wrap page page--narrow">
        <nav className="crumbs" aria-label="Хлебные крошки">
          <Link href="/">Главная</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/modules/${lesson.module}/`}>Модуль {lesson.module}</Link>
          <span aria-hidden="true">/</span>
          <span>Урок {lesson.order}</span>
        </nav>

        <header className="page-head">
          <p className="eyebrow">Урок {String(lesson.order).padStart(2, '0')}</p>
          <h1>{lesson.title}</h1>
        </header>

        <div className="page-note">
          <span className="page-note__icon" aria-hidden="true">
            <svg viewBox="0 0 20 20" focusable="false">
              <rect x="4.5" y="9" width="11" height="8" rx="2" />
              <path d="M7 9V6.5a3 3 0 016 0V9" />
            </svg>
          </span>
          <p>
            Доступ к урокам открыт только для учеников онлайн-школы. Открытый урок модуля доступен всем —
            вернитесь к нему или запишитесь на курс.
          </p>
        </div>

        <div className="page-actions">
          <Link className="btn btn--lime" href="/#zapis">
            Записаться на курс
          </Link>
          <Link className="btn btn--ghost" href={`/modules/${lesson.module}/`}>
            Все уроки модуля
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap page page--narrow">
      <nav className="crumbs" aria-label="Хлебные крошки">
        <Link href="/">Главная</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/modules/${lesson.module}/`}>Модуль {lesson.module}</Link>
        <span aria-hidden="true">/</span>
        <span>Урок {lesson.order}</span>
      </nav>

      <header className="page-head">
        <p className="eyebrow">Урок {String(lesson.order).padStart(2, '0')}</p>
        <h1>{lesson.title}</h1>
        <div className="page-meta">
          {lesson.tasks.length > 0 ? (
            <span>
              <b>{lesson.tasks.length}</b> {plural(lesson.tasks.length, ['задача', 'задачи', 'задач'])}
            </span>
          ) : null}
          <Link href={`/modules/${lesson.module}/`}>Все уроки модуля</Link>
        </div>
      </header>

      <article className="article">
        {lesson.quote?.text.trim() ? (
          <blockquote className="quote">
            <p>{lesson.quote.text}</p>
            {lesson.quote.author ? <cite>{lesson.quote.author}</cite> : null}
          </blockquote>
        ) : null}

        {lesson.tasks.length > 0 ? (
          <section className="tasks">
            <h2>Задачи урока</h2>
            <ol>
              {lesson.tasks.map((task) => (
                <li key={task.id}>
                  {anchorIds.has(task.id) ? <a href={`#${task.id}`}>{task.title}</a> : task.title}
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        <LessonBlocks blocks={lesson.blocks} />

        <nav className="lesson-nav" aria-label="Соседние уроки">
          {previous ? (
            <Link href={`/modules/${previous.module}/${previous.order}/`}>← {previous.title}</Link>
          ) : (
            <span>Первый урок модуля</span>
          )}
          {next ? (
            <Link href={`/modules/${next.module}/${next.order}/`}>{next.title} →</Link>
          ) : (
            <span>Последний урок модуля</span>
          )}
        </nav>
      </article>
    </div>
  );
}
