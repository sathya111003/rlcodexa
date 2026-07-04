import React from 'react';
import { styles } from './HodPortalStyle';

const HodInfractions = ({ selectedDept, setSelectedDept, infractions, departments }) => (
  <div className="glass-panel" style={styles.panelLg}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
      <div>
        <h3 style={styles.sectionTitle}>AI secure Proctor Infraction Logs</h3>
        <p style={styles.muted}>Tracks tab changes, clipboard bypass alerts, and window size modifications.</p>
      </div>
      <select className="cyber-select" value={selectedDept} onChange={(e) => setSelectedDept(e.target.value)} style={{ width: '260px' }}>
        {departments.map((d, i) => (
          <option key={i} value={d}>{d}</option>
        ))}
      </select>
    </div>

    <div style={styles.infScroll}>
      <table className="leaderboard-table">
        <thead>
          <tr style={{ background: '#0a0f1d' }}>
            <th>Time Logged</th>
            <th>Roll Number</th>
            <th>Student Name</th>
            <th>Violation Type</th>
            <th>Auditor description</th>
          </tr>
        </thead>
        <tbody>
          {infractions.map((inf, idx) => (
            <tr key={idx} style={styles.infRow}>
              <td style={styles.infCode}>{inf.time}</td>
              <td style={styles.infCode}>{inf.rollNo}</td>
              <td style={{ fontWeight: '500', color: '#fff' }}>{inf.name}</td>
              <td style={{ fontWeight: 'bold' }}>{inf.type}</td>
              <td style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{inf.desc}</td>
            </tr>
          ))}
          {infractions.length === 0 && (
            <tr><td colSpan="5" style={styles.infEmpty}>✔ Academic compliance verified. Zero security infractions logged in this department.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

export default HodInfractions;
