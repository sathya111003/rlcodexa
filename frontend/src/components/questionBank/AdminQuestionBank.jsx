import React, { memo } from 'react';
import { Plus, X, Edit3, Trash2, Loader2 } from 'lucide-react';
import useAdminQuestionBank from './useAdminQuestionBank';
import S from './AdminQuestionBankStyle';

const AdminQuestionBank = memo(() => {
  const h = useAdminQuestionBank();

  const commonFields = (form, setForm) => (
    <>
      <div style={S.field}>
        <label className="cyber-label">Source (Assessment ID)</label>
        <input className="cyber-input" placeholder="e.g. APT-ns-basics-mod1"
          value={form.assessmentId}
          onChange={e => setForm(f => ({ ...f, assessmentId: e.target.value }))} />
      </div>
      <div style={S.field}>
        <label className="cyber-label">Module</label>
        <input className="cyber-input" placeholder="Module title"
          value={form.module}
          onChange={e => setForm(f => ({ ...f, module: e.target.value }))} />
      </div>
      <div style={S.field}>
        <label className="cyber-label">Module ID</label>
        <input className="cyber-input" placeholder="e.g. ns-basics-mod1"
          value={form.moduleId}
          onChange={e => setForm(f => ({ ...f, moduleId: e.target.value }))} />
      </div>
      <div style={S.field}>
        <label className="cyber-label">Marks</label>
        <input className="cyber-input" type="number" min="1"
          value={form.marks}
          onChange={e => setForm(f => ({ ...f, marks: e.target.value }))} />
      </div>
    </>
  );

  return (
    <div>
      <div style={S.tabs}>
        {['quiz', 'coding'].map(t => (
          <button key={t} style={S.tab(h.type === t)}
            onClick={() => { h.setType(t); h.resetForm(); }}>
            {t === 'quiz' ? 'Quiz (MCQ)' : 'Coding'}
          </button>
        ))}
      </div>

      <div style={S.filterRow}>
        <label className="cyber-label" style={{ marginBottom: 0, whiteSpace: 'nowrap' }}>Source:</label>
        <select className="cyber-select" style={{ width: '300px' }}
          value={h.source}
          onChange={e => h.setSource(e.target.value)}>
          <option value="">-- All Sources --</option>
          {h.sources.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>{h.questions.length} questions</span>
        <button style={S.addBtn} onClick={h.startAdd}><Plus size={13} /> Add Question</button>
      </div>

      {h.showForm && (
        <div style={S.formCard}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <strong style={{ color: 'var(--primary-blue)' }}>
              {h.editing ? `Edit ${h.type === 'quiz' ? 'Quiz' : 'Coding'} Question` : `Add ${h.type === 'quiz' ? 'Quiz' : 'Coding'} Question`}
            </strong>
            <button style={S.cancelBtn} onClick={h.resetForm}><X size={13} /> Close</button>
          </div>
          <form onSubmit={h.handleSubmit}>
            <div style={S.formGrid}>
              {h.type === 'quiz' ? (
                <>
                  <div style={S.field}>
                    <label className="cyber-label">Question</label>
                    <textarea className="cyber-input" style={S.textarea}
                      value={h.quizForm.question}
                      onChange={e => h.setQuizForm(f => ({ ...f, question: e.target.value }))} />
                  </div>
                  <div style={S.field}>
                    <label className="cyber-label">Options (one per line)</label>
                    <textarea className="cyber-input" style={S.textarea}
                      value={h.quizForm.options}
                      onChange={e => h.setQuizForm(f => ({ ...f, options: e.target.value }))} />
                  </div>
                  <div style={S.field}>
                    <label className="cyber-label">Correct Answer (text)</label>
                    <input className="cyber-input"
                      value={h.quizForm.answer}
                      onChange={e => h.setQuizForm(f => ({ ...f, answer: e.target.value }))} />
                  </div>
                  <div style={S.field}>
                    <label className="cyber-label">Question No</label>
                    <input className="cyber-input" type="number" min="1"
                      value={h.quizForm.questionNo}
                      onChange={e => h.setQuizForm(f => ({ ...f, questionNo: e.target.value }))} />
                  </div>
                  {commonFields(h.quizForm, h.setQuizForm)}
                </>
              ) : (
                <>
                  <div style={S.field}>
                    <label className="cyber-label">Title</label>
                    <input className="cyber-input"
                      value={h.codingForm.title}
                      onChange={e => h.setCodingForm(f => ({ ...f, title: e.target.value }))} />
                  </div>
                  <div style={S.field}>
                    <label className="cyber-label">Description</label>
                    <textarea className="cyber-input" style={S.textarea}
                      value={h.codingForm.description}
                      onChange={e => h.setCodingForm(f => ({ ...f, description: e.target.value }))} />
                  </div>
                  <div style={S.field}>
                    <label className="cyber-label">Difficulty</label>
                    <select className="cyber-select"
                      value={h.codingForm.difficulty}
                      onChange={e => h.setCodingForm(f => ({ ...f, difficulty: e.target.value }))}>
                      <option>Easy</option><option>Medium</option><option>Hard</option>
                    </select>
                  </div>
                  <div style={S.field}>
                    <label className="cyber-label">Language (comma separated)</label>
                    <input className="cyber-input" placeholder="python, javascript, java"
                      value={h.codingForm.language}
                      onChange={e => h.setCodingForm(f => ({ ...f, language: e.target.value }))} />
                  </div>
                  <div style={S.field}>
                    <label className="cyber-label">Test Cases (input =&gt; output per line, or JSON)</label>
                    <textarea className="cyber-input" style={{ ...S.textarea, minHeight: '110px' }}
                      value={h.codingForm.testCases}
                      onChange={e => h.setCodingForm(f => ({ ...f, testCases: e.target.value }))} />
                  </div>
                  {commonFields(h.codingForm, h.setCodingForm)}
                </>
              )}
            </div>
            <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
              <button type="submit" disabled={h.submitting} style={S.submitBtn(h.submitting)}>
                {h.submitting && <Loader2 size={14} />} {h.editing ? 'Update Question' : 'Add Question'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={S.tableWrapper}>
        {h.loading ? (
          <div style={S.empty}>Loading questions...</div>
        ) : h.questions.length === 0 ? (
          <div style={S.empty}>No questions found. Run <strong>node seedQuestions.js</strong> in backend to import the full question bank.</div>
        ) : (
          <table className="leaderboard-table">
            <thead>
              <tr>
                {h.type === 'quiz'
                  ? <><th>ID</th><th>Source</th><th>Question</th><th>Options</th><th>Answer</th><th>Module</th><th style={{ width: '90px' }}>Actions</th></>
                  : <><th>ID</th><th>Source</th><th>Title</th><th>Difficulty</th><th>Lang</th><th>Tests</th><th>Module</th><th style={{ width: '90px' }}>Actions</th></>}
              </tr>
            </thead>
            <tbody>
              {h.questions.map(q => h.type === 'quiz' ? (
                <tr key={q.id}>
                  <td style={{ fontFamily: 'var(--font-code)' }}>{q.id}</td>
                  <td style={{ fontFamily: 'var(--font-code)', fontSize: '11px' }}>{q.assessmentId}</td>
                  <td style={S.cellQ} title={q.question}>{q.question}</td>
                  <td style={S.cellOptions}>{q.options.length} opts</td>
                  <td style={{ color: '#10b981', fontSize: '12px' }}>{q.answer}</td>
                  <td style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{q.module}</td>
                  <td>
                    <div style={S.rowActions}>
                      <button style={S.editBtn} onClick={() => h.startEdit(q)}><Edit3 size={12} /></button>
                      <button style={S.delBtn} onClick={() => h.handleDelete(q)}><Trash2 size={12} /></button>
                    </div>
                  </td>
                </tr>
              ) : (
                <tr key={q.codingQuestionId}>
                  <td style={{ fontFamily: 'var(--font-code)', fontSize: '11px' }}>{q.codingQuestionId}</td>
                  <td style={{ fontFamily: 'var(--font-code)', fontSize: '11px' }}>{q.assessmentId}</td>
                  <td style={S.cellQ} title={q.title}>{q.title}</td>
                  <td><span style={S.badge(q.difficulty)}>{q.difficulty}</span></td>
                  <td style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{(q.language || []).join(', ')}</td>
                  <td style={{ fontSize: '12px' }}>{(q.testCases || []).length}</td>
                  <td style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{q.module}</td>
                  <td>
                    <div style={S.rowActions}>
                      <button style={S.editBtn} onClick={() => h.startEdit(q)}><Edit3 size={12} /></button>
                      <button style={S.delBtn} onClick={() => h.handleDelete(q)}><Trash2 size={12} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
});

export default AdminQuestionBank;
