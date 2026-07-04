import React from 'react';

export const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '15px',
    alignItems: 'end',
  },
  formGridWide: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '15px',
    alignItems: 'end',
  },
  twoCol: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '15px',
  },
  flexBetween: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '15px',
  },
  panel: {
    padding: '20px',
  },
  panelLg: {
    padding: '24px',
  },
  sectionTitle: {
    fontSize: '15px',
    fontWeight: 'bold',
    marginBottom: '15px',
    display: 'flex',
    gap: '6px',
    alignItems: 'center',
  },
  sectionTitleLg: {
    fontSize: '16px',
    fontWeight: 'bold',
    marginBottom: '15px',
  },
  sectionTitleLgFlex: {
    fontSize: '16px',
    fontWeight: 'bold',
    marginBottom: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  pageHeaderTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '20px',
  },
  code: {
    fontFamily: 'var(--font-code)',
    fontSize: '13px',
  },
  name: {
    fontWeight: '500',
  },
  muted: {
    color: 'var(--text-muted)',
    fontSize: '13px',
  },
  statusActive: {
    color: '#10b981',
  },
  badgeGreen: {
    background: 'rgba(16, 185, 129, 0.1)',
    color: '#10b981',
    border: '1px solid rgba(16, 185, 129, 0.3)',
    boxShadow: 'none',
  },
  badgeRed: {
    background: 'rgba(239, 68, 68, 0.1)',
    color: '#ef4444',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  badgeRedBorder: {
    padding: '4px 8px',
    background: 'rgba(239, 68, 68, 0.1)',
    color: '#ef4444',
    border: '1px solid rgba(239, 68, 68, 0.2)',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '11px',
  },
  tabButton: (isActive) => ({
    padding: '8px 16px',
    fontSize: '13px',
    background: isActive ? 'rgba(0, 191, 255, 0.1)' : 'transparent',
  }),
  filterButton: (isActive) => ({
    background: isActive ? 'rgba(0,191,255,0.1)' : 'transparent',
    borderColor: isActive ? 'var(--primary-blue)' : 'var(--border-color)',
    color: isActive ? '#fff' : 'var(--text-muted)',
    padding: '6px 12px',
    fontSize: '11px',
    cursor: 'pointer',
    border: '1px solid',
    borderRadius: '4px',
  }),
  filterButtonFlagged: (isActive) => ({
    background: isActive ? 'rgba(239,68,68,0.1)' : 'transparent',
    borderColor: isActive ? '#ef4444' : 'var(--border-color)',
    color: isActive ? '#ef4444' : 'var(--text-muted)',
    padding: '6px 12px',
    fontSize: '11px',
    cursor: 'pointer',
    border: '1px solid',
    borderRadius: '4px',
  }),
  scrollTable: {
    maxHeight: '350px',
    overflowY: 'auto',
  },
  securityRating: (count) => ({
    color: count > 0 ? '#ef4444' : '#10b981',
    fontWeight: 'bold',
  }),
  roleBadge: (role) => ({
    borderColor: role === 'hod' ? '#10b981' : '#f59e0b',
    color: role === 'hod' ? '#10b981' : '#f59e0b',
    background: 'transparent',
  }),
  typeBadge: (type) => ({
    borderColor: type === 'Quiz' ? 'var(--primary-blue)' : 'var(--secondary-cyan)',
    color: type === 'Quiz' ? 'var(--primary-blue)' : 'var(--secondary-cyan)',
    background: 'transparent',
  }),
  logViewer: {
    background: '#010409',
    border: '1px solid var(--border-color)',
    borderRadius: '8px',
    padding: '20px',
    fontFamily: 'var(--font-code)',
    fontSize: '13px',
    color: '#c9d1d9',
    maxHeight: '450px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  logEntry: {
    borderBottom: '1px dashed rgba(255,255,255,0.05)',
    paddingBottom: '6px',
  },
  emptyState: {
    padding: '40px',
    textAlign: 'center',
    color: 'var(--text-muted)',
  },
  cardItem: {
    background: 'rgba(15, 23, 42, 0.4)',
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scrollCardList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    maxHeight: '300px',
    overflowY: 'auto',
  },
  summaryCard: {
    padding: '18px',
  },
  summaryValue: {
    fontSize: '24px',
    fontWeight: '800',
  },
  btnDanger: {
    background: 'rgba(239, 68, 68, 0.1)',
    color: '#ef4444',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    boxShadow: 'none',
  },
  progressBar: {
    height: '10px',
  },
  progressFill: (width, gradient) => ({
    width: `${width}%`,
    background: gradient,
  }),
  progressLabel: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    marginTop: '4px',
  },
  emptyRow: {
    textAlign: 'center',
    color: 'var(--text-muted)',
    padding: '30px',
  },
  boxCenter: {
    padding: '30px',
    textAlign: 'center',
    color: 'var(--text-muted)',
    fontSize: '13px',
  },
};

export default styles;
