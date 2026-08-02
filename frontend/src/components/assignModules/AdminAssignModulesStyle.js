const S = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '16px',
    marginBottom: '18px',
  },
  card: {
    border: '1px solid var(--border-color)',
    borderRadius: '10px',
    padding: '16px',
    background: 'rgba(15,23,42,0.4)',
  },
  cardTitle: {
    color: 'var(--primary-blue)',
    fontWeight: '700',
    fontSize: '14px',
    marginBottom: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    marginBottom: '10px',
  },
  studentsList: {
    maxHeight: '200px',
    overflowY: 'auto',
    border: '1px solid var(--border-color)',
    borderRadius: '8px',
    padding: '6px',
    marginBottom: '10px',
  },
  studentRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '4px 6px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '12px',
  },
  studentRowHover: {
    background: 'rgba(56,130,246,0.08)',
  },
  selectAll: {
    fontSize: '12px',
    color: 'var(--secondary-cyan)',
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    padding: 0,
    marginBottom: '6px',
  },
  submitBtn(disabled) {
    return {
      padding: '9px 18px',
      borderRadius: '8px',
      border: '1px solid var(--primary-blue)',
      background: disabled ? 'rgba(56,130,246,0.2)' : 'rgba(56,130,246,0.15)',
      color: '#fff',
      fontWeight: '600',
      cursor: disabled ? 'not-allowed' : 'pointer',
    };
  },
  tableWrapper: {
    overflowX: 'auto',
    border: '1px solid var(--border-color)',
    borderRadius: '10px',
  },
  empty: {
    padding: '28px',
    textAlign: 'center',
    color: 'var(--text-muted)',
    fontSize: '13px',
  },
  status(assigned) {
    return {
      color: assigned ? '#10b981' : '#f59e0b',
      border: `1px solid ${assigned ? '#10b981' : '#f59e0b'}`,
      borderRadius: '6px',
      padding: '2px 8px',
      fontSize: '11px',
    };
  },
};

export default S;
