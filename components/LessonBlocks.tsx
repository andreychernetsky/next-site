'use client';

import { useEffect, useState } from 'react';
import type { Block } from '@/lib/content';
import { asset } from '@/lib/basePath';

type Zoomed = { src: string; alt: string };

export default function LessonBlocks({ blocks }: { blocks: Block[] }) {
  const [zoomed, setZoomed] = useState<Zoomed | null>(null);

  useEffect(() => {
    if (!zoomed) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setZoomed(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [zoomed]);

  return (
    <>
      <div className="blocks">
        {blocks.map((block, index) => {
          if (block.type === 'heading') {
            return (
              <h2 key={index} id={block.id}>
                {block.text}
              </h2>
            );
          }

          if (block.type === 'text') {
            return <div className="rich" key={index} dangerouslySetInnerHTML={{ __html: block.html }} />;
          }

          if (block.type === 'image') {
            return (
              <figure className="shot" key={index}>
                <button
                  type="button"
                  className="shot__button"
                  onClick={() => setZoomed({ src: asset(block.src), alt: block.alt })}
                  aria-label={`Открыть изображение на весь экран: ${block.alt}`}
                >
                  <img src={asset(block.src)} alt={block.alt} loading="lazy" decoding="async" />
                  <span className="shot__hint" aria-hidden="true">
                    <svg viewBox="0 0 24 24" focusable="false">
                      <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />
                    </svg>
                  </span>
                </button>
              </figure>
            );
          }

          if (block.type === 'audio') {
            return (
              <div className="audio" key={index}>
                <span className="audio__title">{block.title ?? 'Аудио'}</span>
                <audio controls preload="metadata" src={asset(block.src)} />
              </div>
            );
          }

          if (block.type === 'file') {
            return (
              <a className="file" key={index} href={asset(block.href)}>
                {block.label}
              </a>
            );
          }

          if (block.type === 'answer') {
            return (
              <details className="answer" key={index}>
                <summary>{block.title}</summary>
                <div className="answer__body">
                  {block.text ? <p>{block.text}</p> : null}
                  <button
                    type="button"
                    className="shot__button"
                    onClick={() => setZoomed({ src: asset(block.src), alt: block.alt })}
                    aria-label={`Открыть изображение на весь экран: ${block.alt}`}
                  >
                    <img src={asset(block.src)} alt={block.alt} loading="lazy" decoding="async" />
                    <span className="shot__hint" aria-hidden="true">
                      <svg viewBox="0 0 24 24" focusable="false">
                        <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />
                      </svg>
                    </span>
                  </button>
                </div>
              </details>
            );
          }

          return (
            <section className="quiz" key={index}>
              <h2>{block.title ?? 'Проверьте себя'}</h2>
              {block.items.map((item, itemIndex) => (
                <details className="quiz__item" key={itemIndex}>
                  <summary>{item.q}</summary>
                  <div className="quiz__answer">
                    {item.a ? <p>{item.a}</p> : null}
                    {item.image ? (
                      <button
                        type="button"
                        className="shot__button"
                        onClick={() => setZoomed({ src: asset(item.image!.src), alt: item.image!.alt })}
                        aria-label={`Открыть изображение на весь экран: ${item.image.alt}`}
                      >
                        <img src={asset(item.image.src)} alt={item.image.alt} loading="lazy" decoding="async" />
                        <span className="shot__hint" aria-hidden="true">
                          <svg viewBox="0 0 24 24" focusable="false">
                            <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />
                          </svg>
                        </span>
                      </button>
                    ) : null}
                  </div>
                </details>
              ))}
            </section>
          );
        })}
      </div>

      {zoomed ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Просмотр изображения"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setZoomed(null);
            }
          }}
        >
          <button type="button" className="lightbox__close" onClick={() => setZoomed(null)} aria-label="Закрыть просмотр">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <img src={zoomed.src} alt={zoomed.alt} />
        </div>
      ) : null}
    </>
  );
}
