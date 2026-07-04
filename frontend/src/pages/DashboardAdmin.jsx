import React, { memo } from 'react';
import { Database, Terminal, RefreshCw } from 'lucide-react';
import * as S from './DashboardStyle';

const DashboardAdmin = memo(({ metrics, activityLogs, resetAllData, setCurrentPage }) => {
  const handleReset = () => {
    if (confirm("Reset database parameters? All warnings, scores, streaks will be flushed.")) resetAllData();
  };

  return (
    <div>
      <div className="page-header" style={S.pageHeader}>
        <div>
          <h2 style={S.pageHeaderTitle}>Admin Command Center</h2>
          <p style={S.staffDesc}>Global whitelist controller and syslog viewer.</p>
        </div>
        <button className="btn-neon" onClick={handleReset} style={S.resetBtn}>
          <RefreshCw size={14} /> Full Database Reset
        </button>
      </div>
      <div className="stats-grid">
        <div className="glass-panel stat-card"><div className="stat-label">College Control Whitelist</div><div className="stat-value">50 Student Slots</div></div>
        <div className="glass-panel stat-card"><div className="stat-label">Portal Registered</div><div className="stat-value" style={{ color: 'var(--primary-blue)' }}>{metrics.registeredCount} active</div></div>
        <div className="glass-panel stat-card"><div className="stat-label">Security Alerts Triggered</div><div className="stat-value" style={{ color: metrics.totalInfractions > 0 ? '#ef4444' : '#10b981' }}>{metrics.totalInfractions}</div></div>
      </div>
      <div style={S.adminStatsGrid}>
        <div className="glass-panel" style={S.adminPanel}>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '15px' }}>System Control Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button className="btn-cyber-outline" style={S.viewAllBtn} onClick={() => setCurrentPage('admin-whitelist')}><Database size={16} /> Manage Student Whitelist registry (50 slots)</button>
            <button className="btn-cyber-outline" style={S.viewAllBtn} onClick={() => setCurrentPage('admin-logs')}><Terminal size={16} /> Open Realtime syslog auditor</button>
          </div>
        </div>
        <div className="glass-panel" style={S.adminPanel}>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '10px' }}>Recent Activity Logs</h3>
          <div style={S.logContainer}>
            {activityLogs.slice(0, 4).map((log, i) => (
              <div key={i} style={S.logItem}>
                <span style={{ color: 'var(--primary-blue)' }}>[{log.time}]</span> <span style={{ color: 'var(--secondary-cyan)' }}>{log.action}</span> - {log.details}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

DashboardAdmin.displayName = 'DashboardAdmin';
export default DashboardAdmin;
