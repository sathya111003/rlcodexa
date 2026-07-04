export const pageHeader = { marginBottom: '20px' };

export const backBtn = {
  padding: '8px 12px',
  display: 'flex',
  alignItems: 'center',
  gap: '6px'
};

export const backIcon = { transform: 'rotate(180deg)' };

export const headerRow = {
  display: 'flex',
  alignItems: 'center',
  gap: '15px'
};

export const pointsBar = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  fontSize: '13px',
  color: 'var(--text-muted)'
};

export const description = {
  color: 'var(--text-muted)',
  fontSize: '14px',
  marginBottom: '24px'
};

export const grid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
  gap: '20px'
};

export const card = (item, isUnlocked) => ({
  padding: '28px',
  borderTop: `3px solid ${isUnlocked ? item.color : '#475569'}`,
  background: isUnlocked ? item.gradient : 'rgba(30, 41, 59, 0.4)',
  borderColor: isUnlocked ? item.borderColor : 'rgba(71, 85, 105, 0.3)',
  cursor: isUnlocked ? 'pointer' : 'not-allowed',
  opacity: isUnlocked ? 1 : 0.6,
  transition: 'all 0.3s ease'
});

export const cardHeader = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  marginBottom: '16px'
};

export const iconBox = (item, isUnlocked) => ({
  padding: '12px',
  borderRadius: '12px',
  background: 'rgba(0,0,0,0.3)',
  border: `1px solid ${isUnlocked ? item.borderColor : '#475569'}`,
  color: isUnlocked ? item.color : '#94a3b8'
});

export const badge = (item, isUnlocked) => ({
  background: 'rgba(0,0,0,0.3)',
  borderColor: isUnlocked ? item.borderColor : '#475569',
  color: isUnlocked ? item.color : '#94a3b8',
  fontSize: '11px'
});

export const cardTitle = (isUnlocked) => ({
  fontSize: '18px',
  fontWeight: '700',
  marginBottom: '8px',
  color: isUnlocked ? '#fff' : '#94a3b8'
});

export const cardDesc = {
  color: 'var(--text-muted)',
  fontSize: '13px',
  lineHeight: '1.6',
  marginBottom: '20px',
  flexGrow: 1
};

export const actionBtn = (item, isUnlocked) => ({
  width: '100%',
  padding: '12px',
  fontSize: '14px',
  color: isUnlocked ? '#fff' : '#94a3b8',
  background: isUnlocked ? `linear-gradient(135deg, ${item.color}, ${item.color}88)` : 'transparent',
  borderColor: isUnlocked ? item.borderColor : '#475569',
  cursor: isUnlocked ? 'pointer' : 'not-allowed'
});
