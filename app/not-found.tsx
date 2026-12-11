import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="wrap page page--narrow">
      <header className="page-head">
        <p className="eyebrow">404</p>
        <h1>Страница не найдена</h1>
        <p className="lead">Возможно, урок ещё не перенесён на новый сайт. Вернитесь на главную или откройте программу курса.</p>
        <div className="page-actions">
          <Link className="btn btn--lime" href="/">
            На главную
          </Link>
          <Link className="btn btn--ghost" href="/#program">
            Программа
          </Link>
        </div>
      </header>
    </div>
  );
}
