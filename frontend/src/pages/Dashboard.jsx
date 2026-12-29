import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Clock3,
  MapPin,
  PackageCheck,
  Plus,
  RefreshCw,
  SearchX,
} from 'lucide-react';
import { getDashboardStats } from '../services/dashboard.service';
import StatusBadge from '../components/StatusBadge';

const formatShortDate = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (err) {
      setError(
        err.message || 'Unable to load dashboard statistics from the server.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    document.title = 'Dashboard | Campus Lost & Found Portal';
    loadDashboard();
  }, [loadDashboard]);

  const totalReports = stats?.totalReports ?? 0;
  const lostItems = stats?.lostItems ?? 0;
  const foundItems = stats?.foundItems ?? 0;
  const openReports = stats?.openReports ?? 0;
  const claimedItems = stats?.claimedItems ?? 0;
  const returnedItems = stats?.returnedItems ?? 0;
  const resolutionRate =
    totalReports > 0 ? Math.round((returnedItems / totalReports) * 100) : 0;

  const categoryBreakdown = stats?.categoryBreakdown || [];
  const maxCategoryCount = Math.max(
    1,
    ...categoryBreakdown.map((entry) => entry.count)
  );
  const recentItems = stats?.recentItems || [];

  const statCards = [
    {
      label: 'Total Reports',
      value: totalReports,
      foot: 'All submitted records',
      icon: ClipboardList,
      iconClass: 'stat-icon-total',
      id: 'stat-total-reports',
    },
    {
      label: 'Lost Items',
      value: lostItems,
      foot: 'Reported missing',
      icon: SearchX,
      iconClass: 'stat-icon-lost',
      id: 'stat-lost-items',
    },
    {
      label: 'Found Items',
      value: foundItems,
      foot: 'Turned in or spotted',
      icon: PackageCheck,
      iconClass: 'stat-icon-found',
      id: 'stat-found-items',
    },
    {
      label: 'Open Reports',
      value: openReports,
      foot: `${claimedItems} currently claimed`,
      icon: Clock3,
      iconClass: 'stat-icon-open',
      id: 'stat-open-reports',
    },
    {
      label: 'Returned Items',
      value: returnedItems,
      foot: `${resolutionRate}% return rate`,
      icon: CheckCircle2,
      iconClass: 'stat-icon-returned',
      id: 'stat-returned-items',
    },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Campus Recovery Overview</h1>
          <p className="page-subtitle">
            Track live lost and found reports submitted by students across campus
            buildings, labs, libraries, and hostels.
          </p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={loadDashboard}
            disabled={loading}
            id="refresh-dashboard-btn"
          >
            <RefreshCw size={16} className={loading ? 'spin' : ''} />
            <span>Refresh</span>
          </button>
          <Link to="/report" className="btn btn-primary" id="dashboard-report-cta">
            <Plus size={16} />
            <span>Report Item</span>
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong>Could not reach the backend API.</strong> {error}
          </div>
        </div>
      )}

      <section className="stats-grid" aria-label="Item report statistics">
        {statCards.map((card) => {
          const IconComponent = card.icon;
          return (
            <div className="stat-card" key={card.label} id={card.id}>
              <div className="stat-top">
                <span className="stat-label">{card.label}</span>
                <span className={`stat-icon ${card.iconClass}`} aria-hidden="true">
                  <IconComponent size={18} />
                </span>
              </div>
              {loading && !stats ? (
                <div className="skeleton" style={{ height: 34, width: '48%' }} />
              ) : (
                <div className="stat-value">{card.value}</div>
              )}
              <div className="stat-foot">{card.foot}</div>
            </div>
          );
        })}
      </section>

      <div className="dashboard-grid">
        <section className="card" aria-labelledby="recent-reports-heading">
          <div className="section-header">
            <h2 className="section-title" id="recent-reports-heading">
              Recent Reports
            </h2>
            <Link to="/items" className="section-link" id="view-all-items-link">
              <span>Browse all</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {loading && !stats ? (
            <div style={{ padding: '1.25rem 1.35rem', display: 'grid', gap: '0.85rem' }}>
              {Array.from({ length: 4 }).map((_, index) => (
                <div className="skeleton" key={index} style={{ height: 50 }} />
              ))}
            </div>
          ) : recentItems.length === 0 ? (
            <div className="empty-state" style={{ padding: '2.5rem 1.5rem' }}>
              <h3 className="empty-title">No reports submitted yet</h3>
              <p className="empty-desc">
                Once students submit lost or found items, the latest reports will
                appear right here.
              </p>
              <Link to="/report" className="btn btn-primary btn-sm">
                Submit First Report
              </Link>
            </div>
          ) : (
            <div className="recent-list">
              {recentItems.map((item) => (
                <Link
                  to={`/items/${item._id}`}
                  className="recent-row"
                  key={item._id}
                >
                  <div className="recent-main">
                    <span className="recent-name">{item.itemName}</span>
                    <div className="recent-meta">
                      <span className="recent-meta-item">
                        <MapPin size={13} />
                        {item.location}
                      </span>
                      <span className="recent-meta-item">
                        <Calendar size={13} />
                        {formatShortDate(item.reportDate)}
                      </span>
                    </div>
                  </div>
                  <div className="recent-badges">
                    <StatusBadge status={item.reportType} type="report" />
                    <StatusBadge status={item.status} type="status" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="card" aria-labelledby="category-breakdown-heading">
          <div className="section-header">
            <h2 className="section-title" id="category-breakdown-heading">
              Reports by Category
            </h2>
          </div>

          <div className="category-list">
            {loading && !stats
              ? Array.from({ length: 6 }).map((_, index) => (
                  <div className="skeleton" key={index} style={{ height: 28 }} />
                ))
              : categoryBreakdown.map((entry) => {
                  const pct =
                    totalReports > 0
                      ? Math.round((entry.count / maxCategoryCount) * 100)
                      : 0;
                  return (
                    <div className="category-row" key={entry.category}>
                      <div className="category-row-top">
                        <span className="category-name">{entry.category}</span>
                        <span className="category-count">{entry.count}</span>
                      </div>
                      <div className="bar-track" aria-hidden="true">
                        <div
                          className="bar-fill"
                          style={{ width: `${entry.count > 0 ? Math.max(pct, 6) : 0}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
          </div>

          <div className="resolution-box">
            <div className="resolution-top">
              <span>Items Returned Rate</span>
              <span className="mono">{resolutionRate}%</span>
            </div>
            <div className="resolution-track" aria-hidden="true">
              <div
                className="resolution-fill"
                style={{ width: `${resolutionRate}%` }}
              />
            </div>
            <span className="field-hint">
              {returnedItems} of {totalReports} reported items returned to their
              owner.
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
