import React from 'react';
import { styles } from './StaffPortalStyle';

const StaffEvaluations = ({ submissions }) => (
  <div className="glass-panel" style={styles.panel}>
    <h2 style={styles.pageTitle}>Submitted Academic Assessments</h2>
    <p style={{ ...styles.muted, marginBottom: '20px' }}>Review and verify student compiler outputs and quiz scores.</p>

    <div style={{ overflowX: 'auto' }}>
      <table className="leaderboard-table">
        <thead>
          <tr>
            <th>Submitted Time</th>
            <th>Student ID</th>
            <th>Name</th>
            <th>Task</th>
            <th>Category</th>
            <th>Score / Evaluation</th>
          </tr>
        </thead>
        <tbody>
          {submissions.map((sub, idx) => (
            <tr key={idx}>
              <td style={styles.code}>
                {new Date(sub.submittedAt).toLocaleString([], { hour: '2-digit', minute: '2-digit' })}
              </td>
              <td style={styles.code}>{sub.studentId}</td>
              <td style={styles.name}>{sub.studentName}</td>
              <td style={styles.name}>{sub.title}</td>
              <td>
                <span className="cyber-badge" style={{ borderColor: sub.type === 'Quiz' ? 'var(--primary-blue)' : 'var(--secondary-cyan)', color: sub.type === 'Quiz' ? 'var(--primary-blue)' : 'var(--secondary-cyan)', background: 'transparent' }}>
                  {sub.type}
                </span>
              </td>
              <td style={{ fontWeight: 'bold', color: 'var(--primary-blue)' }}>{sub.details}</td>
            </tr>
          ))}
          {submissions.length === 0 && (
            <tr>
              <td colSpan="6" style={styles.emptyRow}>No student submissions logged yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

export default StaffEvaluations;
