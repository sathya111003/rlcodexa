import React from 'react';
import { CheckCircle2, Unlock, Lock } from 'lucide-react';
import { styles } from './StaffPortalStyle';

const StaffDirectory = ({
  departments, filteredStudents, selectedDept, setSelectedDept,
  handleToggleModule,
}) => (
  <div className="glass-panel" style={styles.panel}>
    <div style={styles.flexBetween}>
      <div>
        <h2 style={styles.pageTitle}>Syllabus Student Directory</h2>
        <p style={styles.muted}>Manage enrollment whitelist and evaluate academic level metrics.</p>
      </div>
      <select
        className="cyber-select"
        value={selectedDept}
        onChange={(e) => setSelectedDept(e.target.value)}
        style={{ width: '260px' }}
      >
        {departments.map((d, i) => (
          <option key={i} value={d.departmentName}>{d.departmentName}</option>
        ))}
      </select>
    </div>

    <div style={{ overflowX: 'auto' }}>
      <table className="leaderboard-table">
        <thead>
          <tr>
            <th>Status</th>
            <th>Student ID</th>
            <th>Name</th>
            <th>Registered</th>
            <th>Quiz Status</th>
            <th>Coding Status</th>
            <th>Points Balance</th>
            <th>Developer Level</th>
            <th>Module Access</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((student, idx) => (
            <tr key={idx}>
              <td>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <span style={styles.onlineDot(student.isOnline)}></span>
                  <span style={styles.onlineLabel(student.isOnline)}>
                    {student.isOnline ? 'Online' : 'Offline'}
                  </span>
                </div>
              </td>
              <td style={styles.code}>{student.id}</td>
              <td style={styles.name}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={styles.avatar}>
                    <img
                      src={`https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent((student.level || 'Novice') + '-' + student.name)}`}
                      alt="Avatar"
                      style={styles.avatarImg}
                    />
                  </div>
                  <span>{student.name}</span>
                </div>
              </td>
              <td>
                <span style={student.registered ? styles.statusActive : styles.statusInactive}>
                  <CheckCircle2 size={14} /> {student.registered ? 'Active' : 'Unregistered'}
                </span>
              </td>
              <td>
                {student.completedQuiz ? (
                  <span className="cyber-badge" style={styles.badgeGreen}>Completed ({student.quizScore}%)</span>
                ) : <span style={{ color: 'var(--text-muted)' }}>Pending</span>}
              </td>
              <td>
                {student.completedCoding ? (
                  <span className="cyber-badge" style={styles.badgeGreen}>Completed ({student.codingScore}%)</span>
                ) : <span style={{ color: 'var(--text-muted)' }}>Pending</span>}
              </td>
              <td style={styles.points}>{student.points} pts</td>
              <td>
                <span className="cyber-badge" style={{ fontSize: '10px', background: 'rgba(0,191,255,0.05)', borderColor: 'rgba(0,191,255,0.2)' }}>
                  {student.level}
                </span>
              </td>
              <td>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {[
                    { id: 'aptitude', label: 'APT' },
                    { id: 'coding-mcq', label: 'MCQ' },
                    { id: 'database-sql', label: 'SQL' },
                    { id: 'computer-fundamentals', label: 'FND' }
                  ].map(mod => {
                    const isUnlocked = student.unlockedModules && student.unlockedModules.includes(mod.id);
                    return (
                      <button
                        key={mod.id}
                        onClick={() => handleToggleModule(student.id, mod.id, isUnlocked)}
                        className="cyber-badge"
                        style={styles.moduleBadge(isUnlocked)}
                      >
                        {isUnlocked ? <Unlock size={10} /> : <Lock size={10} />}
                        {mod.label}
                      </button>
                    );
                  })}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default StaffDirectory;
