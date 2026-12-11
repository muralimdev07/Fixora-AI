import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Cpu,
  FileCheck2,
  History,
  Home,
  ShieldCheck,
  Sparkles,
  Upload,
  Wrench,
} from 'lucide-react';
import EmptyState from '../components/portal/EmptyState';
import StatCard from '../components/portal/StatCard';

const QUICK_ACTIONS = [
  {
    to: '/diagnosis/upload',
    icon: Upload,
    title: 'Upload New Diagnosis',
    description: 'Submit an appliance or machinery image for AI fault analysis.',
  },
  {
    to: '/diagnosis/result',
    icon: FileCheck2,
    title: 'Diagnosis Result View',
    description: 'Inspect structured fault reports, severity, and safety steps.',
  },
  {
    to: '/repair-history',
    icon: History,
    title: 'Repair History',
    description: 'Browse past diagnostic sessions and digital health records.',
  },
  {
    to: '/',
    icon: Home,
    title: 'Fixora-AI Overview',
    description: 'Return to platform overview and service capabilities.',
  },
];

function CustomerDashboard() {
  return (
    <div>
      {/* Welcome Section */}
      <section className="fx-welcome-banner" aria-labelledby="cust-welcome">
        <div>
          <div className="fx-welcome-badge">
            <Sparkles size={13} aria-hidden="true" />
            <span>Customer Portal</span>
          </div>
          <h1 id="cust-welcome" className="fx-welcome-title">
            Welcome to your Fixora-AI Workspace
          </h1>
          <p className="fx-welcome-text">
            Upload images of malfunctioning appliances or machinery to initiate
            visual fault diagnosis, review safety precautions, and maintain your
            digital device health records.
          </p>
        </div>

        <Link to="/diagnosis/upload" className="fx-pbtn fx-pbtn-primary">
          <Upload size={17} aria-hidden="true" />
          <span>Upload New Diagnosis</span>
        </Link>
      </section>

      {/* Device Overview Stats */}
      <section aria-label="Device Overview Summary">
        <div className="fx-stats-grid">
          <StatCard
            icon={Cpu}
            tone="blue"
            label="Tracked Devices"
            value="0"
            hint="Devices are added automatically from diagnoses"
          />
          <StatCard
            icon={ShieldCheck}
            tone="cyan"
            label="Diagnostic Reports"
            value="0"
            hint="Pending backend database connection"
          />
          <StatCard
            icon={Wrench}
            tone="navy"
            label="Completed Repairs"
            value="0"
            hint="Logged once service records are saved"
          />
        </div>
      </section>

      <div className="fx-portal-two-col">
        {/* Recent Repair History & Device Overview */}
        <div className="fx-result-stack">
          <section className="fx-card" aria-labelledby="recent-history-heading">
            <div className="fx-card-header">
              <h2 id="recent-history-heading" className="fx-card-title">
                <History size={18} aria-hidden="true" />
                <span>Recent Repair History</span>
              </h2>
              <Link to="/repair-history" className="fx-card-link">
                <span>View all</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <EmptyState
              icon={History}
              title="No repair history yet"
              description="Your recent visual diagnoses and repair logs will appear here once backend storage is connected and you submit a device."
              primaryAction={{
                label: 'Start First Diagnosis',
                to: '/diagnosis/upload',
              }}
            />
          </section>

          <section className="fx-card" aria-labelledby="device-overview-heading">
            <div className="fx-card-header">
              <h2 id="device-overview-heading" className="fx-card-title">
                <Cpu size={18} aria-hidden="true" />
                <span>Device Overview</span>
              </h2>
            </div>

            <EmptyState
              icon={Cpu}
              title="No registered devices"
              description="Appliances and machinery you diagnose will be organized here with their digital health records and service timeline."
            />
          </section>
        </div>

        {/* Quick Navigation */}
        <aside className="fx-card" aria-labelledby="quick-nav-heading">
          <div className="fx-card-header">
            <h2 id="quick-nav-heading" className="fx-card-title">
              <span>Quick Navigation</span>
            </h2>
          </div>

          <div className="fx-quick-grid">
            {QUICK_ACTIONS.map((item) => {
              const ActionIcon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="fx-quick-link-card"
                >
                  <ActionIcon
                    size={20}
                    className="fx-quick-link-icon"
                    aria-hidden="true"
                  />
                  <span className="fx-quick-link-title">{item.title}</span>
                  <span className="fx-quick-link-desc">{item.description}</span>
                </Link>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default CustomerDashboard;
