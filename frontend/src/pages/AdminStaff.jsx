import React from 'react';
import { Plus } from 'lucide-react';
import { styles } from './AdminPortalStyle';

const AdminStaff = ({
  colleges, staff, staffRole, setStaffRole, staffName, setStaffName,
  staffEmail, setStaffEmail, staffPass, setStaffPass, staffPhone, setStaffPhone,
  staffDept, setStaffDept, staffSpec, setStaffSpec, staffExp, setStaffExp,
  staffCollege, setStaffCollege, handleCreateStaff,
}) => (
  <div style={styles.container}>
    <div className="glass-panel" style={styles.panel}>
      <h3 style={styles.sectionTitle}>
        <Plus size={16} color="var(--primary-blue)" /> Create Staff Administrator (HOD / Trainer)
      </h3>
      <form onSubmit={handleCreateStaff} style={styles.formGrid}>
        <div>
          <label className="cyber-label">Role</label>
          <select className="cyber-select" value={staffRole} onChange={(e) => setStaffRole(e.target.value)}>
            <option value="trainer">Trainer (Staff)</option>
            <option value="hod">HOD (Department Head)</option>
          </select>
        </div>
        <div>
          <label className="cyber-label">Full Name</label>
          <input type="text" placeholder="e.g. Dr. Saxena" className="cyber-input" value={staffName} onChange={(e) => setStaffName(e.target.value)} />
        </div>
        <div>
          <label className="cyber-label">Email</label>
          <input type="email" placeholder="staff@codegate.edu" className="cyber-input" value={staffEmail} onChange={(e) => setStaffEmail(e.target.value)} />
        </div>
        <div>
          <label className="cyber-label">Password</label>
          <input type="password" placeholder="staff123" className="cyber-input" value={staffPass} onChange={(e) => setStaffPass(e.target.value)} />
        </div>
        {staffRole === 'hod' ? (
          <div>
            <label className="cyber-label">Department</label>
            <input type="text" className="cyber-input" value={staffDept} onChange={(e) => setStaffDept(e.target.value)} />
          </div>
        ) : (
          <>
            <div>
              <label className="cyber-label">Specialization</label>
              <input type="text" placeholder="e.g. Python, Java" className="cyber-input" value={staffSpec} onChange={(e) => setStaffSpec(e.target.value)} />
            </div>
            <div>
              <label className="cyber-label">Experience (Years)</label>
              <input type="number" className="cyber-input" value={staffExp} onChange={(e) => setStaffExp(e.target.value)} />
            </div>
          </>
        )}
        <div>
          <label className="cyber-label">College Selection</label>
          <select className="cyber-select" value={staffCollege} onChange={(e) => setStaffCollege(e.target.value)}>
            {colleges.map((c, idx) => (
              <option key={idx} value={c.collegeName}>{c.collegeName}</option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn-neon" style={{ padding: '10px' }}>Create User Account</button>
      </form>
    </div>

    <div className="glass-panel" style={styles.panelLg}>
      <h3 style={styles.sectionTitleLg}>Registered Academic Administration</h3>
      <table className="leaderboard-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          {staff.map((s, i) => (
            <tr key={i}>
              <td style={styles.code}>{s.userId}</td>
              <td style={styles.name}>{s.name}</td>
              <td style={styles.muted}>{s.email}</td>
              <td>
                <span className="cyber-badge" style={styles.roleBadge(s.role)}>
                  {s.role.toUpperCase()}
                </span>
              </td>
              <td style={styles.muted}>
                {s.role === 'hod'
                  ? `College: ${s.details?.college || 'ABC College'} | Dept: ${s.details?.department || 'CSE'}`
                  : `College: ${s.details?.college || 'ABC College'} | Spec: ${s.details?.specialization?.join(', ') || 'General'}`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default AdminStaff;
