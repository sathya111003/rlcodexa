import React from 'react';
import { Plus } from 'lucide-react';
import { styles } from './AdminPortalStyle';

const AdminColleges = ({
  colleges, newClgId, setNewClgId, newClgName, setNewClgName,
  newClgLoc, setNewClgLoc, handleCreateCollege,
}) => (
  <div style={styles.container}>
    <div className="glass-panel" style={styles.panel}>
      <h3 style={styles.sectionTitle}>
        <Plus size={16} color="var(--primary-blue)" /> Register College Cohort
      </h3>
      <form onSubmit={handleCreateCollege} style={styles.formGrid}>
        <div>
          <label className="cyber-label">College ID</label>
          <input type="text" placeholder="e.g. CLG001" className="cyber-input" value={newClgId} onChange={(e) => setNewClgId(e.target.value)} />
        </div>
        <div>
          <label className="cyber-label">College Name</label>
          <input type="text" placeholder="e.g. ABC College" className="cyber-input" value={newClgName} onChange={(e) => setNewClgName(e.target.value)} />
        </div>
        <div>
          <label className="cyber-label">Location</label>
          <input type="text" placeholder="e.g. Coimbatore" className="cyber-input" value={newClgLoc} onChange={(e) => setNewClgLoc(e.target.value)} />
        </div>
        <button type="submit" className="btn-neon" style={{ padding: '10px' }}>Register College</button>
      </form>
    </div>

    <div className="glass-panel" style={styles.panelLg}>
      <h3 style={styles.sectionTitleLg}>Registered College Database</h3>
      <table className="leaderboard-table">
        <thead>
          <tr>
            <th>College ID</th>
            <th>College Name</th>
            <th>Location</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {colleges.map((c, i) => (
            <tr key={i}>
              <td style={styles.code}>{c.collegeId}</td>
              <td style={styles.name}>{c.collegeName}</td>
              <td style={styles.muted}>{c.location}</td>
              <td style={styles.statusActive}>{c.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default AdminColleges;
