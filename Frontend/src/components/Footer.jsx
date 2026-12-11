import { Link } from 'react-router-dom';
import { Cpu } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Site footer for the Fixora-AI landing page.
 */
function Footer() {
  return (
    <footer className="fx-footer">
      <div className="fx-container">
        <div className="fx-footer-grid">
          <div className="fx-footer-brand">
            <Link to="/" className="fx-brand">
              <span className="fx-brand-mark" aria-hidden="true">
                <Cpu size={20} strokeWidth={2.2} />
              </span>
              <span className="fx-brand-name">Fixora-AI</span>
            </Link>
            <p className="fx-footer-tagline">
              AI-powered visual fault diagnosis, safety assessment, and
              intelligent repair assistance for household appliances and
              industrial machinery.
            </p>
          </div>

          <div className="fx-footer-col">
            <h4 className="fx-footer-heading">Platform</h4>
            <ul className="fx-footer-list">
              <li>
                <a href="#how-it-works">How It Works</a>
              </li>
              <li>
                <a href="#features">Core Features</a>
              </li>
              <li>
                <a href="#for-repair-shops">For Repair Shops</a>
              </li>
              <li>
                <Link to="/diagnosis/upload">Diagnose a Device</Link>
              </li>
            </ul>
          </div>

          <div className="fx-footer-col">
            <h4 className="fx-footer-heading">Portals</h4>
            <ul className="fx-footer-list">
              <li>
                <Link to="/customer/dashboard">Customer Portal</Link>
              </li>
              <li>
                <Link to="/shop/dashboard">Repair Shop Portal</Link>
              </li>
              <li>
                <Link to="/repair-history">Repair History</Link>
              </li>
            </ul>
          </div>

          <div className="fx-footer-col">
            <h4 className="fx-footer-heading">Account</h4>
            <ul className="fx-footer-list">
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link to="/register">Get Started</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="fx-footer-bottom">
          <p>&copy; {CURRENT_YEAR} Fixora-AI. All rights reserved.</p>
          <p className="fx-footer-note">
            AI-Powered Visual Fault Diagnosis &amp; Repair Assistance
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
