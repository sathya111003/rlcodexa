import React from 'react';
import { styles } from './AdminPortalStyle';

const AdminBatches = ({ batches, staff }) => (
  <div style={styles.container}>
    <div className="glass-panel" style={styles.panelLg}>
      <h3 style={styles.sectionTitleLg}>Batches Database</h3>
      <table className="leaderboard-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Batch Name</th>
            <th>Academic Year</th>
            <th>Department</th>
            <th>Assigned Trainer</th>
          </tr>
        </thead>
        <tbody>
          {batches && batches.map((b, i) => {
            const assignedTrainer = staff.find(s => s.userId === b.trainerId || s.id === b.trainerId) || { name: 'Unassigned', email: '' };
            return (
              <tr key={i}>
                <td style={styles.code}>{b.batchId}</td>
                <td style={styles.name}>{b.batchName}</td>
                <td style={styles.muted}>{b.academicYear}</td>
                <td>{b.departmentId}</td>
                <td>
                  {b.trainerId ? (
                    <div>
                      <div style={{ color: 'var(--secondary-cyan)', fontWeight: 'bold' }}>{assignedTrainer.name}</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{b.trainerId}</div>
                    </div>
                  ) : (
                    <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>None</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </div>
);

export default AdminBatches;
