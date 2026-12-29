import { useEffect, useState, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Plus, RotateCcw, Search } from 'lucide-react';
import {
  deleteItem,
  getItems,
  ITEM_CATEGORIES,
  ITEM_STATUSES,
  REPORT_TYPES,
} from '../services/item.service';
import ItemList from '../components/ItemList';

function BrowseItems() {
  const location = useLocation();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState(location.state?.notice || '');

  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [reportType, setReportType] = useState('All');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');

  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    document.title = 'Browse Items | Campus Lost & Found Portal';
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getItems({
        search: debouncedSearch,
        reportType,
        category,
        status,
      });
      setItems(data.items || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch item reports from the server.');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, reportType, category, status]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const hasActiveFilters =
    Boolean(searchInput.trim()) ||
    reportType !== 'All' ||
    category !== 'All' ||
    status !== 'All';

  const handleResetFilters = () => {
    setSearchInput('');
    setDebouncedSearch('');
    setReportType('All');
    setCategory('All');
    setStatus('All');
  };

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;
    setDeleting(true);
    setError('');
    try {
      await deleteItem(pendingDelete._id);
      setItems((prev) => prev.filter((item) => item._id !== pendingDelete._id));
      setNotice(`Deleted report "${pendingDelete.itemName}".`);
      setPendingDelete(null);
    } catch (err) {
      setError(err.message || 'Could not delete the item report.');
      setPendingDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Browse Reported Items</h1>
          <p className="page-subtitle">
            Search by item name or narrow results by report type, category, and
            return status.
          </p>
        </div>

        <Link to="/report" className="btn btn-primary" id="browse-report-cta">
          <Plus size={16} />
          <span>Report Item</span>
        </Link>
      </div>

      {notice && (
        <div className="alert alert-success" role="status">
          <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <span style={{ flex: 1 }}>{notice}</span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setNotice('')}
            style={{ padding: '0.1rem 0.45rem' }}
          >
            Dismiss
          </button>
        </div>
      )}

      {error && (
        <div className="alert alert-error" role="alert">
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>{error}</span>
        </div>
      )}

      <section className="card toolbar" aria-label="Search and filter items">
        <div className="search-wrap">
          <Search size={16} className="search-icon" aria-hidden="true" />
          <input
            type="search"
            id="search-items-input"
            className="input input-search"
            placeholder="Search by item name..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            aria-label="Search items by name"
          />
        </div>

        <select
          id="filter-type-select"
          className="select"
          value={reportType}
          onChange={(e) => setReportType(e.target.value)}
          aria-label="Filter by report type"
        >
          <option value="All">All Types</option>
          {REPORT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>

        <select
          id="filter-category-select"
          className="select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter by category"
        >
          <option value="All">All Categories</option>
          {ITEM_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          id="filter-status-select"
          className="select"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          aria-label="Filter by status"
        >
          <option value="All">All Statuses</option>
          {ITEM_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleResetFilters}
          disabled={!hasActiveFilters}
          id="clear-filters-btn"
        >
          <RotateCcw size={15} />
          <span>Reset</span>
        </button>
      </section>

      <div className="results-bar">
        <span id="results-count">
          {loading
            ? 'Loading reports...'
            : `Showing ${items.length} ${items.length === 1 ? 'report' : 'reports'}`}
        </span>
      </div>

      <ItemList
        items={items}
        loading={loading}
        onRequestDelete={setPendingDelete}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
      />

      {pendingDelete && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
          onClick={() => !deleting && setPendingDelete(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title" id="delete-modal-title">
              Delete this item report?
            </h2>
            <p className="modal-text">
              This will permanently remove{' '}
              <strong>{pendingDelete.itemName}</strong> from the campus database.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setPendingDelete(null)}
                disabled={deleting}
                id="cancel-delete-btn"
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger-solid"
                onClick={handleConfirmDelete}
                disabled={deleting}
                id="confirm-delete-btn"
              >
                {deleting ? 'Deleting...' : 'Delete Report'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BrowseItems;
