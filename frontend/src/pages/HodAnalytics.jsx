import React from 'react';
import { styles } from './HodPortalStyle';

const HodAnalytics = ({ selectedDept, setSelectedDept, reportData, departments }) => (
  <div style={styles.container}>
    <div className="glass-panel" style={styles.selectorBar}>
      <div>
        <h3 style={styles.selectorTitle}>Department Selector</h3>
        <span style={styles.selectorSub}>Monitor metrics in real time.</span>
      </div>
      <select className="cyber-select" value={selectedDept} onChange={(e) => setSelectedDept(e.target.value)} style={{ width: '280px' }}>
        {departments.map((d, i) => (
          <option key={i} value={d}>{d}</option>
        ))}
      </select>
    </div>

    <div className="stats-grid">
      <div className="glass-panel stat-card">
        <div className="stat-label">Enrolled Student Cohort</div>
        <div className="stat-value" style={{ color: 'var(--primary-blue)' }}>{reportData.registeredCount} active</div>
        <p style={styles.selectorSub}>Registered in whitelist database.</p>
      </div>
      <div className="glass-panel stat-card">
        <div className="stat-label">Department Average (Quiz)</div>
        <div className="stat-value" style={{ color: 'var(--secondary-cyan)' }}>{reportData.avgQuiz}% accuracy</div>
        <p style={styles.selectorSub}>Based on daily test scores.</p>
      </div>
      <div className="glass-panel stat-card">
        <div className="stat-label">Department Average (Coding)</div>
        <div className="stat-value" style={{ color: 'var(--primary-blue)' }}>{reportData.avgCoding}% accuracy</div>
        <p style={styles.selectorSub}>Based on Saturday Sandbox runs.</p>
      </div>
    </div>

    <div className="glass-panel" style={styles.panelLg}>
      <h3 style={styles.sectionTitle}>Cohort Student Level Standings</h3>
      <div style={styles.scrollTable}>
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Roll Number</th>
              <th>Name</th>
              <th>Points Balance</th>
              <th>Developer Level</th>
              <th>Quiz Status</th>
              <th>Coding Status</th>
            </tr>
          </thead>
          <tbody>
            {reportData.students.map((student, idx) => (
              <tr key={idx}>
                <td style={styles.code}>{student.id}</td>
                <td style={styles.name}>{student.name}</td>
                <td style={styles.points}>{student.points} pts</td>
                <td><span className="cyber-badge" style={{ fontSize: '10px' }}>{student.level}</span></td>
                <td>{student.completedQuiz ? <span className="cyber-badge" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '2px 6px', fontSize: '11px' }}>Completed</span> : <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>Pending</span>}</td>
                <td>{student.completedCoding ? <span className="cyber-badge" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '2px 6px', fontSize: '11px' }}>Completed</span> : <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>Pending</span>}</td>
              </tr>
            ))}
            {reportData.registeredCount === 0 && (
              <tr><td colSpan="6" style={styles.emptyRow}>No registered students in this department yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default HodAnalytics;
