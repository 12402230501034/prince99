/**
 * CivicEdge Premium Navbar Component
 * Floating glassmorphism design implementation.
 */

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTES, APP_NAME } from '../utils/constants';
import './Navbar.css';

export default function Navbar({ user, onSignIn, onSignOut }) {
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    const newLang = i18n.language.startsWith('en') ? 'hi' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`} role="navigation">
      <div className="navbar-glass">
        {/* Brand Logo */}
        <Link to={ROUTES.HOME} className="navbar-brand">
          <div className="brand-icon-box">🗳️</div>
          <span className="brand-text">{APP_NAME}</span>
        </Link>

        {/* Central Nav Links */}
        <div className="navbar-links">
          {[
            { path: ROUTES.HOME, label: t('nav.home', 'Home') },
            { path: ROUTES.CHAT, label: t('nav.chat', 'Ask AI') },
            { path: ROUTES.JOURNEY, label: t('nav.journey', 'Journey') },
            { path: ROUTES.TIMELINE, label: t('nav.timeline', 'Timeline') },
            { path: ROUTES.FAQ, label: t('nav.faq', 'FAQ') },
          ].map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`navbar-link ${location.pathname === item.path ? 'navbar-link-active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* End Auth Configuration */}
        <div className="navbar-auth">
          <button className="lang-toggle" onClick={toggleLanguage}>
            {i18n.language.startsWith('en') ? 'हि' : 'EN'}
          </button>

          {user ? (
            <div className="user-profile-node">
              <Link to={ROUTES.PROFILE} className="avatar-wrapper">
                <img
                  src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName || 'U'}&background=8B5CF6&color=fff`}
                  alt="User Avatar"
                  className="user-avatar"
                  referrerPolicy="no-referrer"
                />
              </Link>
              <button className="signout-btn" onClick={onSignOut}>
                Log Out
              </button>
            </div>
          ) : (
            <button className="signin-btn" onClick={onSignIn}>
              Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
