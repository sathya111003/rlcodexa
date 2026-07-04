import React from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

const AccordionGroup = ({ label, icon: Icon, isOpen, onToggle, children, activeTab, tabKeys }) => {
  return (
    <div style={{ marginBottom: '4px' }}>
      <button
        onClick={onToggle}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '10px 12px',
          background: isOpen ? 'rgba(0, 191, 255, 0.05)' : 'transparent',
          border: 'none',
          borderRadius: '6px',
          color: isOpen ? 'var(--primary-blue)' : 'var(--text-muted)',
          cursor: 'pointer',
          fontSize: '11px',
          fontWeight: '700',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          transition: 'all 0.2s ease',
          fontFamily: 'var(--font-cyber)',
        }}
      >
        {Icon && <Icon size={14} />}
        <span style={{ flex: 1, textAlign: 'left' }}>{label}</span>
        {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
      </button>
      {isOpen && (
        <div style={{ paddingLeft: '12px', marginTop: '4px' }}>
          {children}
        </div>
      )}
    </div>
  );
};

export default React.memo(AccordionGroup);
