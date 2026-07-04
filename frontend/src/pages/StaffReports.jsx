import React, { memo } from 'react';
import { User, BarChart3, FileText, TrendingUp, Award } from 'lucide-react';
import useStaffReports from './useStaffReports';

const StaffReports = memo(({ departments, students, currentUser, isOnline }) => {
  const h = useStaffReports({ departments, students, currentUser, isOnline });

  const statCard = (icon, label, value, color) => (
    <div style={{
      background: 'rgba(15,23,42,0.5)', border: '1px solid var(--border-color)',
      borderRadius: '10px', padding: '16px', flex: 1, minWidth: '140px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
        <div style={{ color, background: `${color}12`, padding: '8px', borderRadius: '8px', display: 'flex' }}>{icon}</div>
        <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>{label}</span>
      </div>
      <div style={{ fontSize: '24px', fontWeight: '700', color: '#fff' }}>{value}</div>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="glass-panel" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className={`bulk-mode-btn ${h.activeReportTab === 'student' ? 'active' : ''}`}
            onClick={() => h.setActiveReportTab('student')}><User size={14} /> Student Performance</button>
          <button className={`bulk-mode-btn ${h.activeReportTab === 'assessment' ? 'active' : ''}`}
            onClick={() => h.setActiveReportTab('assessment')}><BarChart3 size={14} /> Assessment Reports</button>
        </div>
      </div>

      {h.activeReportTab === 'student' ? (
        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ marginBottom: '20px', display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
            <div>
              <label className="cyber-label">Department</label>
              <select className="cyber-select" value={h.reportDept}
                onChange={e => h.setReportDept(e.target.value)}>
                {departments.map((d, i) => (
                  <option key={i} value={d.departmentName}>{d.departmentName}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="cyber-label">Student</label>
              <select className="cyber-select" value={h.selectedReportStudent}
                onChange={e => h.setSelectedReportStudent(e.target.value)}
                style={{ minWidth: '200px' }}>
                {h.filteredDeptStudents.map((s, i) => (
                  <option key={i} value={s.id}>{s.name} ({s.id})</option>
                ))}
              </select>
            </div>
          </div>

          {h.reportsLoading ? (
            <p style={{ color: 'var(--text-muted)' }}>Loading reports...</p>
          ) : h.selectedReportStudent && (
            <>
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '24px' }}>
                {statCard(<FileText size={18} />, 'Assessments Taken', h.studentResults.length, 'var(--primary-blue)')}
                {statCard(<TrendingUp size={18} />, 'Avg Score',
                  h.studentResults.length > 0
                    ? `${Math.round(h.studentResults.reduce((s, r) => s + r.percentage, 0) / h.studentResults.length)}%`
                    : 'N/A', '#10b981')}
                {statCard(<Award size={18} />, 'Best Grade',
                  h.studentResults.length > 0
                    ? h.studentResults.sort((a, b) => b.percentage - a.percentage)[0]?.grade || 'N/A'
                    : 'N/A', '#f59e0b')}
              </div>

              {h.studentResults.length > 0 ? (
                <table className="score-table" style={{ width: '100%' }}>
                  <thead>
                    <tr>
                      <th>Assessment</th>
                      <th>Score</th>
                      <th>Max</th>
                      <th>%</th>
                      <th>Grade</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {h.studentResults.map((r, i) => (
                      <tr key={i}>
                        <td>{r.assessmentTitle || r.assessmentId}</td>
                        <td>{r.totalScore}</td>
                        <td>{r.maxScore}</td>
                        <td>{r.percentage}%</td>
                        <td><span className="cyber-badge" style={{
                          color: r.grade === 'A' ? '#10b981' : r.grade === 'B' ? '#06b6d4' : r.grade === 'C' ? '#f59e0b' : '#ef4444',
                          borderColor: r.grade === 'A' ? '#10b981' : r.grade === 'B' ? '#06b6d4' : r.grade === 'C' ? '#f59e0b' : '#ef4444',
                          background: 'transparent'
                        }}>{r.grade}</span></td>
                        <td><span className="cyber-badge" style={{
                          color: r.status === 'pass' ? '#10b981' : '#ef4444',
                          borderColor: r.status === 'pass' ? '#10b981' : '#ef4444',
                          background: 'transparent'
                        }}>{r.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p style={{ color: 'var(--text-muted)' }}>No assessment results for this student.</p>
              )}
            </>
          )}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass-panel" style={{ padding: '20px' }}>
            <div style={{ marginBottom: '16px', display: 'flex', gap: '16px', alignItems: 'center' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Department:</span>
              <select className="cyber-select" value={h.reportDept}
                onChange={e => h.setReportDept(e.target.value)}>
                {departments.map((d, i) => (
                  <option key={i} value={d.departmentName}>{d.departmentName}</option>
                ))}
              </select>
            </div>

            {h.reportsLoading ? (
              <p style={{ color: 'var(--text-muted)' }}>Loading reports...</p>
            ) : h.deptResults.length > 0 ? (
              <>
                <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '24px' }}>
                  {statCard(<FileText size={18} />, 'Total Results', h.deptResults.length, 'var(--primary-blue)')}
                  {statCard(<TrendingUp size={18} />, 'Dept Avg',
                    `${Math.round(h.deptResults.reduce((s, r) => s + r.percentage, 0) / h.deptResults.length)}%`, '#10b981')}
                  {statCard(<Award size={18} />, 'Pass Rate',
                    `${Math.round((h.deptResults.filter(r => r.status === 'pass').length / h.deptResults.length) * 100)}%`, '#f59e0b')}
                </div>

                <table className="score-table" style={{ width: '100%' }}>
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Department</th>
                      <th>Assessment</th>
                      <th>Score</th>
                      <th>%</th>
                      <th>Grade</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {h.deptResults.map((r, i) => (
                      <tr key={i}>
                        <td style={{ fontWeight: '500' }}>{r.studentName}</td>
                        <td>{r.department}</td>
                        <td>{r.assessmentTitle || r.assessmentId}</td>
                        <td>{r.totalScore}/{r.maxScore}</td>
                        <td>{r.percentage}%</td>
                        <td><span className="cyber-badge" style={{
                          color: r.grade === 'A' ? '#10b981' : r.grade === 'B' ? '#06b6d4' : r.grade === 'C' ? '#f59e0b' : '#ef4444',
                          borderColor: r.grade === 'A' ? '#10b981' : r.grade === 'B' ? '#06b6d4' : r.grade === 'C' ? '#f59e0b' : '#ef4444',
                          background: 'transparent'
                        }}>{r.grade}</span></td>
                        <td><span className="cyber-badge" style={{
                          color: r.status === 'pass' ? '#10b981' : '#ef4444',
                          borderColor: r.status === 'pass' ? '#10b981' : '#ef4444',
                          background: 'transparent'
                        }}>{r.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            ) : (
              <p style={{ color: 'var(--text-muted)' }}>No results found for this department.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
});

StaffReports.displayName = 'StaffReports';

export default StaffReports;