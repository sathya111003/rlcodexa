import { memo } from 'react';

const overlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: 'rgba(2, 8, 23, 0.9)',
  zIndex: 9999,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  pointerEvents: 'all'
};

const spinnerStyle = {
  border: '4px solid rgba(0, 191, 255, 0.2)',
  borderTop: '4px solid var(--primary-blue)',
  borderRadius: '50%',
  width: '50px',
  height: '50px',
  animation: 'spin 1s linear infinite'
};

const labelStyle = {
  marginTop: '15px',
  color: 'var(--primary-blue)',
  fontWeight: 'bold',
  letterSpacing: '2px'
};

const GlobalLoader = memo(({ visible, label = 'INITIALIZING SYSTEM...' }) => {
  if (!visible) return null;

  return (
    <div style={overlayStyle}>
      <div className="loader" style={spinnerStyle} />
      <div style={labelStyle}>{label}</div>
      <style>{`
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        body { pointer-events: ${visible ? 'none' : 'auto'}; }
      `}</style>
    </div>
  );
});

GlobalLoader.displayName = 'GlobalLoader';
export default GlobalLoader;
