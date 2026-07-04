import React, { memo } from 'react';
import { Database, Terminal, RefreshCw, Users, GraduationCap, ShieldAlert, Building2, ClipboardList, BookOpen, Shield } from 'lucide-react';
import * as S from './DashboardStyle';

const DashboardAdmin = memo(({ metrics, activityLogs, resetAllData, setCurrentPage }) => {
  const handleReset = () => {
    if (confirm("Reset database parameters? All warnings, scores, streaks will be flushed.")) resetAllData();
  };

  const statCards = [
    { label: 'Total Colleges', value: metrics.totalColleges ?? 0, icon: Building2, color: 'var(--primary-blue)' },
    { label: 'Active Students', value: metrics.totalStudents ?? metrics.registeredCount ?? 0, icon: Users, color: '#10b981' },
    { label: 'Staff Accounts', value: metrics.totalStaff ?? 0, icon: GraduationCap, color: '#f59e0b' },
    { label: 'Security Alerts', value: metrics.totalInfractions ?? 0, icon: ShieldAlert, color: (metrics.totalInfractions ?? 0) > 0 ? '#ef4444' : '#10b981' },
    { label: 'Departments', value: metrics.totalDepartments ?? 0, icon: Building2, color: '#8b5cf6' },
    { label: 'Modules', value: metrics.totalModules ?? 0, icon: BookOpen, color: '#06b6d4' },
    { label: 'HODs', value: metrics.totalHods ?? 0, icon: Shield, color: '#f59e0b' },
    { label: 'Assessments', value: metrics.totalAssessments ?? 0, icon: ClipboardList, color: '#10b981' },
  ];

  const quickActions = [
    { label: 'Manage Colleges', page: 'admin-whitelist', icon: Building2, desc: 'Academic structure & departments' },
    { label: 'Student Whitelist', page: 'admin-whitelist', icon: ClipboardList, desc: 'Register & approve student slots' },
    { label: 'Staff Accounts', page: 'admin-logs', icon: Users, desc: 'Manage HODs, trainers & roles' },
    { label: 'System Logs', page: 'admin-logs', icon: Terminal, desc: 'View realtime activity auditor' },
  ];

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
        {statCards.map((card, i) => (
          <div key={i} className="glass-panel stat-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <card.icon size={16} color={card.color} />
              <div className="stat-label">{card.label}</div>
            </div>
            <div className="stat-value" style={{ color: card.color }}>{card.value}</div>
          </div>
        ))}
      </div>

      <div style={S.adminStatsGrid}>
        <div className="glass-panel" style={S.adminPanel}>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '15px' }}>Quick Actions</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {quickActions.map((action, i) => (
              <button
                key={i}
                className="btn-cyber-outline"
                style={{ ...S.viewAllBtn, textAlign: 'left', flexDirection: 'column', alignItems: 'flex-start', gap: '4px', padding: '14px' }}
                onClick={() => setCurrentPage(action.page)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <action.icon size={16} color="var(--primary-blue)" />
                  <span style={{ fontWeight: '600', fontSize: '13px' }}>{action.label}</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginLeft: '24px' }}>{action.desc}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="glass-panel" style={S.adminPanel}>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '10px' }}>Recent Activity Logs</h3>
          <div style={S.logContainer}>
            {activityLogs.slice(0, 6).map((log, i) => (
              <div key={i} style={S.logItem}>
                <span style={{ color: 'var(--primary-blue)' }}>[{log.time}]</span>{' '}
                <span style={{ color: 'var(--secondary-cyan)' }}>{log.action}</span> - {log.details}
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
