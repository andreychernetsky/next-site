'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

type NavDropdownProps = {
  modules: { number: number; title: string }[];
};

const CLOSE_DELAY = 140;

export default function NavDropdown({ modules }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | null>(null);

  const cancelClose = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpen(false), CLOSE_DELAY);
  };

  useEffect(() => cancelClose, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onPointerDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div
      className={open ? 'drop drop--open' : 'drop'}
      ref={wrapRef}
      onMouseEnter={cancelClose}
      onMouseLeave={scheduleClose}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      <button
        type="button"
        className="drop__toggle"
        ref={buttonRef}
        aria-expanded={open}
        aria-controls="lessons-menu"
        onClick={() => setOpen((value) => !value)}
      >
        Уроки
        <svg className="drop__chevron" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path d="M3.5 6l4.5 4.5L12.5 6" />
        </svg>
      </button>

      <div id="lessons-menu" className="drop__panel" hidden={!open}>
        <Link className="drop__all" href="/#program" onClick={() => setOpen(false)}>
          Вся программа
        </Link>
        <ul className="drop__list">
          {modules.map((module) => (
            <li key={module.number}>
              <Link href={`/modules/${module.number}/`} onClick={() => setOpen(false)}>
                <span className="drop__num">{String(module.number).padStart(2, '0')}</span>
                <span>{module.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
