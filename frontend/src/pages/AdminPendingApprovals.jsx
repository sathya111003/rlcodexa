import React from 'react';
import { styles } from './AdminPortalStyle';

const AdminPendingApprovals = ({
  students, approveStudent, deleteStudent,
}) => {
  const pendingStudents = students.filter(s => s.status === 'pending');

  return (
    <div className="glass-panel" style={styles.panelLg}>
      <h3 style={styles.sectionTitleLg}>Pending Student Registrations</h3>
      <p style={styles.muted}>Verify self-registered student applications and authorize their workspaces.</p>
      {pendingStudents.length === 0 ? (
        <div style={styles.emptyState}>No pending student registrations.</div>
      ) : (
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Roll Number</th>
              <th>Name</th>
              <th>Email</th>
              <th>College</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pendingStudents.map(s => (
              <tr key={s.id}>
                <td style={styles.code}>{s.id}</td>
                <td style={styles.name}>{s.name}</td>
                <td style={styles.muted}>{s.email}</td>
                <td>{s.college}</td>
                <td>{s.department}</td>
                <td>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                      onClick={async () => {
                        const res = await approveStudent(s.id);
                        if (res.success) alert(`Approved student ${s.name}`);
                        else alert(res.message);
                      }}
                      className="btn-neon"
                      style={{ padding: '6px 12px', fontSize: '11px', ...styles.badgeGreen }}
                    >
                      Approve
                    </button>
                    <button
                      onClick={async () => {
                        if (confirm(`Reject and delete registration for ${s.name}?`)) {
                          const res = await deleteStudent(s.id);
                          if (res.success) alert(`Rejected student ${s.name}`);
                          else alert(res.message);
                        }
                      }}
                      style={{ padding: '6px 12px', fontSize: '11px', ...styles.badgeRed }}
                    >
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminPendingApprovals;
