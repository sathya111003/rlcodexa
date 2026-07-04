import React from 'react';
import { Plus } from 'lucide-react';
import { styles } from './AdminPortalStyle';

const AdminModules = ({
  departments, modules, newModId, setNewModId, newModName, setNewModName,
  newModTopics, setNewModTopics, newModDept, setNewModDept, handleCreateModule,
}) => (
  <div style={styles.container}>
    <div className="glass-panel" style={styles.panel}>
      <h3 style={styles.sectionTitle}>
        <Plus size={16} color="var(--primary-blue)" /> Create Learning Module
      </h3>
      <form onSubmit={handleCreateModule} style={styles.formGrid}>
        <div>
          <label className="cyber-label">Module ID</label>
          <input type="text" placeholder="e.g. MOD-01" className="cyber-input" value={newModId} onChange={(e) => setNewModId(e.target.value)} />
        </div>
        <div>
          <label className="cyber-label">Module Name</label>
          <input type="text" placeholder="e.g. Advanced AI" className="cyber-input" value={newModName} onChange={(e) => setNewModName(e.target.value)} />
        </div>
        <div>
          <label className="cyber-label">Total Topics</label>
          <input type="number" className="cyber-input" value={newModTopics} onChange={(e) => setNewModTopics(parseInt(e.target.value))} />
        </div>
        <div>
          <label className="cyber-label">Target Department</label>
          <select className="cyber-select" value={newModDept} onChange={(e) => setNewModDept(e.target.value)}>
            {departments && departments.map((d, idx) => (
              <option key={idx} value={d.departmentId}>{d.departmentName}</option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn-neon" style={{ padding: '10px' }}>Create Module</button>
      </form>
    </div>
    <div className="glass-panel" style={styles.panelLg}>
      <h3 style={styles.sectionTitleLg}>Learning Modules Database</h3>
      <table className="leaderboard-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Module Name</th>
            <th>Topics</th>
            <th>Department</th>
          </tr>
        </thead>
        <tbody>
          {modules && modules.map((m, i) => (
            <tr key={i}>
              <td style={styles.code}>{m.moduleId}</td>
              <td style={styles.name}>{m.moduleName}</td>
              <td style={styles.muted}>{m.totalTopics} topics</td>
              <td>{m.departmentId}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default AdminModules;
