import React, { useEffect, useCallback } from 'react';
import { X, CheckCircle2, AlertCircle, AlertTriangle, Info } from 'lucide-react';

const ICONS = {
  success: CheckCircle2,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

const COLORS = {
  success: { bg: 'rgba(16, 185, 129, 0.15)', border: '#10b981', text: '#10b981' },
  error: { bg: 'rgba(239, 68, 68, 0.15)', border: '#ef4444', text: '#ef4444' },
  warning: { bg: 'rgba(245, 158, 11, 0.15)', border: '#f59e0b', text: '#f59e0b' },
  info: { bg: 'rgba(0, 191, 255, 0.15)', border: 'var(--primary-blue)', text: 'var(--primary-blue)' },
};

const Toast = ({ id, message, type = 'info', onDismiss }) => {
  const Icon = ICONS[type] || Info;
  const color = COLORS[type] || COLORS.info;

  const handleDismiss = useCallback(() => onDismiss(id), [id, onDismiss]);

  useEffect(() => {
    const timer = setTimeout(handleDismiss, 3000);
    return () => clearTimeout(timer);
  }, [handleDismiss]);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 16px',
        background: color.bg,
        border: `1px solid ${color.border}`,
        borderRadius: '8px',
        color: '#fff',
        fontSize: '14px',
        minWidth: '300px',
        maxWidth: '450px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
        animation: 'fadeIn 0.3s ease',
      }}
    >
      <Icon size={20} color={color.text} style={{ flexShrink: 0 }} />
      <span style={{ flex: 1 }}>{message}</span>
      <button
        onClick={handleDismiss}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--text-muted)',
          cursor: 'pointer',
          padding: '2px',
          display: 'flex',
        }}
      >
        <X size={16} />
      </button>
    </div>
  );
};

export default React.memo(Toast);
