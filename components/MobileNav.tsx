'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import LoginButton from '@/components/LoginButton';

type MobileNavProps = {
  telegram: string;
};

export default function MobileNav({ telegram }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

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
    <div className={open ? 'mnav mnav--open' : 'mnav'} ref={wrapRef}>
      <button
        type="button"
        className="mnav__toggle"
        ref={buttonRef}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>

      <div
        id="mobile-menu"
        className="mnav__panel"
        onClick={(event) => {
          if ((event.target as HTMLElement).closest('a, button')) {
            setOpen(false);
          }
        }}
      >
        <Link href="/">Главная</Link>
        <Link href="/#about">О курсе</Link>
        <Link href="/#program">Уроки</Link>
        <Link href="/#zapis">Запись</Link>
        <Link href="/#contacts">Контакты</Link>
        <Link href="/#zapis">Пробный урок</Link>
        <LoginButton telegram={telegram} variant="menu" />
      </div>
    </div>
  );
}
