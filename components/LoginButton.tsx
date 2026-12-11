'use client';

import { useState } from 'react';
import Modal from '@/components/Modal';

type LoginButtonProps = {
  telegram: string;
  variant?: 'default' | 'menu' | 'link';
};

const CLASSES: Record<NonNullable<LoginButtonProps['variant']>, string> = {
  default: 'btn btn--outline top__login',
  menu: 'mnav__login',
  link: 'foot__link-button',
};

export default function LoginButton({ telegram, variant = 'default' }: LoginButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className={CLASSES[variant]} onClick={() => setOpen(true)}>
        Войти
      </button>

      <Modal open={open} onClose={() => setOpen(false)} labelledBy="login-title">
        <p className="modal__eyebrow">Личный кабинет</p>
        <h2 className="modal__title" id="login-title">
          Вход для учеников
        </h2>
        <p className="modal__text">
          Доступ к урокам и записям открывается после записи на курс. Напишите нам в Telegram — выдадим доступ
          и пришлём ссылку для входа.
        </p>
        <div className="modal__actions">
          <a className="btn btn--lime" href={telegram} target="_blank" rel="noopener noreferrer">
            Написать в Telegram
          </a>
          <button type="button" className="btn btn--ghost" onClick={() => setOpen(false)}>
            Закрыть
          </button>
        </div>
      </Modal>
    </>
  );
}
