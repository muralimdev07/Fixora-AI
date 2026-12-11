import { useState } from 'react';
import { Link } from 'react-router-dom';
import { History, RotateCcw, Search, Upload } from 'lucide-react';
import EmptyState from '../components/portal/EmptyState';
import PageHeader from '../components/portal/PageHeader';
import { DEVICE_CATEGORIES } from '../utils/constants';

const CATEGORY_FILTERS = ['All Categories', ...DEVICE_CATEGORIES];

const STATUS_FILTERS = [
  'All Statuses',
  'Pending Review',
  'In Repair',
  'Completed',
];

function RepairHistory() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [statusFilter, setStatusFilter] = useState('All Statuses');

  // Records remain empty until backend database integration is implemented.
  const records = [];

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    categoryFilter !== 'All Categories' ||
    statusFilter !== 'All Statuses';

  const handleResetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('All Categories');
    setStatusFilter('All Statuses');
  };

  return (
    <div>
      <PageHeader
        kicker="Digital Device Health Records"
        icon={History}
        title="Repair History"
        subtitle="Review previous visual fault diagnoses, safety notes, and completed repair records across your appliances and machinery."
        actions={
          <Link to="/diagnosis/upload" className="fx-pbtn fx-pbtn-primary">
            <Upload size={16} aria-hidden="true" />
            <span>New Diagnosis</span>
          </Link>
        }
      />

      <section className="fx-card" aria-labelledby="history-records-heading">
        <div className="fx-card-header">
          <h2 id="history-records-heading" className="fx-card-title">
            <History size={18} aria-hidden="true" />
            <span>Diagnosis &amp; Repair Records</span>
          </h2>
          <span style={{ fontSize: '0.84rem', color: '#64748b' }}>
            {records.length} records
          </span>
        </div>

        {/* Search and Filter UI */}
        <div className="fx-filter-bar" role="search" aria-label="Filter repair records">
          <div className="fx-search-wrap">
            <Search size={16} className="fx-search-icon" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by device, brand, model, or fault..."
              className="fx-pinput fx-search-input"
              aria-label="Search repair history"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="fx-pselect"
            aria-label="Filter by device category"
          >
            {CATEGORY_FILTERS.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="fx-pselect"
            aria-label="Filter by repair status"
          >
            {STATUS_FILTERS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="fx-pbtn fx-pbtn-outline"
            >
              <RotateCcw size={15} aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>

        {/* Records Header Layout */}
        <div className="fx-table-head" aria-hidden="true">
          <span>Device &amp; Model</span>
          <span>Category</span>
          <span>Date</span>
          <span>Severity</span>
          <span>Status</span>
        </div>

        {/* Empty State */}
        <EmptyState
          icon={History}
          title={
            hasActiveFilters
              ? 'No matching repair records'
              : 'No repair history records yet'
          }
          description={
            hasActiveFilters
              ? 'No records match your current search or filter selection. Reset filters or upload a new device diagnosis.'
              : 'Once backend persistence is connected and you run visual diagnoses, your device health history will appear here.'
          }
          primaryAction={{
            label: 'Upload New Diagnosis',
            to: '/diagnosis/upload',
          }}
          secondaryAction={
            hasActiveFilters
              ? { label: 'Clear Filters', onClick: handleResetFilters }
              : { label: 'Back to Dashboard', to: '/customer/dashboard' }
          }
        />
      </section>
    </div>
  );
}

export default RepairHistory;
