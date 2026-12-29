import { useEffect, useState, useCallback } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Mail,
  Pencil,
  Trash2,
} from 'lucide-react';
import {
  deleteItem,
  getItemById,
  ITEM_STATUSES,
  updateItem,
} from '../services/item.service';
import StatusBadge from '../components/StatusBadge';
import ItemForm from '../components/ItemForm';

const formatFullDate = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

const formatDateTime = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState(location.state?.notice || '');

  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [editing, setEditing] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);
  const [editError, setEditError] = useState('');

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const loadItem = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getItemById(id);
      setItem(data.item);
      if (data.item?.itemName) {
        document.title = `${data.item.itemName} | Campus Lost & Found Portal`;
      }
    } catch (err) {
      setError(err.message || 'Could not load this item report.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadItem();
  }, [loadItem]);

  const handleStatusChange = async (nextStatus) => {
    if (!item || item.status === nextStatus) return;
    setUpdatingStatus(true);
    setError('');
    setNotice('');
    try {
      const data = await updateItem(item._id, { status: nextStatus });
      setItem(data.item);
      setNotice(`Item status updated to ${nextStatus}.`);
    } catch (err) {
      setError(err.message || 'Could not update the status.');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleEditSubmit = async (payload) => {
    if (!item) return;
    setSavingEdit(true);
    setEditError('');
    setNotice('');
    try {
      const data = await updateItem(item._id, payload);
      setItem(data.item);
      setEditing(false);
      setNotice('Item report details updated.');
    } catch (err) {
      setEditError(err.message || 'Could not save changes.');
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDelete = async () => {
    if (!item) return;
    setDeleting(true);
    setError('');
    try {
      await deleteItem(item._id);
      navigate('/items', {
        state: { notice: `Deleted report "${item.itemName}".` },
      });
    } catch (err) {
      setError(err.message || 'Could not delete this item report.');
      setConfirmDelete(false);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Link to="/items" className="back-link">
          <ArrowLeft size={16} />
          <span>Back to Browse Items</span>
        </Link>
        <div className="card card-padded">
          <div className="skeleton" style={{ height: 28, width: '40%', marginBottom: 14 }} />
          <div className="skeleton" style={{ height: 34, width: '70%', marginBottom: 18 }} />
          <div className="skeleton" style={{ height: 90, width: '100%' }} />
        </div>
      </div>
    );
  }

  if (error && !item) {
    return (
      <div>
        <Link to="/items" className="back-link">
          <ArrowLeft size={16} />
          <span>Back to Browse Items</span>
        </Link>
        <div className="card empty-state">
          <div className="empty-icon" style={{ background: '#fef2f2', color: '#dc2626' }}>
            <AlertCircle size={24} />
          </div>
          <h1 className="empty-title">Report unavailable</h1>
          <p className="empty-desc">{error}</p>
          <Link to="/items" className="btn btn-primary">
            Return to Browse Items
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Link to="/items" className="back-link" id="back-to-browse-link">
        <ArrowLeft size={16} />
        <span>Back to Browse Items</span>
      </Link>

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

      {editing ? (
        <div>
          <div className="page-header">
            <div>
              <h1 className="page-title">Edit Item Report</h1>
              <p className="page-subtitle">
                Update the information below and save your changes.
              </p>
            </div>
          </div>
          <ItemForm
            initialValues={item}
            onSubmit={handleEditSubmit}
            onCancel={() => {
              setEditing(false);
              setEditError('');
            }}
            submitLabel="Save Changes"
            submitting={savingEdit}
            serverError={editError}
            mode="edit"
          />
        </div>
      ) : (
        <div className="details-layout">
          <article className="card">
            <div className="details-hero">
              <div className="details-badges">
                <StatusBadge status={item.reportType} type="report" />
                <StatusBadge status={item.category} type="category" />
                <StatusBadge status={item.status} type="status" />
              </div>
              <h1 className="details-title" id="details-item-name">
                {item.itemName}
              </h1>
            </div>

            <div className="details-body">
              <div>
                <div className="details-label">Description</div>
                <p className="details-description">{item.description}</p>
              </div>

              <div className="info-grid">
                <div className="info-item">
                  <span className="details-label">Campus Location</span>
                  <span className="info-value">{item.location}</span>
                </div>

                <div className="info-item">
                  <span className="details-label">
                    Date {item.reportType === 'Lost' ? 'Lost' : 'Found'}
                  </span>
                  <span className="info-value">
                    {formatFullDate(item.reportDate)}
                  </span>
                </div>

                <div className="info-item">
                  <span className="details-label">Reported By</span>
                  <span className="info-value">{item.studentName}</span>
                </div>

                <div className="info-item">
                  <span className="details-label">Roll Number</span>
                  <span className="info-value mono">{item.rollNumber}</span>
                </div>

                <div className="info-item">
                  <span className="details-label">Contact Email</span>
                  <a
                    href={`mailto:${item.contactEmail}`}
                    className="info-value info-link"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                  >
                    <Mail size={14} />
                    {item.contactEmail}
                  </a>
                </div>

                <div className="info-item">
                  <span className="details-label">Record ID</span>
                  <span className="info-value mono" style={{ fontSize: '0.78rem', color: '#64748b' }}>
                    {item._id}
                  </span>
                </div>

                <div className="info-item">
                  <span className="details-label">Submitted At</span>
                  <span className="info-value" style={{ fontSize: '0.88rem', color: '#475569' }}>
                    {formatDateTime(item.createdAt)}
                  </span>
                </div>

                <div className="info-item">
                  <span className="details-label">Last Updated</span>
                  <span className="info-value" style={{ fontSize: '0.88rem', color: '#475569' }}>
                    {formatDateTime(item.updatedAt)}
                  </span>
                </div>
              </div>
            </div>
          </article>

          <aside className="sidebar-stack">
            <section className="card status-panel" aria-labelledby="status-panel-heading">
              <div>
                <h2 className="section-title" id="status-panel-heading">
                  Update Item Status
                </h2>
                <p className="field-hint" style={{ marginTop: '0.25rem' }}>
                  Mark the item as Claimed when ownership is verified, or
                  Returned after handover.
                </p>
              </div>

              <div className="status-buttons">
                {ITEM_STATUSES.map((st) => {
                  const isActive = item.status === st;
                  const activeClass = isActive
                    ? ` active-${st.toLowerCase()}`
                    : '';
                  return (
                    <button
                      key={st}
                      type="button"
                      id={`status-btn-${st.toLowerCase()}`}
                      className={`status-btn${activeClass}`}
                      onClick={() => handleStatusChange(st)}
                      disabled={updatingStatus || isActive}
                    >
                      <span>{st}</span>
                      {isActive && <Check size={16} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="card status-panel" aria-labelledby="manage-report-heading">
              <h2 className="section-title" id="manage-report-heading">
                Manage Report
              </h2>
              <div className="manage-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setEditing(true)}
                  id="edit-report-btn"
                >
                  <Pencil size={15} />
                  <span>Edit Details</span>
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => setConfirmDelete(true)}
                  id="delete-report-btn"
                >
                  <Trash2 size={15} />
                  <span>Delete Report</span>
                </button>
              </div>
            </section>
          </aside>
        </div>
      )}

      {confirmDelete && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="details-delete-title"
          onClick={() => !deleting && setConfirmDelete(false)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title" id="details-delete-title">
              Delete this item report?
            </h2>
            <p className="modal-text">
              This will permanently remove <strong>{item.itemName}</strong> from
              the database. This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setConfirmDelete(false)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger-solid"
                onClick={handleDelete}
                disabled={deleting}
                id="confirm-details-delete-btn"
              >
                {deleting ? 'Deleting...' : 'Delete Permanently'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ItemDetails;
