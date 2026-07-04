import React from 'react';
import { Terminal, Cpu } from 'lucide-react';
import AdminLogs from './AdminLogs';

const AdminPortal = ({ mode }) => {
  const getPageTitle = () => {
    switch (mode) {
      case 'admin-logs': return { title: 'System Logs', subtitle: 'Realtime activity auditor' };
      default: return { title: 'Admin Terminal', subtitle: 'Global control panel' };
    }
  };

  const { title, subtitle } = getPageTitle();

  const renderContent = () => {
    switch (mode) {
      case 'admin-logs':
        return <AdminLogs />;
      default:
        return (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
            <Terminal size={48} style={{ marginBottom: '16px', opacity: 0.3 }} />
            <p>Select a management option from the sidebar.</p>
          </div>
        );
    }
  };

  return (
    <div>
      <div className="page-header" style={{ marginBottom: '20px' }}>
        <div>
          <div className="cyber-badge" style={{ marginBottom: '6px' }}>
            <Cpu size={12} style={{ marginRight: '4px' }} /> ADMIN TERMINAL
          </div>
          <h1 className="page-title">{title}</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{subtitle}</p>
        </div>
      </div>
      {renderContent()}
    </div>
  );
};

export default AdminPortal;
