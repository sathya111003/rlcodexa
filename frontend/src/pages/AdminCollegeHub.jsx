import React from 'react';
import { styles } from './AdminPortalStyle';

const AdminCollegeHub = ({
  colleges, departments, staff, students, selectedHubCollege, setSelectedHubCollege,
  setStaffRole, setStaffCollege, setActiveTab, setWhitelistCollege,
  deleteCollege, fetchStaff, deleteStaff, deleteStudent, refreshData,
}) => {
  const currentCollege = colleges.find(c => c.collegeName === selectedHubCollege);
  const collegeStaff = staff.filter(s => s.details?.college === selectedHubCollege);
  const collegeStudents = students.filter(s => s.college === selectedHubCollege);

  const hods = collegeStaff.filter(s => s.role === 'hod');
  const trainers = collegeStaff.filter(s => s.role === 'trainer');

  return (
    <div style={styles.container}>
      <div className="glass-panel" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
        <div>
          <h3 style={styles.sectionTitleLg}>College Directory & Tenant Hub</h3>
          <p style={styles.muted}>Select an organization to manage its HODs, Trainers, and Student cohort.</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <label className="cyber-label" style={{ marginBottom: 0 }}>Active College:</label>
          <select className="cyber-select" style={{ width: '250px' }} value={selectedHubCollege} onChange={(e) => setSelectedHubCollege(e.target.value)}>
            {colleges.map((c, idx) => (
              <option key={idx} value={c.collegeName}>{c.collegeName}</option>
            ))}
          </select>
          {currentCollege && (
            <button
              onClick={async () => {
                if (confirm(`Are you sure you want to delete college "${selectedHubCollege}"? this will not delete associated staff/students but they will lose their college association.`)) {
                  const res = await deleteCollege(currentCollege.collegeId);
                  if (res.success) {
                    alert("College record deleted.");
                    if (colleges.length > 1) {
                      const remaining = colleges.filter(c => c.collegeId !== currentCollege.collegeId);
                      setSelectedHubCollege(remaining[0].collegeName);
                    }
                  }
                }
              }}
              style={{ padding: '8px 12px', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}
            >
              Delete College
            </button>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        <div className="glass-panel" style={styles.panel}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h4 style={{ fontWeight: 'bold', color: 'var(--primary-blue)' }}>Departments ({currentCollege ? departments.filter(d => d.collegeId === currentCollege.collegeId).length : 0})</h4>
          </div>
          <div style={styles.scrollCardList}>
            {departments.filter(d => d.collegeId === currentCollege?.collegeId).map((d, idx) => (
              <div key={idx} style={styles.cardItem}>
                <div>
                  <div style={{ fontWeight: '600', fontSize: '14px' }}>{d.departmentName}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>ID: {d.departmentId}</div>
                </div>
                <span className="cyber-badge" style={{ borderColor: '#10b981', color: '#10b981', fontSize: '10px' }}>{d.status || 'active'}</span>
              </div>
            ))}
            {departments.filter(d => d.collegeId === currentCollege?.collegeId).length === 0 && <div style={styles.boxCenter}>No departments for this college.</div>}
          </div>
        </div>

        <div className="glass-panel" style={styles.panel}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h4 style={{ fontWeight: 'bold', color: 'var(--primary-blue)' }}>HODs (Department Heads)</h4>
            <button
              onClick={() => { setStaffRole('hod'); setStaffCollege(selectedHubCollege); setActiveTab('staff'); }}
              className="btn-cyber-outline"
              style={{ padding: '4px 8px', fontSize: '11px' }}
            >
              + Add HOD
            </button>
          </div>
          <div style={styles.scrollCardList}>
            {hods.map((h, idx) => (
              <div key={idx} style={styles.cardItem}>
                <div>
                  <div style={{ fontWeight: '600', fontSize: '14px' }}>{h.name}</div>
                  <div style={styles.muted}>{h.email}</div>
                  <div style={{ fontSize: '11px', color: 'var(--secondary-cyan)' }}>Dept: {h.details?.department || 'CSE'}</div>
                </div>
                <button
                  onClick={async () => { if (confirm(`Remove HOD ${h.name}?`)) { await deleteStaff(h.userId); fetchStaff(); } }}
                  style={styles.badgeRedBorder}
                >
                  Remove
                </button>
              </div>
            ))}
            {hods.length === 0 && <div style={styles.boxCenter}>No HOD registered for this college.</div>}
          </div>
        </div>

        <div className="glass-panel" style={styles.panel}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h4 style={{ fontWeight: 'bold', color: 'var(--primary-blue)' }}>Trainers & Instructors</h4>
            <button
              onClick={() => { setStaffRole('trainer'); setStaffCollege(selectedHubCollege); setActiveTab('staff'); }}
              className="btn-cyber-outline"
              style={{ padding: '4px 8px', fontSize: '11px' }}
            >
              + Add Trainer
            </button>
          </div>
          <div style={styles.scrollCardList}>
            {trainers.map((t, idx) => (
              <div key={idx} style={styles.cardItem}>
                <div>
                  <div style={{ fontWeight: '600', fontSize: '14px' }}>{t.name}</div>
                  <div style={styles.muted}>{t.email}</div>
                  <div style={{ fontSize: '11px', color: 'var(--secondary-cyan)' }}>Exp: {t.details?.experience || 0} Years | Spec: {t.details?.specialization?.join(', ')}</div>
                </div>
                <button
                  onClick={async () => { if (confirm(`Remove trainer ${t.name}?`)) { await deleteStaff(t.userId); fetchStaff(); } }}
                  style={styles.badgeRedBorder}
                >
                  Remove
                </button>
              </div>
            ))}
            {trainers.length === 0 && <div style={styles.boxCenter}>No trainers registered.</div>}
          </div>
        </div>

        <div className="glass-panel" style={styles.panel}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h4 style={{ fontWeight: 'bold', color: 'var(--primary-blue)' }}>Student Cohort ({collegeStudents.length})</h4>
            <button
              onClick={() => { setWhitelistCollege(selectedHubCollege); setActiveTab('whitelist'); }}
              className="btn-cyber-outline"
              style={{ padding: '4px 8px', fontSize: '11px' }}
            >
              + Whitelist Student
            </button>
          </div>
          <div style={styles.scrollCardList}>
            {collegeStudents.map((s, idx) => (
              <div key={idx} style={styles.cardItem}>
                <div>
                  <div style={{ fontWeight: '600', fontSize: '14px' }}>{s.name}</div>
                  <div style={styles.muted}>{s.email} | {s.id}</div>
                  <div style={{ fontSize: '11px', color: s.registered ? '#10b981' : 'var(--text-muted)' }}>
                    {s.registered ? 'Status: Active' : (s.status === 'pending' ? 'Status: Pending' : 'Status: Whitelisted')}
                  </div>
                </div>
                <button
                  onClick={async () => { if (confirm(`Remove student profile for ${s.name}?`)) { await deleteStudent(s.id); refreshData(); } }}
                  style={styles.badgeRedBorder}
                >
                  Remove
                </button>
              </div>
            ))}
            {collegeStudents.length === 0 && <div style={styles.boxCenter}>No students whitelisted/registered.</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminCollegeHub;
