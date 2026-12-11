'use client';

import Link from 'next/link';
import { useState } from 'react';
import Modal from '@/components/Modal';

export type LessonRow = {
  num: number;
  title: string;
  status: 'open' | 'locked' | 'soon';
  href?: string;
};

export default function LessonList({ rows }: { rows: LessonRow[] }) {
  const [active, setActive] = useState<LessonRow | null>(null);

  return (
    <>
      <ul className="lessons">
        {rows.map((row) => (
          <li className={`lesson-row lesson-row--${row.status}`} key={row.num}>
            <span className="lesson-row__num">{String(row.num).padStart(2, '0')}</span>

            {row.status === 'open' && row.href ? (
              <Link className="lesson-row__main" href={row.href}>
                <span className="lesson-row__title">{row.title}</span>
                <span className="badge badge--open">
                  Открыт
                  <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                    <path d="M4 10.5l4 4 8-9" />
                  </svg>
                </span>
              </Link>
            ) : null}

            {row.status === 'locked' ? (
              <button type="button" className="lesson-row__main" onClick={() => setActive(row)}>
                <span className="lesson-row__title">{row.title}</span>
                <span className="lesson-row__lock" aria-label="Урок закрыт">
                  <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                    <rect x="4.5" y="9" width="11" height="8" rx="2" />
                    <path d="M7 9V6.5a3 3 0 016 0V9" />
                  </svg>
                </span>
              </button>
            ) : null}

            {row.status === 'soon' ? (
              <span className="lesson-row__main">
                <span className="lesson-row__title">{row.title}</span>
                <span className="lesson-row__soon">скоро</span>
              </span>
            ) : null}
          </li>
        ))}
      </ul>

      <Modal open={active !== null} onClose={() => setActive(null)} labelledBy="lock-title">
        <p className="modal__eyebrow">Урок закрыт</p>
        <h2 className="modal__title" id="lock-title">
          {active?.title}
        </h2>
        <p className="modal__text">
          Доступ к урокам открыт только для учеников онлайн-школы. Один урок в каждом модуле открыт
          для всех — с него можно начать знакомство с курсом.
        </p>
        <div className="modal__actions">
          <Link className="btn btn--lime" href="/#zapis" onClick={() => setActive(null)}>
            Записаться на курс
          </Link>
          <button type="button" className="btn btn--ghost" onClick={() => setActive(null)}>
            Закрыть
          </button>
        </div>
      </Modal>
    </>
  );
}
