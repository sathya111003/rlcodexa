import { memo } from 'react';

const STATUS_CLASSES = {
  pending: 'status-pending',
  completed: 'status-completed',
  active: 'status-active'
};

const badgeBaseStyle = {
  fontSize: '12px',
  fontWeight: 600,
  padding: '4px 10px',
  borderRadius: '100px',
  display: 'inline-block'
};

const StatusBadge = memo(({ status = 'pending', label, style }) => {
  const statusClass = STATUS_CLASSES[status] || STATUS_CLASSES.pending;
  const displayLabel = label || status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span className={`test-status-badge ${statusClass}`} style={{ ...badgeBaseStyle, ...style }}>
      {displayLabel}
    </span>
  );
});

StatusBadge.displayName = 'StatusBadge';
export default StatusBadge;
