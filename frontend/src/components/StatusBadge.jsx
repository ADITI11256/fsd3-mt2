function StatusBadge({ status, type = 'status' }) {
  if (type === 'report') {
    const normalized = (status || '').toLowerCase();
    const className =
      normalized === 'lost' ? 'badge badge-lost' : 'badge badge-found';
    return <span className={className}>{status}</span>;
  }

  if (type === 'category') {
    return <span className="badge badge-category">{status}</span>;
  }

  const normalized = (status || 'open').toLowerCase();
  let statusClass = 'badge-open';
  if (normalized === 'claimed') statusClass = 'badge-claimed';
  if (normalized === 'returned') statusClass = 'badge-returned';

  return (
    <span className={`badge ${statusClass}`}>
      <span className="badge-dot" aria-hidden="true" />
      {status}
    </span>
  );
}

export default StatusBadge;
