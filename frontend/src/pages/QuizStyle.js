export const styles = {
  root: {
    position: 'relative',
    minHeight: 'calc(100vh - 60px)',
  },
  timerPanel: {
    padding: '12px 24px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    background: 'rgba(15, 23, 42, 0.9)',
  },
  timerPanelUrgent: {
    boxShadow: '0 0 15px rgba(239, 68, 68, 0.3)',
  },
  timerPanelNormal: {
    boxShadow: 'var(--glow-shadow)',
  },
  timerLabel: {
    fontSize: '10px',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  timerValue: {
    fontSize: '20px',
    fontWeight: '800',
    fontFamily: 'var(--font-code)',
  },
  progressRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '12px',
    color: 'var(--text-muted)',
    marginBottom: '6px',
  },
  progressTrack: {
    height: '6px',
  },
  quizPanel: {
    padding: '30px',
    position: 'relative',
  },
  finishedContainer: {
    textAlign: 'center',
    padding: '40px 0',
  },
  checkCircle: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    background: 'rgba(16, 185, 129, 0.1)',
    border: '1px solid rgba(16, 185, 129, 0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 20px auto',
  },
  finishedTitle: {
    fontSize: '24px',
    fontWeight: '700',
    marginBottom: '10px',
  },
  finishedText: {
    color: 'var(--text-muted)',
    fontSize: '15px',
  },
  qHeader: {
    fontSize: '13px',
    color: 'var(--primary-blue)',
    fontWeight: 'bold',
    fontFamily: 'var(--font-code)',
  },
  qText: {
    fontSize: '18px',
    fontWeight: '600',
    marginTop: '8px',
    lineHeight: '1.5',
  },
  optionText: (isSelected) => ({
    fontSize: '15px',
    color: isSelected ? '#fff' : 'var(--text-muted)',
    fontWeight: isSelected ? '600' : '400',
  }),
  optionKey: {
    color: 'var(--primary-blue)',
    fontWeight: 'bold',
    marginRight: '8px',
    fontFamily: 'var(--font-code)',
  },
  minTimerBanner: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: '#f59e0b',
    fontSize: '12px',
    background: 'rgba(245,158,11,0.05)',
    padding: '8px 12px',
    borderRadius: '4px',
    marginBottom: '15px',
    width: 'fit-content',
  },
  navRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '30px',
    borderTop: '1px solid var(--border-color)',
    paddingTop: '20px',
  },
  submitBtn: {
    padding: '10px 24px',
    fontSize: '14px',
    background: 'linear-gradient(135deg, #10b981, #059669)',
    boxShadow: '0 0 15px rgba(16, 185, 129, 0.3)',
  },
  securityFooter: {
    marginTop: '20px',
    padding: '16px 20px',
    display: 'flex',
    gap: '15px',
    alignItems: 'center',
    borderColor: 'rgba(239, 68, 68, 0.2)',
    background: 'rgba(239, 68, 68, 0.02)',
  },
  securityText: {
    fontSize: '13px',
    color: 'var(--text-muted)',
    lineHeight: '1.4',
  },
};

export default styles;
