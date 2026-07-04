export const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    padding: '5px'
  },
  tabsContainer: {
    display: 'flex',
    gap: '12px',
    borderBottom: '1px solid var(--border-color)',
    paddingBottom: '12px',
    marginBottom: '15px'
  },
  tabButton: (isActive) => ({
    padding: '10px 24px',
    fontSize: '14px',
    fontWeight: '700',
    fontFamily: 'var(--font-cyber)',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    background: isActive ? 'rgba(0, 191, 255, 0.1)' : 'transparent',
    border: '1px solid',
    borderColor: isActive ? 'var(--primary-blue)' : 'transparent',
    borderRadius: '8px',
    color: isActive ? '#fff' : 'var(--text-muted)',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: isActive ? '0 0 15px rgba(0, 191, 255, 0.2)' : 'none'
  }),
  profileCard: {
    display: 'flex',
    gap: '24px',
    alignItems: 'center',
    flexWrap: 'wrap',
    padding: '24px',
    position: 'relative',
    overflow: 'hidden'
  },
  avatarContainer: {
    width: '72px',
    height: '72px',
    borderRadius: '16px',
    background: 'rgba(0,191,255,0.1)',
    border: '1px solid rgba(0,191,255,0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    boxShadow: '0 0 20px rgba(0,191,255,0.15)'
  },
  avatarImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  profileDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    flexGrow: 1
  },
  profileName: {
    fontSize: '24px',
    fontWeight: '800',
    color: '#fff',
    letterSpacing: '0.5px'
  },
  profileSubText: {
    fontSize: '13px',
    color: 'var(--text-muted)',
    display: 'flex',
    gap: '15px',
    flexWrap: 'wrap',
    alignItems: 'center'
  },
  badgeRow: {
    display: 'flex',
    gap: '10px',
    marginTop: '8px',
    flexWrap: 'wrap'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '20px',
    marginBottom: '20px'
  },
  metricCard: (isGlow, isActive) => ({
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '130px',
    transition: 'all 0.3s ease',
    borderTop: isGlow ? '3px solid var(--secondary-cyan)' : '3px solid var(--primary-blue)',
    cursor: 'pointer',
    transform: isActive ? 'scale(1.02)' : 'none',
    boxShadow: isActive ? (isGlow ? '0 0 20px rgba(6,182,212,0.15)' : '0 0 20px rgba(0,191,255,0.15)') : 'none',
    borderColor: isActive ? (isGlow ? 'var(--secondary-cyan)' : 'var(--primary-blue)') : 'var(--border-color)'
  }),
  metricHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px'
  },
  metricTitle: {
    fontSize: '15px',
    fontWeight: '700',
    color: '#fff',
    letterSpacing: '0.5px'
  },
  progressInfo: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '13px',
    marginBottom: '8px',
    color: 'var(--text-muted)'
  },
  progressText: {
    fontWeight: 'bold',
    color: '#fff'
  },
  detailContainer: {
    marginTop: '25px',
    animation: 'fadeIn 0.3s ease'
  },
  detailHeader: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#fff',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginBottom: '15px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  modulesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '15px'
  },
  moduleItem: (isCompleted) => ({
    padding: '16px',
    background: 'rgba(15, 23, 42, 0.4)',
    border: '1px solid',
    borderColor: isCompleted ? 'rgba(16, 185, 129, 0.25)' : 'var(--border-color)',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    transition: 'all 0.2s ease',
    boxShadow: isCompleted ? '0 0 10px rgba(16, 185, 129, 0.05)' : 'none'
  }),
  moduleInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    flexGrow: 1,
    overflow: 'hidden'
  },
  moduleTitle: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#fff',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
    overflow: 'hidden'
  },
  moduleStatus: (isCompleted) => ({
    fontSize: '11px',
    fontWeight: '600',
    color: isCompleted ? '#10b981' : 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  }),
  scoreBadge: {
    fontSize: '12px',
    fontWeight: '700',
    color: 'var(--primary-blue)',
    background: 'rgba(0,191,255,0.08)',
    border: '1px solid rgba(0,191,255,0.2)',
    padding: '3px 8px',
    borderRadius: '6px',
    whiteSpace: 'nowrap'
  },
  twoColumnGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    width: '100%'
  },
  leftColumn: {
    flex: '2.3',
    minWidth: '320px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  rightColumn: {
    flex: '1',
    minWidth: '280px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  }
};
