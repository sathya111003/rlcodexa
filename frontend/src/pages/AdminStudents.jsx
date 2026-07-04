import React, { useMemo } from 'react';
import { Plus } from 'lucide-react';
import { styles } from './AdminPortalStyle';

const AdminStudents = ({
  colleges, departments, students, studentCollege, setStudentCollege,
  studentHod, setStudentHod, studentTrainer, setStudentTrainer,
  studentDepartment, setStudentDepartment, studentId, setStudentId,
  studentName, setStudentName, studentEmail, setStudentEmail,
  studentPassword, setStudentPassword, handleCreateStudent,
  getHodsForCollege, getTrainersForCollege,
}) => {
  const filteredDepartments = useMemo(() => {
    if (!studentCollege || !colleges) return departments || [];
    const college = colleges.find(c => c.collegeName === studentCollege);
    if (!college) return departments || [];
    return (departments || []).filter(d => d.collegeId === college.collegeId);
  }, [studentCollege, colleges, departments]);

  const activeHods = getHodsForCollege(studentCollege);
  const activeTrainers = getTrainersForCollege(studentCollege);

  const handleCollegeChange = (e) => {
    setStudentCollege(e.target.value);
    setStudentHod('');
    setStudentTrainer('');
    setStudentDepartment('');
  };

  return (
    <div style={styles.container}>
      <div className="glass-panel" style={styles.panel}>
        <h3 style={styles.sectionTitle}>
          <Plus size={16} color="var(--primary-blue)" /> Create Student Record
        </h3>
        <form onSubmit={handleCreateStudent} style={styles.formGridWide}>
          <div>
            <label className="cyber-label">College</label>
            <select className="cyber-select" value={studentCollege} onChange={handleCollegeChange}>
              <option value="">-- Select College --</option>
              {colleges.map((c, idx) => (
                <option key={idx} value={c.collegeName}>{c.collegeName}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="cyber-label">Department</label>
            <select className="cyber-select" value={studentDepartment} onChange={(e) => setStudentDepartment(e.target.value)}>
              <option value="">-- Select Department --</option>
              {filteredDepartments.map((d, idx) => (
                <option key={idx} value={d.departmentName || d.departmentId}>{d.departmentName || d.departmentId}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="cyber-label">HOD / Department Head</label>
            <select className="cyber-select" value={studentHod} onChange={(e) => setStudentHod(e.target.value)}>
              <option value="">Select HOD</option>
              {activeHods.map((h, idx) => (
                <option key={idx} value={h.name}>{h.name} - {h.details?.department}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="cyber-label">Trainer / Mentor</label>
            <select className="cyber-select" value={studentTrainer} onChange={(e) => setStudentTrainer(e.target.value)}>
              <option value="">Optional Trainer</option>
              {activeTrainers.map((t, idx) => (
                <option key={idx} value={t.name}>{t.name} - {t.details?.specialization?.join(', ')}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="cyber-label">Roll Number</label>
            <input type="text" placeholder="e.g. CG-2026-51" className="cyber-input" value={studentId} onChange={(e) => setStudentId(e.target.value)} />
          </div>
          <div>
            <label className="cyber-label">Full Name</label>
            <input type="text" placeholder="e.g. Priyan Bose" className="cyber-input" value={studentName} onChange={(e) => setStudentName(e.target.value)} />
          </div>
          <div>
            <label className="cyber-label">Institutional Email</label>
            <input type="email" placeholder="priyan.b@codegate.edu" className="cyber-input" value={studentEmail} onChange={(e) => setStudentEmail(e.target.value)} />
          </div>
          <div>
            <label className="cyber-label">Password</label>
            <input type="password" placeholder="student123" className="cyber-input" value={studentPassword} onChange={(e) => setStudentPassword(e.target.value)} />
          </div>
          <button type="submit" className="btn-neon" style={{ padding: '10px' }}>Create Student</button>
        </form>
      </div>

      <div className="glass-panel" style={styles.panelLg}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
          <h3 style={styles.sectionTitleLg}>Student Directory</h3>
          <span style={styles.muted}>{students.length} total students</span>
        </div>
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>College</th>
              <th>Department</th>
              <th>HOD</th>
              <th>Trainer</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, idx) => (
              <tr key={idx}>
                <td style={styles.code}>{s.id}</td>
                <td style={styles.name}>{s.name}</td>
                <td style={styles.muted}>{s.email}</td>
                <td>{s.college}</td>
                <td>{s.department}</td>
                <td>{s.hod || 'Unassigned'}</td>
                <td>{s.trainer || 'Unassigned'}</td>
                <td style={{ color: s.registered ? '#10b981' : '#f59e0b', fontWeight: '600' }}>
                  {s.registered ? 'Active' : (s.status === 'pending' ? 'Pending' : 'Whitelisted')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminStudents;
