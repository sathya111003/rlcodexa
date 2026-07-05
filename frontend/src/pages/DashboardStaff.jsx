import React, { memo } from 'react';
import { Users, BookOpen } from 'lucide-react';
import * as S from './DashboardStyle';

const DashboardStaff = memo(({ currentUser, metrics, setCurrentPage }) => (
  <div>
    <div className="glass-panel glowing neon-border-cyan" style={S.staffPanel}>
      <h2 style={S.staffName}>Staff Console: {currentUser.name}</h2>
      <p style={S.staffDesc}>Department: {currentUser.department}. You can review whitelisted students and access teaching answer keys.</p>
    </div>
    <div className="stats-grid">
      <div className="glass-panel stat-card"><div className="stat-label">Registered Whitelist Students</div><div className="stat-value">{metrics.registeredCount} / 50</div></div>
      <div className="glass-panel stat-card"><div className="stat-label">Average Quiz Grade</div><div className="stat-value" style={{ color: 'var(--primary-blue)' }}>{metrics.avgQuiz}%</div></div>
      <div className="glass-panel stat-card"><div className="stat-label">Average Coding Grade</div><div className="stat-value" style={{ color: 'var(--secondary-cyan)' }}>{metrics.avgCoding}%</div></div>
      <div className="glass-panel stat-card"><div className="stat-label">Active Modules</div><div className="stat-value" style={{ color: '#10b981' }}>{metrics.totalModules ?? 0}</div></div>
    </div>
    <div style={S.actionSection}>
      <div className="glass-panel" style={S.actionPanel}>
        <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '12px' }}>Department Course Actions</h3>
        <div style={S.actionGrid}>
          <button className="btn-cyber-outline" onClick={() => setCurrentPage('staff-directory')}><Users size={16} /> View Whitelist Directory</button>
          <button className="btn-neon" onClick={() => setCurrentPage('staff-keys')}><BookOpen size={16} /> View Answer Keys & Teach</button>
        </div>
      </div>
    </div>
  </div>
));

DashboardStaff.displayName = 'DashboardStaff';
export default DashboardStaff;
