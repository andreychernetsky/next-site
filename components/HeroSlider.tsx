'use client';

import { useEffect, useState } from 'react';

type Direction = { num: string; title: string; text: string; href: string };

const ICONS = [
  <svg key="game" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <rect x="8" y="8" width="48" height="48" rx="12" />
    <circle cx="22" cy="22" r="3.5" fill="currentColor" stroke="none" />
    <circle cx="42" cy="22" r="3.5" fill="currentColor" stroke="none" />
    <circle cx="22" cy="42" r="3.5" fill="currentColor" stroke="none" />
    <circle cx="42" cy="42" r="3.5" fill="currentColor" stroke="none" />
    <circle cx="32" cy="32" r="3.5" fill="currentColor" stroke="none" />
  </svg>,
  <svg key="code" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <path d="M22 20L8 32l14 12M42 20l14 12-14 12M36 14l-8 36" />
  </svg>,
  <svg key="guitar" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <circle cx="26" cy="40" r="15" />
    <circle cx="26" cy="40" r="5" />
    <path d="M36 30l16-16M47 11l6 6M43 15l6 6" />
  </svg>,
];

export default function HeroSlider({ items }: { items: Direction[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (paused || reduced) {
      return;
    }

    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % items.length);
    }, 7000);

    return () => window.clearTimeout(timer);
  }, [index, paused, reduced, items.length]);

  const go = (delta: number) => setIndex((current) => (current + delta + items.length) % items.length);

  return (
    <div
      className="slider"
      role="group"
      aria-roledescription="карусель"
      aria-label="Направления обучения"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="slider__head">
        <span className="slider__label">Направления</span>
        <span className="slider__count">
          <b>{items[index].num}</b>
          <span>/ {String(items.length).padStart(2, '0')}</span>
        </span>
      </div>

      <div className="slider__stage">
        {items.map((item, itemIndex) => {
          const active = itemIndex === index;

          return (
            <article
              key={item.title}
              className={active ? 'slide slide--active' : 'slide'}
              role="group"
              aria-roledescription="слайд"
              aria-label={`${itemIndex + 1} из ${items.length}`}
              aria-hidden={!active}
            >
              <span className="slide__art" aria-hidden="true">
                {ICONS[itemIndex % ICONS.length]}
              </span>
              <h2 className="slide__title">{item.title}</h2>
              <p className="slide__text">{item.text}</p>
              <a className="slide__link" href={item.href} tabIndex={active ? 0 : -1}>
                Подробнее <span aria-hidden="true">→</span>
              </a>
            </article>
          );
        })}
      </div>

      <div className="slider__foot">
        <div className="slider__dots">
          {items.map((item, itemIndex) => (
            <button
              key={item.title}
              type="button"
              className={itemIndex === index ? 'dot dot--active' : 'dot'}
              aria-label={`Слайд ${itemIndex + 1}: ${item.title}`}
              aria-current={itemIndex === index ? 'true' : undefined}
              onClick={() => setIndex(itemIndex)}
            />
          ))}
        </div>
        <div className="slider__arrows">
          <button type="button" className="sarrow" aria-label="Предыдущее направление" onClick={() => go(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" className="sarrow" aria-label="Следующее направление" onClick={() => go(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
