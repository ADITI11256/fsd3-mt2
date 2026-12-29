import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  MapPin,
  PackageSearch,
  Trash2,
  User,
} from 'lucide-react';
import StatusBadge from './StatusBadge';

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

function ItemList({ items, loading, onRequestDelete, hasActiveFilters, onResetFilters }) {
  if (loading) {
    return (
      <div className="items-grid" aria-label="Loading item reports">
        {Array.from({ length: 6 }).map((_, index) => (
          <div className="item-card" key={index}>
            <div className="skeleton" style={{ height: 22, width: '55%' }} />
            <div className="skeleton" style={{ height: 20, width: '85%' }} />
            <div className="skeleton" style={{ height: 38, width: '100%' }} />
            <div className="skeleton" style={{ height: 60, width: '100%' }} />
          </div>
        ))}
      </div>
    );
  }

  if (!items || items.length === 0) {
    return (
      <div className="card empty-state">
        <div className="empty-icon">
          <PackageSearch size={24} />
        </div>
        <h3 className="empty-title">
          {hasActiveFilters ? 'No matching item reports' : 'No item reports yet'}
        </h3>
        <p className="empty-desc">
          {hasActiveFilters
            ? 'Try adjusting your search keywords or clearing the selected filters.'
            : 'Be the first to report a lost or found item on campus so others can locate it quickly.'}
        </p>
        {hasActiveFilters ? (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onResetFilters}
            id="empty-reset-filters-btn"
          >
            Clear Filters
          </button>
        ) : (
          <Link to="/report" className="btn btn-primary" id="empty-report-btn">
            Report an Item
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="items-grid" id="items-grid">
      {items.map((item) => (
        <article className="item-card" key={item._id}>
          <div className="item-card-top">
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              <StatusBadge status={item.reportType} type="report" />
              <StatusBadge status={item.category} type="category" />
            </div>
            <StatusBadge status={item.status} type="status" />
          </div>

          <Link to={`/items/${item._id}`} className="item-card-title">
            {item.itemName}
          </Link>

          <p className="item-card-desc">{item.description}</p>

          <div className="item-card-meta">
            <div className="meta-line" title={item.location}>
              <MapPin size={14} style={{ flexShrink: 0, color: '#64748b' }} />
              <span>{item.location}</span>
            </div>
            <div className="meta-line">
              <Calendar size={14} style={{ flexShrink: 0, color: '#64748b' }} />
              <span>{formatShortDate(item.reportDate)}</span>
            </div>
            <div className="meta-line">
              <User size={14} style={{ flexShrink: 0, color: '#64748b' }} />
              <span>
                {item.studentName} &middot;{' '}
                <span className="mono">{item.rollNumber}</span>
              </span>
            </div>
          </div>

          <div className="item-card-actions">
            <Link
              to={`/items/${item._id}`}
              className="btn btn-secondary btn-sm"
              id={`view-item-${item._id}`}
            >
              <span>View Details</span>
              <ArrowRight size={14} />
            </Link>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              aria-label={`Delete ${item.itemName}`}
              onClick={() => onRequestDelete(item)}
              style={{ color: '#dc2626' }}
              id={`delete-item-${item._id}`}
            >
              <Trash2 size={15} />
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ItemList;
