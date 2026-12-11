import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Menu, X } from 'lucide-react';

/**
 * Top navigation bar for the Fixora-AI landing page.
 */
function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="fx-navbar-wrap">
      <nav className="fx-container fx-navbar" aria-label="Primary Navigation">
        <Link to="/" className="fx-brand" onClick={closeMenu}>
          <span className="fx-brand-mark" aria-hidden="true">
            <Cpu size={20} strokeWidth={2.2} />
          </span>
          <span className="fx-brand-name">Fixora-AI</span>
        </Link>

        <div className="fx-nav-links">
          <Link to="/" className="fx-nav-link">
            Home
          </Link>
          <a href="#how-it-works" className="fx-nav-link">
            How It Works
          </a>
          <a href="#features" className="fx-nav-link">
            Features
          </a>
          <a href="#for-repair-shops" className="fx-nav-link">
            For Repair Shops
          </a>
        </div>

        <div className="fx-nav-actions">
          <Link to="/login" className="fx-btn fx-btn-ghost">
            Login
          </Link>
          <Link to="/register" className="fx-btn fx-btn-primary">
            Get Started
          </Link>
        </div>

        <button
          type="button"
          className="fx-mobile-toggle"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="fx-mobile-drawer">
          <div className="fx-container fx-mobile-drawer-inner">
            <Link to="/" className="fx-mobile-link" onClick={closeMenu}>
              Home
            </Link>
            <a
              href="#how-it-works"
              className="fx-mobile-link"
              onClick={closeMenu}
            >
              How It Works
            </a>
            <a href="#features" className="fx-mobile-link" onClick={closeMenu}>
              Features
            </a>
            <a
              href="#for-repair-shops"
              className="fx-mobile-link"
              onClick={closeMenu}
            >
              For Repair Shops
            </a>
            <div className="fx-mobile-actions">
              <Link
                to="/login"
                className="fx-btn fx-btn-ghost fx-btn-block"
                onClick={closeMenu}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="fx-btn fx-btn-primary fx-btn-block"
                onClick={closeMenu}
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
