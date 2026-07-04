import React from 'react';
import { BarChart3, TrendingUp } from 'lucide-react';
import { styles } from './AdminPortalStyle';

const AdminResults = ({ students }) => {
  const registeredStudents = students.filter(s => s.registered);
  const scoredStudents = registeredStudents
    .map(s => ({ ...s, totalScore: (s.quizScore || 0) + (s.codingScore || 0) }))
    .sort((a, b) => b.totalScore - a.totalScore);

  const avgQuiz = registeredStudents.length > 0
    ? Math.round(registeredStudents.reduce((sum, s) => sum + (s.quizScore || 0), 0) / registeredStudents.length) : 0;
  const avgCoding = registeredStudents.length > 0
    ? Math.round(registeredStudents.reduce((sum, s) => sum + (s.codingScore || 0), 0) / registeredStudents.length) : 0;
  const completedBoth = registeredStudents.filter(s => s.completedQuiz && s.completedCoding).length;

  return (
    <div style={styles.container}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
        <div className="glass-panel" style={styles.summaryCard}>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Registered Students</div>
          <div style={{ ...styles.summaryValue, color: 'var(--primary-blue)' }}>{registeredStudents.length}</div>
        </div>
        <div className="glass-panel" style={styles.summaryCard}>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Completed Both Assessments</div>
          <div style={{ ...styles.summaryValue, color: '#10b981' }}>{completedBoth}</div>
        </div>
        <div className="glass-panel" style={styles.summaryCard}>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Avg Quiz Score</div>
          <div style={{ ...styles.summaryValue, color: 'var(--secondary-cyan)' }}>{avgQuiz}%</div>
        </div>
        <div className="glass-panel" style={styles.summaryCard}>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Avg Coding Score</div>
          <div style={{ ...styles.summaryValue, color: '#f59e0b' }}>{avgCoding}%</div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '24px', overflowX: 'auto' }}>
        <div style={styles.flexBetween}>
          <h3 style={styles.sectionTitleLgFlex}>
            <BarChart3 size={16} color="var(--primary-blue)" /> Student Assessment Results
          </h3>
        </div>
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Roll Number</th>
              <th>Name</th>
              <th>Department</th>
              <th>Quiz Score</th>
              <th>Coding Score</th>
              <th>Total</th>
              <th>Assessments</th>
            </tr>
          </thead>
          <tbody>
            {scoredStudents.length === 0 ? (
              <tr><td colSpan="8" style={styles.emptyRow}>No registered students yet.</td></tr>
            ) : (
              scoredStudents.map((s, idx) => (
                <tr key={s.id}>
                  <td style={{ fontWeight: 'bold', color: idx < 3 ? '#f59e0b' : 'var(--text-muted)' }}>#{idx + 1}</td>
                  <td style={styles.code}>{s.id}</td>
                  <td style={styles.name}>{s.name}</td>
                  <td style={styles.muted}>{s.department}</td>
                  <td>{s.completedQuiz ? <span style={{ color: '#10b981' }}>{s.quizScore}%</span> : <span style={{ color: 'var(--text-muted)' }}>—</span>}</td>
                  <td>{s.completedCoding ? <span style={{ color: 'var(--secondary-cyan)' }}>{s.codingScore}%</span> : <span style={{ color: 'var(--text-muted)' }}>—</span>}</td>
                  <td style={{ fontWeight: 'bold', color: '#fff' }}>{s.totalScore}/200</td>
                  <td>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {s.completedQuiz && <span className="cyber-badge" style={{ fontSize: '10px', background: 'rgba(16,185,129,0.1)', color: '#10b981' }}>Quiz</span>}
                      {s.completedCoding && <span className="cyber-badge" style={{ fontSize: '10px', background: 'rgba(6,182,212,0.1)', color: 'var(--secondary-cyan)' }}>Coding</span>}
                      {!s.completedQuiz && !s.completedCoding && <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>None</span>}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="glass-panel" style={styles.panelLg}>
        <h3 style={styles.sectionTitleLgFlex}>
          <TrendingUp size={16} color="var(--secondary-cyan)" /> Assessment Completion Overview
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '15px' }}>
          <div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '6px' }}>Quiz Completion</div>
            <div className="custom-progress-bar" style={styles.progressBar}>
              <div className="custom-progress-fill" style={styles.progressFill(
                registeredStudents.length > 0 ? (registeredStudents.filter(s => s.completedQuiz).length / registeredStudents.length) * 100 : 0,
                'linear-gradient(90deg, var(--primary-blue), var(--secondary-cyan))'
              )}></div>
            </div>
            <div style={styles.progressLabel}>
              {registeredStudents.filter(s => s.completedQuiz).length} / {registeredStudents.length} students
            </div>
          </div>
          <div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '6px' }}>Coding Completion</div>
            <div className="custom-progress-bar" style={styles.progressBar}>
              <div className="custom-progress-fill" style={styles.progressFill(
                registeredStudents.length > 0 ? (registeredStudents.filter(s => s.completedCoding).length / registeredStudents.length) * 100 : 0,
                'linear-gradient(90deg, var(--secondary-cyan), #10b981)'
              )}></div>
            </div>
            <div style={styles.progressLabel}>
              {registeredStudents.filter(s => s.completedCoding).length} / {registeredStudents.length} students
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminResults;
