import React, { memo } from 'react';
import * as S from './DashboardStyle';

const DashboardHod = memo(({ currentUser, metrics, getLevelColor }) => (
  <div>
    <div className="glass-panel glowing neon-border-blue" style={S.staffPanel}>
      <h2 style={S.staffName}>HOD Management Center: {currentUser.name}</h2>
      <p style={S.staffDesc}>Department Head for {currentUser.department}. Monitoring integrity streams and cohort levels.</p>
    </div>
    <div className="stats-grid">
      <div className="glass-panel stat-card"><div className="stat-label">Active Whitelist Users</div><div className="stat-value" style={{ color: 'var(--primary-blue)' }}>{metrics.registeredCount}/50</div></div>
      <div className="glass-panel stat-card"><div className="stat-label">Total Integrity Warnings</div><div className="stat-value" style={{ color: metrics.totalInfractions > 0 ? '#ef4444' : '#10b981' }}>{metrics.totalInfractions}</div></div>
      <div className="glass-panel stat-card"><div className="stat-label">Average Department Rating</div><div className="stat-value" style={{ color: 'var(--secondary-cyan)' }}>{metrics.registeredCount > 0 ? `${Math.round((metrics.avgQuiz + metrics.avgCoding) / 2)}%` : '0%'}</div></div>
    </div>
    <div style={S.actionSection}>
      <div className="glass-panel" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '15px' }}>Department Student Skill Levels Distribution</h3>
        <div style={S.levelsContainer}>
          {Object.keys(metrics.levelsCount).map(lvl => (
            <div key={lvl}>
              <div style={S.levelRow}>
                <span style={{ fontWeight: '500', color: getLevelColor(lvl) }}>{lvl}</span>
                <span style={{ color: 'var(--text-muted)' }}>{metrics.levelsCount[lvl]} students</span>
              </div>
              <div className="custom-progress-bar" style={S.levelProgressBar}>
                <div className="custom-progress-fill" style={{
                  width: `${metrics.registeredCount > 0 ? (metrics.levelsCount[lvl] / metrics.registeredCount) * 100 : 0}%`,
                  background: getLevelColor(lvl)
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
));

DashboardHod.displayName = 'DashboardHod';
export default DashboardHod;
