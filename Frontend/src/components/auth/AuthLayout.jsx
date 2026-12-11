import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Cpu, ShieldCheck } from 'lucide-react';
import '../../styles/auth.css';

const AUTH_HIGHLIGHTS = [
  'Visual fault detection from uploaded appliance & machinery photos',
  'Multi-agent diagnostic reasoning with built-in safety assessments',
  'Dedicated portals for device owners and repair professionals',
];

/**
 * Shared SaaS authentication shell with dark-navy brand panel and clean form surface.
 */
function AuthLayout({
  title,
  subtitle,
  panelHeading,
  panelDescription,
  children,
}) {
  return (
    <div className="fx-auth-page">
      <aside className="fx-auth-brand-panel" aria-label="Fixora-AI Overview">
        <div className="fx-auth-brand-glow" aria-hidden="true" />
        <div className="fx-auth-brand-inner">
          <div className="fx-auth-brand-top">
            <Link to="/" className="fx-auth-logo">
              <span className="fx-auth-logo-mark" aria-hidden="true">
                <Cpu size={20} strokeWidth={2.2} />
              </span>
              <span className="fx-auth-logo-text">Fixora-AI</span>
            </Link>

            <Link to="/" className="fx-auth-back-link">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </div>

          <div className="fx-auth-brand-copy">
            <div className="fx-auth-pill">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>AI-Powered Visual Fault Diagnosis</span>
            </div>
            <h2 className="fx-auth-panel-title">{panelHeading}</h2>
            <p className="fx-auth-panel-desc">{panelDescription}</p>

            <ul className="fx-auth-highlights">
              {AUTH_HIGHLIGHTS.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="fx-auth-panel-footer">
            Fixora-AI &mdash; Intelligent Appliance &amp; Machinery Diagnostics
          </p>
        </div>
      </aside>

      <main className="fx-auth-main">
        <div className="fx-auth-mobile-header">
          <Link to="/" className="fx-auth-logo fx-auth-logo-dark">
            <span className="fx-auth-logo-mark" aria-hidden="true">
              <Cpu size={19} strokeWidth={2.2} />
            </span>
            <span className="fx-auth-logo-text">Fixora-AI</span>
          </Link>
          <Link to="/" className="fx-auth-mobile-back">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Home</span>
          </Link>
        </div>

        <div className="fx-auth-card">
          <div className="fx-auth-card-header">
            <h1 className="fx-auth-title">{title}</h1>
            <p className="fx-auth-subtitle">{subtitle}</p>
          </div>

          {children}
        </div>
      </main>
    </div>
  );
}

export default AuthLayout;
