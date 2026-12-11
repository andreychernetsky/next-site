import type { Metadata } from 'next';
import Link from 'next/link';
import HeroSlider from '@/components/HeroSlider';
import { getLessons, getModules, getSite } from '@/lib/content';
import { plural } from '@/lib/plural';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  const { meta, hero, directions, about, audience, cta } = getSite();
  const modules = getModules();

  const lessonCounts = new Map<number, number>();
  for (const lesson of getLessons()) {
    lessonCounts.set(lesson.module, (lessonCounts.get(lesson.module) ?? 0) + 1);
  }

  return (
    <>
      <section className="hero" id="top">
        <div className="wrap hero__grid">
          <div className="hero__text">
            <h1 className="hero__title">{hero.title}</h1>
            <p className="hero__subtitle">{hero.subtitle}</p>
            <p className="hero__lead">{hero.lead}</p>

            <div className="hero__actions">
              <a
                className="btn btn--lime btn--caps"
                href={meta.community}
                target="_blank"
                rel="noopener noreferrer"
              >
                Сообщество
              </a>

              <div className="socials">
                <a
                  className="social"
                  href={meta.community}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ВКонтакте"
                >
                  <span aria-hidden="true">VK</span>
                </a>
                <a
                  className="social"
                  href={meta.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d="M9 7.5l8 4.5-8 4.5z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="hero__media">
            <HeroSlider items={directions} />
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-head__num">01</span>
            <h2>О курсе</h2>
          </div>

          <div className="who">
            <h3 className="who__title">{about.title}</h3>
            <ul className="who__list">
              {about.items.map((item) => (
                <li key={item}>
                  <span className="who__dash" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="audience">
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-head__num">02</span>
            <h2>Для кого</h2>
          </div>

          <div className="cards">
            {audience.map((item) => (
              <article className="big-card" key={item.title}>
                <span className="big-card__tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="program">
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-head__num">03</span>
            <h2>Программа</h2>
          </div>

          <p className="program__intro">
            {modules.length} модулей идут последовательно: каждый следующий опирается на предыдущий.
            Разверните модуль, чтобы увидеть темы.
          </p>

          <div className="program">
            {modules.map((module) => {
              const lessonCount = lessonCounts.get(module.number) ?? 0;

              if (lessonCount === 0) {
                return (
                  <div className="module--soon" key={module.number}>
                    <span className="module__num">{String(module.number).padStart(2, '0')}</span>
                    <span className="module__title">{module.title}</span>
                    <span className="module__soon">в разработке</span>
                  </div>
                );
              }

              return (
                <details className="module" key={module.number}>
                  <summary>
                    <span className="module__num">{String(module.number).padStart(2, '0')}</span>
                    <span className="module__title">{module.title}</span>
                    <span className="module__lessons">
                      {module.plannedLessons} {plural(module.plannedLessons, ['урок', 'урока', 'уроков'])}
                    </span>
                    <span className="module__chevron" aria-hidden="true" />
                  </summary>
                  <div className="module__panel">
                    <p>{module.summary}</p>
                    <ul className="chips">
                      {module.topics.map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                    <Link className="module__link" href={`/modules/${module.number}/`}>
                      Открыть модуль <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="zapis">
        <div className="wrap">
          <div className="cta">
            <div className="cta__text">
              <span className="cta__label">Запись</span>
              <h2>{cta.title}</h2>
              <p>{cta.text}</p>
            </div>
            <div className="cta__actions">
              <a
                className="btn btn--lime"
                href={meta.community}
                target="_blank"
                rel="noopener noreferrer"
              >
                Написать в сообщество
              </a>
              <a className="btn btn--outline" href={`tel:${meta.phoneRaw}`}>
                {meta.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
