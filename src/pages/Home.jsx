/**
 * CivicEdge Premium Landing Page Overhaul
 * Implements modular state metrics smoothly.
 */

import { Link } from 'react-router-dom';
import { ROUTES, APP_NAME, APP_TAGLINE, APP_DESCRIPTION } from '../utils/constants';
import './Home.css';

export default function Home({ user, onSignIn }) {
  const features = [
    {
      id: 'chat',
      icon: '🤖',
      title: 'AI Assistant',
      description: 'Ask Gemini anything about voter enrollment instantly.',
      link: ROUTES.CHAT,
      color: '#8B5CF6',
    },
    {
      id: 'journey',
      icon: '🚀',
      title: 'Voter Journey',
      description: 'Frictionless phase walkthroughs mapped for you.',
      link: ROUTES.JOURNEY,
      color: '#10B981',
    },
    {
      id: 'eligibility',
      icon: '⚡',
      title: 'Eligibility',
      description: 'Secure criteria evaluations under seconds.',
      link: ROUTES.ELIGIBILITY,
      color: '#06B6D4',
    },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-background">
          <div className="hero-orb hero-orb-1"></div>
          <div className="hero-orb hero-orb-2"></div>
          <div className="hero-orb hero-orb-3"></div>
        </div>

        <div className="hero-content">
          <div className="hero-badge">
            <span>🇮🇳</span> Electorate Innovation
          </div>

          <h1 id="hero-heading" className="hero-title">
            Redefining the <span className="hero-highlight">Voter Experience</span>
          </h1>

          <p className="hero-description">
            {APP_DESCRIPTION}
          </p>

          <div className="hero-actions">
            {user ? (
              <Link to={ROUTES.CHAT} className="btn hero-cta btn-primary">
                Access Command Center
              </Link>
            ) : (
              <button className="btn hero-cta btn-primary" onClick={onSignIn}>
                Initialize Experience
              </button>
            )}
            <Link to={ROUTES.ELIGIBILITY} className="btn hero-cta btn-secondary">
              Run Status Check
            </Link>
          </div>

          {/* Realtime Metrics */}
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-number">950M+</span>
              <span className="hero-stat-label">Registered</span>
            </div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat">
              <span className="hero-stat-number">1M+</span>
              <span className="hero-stat-label">Centres</span>
            </div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat">
              <span className="hero-stat-number">543</span>
              <span className="hero-stat-label">Divisions</span>
            </div>
          </div>
        </div>
      </section>

      {/* Action Hub */}
      <section className="features-section" aria-labelledby="features-heading">
        <h2 id="features-heading" className="features-title">
          Core Protocol Modules
        </h2>
        <p className="features-subtitle">
          Centralized operations driven by scalable integration metrics.
        </p>

        <div className="features-grid">
          {features.map((feature) => (
            <Link
              key={feature.id}
              to={feature.link}
              className="feature-card"
              style={{ borderTop: `3px solid ${feature.color}` }}
            >
              <div className="feature-icon-container" style={{ background: `${feature.color}20`, color: feature.color }}>
                <span className="feature-icon">{feature.icon}</span>
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              <span className="feature-arrow">Proceed →</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
