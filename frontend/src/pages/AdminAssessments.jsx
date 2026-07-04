import React from 'react';
import { Plus } from 'lucide-react';
import { styles } from './AdminPortalStyle';

const AdminAssessments = ({
  assessments, assTitle, setAssTitle, assType, setAssType,
  assDuration, setAssDuration, assMarks, setAssMarks, handleCreateAssessment,
}) => (
  <div style={styles.container}>
    <div className="glass-panel" style={styles.panel}>
      <h3 style={styles.sectionTitle}>
        <Plus size={16} color="var(--primary-blue)" /> Create New Assessment Entry
      </h3>
      <form onSubmit={handleCreateAssessment} style={styles.formGrid}>
        <div>
          <label className="cyber-label">Title</label>
          <input type="text" placeholder="e.g. JavaScript Arrays" className="cyber-input" value={assTitle} onChange={(e) => setAssTitle(e.target.value)} />
        </div>
        <div>
          <label className="cyber-label">Type</label>
          <select className="cyber-select" value={assType} onChange={(e) => setAssType(e.target.value)}>
            <option value="Quiz">Quiz MCQ</option>
            <option value="Coding">Coding Sandbox Challenge</option>
          </select>
        </div>
        <div>
          <label className="cyber-label">Duration (Minutes)</label>
          <input type="number" className="cyber-input" value={assDuration} onChange={(e) => setAssDuration(e.target.value)} />
        </div>
        <div>
          <label className="cyber-label">Total Marks</label>
          <input type="number" className="cyber-input" value={assMarks} onChange={(e) => setAssMarks(e.target.value)} />
        </div>
        <button type="submit" className="btn-neon" style={{ padding: '10px' }}>Generate Assessment</button>
      </form>
    </div>

    <div className="glass-panel" style={styles.panelLg}>
      <h3 style={styles.sectionTitleLg}>Assessment Registries</h3>
      <table className="leaderboard-table">
        <thead>
          <tr>
            <th>Assessment ID</th>
            <th>Title</th>
            <th>Type</th>
            <th>Duration</th>
            <th>Total Marks</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {assessments.map((a, i) => (
            <tr key={i}>
              <td style={styles.code}>{a.assessmentId}</td>
              <td style={{ fontWeight: '600' }}>{a.title}</td>
              <td>
                <span className="cyber-badge" style={styles.typeBadge(a.type)}>{a.type}</span>
              </td>
              <td>{a.duration} mins</td>
              <td>{a.totalMarks} marks</td>
              <td style={styles.statusActive}>{a.status || 'active'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default AdminAssessments;
