import React, { memo } from 'react';
import { HelpCircle, Code2, BookOpen } from 'lucide-react';
import useStaffQuestions from './useStaffQuestions';

const StaffQuestions = memo(({ assessments, filteredModules, isOnline }) => {
  const h = useStaffQuestions({ assessments, filteredModules, isOnline });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="glass-panel" style={{ padding: '20px' }}>
        <h3 style={s.sectionTitle}><BookOpen size={16} /> Question Bank & Answer Keys</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '13px', margin: 0 }}>
          Question Bank configurations (adding/deactivating questions) are fully managed in the Admin Portal. Trainers have read-only access to view active MCQ questions, options, and coding challenge test cases.
        </p>
      </div>

      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <button className={`bulk-mode-btn ${h.activeKeyTab === 'mcq' ? 'active' : ''}`}
            onClick={() => h.setActiveKeyTab('mcq')}><HelpCircle size={14} /> MCQ Questions</button>
          <button className={`bulk-mode-btn ${h.activeKeyTab === 'coding' ? 'active' : ''}`}
            onClick={() => h.setActiveKeyTab('coding')}><Code2 size={14} /> Coding Challenges</button>
        </div>

        {h.keysLoading ? (
          <p style={{ color: 'var(--text-muted)' }}>Loading...</p>
        ) : h.activeKeyTab === 'mcq' ? (
          <div>
            <div style={{ marginBottom: '16px', display: 'flex', gap: '12px', alignItems: 'center' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Assessment:</span>
              <select className="cyber-select" value={h.selectedAssessmentId}
                onChange={e => h.setSelectedAssessmentId(e.target.value)} style={{ width: '220px' }}>
                {assessments.map((a, i) => (
                  <option key={i} value={a.assessmentId}>{a.title} ({a.assessmentId})</option>
                ))}
              </select>
            </div>
            {h.mcqQuestions.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>No MCQ questions found.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {h.mcqQuestions.map((q, idx) => (
                  <div key={idx} style={s.qCard}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <strong style={{ color: '#fff', fontSize: '14px' }}>Q{idx + 1}: {q.question}</strong>
                      <span className="cyber-badge" style={{ fontSize: '10px' }}>{q.module || 'General'}</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      {q.options?.map((opt, oi) => {
                        const isCorrect = opt === q.answer;
                        return (
                          <div key={oi} style={{
                            padding: '8px 10px', borderRadius: '6px', fontSize: '13px',
                            background: isCorrect ? 'rgba(16,185,129,0.1)' : 'rgba(255,255,255,0.02)',
                            border: isCorrect ? '1px solid #10b981' : '1px solid var(--border-color)',
                            color: isCorrect ? '#10b981' : 'var(--text-muted)',
                            fontWeight: isCorrect ? 'bold' : 'normal',
                          }}>
                            {String.fromCharCode(65 + oi)}. {opt}{isCorrect && ' ✓'}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            {h.codingQuestions.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>No coding challenges found.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {h.codingQuestions.map((q, idx) => (
                  <div key={idx} style={s.qCard}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <strong style={{ color: '#fff', fontSize: '15px' }}>{q.title}</strong>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <span className="cyber-badge" style={{
                          borderColor: q.difficulty === 'Easy' ? '#10b981' : q.difficulty === 'Medium' ? '#f59e0b' : '#ef4444',
                          color: q.difficulty === 'Easy' ? '#10b981' : q.difficulty === 'Medium' ? '#f59e0b' : '#ef4444',
                          background: 'transparent', fontSize: '10px'
                        }}>{q.difficulty}</span>
                        <span className="cyber-badge" style={{ fontSize: '10px' }}>{q.module || 'General'}</span>
                      </div>
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5' }}>{q.description}</p>
                    {q.testCases?.length > 0 && (
                      <div style={{ marginTop: '10px', fontSize: '11px', fontFamily: 'var(--font-code)', color: 'var(--text-muted)', background: '#010409', padding: '8px', borderRadius: '4px' }}>
                        <div>Input: {q.testCases[0].input || 'N/A'}</div>
                        <div>Output: {q.testCases[0].output || 'N/A'}</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
});

StaffQuestions.displayName = 'StaffQuestions';

const s = {
  sectionTitle: { fontSize: '15px', fontWeight: '700', marginBottom: '14px', letterSpacing: '0.5px', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' },
  qCard: { padding: '14px', background: 'rgba(15,23,42,0.4)', borderRadius: '8px', border: '1px solid var(--border-color)' },
};

export default StaffQuestions;