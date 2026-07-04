const styles = {
  workspace: {
    height: 'calc(100vh - 120px)',
    display: 'grid',
    gridTemplateColumns: '1fr 1.2fr',
    gap: '16px',
    flexGrow: 1,
    overflow: 'hidden'
  },
  leftSide: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    overflowY: 'hidden',
    gap: '16px'
  },
  challengeSidebar: {
    display: 'flex',
    gap: '8px',
    overflowX: 'auto',
    padding: '4px',
    scrollbarWidth: 'none',
    borderBottom: '1px solid var(--border-color)',
    paddingBottom: '8px',
    flexShrink: 0
  },
  challengeBtn: {
    padding: '8px 16px',
    borderRadius: '6px',
    border: '1px solid',
    color: '#fff',
    cursor: 'pointer',
    fontSize: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    whiteSpace: 'nowrap',
    transition: 'all 0.2s ease'
  },
  promptPanel: {
    padding: '18px',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
    overflowY: 'auto',
    height: 'calc(100% - 60px)'
  },
  qTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: 'var(--primary-blue)',
    marginBottom: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  difficulty: {
    fontSize: '11px',
    padding: '2px 8px',
    borderRadius: '4px',
    fontWeight: 'bold',
    textTransform: 'uppercase'
  },
  qDesc: {
    fontSize: '13.5px',
    color: 'var(--text-muted)',
    lineHeight: '1.6',
    marginBottom: '20px'
  },
  sectionLabel: {
    fontSize: '11px',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: 'var(--secondary-cyan)',
    marginBottom: '8px',
    textTransform: 'uppercase'
  },
  exampleBlock: {
    padding: '12px 16px',
    background: 'rgba(15, 23, 42, 0.6)',
    fontFamily: 'var(--font-code)',
    fontSize: '12px',
    borderRadius: '6px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    lineHeight: '1.5',
    marginBottom: '16px'
  },
  rightSide: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    overflow: 'hidden',
    gap: '16px'
  },
  editorWrapper: {
    flexGrow: 1,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
    background: 'rgba(15, 23, 42, 0.4)'
  },
  editorHeader: {
    height: '40px',
    padding: '0 16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: 'rgba(30, 41, 59, 0.5)',
    borderBottom: '1px solid var(--border-color)',
    flexShrink: 0
  },
  editorTitle: {
    fontSize: '11px',
    fontWeight: 'bold',
    color: 'var(--text-muted)',
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  consoleWrapper: {
    height: '240px',
    display: 'flex',
    flexDirection: 'column',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
    background: '#090d16',
    overflow: 'hidden',
    flexShrink: 0
  },
  consoleHeader: {
    height: '38px',
    display: 'flex',
    alignItems: 'center',
    background: '#111827',
    borderBottom: '1px solid var(--border-color)',
    padding: '0 8px',
    justifyContent: 'space-between',
    flexShrink: 0
  },
  consoleTabs: {
    display: 'flex',
    gap: '4px'
  },
  consoleTabBtn: {
    padding: '6px 12px',
    fontSize: '11px',
    fontWeight: 'bold',
    color: 'var(--text-muted)',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    borderRadius: '4px',
    transition: 'all 0.15s ease'
  },
  consoleTabActive: {
    color: 'var(--secondary-cyan)',
    background: 'rgba(6, 182, 212, 0.08)'
  },
  consoleBody: {
    flexGrow: 1,
    overflowY: 'auto',
    padding: '12px 16px',
    fontFamily: 'var(--font-code)',
    fontSize: '12px',
    color: '#e2e8f0',
    lineHeight: '1.6'
  },
  testCaseContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    height: '100%'
  },
  testCaseRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '8px 12px',
    borderRadius: '6px',
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    fontSize: '12px'
  },
  caseLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  customInputArea: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    height: '100%'
  },
  customInputBox: {
    width: '100%',
    padding: '8px 12px',
    background: 'rgba(15, 23, 42, 0.8)',
    border: '1px solid var(--border-color)',
    borderRadius: '6px',
    color: '#fff',
    fontFamily: 'var(--font-code)',
    fontSize: '12px',
    resize: 'none',
    flexGrow: 1
  }
};

export default styles;
