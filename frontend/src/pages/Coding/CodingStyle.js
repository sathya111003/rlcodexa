const styles = {
  container: {
    height: 'calc(100vh - 60px)',
    overflowY: 'auto',
    padding: '0 0 40px',
    animation: 'fadeIn 0.3s ease'
  },
  header: {
    marginBottom: '20px'
  },
  badge: {
    marginBottom: '8px'
  },
  title: {
    fontSize: '28px',
    fontWeight: '800',
    color: '#fff',
    letterSpacing: '-0.5px'
  },
  titleSpan: {
    background: 'linear-gradient(135deg, var(--secondary-cyan), var(--primary-blue))',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  description: {
    color: 'var(--text-muted)',
    fontSize: '14px',
    lineHeight: '1.6',
    marginBottom: '24px',
    maxWidth: '800px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '16px'
  },
  card: {
    padding: '24px',
    cursor: 'pointer',
    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    position: 'relative',
    overflow: 'hidden'
  },
  cardHover: {
    transform: 'translateY(-4px)',
    boxShadow: '0 12px 24px -10px rgba(6, 182, 212, 0.15)',
    borderColor: 'var(--secondary-cyan)'
  },
  iconWrapper: {
    fontSize: '36px',
    marginBottom: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  cardTitle: {
    fontSize: '18px',
    fontWeight: '700',
    marginBottom: '8px',
    color: '#fff'
  },
  cardDesc: {
    color: 'var(--text-muted)',
    fontSize: '13px',
    lineHeight: '1.5',
    marginBottom: '16px'
  },
  cardMeta: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontSize: '12px',
    color: 'var(--text-muted)',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    paddingTop: '12px',
    marginTop: 'auto'
  },
  metaCount: {
    background: 'rgba(6, 182, 212, 0.08)',
    color: 'var(--secondary-cyan)',
    padding: '3px 8px',
    borderRadius: '4px',
    fontWeight: '600'
  },
  buttonRow: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginBottom: '20px'
  }
};

export default styles;
