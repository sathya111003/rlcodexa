import React, { memo } from 'react';
import { BookOpen, UserCheck, CheckSquare, Square } from 'lucide-react';
import useAdminAssignModules from './useAdminAssignModules';
import S from './AdminAssignModulesStyle';

const AdminAssignModules = memo(() => {
  const h = useAdminAssignModules();

  const StudentPicker = ({ compact = false }) => (
    <div style={{ ...S.field, ...(compact ? { marginBottom: 0 } : {}) }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <label className="cyber-label" style={{ marginBottom: 0 }}>Students ({h.selected.length}/{h.activeStudents.length})</label>
        <button type="button" style={S.selectAll} onClick={h.toggleAll}>
          {h.selected.length === h.activeStudents.length ? 'Clear all' : 'Select all'}
        </button>
      </div>
      <div style={S.studentsList}>
        {h.activeStudents.length === 0 && <div style={S.empty}>No registered students found.</div>}
        {h.activeStudents.map(s => {
          const on = h.selected.includes(s.id);
          return (
            <div key={s.id} style={S.studentRow} onClick={() => h.toggleStudent(s.id)} title={`${s.email} • ${s.department}`}>
              {on ? <CheckSquare size={14} color="#10b981" /> : <Square size={14} color="#64748b" />}
              <span style={{ fontFamily: 'var(--font-code)', fontSize: '11px', color: 'var(--text-muted)' }}>{s.id}</span>
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div>
      <div style={S.grid}>
        <form style={S.card} onSubmit={h.handleAssignModule}>
          <div style={S.cardTitle}><BookOpen size={15} /> Assign Module</div>
          <div style={S.field}>
            <label className="cyber-label">Module</label>
            <select className="cyber-select" value={h.moduleId} onChange={e => h.setModuleId(e.target.value)}>
              <option value="">-- Select Module --</option>
              {h.modules.map(m => <option key={m.moduleId} value={m.moduleId}>{m.moduleName} ({m.moduleId})</option>)}
            </select>
          </div>
          <div style={S.field}>
            <label className="cyber-label">Batch (optional — assigns to whole batch)</label>
            <select className="cyber-select" value={h.batchId} onChange={e => h.setBatchId(e.target.value)}>
              <option value="">-- No batch --</option>
              {h.batches.map(b => <option key={b.batchId} value={b.batchId}>{b.batchName || b.batchId}</option>)}
            </select>
          </div>
          <StudentPicker compact />
          <div style={{ marginTop: '10px' }}>
            <button type="submit" disabled={h.working} style={S.submitBtn(h.working)}>Assign Module</button>
          </div>
        </form>

        <form style={S.card} onSubmit={h.handleAssignTrainer}>
          <div style={S.cardTitle}><UserCheck size={15} /> Assign Trainer</div>
          <div style={S.field}>
            <label className="cyber-label">Trainer</label>
            <select className="cyber-select" value={h.trainerId} onChange={e => h.setTrainerId(e.target.value)}>
              <option value="">-- Select Trainer --</option>
              {h.trainers.map(t => <option key={t.userId} value={t.trainerId || t.userId}>{t.name} ({t.department || 'General'})</option>)}
            </select>
          </div>
          <StudentPicker compact />
          <div style={{ marginTop: '10px' }}>
            <button type="submit" disabled={h.working} style={S.submitBtn(h.working)}>Assign Trainer</button>
          </div>
        </form>
      </div>

      <div style={{ marginBottom: '8px' }}>
        <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>Recent module assignments: {h.assignments.length}</span>
      </div>
      <div style={S.tableWrapper}>
        {h.loading ? <div style={S.empty}>Loading assignments...</div>
          : h.assignments.length === 0 ? <div style={S.empty}>No module assignments yet.</div>
            : (
              <table className="leaderboard-table">
                <thead>
                  <tr>
                    <th>Student</th><th>Module</th><th>Department</th><th>Status</th><th>Assigned At</th>
                  </tr>
                </thead>
                <tbody>
                  {h.assignments.slice(0, 50).map((a, i) => (
                    <tr key={`${a.studentId}-${a.moduleId}-${i}`}>
                      <td>
                        <div style={{ fontWeight: '500' }}>{a.studentName}</div>
                        <div style={{ fontFamily: 'var(--font-code)', fontSize: '11px', color: 'var(--text-muted)' }}>{a.studentId}</div>
                      </td>
                      <td style={{ fontSize: '12px' }}>{a.moduleName || a.moduleId}</td>
                      <td style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{a.department}</td>
                      <td><span style={S.status(a.status === 'completed')}>{a.status}</span></td>
                      <td style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{new Date(a.assignedAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
      </div>
    </div>
  );
});

export default AdminAssignModules;
