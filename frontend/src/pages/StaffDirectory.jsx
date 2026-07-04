import React from 'react';
import { CheckCircle2, Unlock, Lock, Search, Building2, BookOpen } from 'lucide-react';
import useStaffDirectory from './useStaffDirectory';

const MODULES = [
  { id: 'aptitude', label: 'APT' },
  { id: 'coding-mcq', label: 'MCQ' },
  { id: 'database-sql', label: 'SQL' },
  { id: 'computer-fundamentals', label: 'FND' },
];

const ScoreBadge = ({ score }) => {
  const color = score >= 80 ? '#10b981' : score >= 50 ? '#f59e0b' : '#ef4444';
  const bg = score >= 80 ? 'rgba(16,185,129,0.1)' : score >= 50 ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)';
  return (
    <span className="cyber-badge" style={{ background: bg, borderColor: `${color}44`, color, fontSize: '11px' }}>
      {score}%
    </span>
  );
};

const StaffDirectory = ({
  departments, filteredStudents, selectedDept, setSelectedDept,
  handleToggleModule, currentUser,
}) => {
  const dir = useStaffDirectory({ students: filteredStudents });

  return (
    <div className="glass-panel" style={{ padding: '20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: 'bold' }}>Student Directory</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>
          <BookOpen size={12} /> {selectedDept || 'All Departments'}
        </p>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '18px', flexWrap: 'wrap', alignItems: 'end' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
          <span style={s.filterLabel}>Department</span>
          <select className="cyber-select" value={selectedDept}
            onChange={e => setSelectedDept(e.target.value)} style={s.filterSelect}>
            {departments.map((d, i) => (
              <option key={i} value={d.departmentName}>{d.departmentName}</option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
          <span style={s.filterLabel}>Batch</span>
          <select className="cyber-select" value={dir.filterBatch}
            onChange={e => { dir.setFilterBatch(e.target.value); dir.setFilterSection(''); }}
            style={s.filterSelect}>
            <option value="">All Batches</option>
            {dir.batches.map((b, i) => (
              <option key={i} value={b.batchId}>{b.batchName || b.batchId}</option>
            ))}
          </select>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
          <span style={s.filterLabel}>Section</span>
          <select className="cyber-select" value={dir.filterSection}
            onChange={e => dir.setFilterSection(e.target.value)} style={s.filterSelect}>
            <option value="">All Sections</option>
            {dir.filteredSections.map((sec, i) => (
              <option key={i} value={sec.sectionId}>{sec.sectionName || sec.sectionId}</option>
            ))}
          </select>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', flex: 1, minWidth: '200px' }}>
          <span style={s.filterLabel}>Search</span>
          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input type="text" placeholder="Search by name, ID, or email..."
              className="cyber-input" value={dir.search}
              onChange={e => dir.setSearch(e.target.value)}
              style={{ ...s.searchInput, paddingLeft: '30px' }} />
          </div>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>ID</th>
              <th>Name</th>
              <th>College</th>
              <th>Dept</th>
              <th>Batch</th>
              <th>Section</th>
              <th>Registered</th>
              <th>Quiz</th>
              <th>Coding</th>
              <th>Points</th>
              <th>Level</th>
              <th>Modules</th>
            </tr>
          </thead>
          <tbody>
            {dir.filtered.map((student, idx) => (
              <tr key={idx}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <span style={s.onlineDot(student.isOnline)} />
                    <span style={s.onlineLabel(student.isOnline)}>
                      {student.isOnline ? 'Online' : 'Off'}
                    </span>
                  </div>
                </td>
                <td style={s.code}>{student.id}</td>
                <td style={s.name}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={s.avatar}>
                      <img
                        src={`https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent((student.level || 'Novice') + '-' + student.name)}`}
                        alt="" style={s.avatarImg} />
                    </div>
                    <div>
                      <div>{student.name}</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{student.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{student.college || '-'}</td>
                <td style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{student.department || '-'}</td>
                <td style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{student.batchId || '-'}</td>
                <td style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{student.sectionId || '-'}</td>
                <td>
                  <span style={student.registered ? s.statusActive : s.statusInactive}>
                    <CheckCircle2 size={13} /> {student.registered ? 'Active' : 'Pending'}
                  </span>
                </td>
                <td>{student.completedQuiz ? <ScoreBadge score={student.quizScore} /> : <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>—</span>}</td>
                <td>{student.completedCoding ? <ScoreBadge score={student.codingScore} /> : <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>—</span>}</td>
                <td style={s.points}>{student.points}</td>
                <td>
                  <span className="cyber-badge" style={{ fontSize: '10px', background: 'rgba(0,191,255,0.05)', borderColor: 'rgba(0,191,255,0.2)' }}>
                    {student.level || 'Novice'}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {MODULES.map(mod => {
                      const isUnlocked = student.unlockedModules && student.unlockedModules.includes(mod.id);
                      return (
                        <button key={mod.id}
                          onClick={() => handleToggleModule(student.id, mod.id, isUnlocked)}
                          className="cyber-badge"
                          style={s.moduleBadge(isUnlocked)}>
                          {isUnlocked ? <Unlock size={9} /> : <Lock size={9} />}
                          {mod.label}
                        </button>
                      );
                    })}
                  </div>
                </td>
              </tr>
            ))}
            {dir.filtered.length === 0 && (
              <tr><td colSpan={13} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '30px' }}>No students match the current filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '12px', fontSize: '12px', color: 'var(--text-muted)' }}>
        Showing {dir.filtered.length} of {filteredStudents.length} students
      </div>
    </div>
  );
};

const s = {
  filterLabel: { fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' },
  filterSelect: { padding: '8px 12px', fontSize: '13px', minWidth: '150px' },
  searchInput: { padding: '8px 12px', fontSize: '13px', minWidth: '220px' },
  onlineDot: (isOnline) => ({ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: isOnline ? '#10b981' : '#64748b', boxShadow: isOnline ? '0 0 8px #10b981' : 'none', marginRight: '6px' }),
  onlineLabel: (isOnline) => ({ fontSize: '12px', color: isOnline ? '#10b981' : 'var(--text-muted)' }),
  avatar: { width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(0,191,255,0.1)', border: '1px solid rgba(0,191,255,0.3)', overflow: 'hidden', flexShrink: 0 },
  avatarImg: { width: '100%', height: '100%', objectFit: 'cover' },
  code: { fontFamily: 'var(--font-code)', fontSize: '13px' },
  name: { fontWeight: '500' },
  points: { color: 'var(--primary-blue)', fontWeight: 'bold' },
  statusActive: { color: '#10b981', display: 'flex', gap: '4px', alignItems: 'center', fontSize: '12px' },
  statusInactive: { color: 'var(--text-muted)', display: 'flex', gap: '4px', alignItems: 'center', fontSize: '12px' },
  moduleBadge: (isUnlocked) => ({ padding: '2px 5px', fontSize: '9px', cursor: 'pointer', background: isUnlocked ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.1)', borderColor: isUnlocked ? '#10b981' : '#ef4444', color: isUnlocked ? '#10b981' : '#ef4444', display: 'flex', alignItems: 'center', gap: '2px' }),
};

export default StaffDirectory;