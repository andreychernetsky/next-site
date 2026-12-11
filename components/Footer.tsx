import type { Site } from '@/lib/content';
import LoginButton from '@/components/LoginButton';
import { asset } from '@/lib/basePath';

export default function Footer({ meta }: { meta: Site['meta'] }) {
  return (
    <footer className="foot" id="contacts">
      <div className="wrap">
        <div className="foot__grid">
          <div className="foot__col">
            <p className="foot__head">Связаться</p>
            <a className="foot__phone" href={`tel:${meta.phoneRaw}`}>
              <span className="foot__phone-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false">
                  <path d="M5 3.5h3.4l1.7 4.2-2.1 1.6a12.4 12.4 0 006.7 6.7l1.6-2.1 4.2 1.7V19a2 2 0 01-2.2 2A17.2 17.2 0 013 5.7 2 2 0 015 3.5z" />
                </svg>
              </span>
              {meta.phone}
            </a>
            <p className="foot__note">
              {meta.studio}, {meta.city}
            </p>
          </div>

          <div className="foot__col">
            <p className="foot__head">Социальные сети</p>
            <div className="capsules">
              <a className="capsule" href={meta.telegram} target="_blank" rel="noopener noreferrer">
                <span className="capsule__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" focusable="false">
                    <path d="M21.5 4.2L2.9 11.4l5 1.6 1.9 6 2.7-3.5 4.6 3.3 4.4-14.6z" />
                  </svg>
                </span>
                <span className="capsule__text">
                  <b>Telegram</b>
                  <span>@gitaramania</span>
                </span>
              </a>

              <a className="capsule" href={meta.community} target="_blank" rel="noopener noreferrer">
                <span className="capsule__icon capsule__icon--text" aria-hidden="true">
                  VK
                </span>
                <span className="capsule__text">
                  <b>ВКонтакте</b>
                  <span>Моя страница</span>
                </span>
              </a>
            </div>
          </div>

          <div className="foot__col">
            <p className="foot__head">Направления</p>
            <ul className="foot__dirs">
              <li>
                <a href={asset('/#program')}>
                  Уроки гитары <span aria-hidden="true">→</span>
                </a>
              </li>
              <li>
                <a href={asset('/#zapis')}>
                  Программирование <span aria-hidden="true">→</span>
                </a>
              </li>
              <li>
                <a href={asset('/#zapis')}>
                  Настольная игра <span aria-hidden="true">→</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="foot__bar">
          <p>© 2026 Студия экспериментальных проектов, Бобруйск</p>
          <div className="foot__bar-links">
            {meta.preview ? (
              <>
                <a href={meta.preview} target="_blank" rel="noopener noreferrer">
                  Бета-версия
                </a>
                <span aria-hidden="true">·</span>
              </>
            ) : null}
            <a href="#top">Наверх</a>
            <span aria-hidden="true">·</span>
            <LoginButton telegram={meta.telegram} variant="link" />
          </div>
        </div>
      </div>
    </footer>
  );
}
