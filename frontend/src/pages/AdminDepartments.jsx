import React from 'react';
import { Plus } from 'lucide-react';
import { styles } from './AdminPortalStyle';

const AdminDepartments = ({
  colleges, departments, newDeptId, setNewDeptId, newDeptName, setNewDeptName,
  newDeptCollege, setNewDeptCollege, handleCreateDepartment,
}) => (
  <div style={styles.container}>
    <div className="glass-panel" style={styles.panel}>
      <h3 style={styles.sectionTitle}>
        <Plus size={16} color="var(--primary-blue)" /> Create New Department
      </h3>
      <form onSubmit={handleCreateDepartment} style={styles.formGrid}>
        <div>
          <label className="cyber-label">Department ID</label>
          <input type="text" placeholder="e.g. CSE-01" className="cyber-input" value={newDeptId} onChange={(e) => setNewDeptId(e.target.value)} />
        </div>
        <div>
          <label className="cyber-label">Department Name</label>
          <input type="text" placeholder="e.g. Computer Science" className="cyber-input" value={newDeptName} onChange={(e) => setNewDeptName(e.target.value)} />
        </div>
        <div>
          <label className="cyber-label">Assign to College</label>
          <select className="cyber-select" value={newDeptCollege} onChange={(e) => setNewDeptCollege(e.target.value)}>
            {colleges.map((c, idx) => (
              <option key={idx} value={c.collegeId}>{c.collegeName}</option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn-neon" style={{ padding: '10px' }}>Create Department</button>
      </form>
    </div>
    <div className="glass-panel" style={styles.panelLg}>
      <h3 style={styles.sectionTitleLg}>Departments Database</h3>
      <table className="leaderboard-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Department Name</th>
            <th>College ID</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {departments && departments.map((d, i) => (
            <tr key={i}>
              <td style={styles.code}>{d.departmentId}</td>
              <td style={styles.name}>{d.departmentName}</td>
              <td style={styles.muted}>{d.collegeId}</td>
              <td style={styles.statusActive}>{d.status || 'active'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default AdminDepartments;
