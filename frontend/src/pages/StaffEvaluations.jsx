import React, { useState, useMemo } from 'react';
import { Search, Eye, X } from 'lucide-react';
import { styles } from './StaffPortalStyle';

const StaffEvaluations = ({ submissions }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSub, setSelectedSub] = useState(null);
  const [filterType, setFilterType] = useState('All');

  const filtered = useMemo(() => {
    if (!Array.isArray(submissions)) return [];
    return submissions.filter(s => {
      const matchSearch = s.studentName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.studentId?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchType = filterType === 'All' || s.type === filterType;
      return matchSearch && matchType;
    });
  }, [submissions, searchTerm, filterType]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="glass-panel" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '200px', position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input type="text" className="cyber-input" placeholder="Search by student name or ID..."
              value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '36px' }} />
          </div>
          <div>
            <select className="cyber-select" value={filterType}
              onChange={e => setFilterType(e.target.value)} style={{ width: '120px' }}>
              <option value="All">All Types</option>
              <option value="Quiz">Quiz</option>
              <option value="Coding">Coding</option>
            </select>
          </div>
        </div>
      </div>

      <div className="glass-panel" style={styles.panel}>
        <h2 style={styles.pageTitle}>Submitted Assessments</h2>
        <p style={{ ...styles.muted, marginBottom: '20px' }}>Review student submissions and provide evaluations.</p>

        {selectedSub && (
          <div style={{
            marginBottom: '20px', padding: '16px', background: 'rgba(0,0,0,0.3)',
            borderRadius: '8px', border: '1px solid var(--border-color)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <h3 style={{ color: '#fff', fontSize: '15px', margin: 0 }}>Submission Detail</h3>
              <button onClick={() => setSelectedSub(null)}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <X size={16} />
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '13px', marginBottom: '12px' }}>
              <div><span style={{ color: 'var(--text-muted)' }}>Student: </span><span style={{ color: '#fff' }}>{selectedSub.studentName} ({selectedSub.studentId})</span></div>
              <div><span style={{ color: 'var(--text-muted)' }}>Type: </span><span className="cyber-badge" style={{
                borderColor: selectedSub.type === 'Quiz' ? 'var(--primary-blue)' : 'var(--secondary-cyan)',
                color: selectedSub.type === 'Quiz' ? 'var(--primary-blue)' : 'var(--secondary-cyan)',
                background: 'transparent', fontSize: '10px'
              }}>{selectedSub.type}</span></div>
              <div><span style={{ color: 'var(--text-muted)' }}>Assessment: </span><span style={{ color: '#fff' }}>{selectedSub.title}</span></div>
              <div><span style={{ color: 'var(--text-muted)' }}>Score: </span><span style={{ color: '#10b981' }}>{selectedSub.score}</span></div>
              <div><span style={{ color: 'var(--text-muted)' }}>Department: </span><span style={{ color: '#fff' }}>{selectedSub.department}</span></div>
              <div><span style={{ color: 'var(--text-muted)' }}>Submitted: </span><span style={{ color: '#fff' }}>{new Date(selectedSub.submittedAt).toLocaleString()}</span></div>
            </div>
            {selectedSub.type === 'Coding' && selectedSub.code && (
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>Code ({selectedSub.language}):</span>
                <pre style={{
                  background: '#010409', borderRadius: '6px', padding: '12px', marginTop: '6px',
                  fontSize: '12px', fontFamily: 'var(--font-code)', color: '#e6edf3',
                  maxHeight: '300px', overflow: 'auto', whiteSpace: 'pre-wrap'
                }}>{selectedSub.code}</pre>
              </div>
            )}
          </div>
        )}

        <div style={{ overflowX: 'auto' }}>
          <table className="leaderboard-table">
            <thead>
              <tr>
                <th>Time</th>
                <th>Student</th>
                <th>Department</th>
                <th>Task</th>
                <th>Type</th>
                <th>Score</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((sub, idx) => (
                <tr key={idx} onClick={() => setSelectedSub(sub)}
                  style={{ cursor: 'pointer', background: selectedSub?.id === sub.id ? 'rgba(0,191,255,0.05)' : 'transparent' }}>
                  <td style={styles.code}>
                    {new Date(sub.submittedAt).toLocaleString([], { hour: '2-digit', minute: '2-digit' })}
                  </td>
                  <td style={styles.name}>{sub.studentName}<span style={{ color: 'var(--text-muted)', fontSize: '11px', display: 'block' }}>{sub.studentId}</span></td>
                  <td style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{sub.department}</td>
                  <td style={styles.name}>{sub.title}</td>
                  <td>
                    <span className="cyber-badge" style={{
                      borderColor: sub.type === 'Quiz' ? 'var(--primary-blue)' : 'var(--secondary-cyan)',
                      color: sub.type === 'Quiz' ? 'var(--primary-blue)' : 'var(--secondary-cyan)',
                      background: 'transparent', fontSize: '10px'
                    }}>{sub.type}</span>
                  </td>
                  <td style={{ fontWeight: 'bold', color: 'var(--primary-blue)' }}>{sub.score}{sub.type === 'Coding' ? '%' : ''}</td>
                  <td style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    {sub.details}
                    <Eye size={12} style={{ marginLeft: '8px', color: 'var(--primary-blue)' }} />
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="7" style={styles.emptyRow}>No submissions match your criteria.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StaffEvaluations;