import React from 'react';
import { Plus, CheckCircle2 } from 'lucide-react';
import { styles } from './AdminPortalStyle';

const AdminWhitelist = ({
  colleges, filteredStudents, whitelistCollege, setWhitelistCollege,
  newId, setNewId, newName, setNewName, newEmail, setNewEmail,
  newPassword, setNewPassword, handleCreateWhitelistSlot,
  filterType, setFilterType,
}) => (
  <div style={styles.container}>
    <div className="glass-panel" style={styles.panel}>
      <h3 style={styles.sectionTitle}>
        <Plus size={16} color="var(--primary-blue)" /> Whitelist Student Registration Injection
      </h3>
      <form onSubmit={handleCreateWhitelistSlot} style={styles.formGrid}>
        <div>
          <label className="cyber-label">Roll Number</label>
          <input type="text" placeholder="e.g. CG-2026-51" className="cyber-input" value={newId} onChange={(e) => setNewId(e.target.value)} />
        </div>
        <div>
          <label className="cyber-label">Full Name</label>
          <input type="text" placeholder="e.g. Priyan Bose" className="cyber-input" value={newName} onChange={(e) => setNewName(e.target.value)} />
        </div>
        <div>
          <label className="cyber-label">Institutional Email</label>
          <input type="email" placeholder="e.g. priyan.b@codegate.edu" className="cyber-input" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} />
        </div>
        <div>
          <label className="cyber-label">Password</label>
          <input type="text" placeholder="e.g. secure123" className="cyber-input" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
        </div>
        <div>
          <label className="cyber-label">College Selection</label>
          <select className="cyber-select" value={whitelistCollege} onChange={(e) => setWhitelistCollege(e.target.value)}>
            {colleges.map((c, idx) => (
              <option key={idx} value={c.collegeName}>{c.collegeName}</option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn-neon" style={{ padding: '10px' }}>Add Whitelist Slot</button>
      </form>
    </div>

    <div className="glass-panel" style={styles.panelLg}>
      <div style={styles.flexBetween}>
        <div>
          <h3 style={styles.sectionTitleLg}>Registry Database Cohorts</h3>
          <p style={styles.muted}>Manage registration credentials and profiles.</p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => setFilterType('all')} style={styles.filterButton(filterType === 'all')}>All Slots</button>
          <button onClick={() => setFilterType('registered')} style={styles.filterButton(filterType === 'registered')}>Registered</button>
          <button onClick={() => setFilterType('unregistered')} style={styles.filterButton(filterType === 'unregistered')}>Unregistered</button>
          <button onClick={() => setFilterType('flagged')} style={styles.filterButtonFlagged(filterType === 'flagged')}>Flagged</button>
        </div>
      </div>

      <div style={styles.scrollTable}>
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Roll Number</th>
              <th>Name</th>
              <th>Department</th>
              <th>Registered</th>
              <th>Quiz Status</th>
              <th>Coding Status</th>
              <th>Security Rating</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map(student => (
              <tr key={student.id}>
                <td style={styles.code}>{student.id}</td>
                <td style={styles.name}>{student.name}</td>
                <td style={styles.muted}>{student.department}</td>
                <td>
                  <span style={{ color: student.registered ? '#10b981' : 'var(--text-muted)', display: 'flex', gap: '4px', alignItems: 'center', fontSize: '13px' }}>
                    <CheckCircle2 size={14} /> {student.registered ? 'Active' : 'Unregistered'}
                  </span>
                </td>
                <td>
                  {student.completedQuiz ? (
                    <span className="cyber-badge" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>Completed ({student.quizScore}%)</span>
                  ) : <span style={{ color: 'var(--text-muted)' }}>Pending</span>}
                </td>
                <td>
                  {student.completedCoding ? (
                    <span className="cyber-badge" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>Completed ({student.codingScore}%)</span>
                  ) : <span style={{ color: 'var(--text-muted)' }}>Pending</span>}
                </td>
                <td style={styles.securityRating(student.infractionCount)}>
                  {Math.max(0, 100 - (student.infractionCount * 25))}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default AdminWhitelist;
