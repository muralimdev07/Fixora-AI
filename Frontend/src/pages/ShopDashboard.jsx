import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ClipboardList,
  Inbox,
  MapPin,
  Settings,
  Store,
  Wrench,
} from 'lucide-react';
import EmptyState from '../components/portal/EmptyState';
import StatCard from '../components/portal/StatCard';
import { SHOP_SERVICE_CATEGORIES } from '../utils/constants';

const REQUEST_STATUS_TABS = [
  { id: 'all', label: 'All Requests' },
  { id: 'new', label: 'New Intake' },
  { id: 'inspection', label: 'In Inspection' },
  { id: 'repair', label: 'In Repair' },
  { id: 'completed', label: 'Completed' },
];

function ShopDashboard() {
  const [activeStatusTab, setActiveStatusTab] = useState('all');

  return (
    <div>
      {/* Shop Profile Overview Banner */}
      <section className="fx-welcome-banner" aria-labelledby="shop-welcome">
        <div>
          <div className="fx-welcome-badge">
            <Store size={13} aria-hidden="true" />
            <span>Repair Shop Portal</span>
          </div>
          <h1 id="shop-welcome" className="fx-welcome-title">
            Repair Shop Operations Overview
          </h1>
          <p className="fx-welcome-text">
            Manage incoming customer diagnostic requests, inspect pre-intake
            visual fault context, and track repair progress from one workspace.
          </p>
        </div>

        <Link to="/register" className="fx-pbtn fx-pbtn-primary">
          <Settings size={16} aria-hidden="true" />
          <span>Shop Registration Setup</span>
        </Link>
      </section>

      {/* Shop Summary Metrics */}
      <section aria-label="Shop Queue Summary">
        <div className="fx-stats-grid">
          <StatCard
            icon={Inbox}
            tone="blue"
            label="Incoming Requests"
            value="0"
            hint="Awaiting backend service connection"
          />
          <StatCard
            icon={Wrench}
            tone="cyan"
            label="Active Repairs"
            value="0"
            hint="No active jobs assigned yet"
          />
          <StatCard
            icon={CheckCircle2}
            tone="navy"
            label="Completed Jobs"
            value="0"
            hint="Completed repair logs sync here"
          />
        </div>
      </section>

      <div className="fx-portal-two-col">
        {/* Incoming Repair Requests & Status UI */}
        <section className="fx-card" aria-labelledby="incoming-requests-heading">
          <div className="fx-card-header">
            <h2 id="incoming-requests-heading" className="fx-card-title">
              <ClipboardList size={18} aria-hidden="true" />
              <span>Incoming Repair Requests</span>
            </h2>
          </div>

          {/* Request Status Filter Tabs */}
          <div
            className="fx-status-tabs"
            role="tablist"
            aria-label="Repair request statuses"
          >
            {REQUEST_STATUS_TABS.map((tab) => {
              const isActive = activeStatusTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStatusTab(tab.id)}
                  className={`fx-status-tab ${
                    isActive ? 'fx-status-tab-active' : ''
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="fx-tab-count">0</span>
                </button>
              );
            })}
          </div>

          <EmptyState
            icon={Inbox}
            title="No incoming repair requests"
            description="Customer diagnostic submissions and service requests routed to your workshop will appear here once backend APIs and authentication are connected."
            secondaryAction={{
              label: 'Sign In to Shop Account',
              to: '/login',
            }}
          />
        </section>

        {/* Shop Profile & Service Categories */}
        <aside className="fx-result-stack" aria-label="Shop Profile Details">
          <section className="fx-card" aria-labelledby="shop-profile-heading">
            <div className="fx-card-header">
              <h2 id="shop-profile-heading" className="fx-card-title">
                <Store size={18} aria-hidden="true" />
                <span>Shop Profile</span>
              </h2>
            </div>

            <div className="fx-form-stack" style={{ gap: '0.75rem' }}>
              <div>
                <div className="fx-stat-label">Business Name</div>
                <div style={{ fontWeight: 600, color: '#0f172a' }}>
                  Pending Shop Profile Sync
                </div>
              </div>
              <div>
                <div className="fx-stat-label">Location &amp; Contact</div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    color: '#475569',
                    fontSize: '0.9rem',
                  }}
                >
                  <MapPin size={15} aria-hidden="true" />
                  <span>Configured during Repair Shop registration</span>
                </div>
              </div>
            </div>
          </section>

          <section
            className="fx-card"
            aria-labelledby="service-categories-heading"
          >
            <div className="fx-card-header">
              <h2 id="service-categories-heading" className="fx-card-title">
                <Wrench size={18} aria-hidden="true" />
                <span>Service Categories</span>
              </h2>
            </div>

            <p
              style={{
                margin: '0 0 1rem',
                fontSize: '0.88rem',
                color: '#64748b',
                lineHeight: 1.55,
              }}
            >
              Supported Fixora-AI repair categories. Your shop&apos;s selected
              specializations will load automatically from your account record.
            </p>

            <div className="fx-service-chips">
              {SHOP_SERVICE_CATEGORIES.map((category) => (
                <span key={category} className="fx-service-chip">
                  {category}
                </span>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

export default ShopDashboard;
