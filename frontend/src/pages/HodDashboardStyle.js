export const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },

  // ── Tab Bar ────────────────────────────────────
  tabBar: {
    display: 'flex',
    gap: '8px',
    padding: '4px',
    background: 'rgba(15, 23, 42, 0.6)',
    borderRadius: '10px',
    border: '1px solid var(--border-color)',
  },
  tabItem: (active) => ({
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '10px 16px',
    borderRadius: '8px',
    border: 'none',
    background: active ? 'rgba(0, 191, 255, 0.12)' : 'transparent',
    color: active ? 'var(--primary-blue)' : 'var(--text-muted)',
    cursor: 'pointer',
    fontFamily: 'var(--font-cyber)',
    fontSize: '13px',
    fontWeight: active ? '700' : '500',
    transition: 'all 0.2s ease',
  }),

  // ── Profile Card ───────────────────────────────
  profileCard: {
    padding: '24px',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    flexWrap: 'wrap',
  },
  profileAvatar: {
    width: '64px',
    height: '64px',
    borderRadius: '14px',
    background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(0, 191, 255, 0.1))',
    border: '1px solid rgba(16, 185, 129, 0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  profileInfo: {
    flex: 1,
    minWidth: '200px',
  },
  profileName: {
    fontSize: '20px',
    fontWeight: '800',
    marginBottom: '4px',
  },
  profileRole: {
    fontSize: '11px',
    color: '#10b981',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    fontWeight: '700',
    marginBottom: '8px',
  },
  profileDetails: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '16px',
    fontSize: '13px',
  },
  profileDetail: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: 'var(--text-muted)',
  },
  profileDetailLabel: {
    color: 'var(--text-muted)',
    opacity: 0.7,
  },
  profileDetailValue: {
    color: '#fff',
    fontWeight: '500',
  },

  // ── Stats Cards ────────────────────────────────
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
  },

  // ── Section Header ─────────────────────────────
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
  },
  sectionTitle: {
    fontSize: '16px',
    fontWeight: '700',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },

  // ── Table Styles ───────────────────────────────
  tableWrapper: {
    maxHeight: '400px',
    overflowY: 'auto',
    marginTop: '12px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    textAlign: 'left',
    padding: '10px 12px',
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    color: 'var(--text-muted)',
    borderBottom: '1px solid var(--border-color)',
    fontWeight: '600',
    whiteSpace: 'nowrap',
  },
  td: {
    padding: '10px 12px',
    fontSize: '13px',
    borderBottom: '1px solid rgba(255,255,255,0.03)',
    whiteSpace: 'nowrap',
  },

  // ── Cell Variants ──────────────────────────────
  code: {
    fontFamily: 'var(--font-code)',
    fontSize: '12px',
    color: 'var(--primary-blue)',
  },
  name: {
    fontWeight: '500',
  },
  email: {
    color: 'var(--text-muted)',
    fontSize: '12px',
  },
  points: {
    color: 'var(--primary-blue)',
    fontWeight: 'bold',
  },
  scoreHigh: {
    color: '#10b981',
    fontWeight: '600',
  },
  scoreMid: {
    color: '#f59e0b',
    fontWeight: '600',
  },
  scoreLow: {
    color: '#ef4444',
    fontWeight: '600',
  },
  level: {
    fontSize: '11px',
    padding: '2px 8px',
    borderRadius: '100px',
    display: 'inline-block',
  },
  emptyRow: {
    textAlign: 'center',
    color: 'var(--text-muted)',
    padding: '24px',
    fontSize: '13px',
  },

  // ── Infraction Styles ──────────────────────────
  infRow: {
    background: 'rgba(239, 68, 68, 0.02)',
  },
  infType: {
    color: '#ef4444',
    fontWeight: '600',
    fontSize: '12px',
  },
  infEmpty: {
    textAlign: 'center',
    color: '#10b981',
    fontWeight: '500',
    padding: '30px',
    fontSize: '14px',
  },

  // ── Select / Filter ────────────────────────────
  filterRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  filterLabel: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    fontWeight: '600',
  },

  // ── Loading ────────────────────────────────────
  loadingRow: {
    textAlign: 'center',
    padding: '40px',
    color: 'var(--text-muted)',
  },
};

export default styles;
