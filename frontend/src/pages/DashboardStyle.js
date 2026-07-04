export const welcomeBanner = {
  padding: '24px', position: 'relative', overflow: 'hidden', marginBottom: '25px'
};

export const bottomLogo = {
  position: 'absolute', right: '-20px', bottom: '-20px', color: 'rgba(0,191,255,0.05)', pointerEvents: 'none'
};

export const welcomeRow = {
  display: 'flex', gap: '20px', alignItems: 'flex-start', flexWrap: 'wrap'
};

export const avatarContainer = {
  width: '60px', height: '60px', borderRadius: '12px',
  background: 'rgba(0,191,255,0.1)', border: '1px solid rgba(0,191,255,0.3)',
  display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'
};

export const avatarImg = { width: '100%', height: '100%', objectFit: 'cover' };

export const flexGrow = { flexGrow: 1 };

export const userName = { fontSize: '22px', fontWeight: '800', marginBottom: '4px' };

export const badgeRow = {
  display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap', marginTop: '6px'
};

export const pointsCard = {
  padding: '12px 18px', background: 'rgba(15, 23, 42, 0.9)', minWidth: '180px'
};

export const pointsLabel = {
  fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase'
};

export const pointsValue = {
  fontSize: '24px', fontWeight: 'bold', color: 'var(--primary-blue)'
};

export const pointsUnit = { fontSize: '12px', color: 'var(--text-muted)' };

export const daySelector = {
  padding: '16px 20px', marginBottom: '25px',
  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  flexWrap: 'wrap', gap: '15px'
};

export const dayBtn = (isActive, isSat) => ({
  padding: '6px 16px', fontSize: '12px',
  background: isActive ? `rgba(${isSat ? '6,182,212' : '0,191,255'},0.1)` : 'transparent',
  borderColor: isActive ? `var(${isSat ? '--secondary-cyan' : '--primary-blue'})` : 'var(--border-color)',
  color: isActive ? '#fff' : 'var(--text-muted)'
});

export const sectionTitle = {
  fontSize: '15px', fontWeight: '700', marginBottom: '16px',
  letterSpacing: '0.5px', textTransform: 'uppercase', color: 'var(--text-muted)',
  display: 'flex', alignItems: 'center', gap: '8px'
};

export const testCard = (bc) => ({ borderTop: `3px solid ${bc}` });

export const cardDesc = {
  color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.5',
  marginBottom: '20px', flexGrow: 1
};

export const cardDivider = {
  borderTop: '1px solid var(--border-color)', paddingTop: '15px', marginBottom: '15px'
};

export const fullWidthBtn = { width: '100%' };

export const weekendPlaceholder = {
  padding: '24px', display: 'flex', flexDirection: 'column',
  justifyContent: 'center', alignItems: 'center'
};

export const weekendIconBox = {
  padding: '16px', background: 'rgba(15,23,42,0.6)', borderRadius: '50%', marginBottom: '15px'
};

export const weekendTitle = { fontSize: '16px', fontWeight: 'bold', marginBottom: '6px' };

export const weekendText = {
  fontSize: '13px', color: 'var(--text-muted)', textAlign: 'center', maxWidth: '280px'
};

export const satAssessmentCard = { borderTop: '3px solid #f59e0b' };

export const pageHeader = { marginBottom: '20px' };

export const pageHeaderTitle = { fontSize: '24px', fontWeight: '800' };

export const staffPanel = { padding: '24px', marginBottom: '25px' };

export const staffName = { fontSize: '20px', fontWeight: '800', marginBottom: '6px' };

export const staffDesc = { color: 'var(--text-muted)', fontSize: '14px' };

export const resetBtn = {
  background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444',
  border: '1px solid rgba(239, 68, 68, 0.3)', boxShadow: 'none'
};

export const actionSection = { display: 'grid', gridTemplateColumns: '1fr', gap: '20px', marginTop: '10px' };

export const actionPanel = { padding: '20px' };

export const actionGrid = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' };

export const adminStatsGrid = {
  display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '20px', marginTop: '10px'
};

export const adminPanel = { padding: '20px' };

export const viewAllBtn = { justifyContent: 'flex-start' };

export const logContainer = {
  flexGrow: 1, maxHeight: '120px', overflowY: 'auto',
  display: 'flex', flexDirection: 'column', gap: '6px'
};

export const logItem = {
  fontSize: '11px', fontFamily: 'var(--font-code)',
  borderBottom: '1px solid var(--border-color)', paddingBottom: '4px'
};

export const levelsContainer = { display: 'flex', flexDirection: 'column', gap: '12px' };

export const levelRow = {
  display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px'
};

export const levelProgressBar = { height: '6px' };
