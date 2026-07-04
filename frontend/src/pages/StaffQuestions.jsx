import React, { memo } from 'react';
import { HelpCircle, Code2, BookOpen, Plus, Trash2 } from 'lucide-react';
import useStaffQuestions from './useStaffQuestions';

const StaffQuestions = memo(({ assessments, filteredModules, isOnline }) => {
  const h = useStaffQuestions({ assessments, filteredModules, isOnline });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="glass-panel" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className={`bulk-mode-btn ${h.activeSubTab === 'bank' ? 'active' : ''}`}
            onClick={() => h.setActiveSubTab('bank')}><Plus size={14} /> Question Bank</button>
          <button className={`bulk-mode-btn ${h.activeSubTab === 'keys' ? 'active' : ''}`}
            onClick={() => h.setActiveSubTab('keys')}><BookOpen size={14} /> Answer Keys</button>
        </div>
      </div>

      {h.activeSubTab === 'bank' ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div className="glass-panel" style={{ padding: '20px' }}>
            <h3 style={s.sectionTitle}><HelpCircle size={15} /> Add MCQ Question</h3>
            <form onSubmit={h.handleAddQuiz} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label className="cyber-label">Assessment</label>
                <select className="cyber-select" value={h.selectedAssessmentId}
                  onChange={e => h.setSelectedAssessmentId(e.target.value)}>
                  {assessments.map((a, i) => (
                    <option key={i} value={a.assessmentId}>{a.title} ({a.assessmentId})</option>
                  ))}
                  {assessments.length === 0 && <option value="ASM001">Java Quiz (ASM001)</option>}
                </select>
              </div>
              <div>
                <label className="cyber-label">Module</label>
                <select className="cyber-select" value={h.quizModule}
                  onChange={e => h.setQuizModule(e.target.value)}>
                  {filteredModules.map((m, i) => (
                    <option key={i} value={m.moduleName || m.moduleId}>{m.moduleName || m.moduleId}</option>
                  ))}
                  <option value="Other">Other (manual)</option>
                </select>
                {h.quizModule === 'Other' && (
                  <input type="text" className="cyber-input" placeholder="Custom module name"
                    value={h.customQuizModule} onChange={e => h.setCustomQuizModule(e.target.value)}
                    style={{ marginTop: '8px' }} />
                )}
              </div>
              <div>
                <label className="cyber-label">Question</label>
                <input type="text" className="cyber-input" placeholder="e.g. What does JVM stand for?"
                  value={h.quizQ} onChange={e => h.setQuizQ(e.target.value)} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div><label className="cyber-label">Option A</label><input type="text" className="cyber-input" value={h.quizOptA} onChange={e => h.setQuizOptA(e.target.value)} /></div>
                <div><label className="cyber-label">Option B</label><input type="text" className="cyber-input" value={h.quizOptB} onChange={e => h.setQuizOptB(e.target.value)} /></div>
                <div><label className="cyber-label">Option C</label><input type="text" className="cyber-input" value={h.quizOptC} onChange={e => h.setQuizOptC(e.target.value)} /></div>
                <div><label className="cyber-label">Option D</label><input type="text" className="cyber-input" value={h.quizOptD} onChange={e => h.setQuizOptD(e.target.value)} /></div>
              </div>
              <div>
                <label className="cyber-label">Correct Answer (exact text)</label>
                <input type="text" className="cyber-input" placeholder="e.g. Java Virtual Machine"
                  value={h.quizAns} onChange={e => h.setQuizAns(e.target.value)} />
              </div>
              <button type="submit" className="btn-neon" style={{ width: 'fit-content' }}><Plus size={14} /> Add MCQ</button>
            </form>
          </div>

          <div className="glass-panel" style={{ padding: '20px' }}>
            <h3 style={s.sectionTitle}><Code2 size={15} /> Add Coding Challenge</h3>
            <form onSubmit={h.handleAddCoding} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label className="cyber-label">Title</label>
                  <input type="text" className="cyber-input" placeholder="e.g. Fibonacci"
                    value={h.codeTitle} onChange={e => h.setCodeTitle(e.target.value)} />
                </div>
                <div>
                  <label className="cyber-label">Difficulty</label>
                  <select className="cyber-select" value={h.codeDiff}
                    onChange={e => h.setCodeDiff(e.target.value)}>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label className="cyber-label">Module</label>
                  <select className="cyber-select" value={h.codeModule}
                    onChange={e => h.setCodeModule(e.target.value)}>
                    {filteredModules.map((m, i) => (
                      <option key={i} value={m.moduleName || m.moduleId}>{m.moduleName || m.moduleId}</option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                  {h.codeModule === 'Other' && (
                    <input type="text" className="cyber-input" placeholder="Custom module"
                      value={h.customModule} onChange={e => h.setCustomModule(e.target.value)}
                      style={{ marginTop: '8px' }} />
                  )}
                </div>
                <div>
                  <label className="cyber-label">Language</label>
                  <select className="cyber-select" value={h.codeLang}
                    onChange={e => h.setCodeLang(e.target.value)}>
                    <option value="JavaScript">JavaScript</option>
                    <option value="Python">Python</option>
                    <option value="Java">Java</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="cyber-label">Description</label>
                <textarea className="cyber-input" rows={3} placeholder="Problem description, constraints, examples..."
                  value={h.codeDesc} onChange={e => h.setCodeDesc(e.target.value)} style={{ resize: 'vertical' }} />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <label className="cyber-label" style={{ margin: 0 }}>Test Cases</label>
                  <button type="button" className="btn-cyber-outline" style={{ padding: '4px 10px', fontSize: '11px' }}
                    onClick={() => h.setTestCases([...h.testCases, { input: '', output: '' }])}>
                    + Add
                  </button>
                </div>
                {h.testCases.map((tc, i) => (
                  <div key={i} style={s.tcRow}>
                    <input type="text" className="cyber-input" placeholder={`Input ${i + 1}`}
                      value={tc.input} onChange={e => {
                        const next = [...h.testCases]; next[i].input = e.target.value; h.setTestCases(next);
                      }} style={{ flex: 1, fontSize: '12px', padding: '8px' }} />
                    <input type="text" className="cyber-input" placeholder={`Output ${i + 1}`}
                      value={tc.output} onChange={e => {
                        const next = [...h.testCases]; next[i].output = e.target.value; h.setTestCases(next);
                      }} style={{ flex: 1, fontSize: '12px', padding: '8px' }} />
                    {h.testCases.length > 1 && (
                      <button type="button" style={s.removeBtn}
                        onClick={() => h.setTestCases(h.testCases.filter((_, j) => j !== i))}>
                        <Trash2 size={12} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <button type="submit" className="btn-neon" style={{ width: 'fit-content' }}><Code2 size={14} /> Publish Coding</button>
            </form>
          </div>
        </div>
      ) : (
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
      )}
    </div>
  );
});

StaffQuestions.displayName = 'StaffQuestions';

const s = {
  sectionTitle: { fontSize: '15px', fontWeight: '700', marginBottom: '14px', letterSpacing: '0.5px', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' },
  tcRow: { display: 'flex', gap: '8px', marginBottom: '8px', alignItems: 'center' },
  removeBtn: { background: 'rgba(239,68,68,0.1)', border: '1px solid #ef4444', color: '#ef4444', padding: '6px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center' },
  qCard: { padding: '14px', background: 'rgba(15,23,42,0.4)', borderRadius: '8px', border: '1px solid var(--border-color)' },
};

export default StaffQuestions;