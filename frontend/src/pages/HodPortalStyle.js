export const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  selectorBar: {
    padding: '16px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '15px',
  },
  selectorTitle: {
    fontSize: '15px',
    fontWeight: 'bold',
  },
  selectorSub: {
    color: 'var(--text-muted)',
    fontSize: '12px',
  },
  panelLg: {
    padding: '24px',
  },
  sectionTitle: {
    fontSize: '16px',
    fontWeight: 'bold',
    marginBottom: '15px',
  },
  scrollTable: {
    maxHeight: '300px',
    overflowY: 'auto',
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
  points: {
    color: 'var(--primary-blue)',
    fontWeight: 'bold',
  },
  emptyRow: {
    textAlign: 'center',
    color: 'var(--text-muted)',
    padding: '20px',
  },
  infScroll: {
    maxHeight: '400px',
    overflowY: 'auto',
  },
  infRow: {
    color: '#ef4444',
    background: 'rgba(239, 68, 68, 0.02)',
  },
  infCode: {
    fontFamily: 'var(--font-code)',
    fontSize: '12px',
  },
  infEmpty: {
    textAlign: 'center',
    color: '#10b981',
    fontWeight: '500',
    padding: '30px',
  },
};

export default styles;
