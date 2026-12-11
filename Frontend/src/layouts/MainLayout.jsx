import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  Cpu,
  FileCheck2,
  History,
  LayoutDashboard,
  Menu,
  Store,
  Upload,
  X,
} from 'lucide-react';
import '../styles/portal.css';

const PORTAL_NAV_ITEMS = [
  {
    to: '/customer/dashboard',
    label: 'Customer Portal',
    icon: LayoutDashboard,
  },
  {
    to: '/diagnosis/upload',
    label: 'Upload Diagnosis',
    icon: Upload,
  },
  {
    to: '/diagnosis/result',
    label: 'Diagnosis Result',
    icon: FileCheck2,
  },
  {
    to: '/repair-history',
    label: 'Repair History',
    icon: History,
  },
  {
    to: '/shop/dashboard',
    label: 'Shop Portal',
    icon: Store,
  },
];

/**
 * Shared application shell for authenticated/workspace portal routes.
 */
function MainLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <div className="fx-portal-shell">
      <header className="fx-portal-topbar">
        <nav
          className="fx-portal-container fx-portal-nav"
          aria-label="Workspace Navigation"
        >
          <Link to="/" className="fx-portal-brand" onClick={closeMenu}>
            <span className="fx-portal-brand-mark" aria-hidden="true">
              <Cpu size={18} strokeWidth={2.2} />
            </span>
            <span className="fx-portal-brand-text">Fixora-AI</span>
          </Link>

          <div className="fx-portal-links">
            {PORTAL_NAV_ITEMS.map((item) => {
              const NavIcon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `fx-portal-link ${isActive ? 'fx-portal-link-active' : ''}`
                  }
                >
                  <NavIcon size={15} aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>

          <div className="fx-portal-actions">
            <Link to="/login" className="fx-pbtn fx-pbtn-dark-ghost">
              Login
            </Link>
            <Link to="/diagnosis/upload" className="fx-pbtn fx-pbtn-primary">
              New Diagnosis
            </Link>
          </div>

          <button
            type="button"
            className="fx-portal-mobile-btn"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {mobileOpen && (
          <div className="fx-portal-mobile-menu">
            <div className="fx-portal-container fx-portal-mobile-list">
              {PORTAL_NAV_ITEMS.map((item) => {
                const NavIcon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `fx-portal-link ${isActive ? 'fx-portal-link-active' : ''}`
                    }
                  >
                    <NavIcon size={15} aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
              <Link to="/login" className="fx-portal-link" onClick={closeMenu}>
                Login
              </Link>
              <Link
                to="/register"
                className="fx-portal-link"
                onClick={closeMenu}
              >
                Register
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="fx-portal-main">
        <div className="fx-portal-container">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default MainLayout;
