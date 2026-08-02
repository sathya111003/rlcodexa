const S = {
  tabs: {
    display: 'flex',
    gap: '10px',
    marginBottom: '16px',
  },
  tab(active) {
    return {
      padding: '8px 18px',
      borderRadius: '8px',
      border: '1px solid',
      borderColor: active ? 'var(--primary-blue)' : 'var(--border-color)',
      color: active ? 'var(--primary-blue)' : 'var(--text-muted)',
      background: active ? 'rgba(56,130,246,0.12)' : 'transparent',
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '13px',
    };
  },
  filterRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '14px',
    flexWrap: 'wrap',
  },
  addBtn: {
    padding: '8px 16px',
    borderRadius: '8px',
    border: '1px solid #10b981',
    color: '#10b981',
    background: 'rgba(16,185,129,0.12)',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '13px',
  },
  tableWrapper: {
    overflowX: 'auto',
    border: '1px solid var(--border-color)',
    borderRadius: '10px',
  },
  formCard: {
    border: '1px solid var(--border-color)',
    borderRadius: '10px',
    padding: '16px',
    marginBottom: '16px',
    background: 'rgba(15,23,42,0.4)',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '12px',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  textarea: {
    minHeight: '80px',
    fontFamily: 'var(--font-code)',
    fontSize: '12px',
  },
  rowActions: {
    display: 'flex',
    gap: '6px',
    justifyContent: 'center',
  },
  editBtn: {
    border: '1px solid var(--primary-blue)',
    color: 'var(--primary-blue)',
    background: 'transparent',
    borderRadius: '6px',
    padding: '5px 8px',
    cursor: 'pointer',
    fontSize: '12px',
  },
  delBtn: {
    border: '1px solid #ef4444',
    color: '#ef4444',
    background: 'transparent',
    borderRadius: '6px',
    padding: '5px 8px',
    cursor: 'pointer',
    fontSize: '12px',
  },
  badge(difficulty) {
    const color =
      difficulty === 'Hard' ? '#ef4444'
        : difficulty === 'Medium' || difficulty === 'Intermediate' ? '#f59e0b'
          : '#10b981';
    return { color, border: `1px solid ${color}`, borderRadius: '6px', padding: '2px 8px', fontSize: '11px' };
  },
  empty: {
    padding: '30px',
    textAlign: 'center',
    color: 'var(--text-muted)',
    fontSize: '14px',
  },
  cellQ: {
    maxWidth: '320px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  cellOptions: {
    fontSize: '11px',
    color: 'var(--text-muted)',
    lineHeight: 1.5,
  },
  spinner: {
    width: '16px',
    height: '16px',
    border: '2px solid rgba(255,255,255,0.3)',
    borderTopColor: '#fff',
    borderRadius: '50%',
    animation: 'addSpin 0.8s linear infinite',
    display: 'inline-block',
    marginRight: '6px',
  },
  submitBtn(disabled) {
    return {
      padding: '10px 20px',
      borderRadius: '8px',
      border: '1px solid var(--primary-blue)',
      background: disabled ? 'rgba(56,130,246,0.2)' : 'rgba(56,130,246,0.15)',
      color: '#fff',
      fontWeight: '600',
      cursor: disabled ? 'not-allowed' : 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
    };
  },
  cancelBtn: {
    padding: '10px 16px',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
    background: 'transparent',
    color: 'var(--text-muted)',
    cursor: 'pointer',
  },
};

export default S;
