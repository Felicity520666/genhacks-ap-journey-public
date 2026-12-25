import { type ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLocale } from '../i18n/LocaleContext';
import Button from './Button';
import { PLAYER_GUIDE } from '../data/playerGuide';

interface LayoutProps {
  children: ReactNode;
  showHomeNav?: boolean;
  showMenuNav?: boolean;
  title?: string;
}

export default function Layout({ children, showHomeNav, showMenuNav, title }: LayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, locale } = useLocale();
  const isHome = location.pathname === '/home';

  return (
    <div className="layout">
      {(showHomeNav || showMenuNav) && (
        <nav className="layout__nav" aria-label={t.navMenu}>
          {showHomeNav && !isHome && (
            <Button audioCue="cancel-back" variant="ghost" onClick={() => navigate('/home')} aria-label={t.navHome}>
              {t.navHome}
            </Button>
          )}
          {showMenuNav && (
            <Button audioCue="cancel-back" variant="ghost" onClick={() => navigate('/')} aria-label={t.navMenu}>
              {t.navMenu}
            </Button>
          )}
          {showMenuNav && <Button variant="ghost" onClick={() => navigate('/how-to-play', { state: { returnTo: true } })}>
            {PLAYER_GUIDE[locale].title}
          </Button>}
          {title && <span className="layout__nav-title">{title}</span>}
        </nav>
      )}
      <main className="layout__main">{children}</main>
    </div>
  );
}
