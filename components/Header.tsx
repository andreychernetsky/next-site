import Link from 'next/link';
import type { Site } from '@/lib/content';
import LoginButton from '@/components/LoginButton';
import NavDropdown from '@/components/NavDropdown';
import MobileNav from '@/components/MobileNav';

type HeaderProps = {
  meta: Site['meta'];
  modules: { number: number; title: string }[];
};

export default function Header({ meta, modules }: HeaderProps) {
  return (
    <header className="top">
      <div className="wrap top__inner">
        <Link className="brand" href="/">
          <span className="brand__mark" aria-hidden="true">
            СЭП
          </span>
          <span className="brand__text">
            <span className="brand__name">Онлайн-школа гитары</span>
            <span className="brand__sub">Студия экспериментальных проектов</span>
          </span>
        </Link>

        <nav className="top__nav" aria-label="Основная навигация">
          <Link href="/">Главная</Link>

          <NavDropdown modules={modules} />

          <Link href="/#zapis">Запись</Link>
          <Link href="/#contacts">Контакты</Link>
        </nav>

        <div className="top__actions">
          <Link className="btn btn--lime top__trial" href="/#zapis">
            Пробный урок
          </Link>
          <LoginButton telegram={meta.telegram} />

          <MobileNav telegram={meta.telegram} />
        </div>
      </div>
    </header>
  );
}
