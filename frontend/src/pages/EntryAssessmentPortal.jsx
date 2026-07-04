/* eslint-disable react-hooks/static-components */
import { useContext, useState, useEffect } from 'react';
import { AssessmentContext, API_BASE_URL } from '../context/AssessmentContext';
import {
  ClipboardCheck, Plus, Edit2, Trash2, ToggleLeft, ToggleRight,
  Save, X, Users, BarChart2,
  AlertTriangle, CheckCircle2, BookOpen, Settings
} from 'lucide-react';

// ── Shared style helpers ──────────────────────────────────────
const input = {
  width: '100%', padding: '10px 14px', background: 'rgba(15,23,42,0.8)',
  border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px',
  color: '#fff', fontSize: '14px', fontFamily: 'var(--font-cyber)',
  outline: 'none', boxSizing: 'border-box'
};
const label = { fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px', display: 'block' };
const tabBtn = (active) => ({
  padding: '10px 18px', borderRadius: '8px 8px 0 0', cursor: 'pointer',
  fontFamily: 'var(--font-cyber)', fontWeight: '600', fontSize: '13px',
  border: '1px solid', borderBottom: active ? '1px solid rgba(2,8,23,1)' : '1px solid rgba(255,255,255,0.08)',
  borderColor: active ? 'rgba(0,191,255,0.3)' : 'rgba(255,255,255,0.08)',
  background: active ? 'rgba(0,191,255,0.08)' : 'transparent',
  color: active ? 'var(--primary-blue)' : 'var(--text-muted)',
  transition: 'all 0.2s'
});
const badge = (type) => {
  const map = {
    active:   { bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.3)', color: '#10b981', text: 'ACTIVE' },
    inactive: { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)', color: '#f59e0b', text: 'INACTIVE' },
    pass:     { bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.3)', color: '#10b981', text: 'PASS' },
    fail:     { bg: 'rgba(239,68,68,0.1)',  border: 'rgba(239,68,68,0.3)',  color: '#ef4444', text: 'FAIL' }
  };
  const s = map[type] || map.inactive;
  return (
    <span style={{ padding: '2px 10px', borderRadius: '100px', fontSize: '10px', fontWeight: '700',
      background: s.bg, border: `1px solid ${s.border}`, color: s.color }}>
      {s.text}
    </span>
  );
};

// ═════════════════════════════════════════════════════════════
// EntryAssessmentPortal — Staff Management Page
// ═════════════════════════════════════════════════════════════
const EntryAssessmentPortal = () => {
  const { currentUser } = useContext(AssessmentContext);
  const [activeTab, setActiveTab] = useState('settings');

  // ── Assessment Settings State ─────────────────────────────
  const [assessments, setAssessments]         = useState([]);
  const [loadingAssessments, setLoadingAssessments] = useState(false);
  const [selectedEA, setSelectedEA]           = useState(null);
  const [showCreateForm, setShowCreateForm]   = useState(false);
  const [editMode, setEditMode]               = useState(false);
  const [msg, setMsg]                         = useState({ text: '', type: '' });

  const [form, setForm] = useState({
    title: '', duration: 60, totalMarks: 100, passingMarks: 40,
    maxAttempts: 1, instructions: '', showResults: true
  });

  // ── Question Management State ─────────────────────────────
  const [questions, setQuestions]       = useState([]);
  const [loadingQ, setLoadingQ]         = useState(false);
  const [showQForm, setShowQForm]       = useState(false);
  const [editingQ, setEditingQ]         = useState(null);
  const [qForm, setQForm] = useState({
    questionType: 'mcq', question: '', codeSnippet: '', language: '',
    optionA: '', optionB: '', optionC: '', optionD: '',
    correctAnswer: 'A', marks: 1, negativeMark: 0, difficulty: 'Medium', explanation: ''
  });

  // ── Results State ─────────────────────────────────────────
  const [results, setResults]     = useState([]);
  const [loadingR, setLoadingR]   = useState(false);

  // ── Initial Load (useEffects after function declarations) ───────
  // see below after fetchAssessments / fetchQuestions / fetchResults are defined

  const showMsg = (text, type = 'success') => {
    setMsg({ text, type });
    setTimeout(() => setMsg({ text: '', type: '' }), 4000);
  };

  // ── API helpers ───────────────────────────────────────────
  const fetchAssessments = async () => {
    setLoadingAssessments(true);
    try {
      const res  = await fetch(`${API_BASE_URL}/entry-assessment/assessments`);
      const data = await res.json();
      if (data.success) {
        setAssessments(data.assessments);
        if (!selectedEA && data.assessments.length > 0) setSelectedEA(data.assessments[0]);
      }
    } catch { showMsg('Failed to load assessments.', 'error'); }
    finally { setLoadingAssessments(false); }
  };

  const fetchQuestions = async (id) => {
    setLoadingQ(true);
    try {
      const res  = await fetch(`${API_BASE_URL}/entry-assessment/assessments/${id}/questions`);
      const data = await res.json();
      if (data.success) setQuestions(data.questions);
    } catch { showMsg('Failed to load questions.', 'error'); }
    finally { setLoadingQ(false); }
  };

  const fetchResults = async () => {
    setLoadingR(true);
    try {
      const res  = await fetch(`${API_BASE_URL}/entry-assessment/results`);
      const data = await res.json();
      if (data.success) setResults(data.results);
    } catch { showMsg('Failed to load results.', 'error'); }
    finally { setLoadingR(false); }
  };

  // ── Initial Load effects (placed after fetch function declarations) ──
  // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/set-state-in-effect
  useEffect(() => { fetchAssessments(); }, []);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (activeTab === 'questions' && selectedEA) fetchQuestions(selectedEA.entryAssessmentId);
    if (activeTab === 'results') fetchResults();
  }, [activeTab, selectedEA]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Assessment CRUD ─────────────────────────────────────────────
  const handleCreateAssessment = async () => {
    try {
      const res  = await fetch(`${API_BASE_URL}/entry-assessment/assessments`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, createdBy: currentUser?.userId || 'staff' })
      });
      const data = await res.json();
      if (data.success) {
        showMsg('Assessment created successfully.');
        setShowCreateForm(false);
        setForm({ title: '', duration: 60, totalMarks: 100, passingMarks: 40, maxAttempts: 1, instructions: '', showResults: true });
        await fetchAssessments();
      } else { showMsg(data.message || 'Error creating assessment.', 'error'); }
    } catch { showMsg('Network error.', 'error'); }
  };

  const handleUpdateAssessment = async () => {
    if (!selectedEA) return;
    try {
      const res  = await fetch(`${API_BASE_URL}/entry-assessment/assessments/${selectedEA.entryAssessmentId}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (data.success) {
        showMsg('Assessment updated.');
        setEditMode(false);
        await fetchAssessments();
      } else { showMsg(data.message || 'Update failed.', 'error'); }
    } catch { showMsg('Network error.', 'error'); }
  };

  const handleDeleteAssessment = async (id) => {
    if (!window.confirm('Delete this entry assessment and all its questions?')) return;
    try {
      const res  = await fetch(`${API_BASE_URL}/entry-assessment/assessments/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showMsg('Assessment deleted.');
        setSelectedEA(null);
        await fetchAssessments();
      } else { showMsg(data.message, 'error'); }
    } catch { showMsg('Network error.', 'error'); }
  };

  const handleToggleActive = async (id) => {
    try {
      const res  = await fetch(`${API_BASE_URL}/entry-assessment/assessments/${id}/toggle`, { method: 'PATCH' });
      const data = await res.json();
      if (data.success) {
        showMsg(`Assessment ${data.isActive ? 'activated' : 'deactivated'}.`);
        await fetchAssessments();
      } else { showMsg(data.message, 'error'); }
    } catch { showMsg('Network error.', 'error'); }
  };

  const startEdit = (ea) => {
    setSelectedEA(ea);
    setForm({
      title: ea.title, duration: ea.duration, totalMarks: ea.totalMarks,
      passingMarks: ea.passingMarks, maxAttempts: ea.maxAttempts,
      instructions: ea.instructions, showResults: ea.showResults
    });
    setEditMode(true);
  };

  // ── Question CRUD ─────────────────────────────────────────
  const resetQForm = () => setQForm({
    questionType: 'mcq', question: '', codeSnippet: '', language: '',
    optionA: '', optionB: '', optionC: '', optionD: '',
    correctAnswer: 'A', marks: 1, negativeMark: 0, difficulty: 'Medium', explanation: ''
  });

  const handleAddQuestion = async () => {
    if (!selectedEA) return showMsg('Select an assessment first.', 'error');
    try {
      const res  = await fetch(`${API_BASE_URL}/entry-assessment/assessments/${selectedEA.entryAssessmentId}/questions`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(qForm)
      });
      const data = await res.json();
      if (data.success) {
        showMsg('Question added.'); setShowQForm(false); resetQForm();
        await fetchQuestions(selectedEA.entryAssessmentId);
      } else { showMsg(data.message, 'error'); }
    } catch { showMsg('Network error.', 'error'); }
  };

  const handleUpdateQuestion = async () => {
    if (!selectedEA || !editingQ) return;
    try {
      const res  = await fetch(`${API_BASE_URL}/entry-assessment/assessments/${selectedEA.entryAssessmentId}/questions/${editingQ.id}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(qForm)
      });
      const data = await res.json();
      if (data.success) {
        showMsg('Question updated.'); setEditingQ(null); setShowQForm(false); resetQForm();
        await fetchQuestions(selectedEA.entryAssessmentId);
      } else { showMsg(data.message, 'error'); }
    } catch { showMsg('Network error.', 'error'); }
  };

  const handleDeleteQuestion = async (qid) => {
    if (!selectedEA) return;
    if (!window.confirm('Delete this question?')) return;
    try {
      const res  = await fetch(`${API_BASE_URL}/entry-assessment/assessments/${selectedEA.entryAssessmentId}/questions/${qid}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) { showMsg('Question deleted.'); await fetchQuestions(selectedEA.entryAssessmentId); }
      else { showMsg(data.message, 'error'); }
    } catch { showMsg('Network error.', 'error'); }
  };

  const handleToggleQuestion = async (qid) => {
    if (!selectedEA) return;
    try {
      const res  = await fetch(`${API_BASE_URL}/entry-assessment/assessments/${selectedEA.entryAssessmentId}/questions/${qid}/toggle`, { method: 'PATCH' });
      const data = await res.json();
      if (data.success) { showMsg(`Question ${data.isEnabled ? 'enabled' : 'disabled'}.`); await fetchQuestions(selectedEA.entryAssessmentId); }
    } catch { showMsg('Network error.', 'error'); }
  };

  const startEditQuestion = (q) => {
    setEditingQ(q);
    setQForm({
      questionType: q.questionType || 'mcq',
      question: q.question,
      codeSnippet: q.codeSnippet || '',
      language: q.language || '',
      optionA: q.optionA,
      optionB: q.optionB,
      optionC: q.optionC,
      optionD: q.optionD,
      correctAnswer: q.correctAnswer,
      marks: q.marks,
      negativeMark: q.negativeMark,
      difficulty: q.difficulty,
      explanation: q.explanation
    });
    setShowQForm(true);
  };

  // ── Question form component ───────────────────────────────
  const QuestionForm = () => (
    <div className="glass-panel" style={{ padding: '24px', marginBottom: '20px', border: '1px solid rgba(0,191,255,0.2)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--primary-blue)' }}>
          {editingQ ? 'Edit Question' : 'Add New Question'}
        </h3>
        <button onClick={() => { setShowQForm(false); setEditingQ(null); resetQForm(); }} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
          <X size={18} />
        </button>
      </div>
      <div style={{ display: 'grid', gap: '16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div>
            <label style={label}>Question Type</label>
            <select value={qForm.questionType} onChange={e => setQForm(p => ({ ...p, questionType: e.target.value }))} style={{ ...input, cursor: 'pointer' }}>
              <option value="mcq">MCQ</option>
              <option value="analyze">Analyze Output</option>
              <option value="coding">Coding Logic</option>
            </select>
          </div>
          <div>
            <label style={label}>Language / Topic</label>
            <input value={qForm.language} onChange={e => setQForm(p => ({ ...p, language: e.target.value }))}
              style={input} placeholder="e.g. JavaScript, Python, SQL" />
          </div>
        </div>
        <div>
          <label style={label}>Question *</label>
          <textarea value={qForm.question} onChange={e => setQForm(p => ({ ...p, question: e.target.value }))}
            rows={3} style={{ ...input, resize: 'vertical' }} placeholder="Enter the question text..." />
        </div>
        {(qForm.questionType === 'analyze' || qForm.questionType === 'coding') && (
          <div>
            <label style={label}>{qForm.questionType === 'coding' ? 'Coding Prompt / Starter Code' : 'Code To Analyze'}</label>
            <textarea value={qForm.codeSnippet} onChange={e => setQForm(p => ({ ...p, codeSnippet: e.target.value }))}
              rows={6} style={{ ...input, resize: 'vertical', fontFamily: 'var(--font-code)', lineHeight: 1.5 }}
              placeholder={qForm.questionType === 'coding' ? 'Paste the coding task, constraints, or starter code...' : 'Paste the code snippet students must analyze...'} />
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {['A','B','C','D'].map(k => (
            <div key={k}>
              <label style={label}>Option {k} *</label>
              <input value={qForm[`option${k}`]} onChange={e => setQForm(p => ({ ...p, [`option${k}`]: e.target.value }))}
                style={input} placeholder={`Option ${k}`} />
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px' }}>
          <div>
            <label style={label}>Correct Answer *</label>
            <select value={qForm.correctAnswer} onChange={e => setQForm(p => ({ ...p, correctAnswer: e.target.value }))} style={{ ...input, cursor: 'pointer' }}>
              {['A','B','C','D'].map(k => <option key={k} value={k}>{k}</option>)}
            </select>
          </div>
          <div>
            <label style={label}>Marks</label>
            <input type="number" min="0" value={qForm.marks} onChange={e => setQForm(p => ({ ...p, marks: Number(e.target.value) }))} style={input} />
          </div>
          <div>
            <label style={label}>Neg. Mark</label>
            <input type="number" min="0" step="0.25" value={qForm.negativeMark} onChange={e => setQForm(p => ({ ...p, negativeMark: Number(e.target.value) }))} style={input} />
          </div>
          <div>
            <label style={label}>Difficulty</label>
            <select value={qForm.difficulty} onChange={e => setQForm(p => ({ ...p, difficulty: e.target.value }))} style={{ ...input, cursor: 'pointer' }}>
              {['Easy','Medium','Hard'].map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label style={label}>Explanation (optional)</label>
          <textarea value={qForm.explanation} onChange={e => setQForm(p => ({ ...p, explanation: e.target.value }))}
            rows={2} style={{ ...input, resize: 'vertical' }} placeholder="Explain the correct answer (shown to student after submission if showResults is enabled)..." />
        </div>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button className="btn-cyber-outline" onClick={() => { setShowQForm(false); setEditingQ(null); resetQForm(); }} style={{ padding: '9px 18px', fontSize: '13px' }}>
            Cancel
          </button>
          <button className="btn-neon" onClick={editingQ ? handleUpdateQuestion : handleAddQuestion} style={{ padding: '9px 18px', fontSize: '13px' }}>
            <Save size={14} style={{ marginRight: '6px' }} />
            {editingQ ? 'Update Question' : 'Add Question'}
          </button>
        </div>
      </div>
    </div>
  );

  // ── Assessment form ───────────────────────────────────────
  const AssessmentForm = ({ onSave, onCancel, title }) => (
    <div className="glass-panel" style={{ padding: '24px', marginBottom: '20px', border: '1px solid rgba(0,191,255,0.2)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--primary-blue)' }}>{title}</h3>
        <button onClick={onCancel} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={18} /></button>
      </div>
      <div style={{ display: 'grid', gap: '14px' }}>
        <div>
          <label style={label}>Assessment Title *</label>
          <input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} style={input} placeholder="e.g. Computer Science Fundamentals Entry Test" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
          <div>
            <label style={label}>Duration (min)</label>
            <input type="number" min="5" value={form.duration} onChange={e => setForm(p => ({ ...p, duration: Number(e.target.value) }))} style={input} />
          </div>
          <div>
            <label style={label}>Total Marks</label>
            <input type="number" min="1" value={form.totalMarks} onChange={e => setForm(p => ({ ...p, totalMarks: Number(e.target.value) }))} style={input} />
          </div>
          <div>
            <label style={label}>Passing Marks</label>
            <input type="number" min="0" value={form.passingMarks} onChange={e => setForm(p => ({ ...p, passingMarks: Number(e.target.value) }))} style={input} />
          </div>
          <div>
            <label style={label}>Max Attempts</label>
            <input type="number" min="1" max="10" value={form.maxAttempts} onChange={e => setForm(p => ({ ...p, maxAttempts: Number(e.target.value) }))} style={input} />
          </div>
        </div>
        <div>
          <label style={label}>Instructions</label>
          <textarea value={form.instructions} onChange={e => setForm(p => ({ ...p, instructions: e.target.value }))}
            rows={3} style={{ ...input, resize: 'vertical' }} placeholder="Instructions shown to students before starting the assessment..." />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input type="checkbox" id="showResults" checked={form.showResults} onChange={e => setForm(p => ({ ...p, showResults: e.target.checked }))} style={{ width: '16px', height: '16px', accentColor: 'var(--primary-blue)', cursor: 'pointer' }} />
          <label htmlFor="showResults" style={{ ...label, margin: 0, cursor: 'pointer' }}>Show results & answer review to student after submission</label>
        </div>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button className="btn-cyber-outline" onClick={onCancel} style={{ padding: '9px 18px', fontSize: '13px' }}>Cancel</button>
          <button className="btn-neon" onClick={onSave} style={{ padding: '9px 18px', fontSize: '13px' }}>
            <Save size={14} style={{ marginRight: '6px' }} />{editMode ? 'Save Changes' : 'Create Assessment'}
          </button>
        </div>
      </div>
    </div>
  );

  // ── Stats summary ─────────────────────────────────────────
  const passCount = results.filter(r => r.isPassed).length;
  const failCount = results.filter(r => !r.isPassed).length;
  const avgPct    = results.length > 0 ? Math.round(results.reduce((a, r) => a + r.percentage, 0) / results.length) : 0;

  // ══════════════════════════════════════════════════════════
  return (
    <div>
      {/* Page Header */}
      <div className="page-header" style={{ marginBottom: '24px' }}>
        <div>
          <div className="cyber-badge" style={{ marginBottom: '8px' }}>
            <ClipboardCheck size={12} style={{ marginRight: '4px' }} /> STAFF — ENTRY ASSESSMENT MANAGEMENT
          </div>
          <h1 className="page-title">Entry <span>Assessment</span> Portal</h1>
        </div>
        {/* Stats row */}
        <div style={{ display: 'flex', gap: '12px' }}>
          {[
            { label: 'Total Submissions', value: results.length, color: 'var(--primary-blue)' },
            { label: 'Passed', value: passCount, color: '#10b981' },
            { label: 'Failed', value: failCount, color: '#ef4444' },
            { label: 'Avg Score', value: `${avgPct}%`, color: '#f59e0b' }
          ].map(s => (
            <div key={s.label} style={{ padding: '10px 16px', background: 'rgba(15,23,42,0.6)', border: '1px solid var(--border-color)', borderRadius: '8px', textAlign: 'center', minWidth: '80px' }}>
              <div style={{ fontSize: '18px', fontWeight: '800', color: s.color, fontFamily: 'var(--font-code)' }}>{s.value}</div>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Global message */}
      {msg.text && (
        <div style={{ marginBottom: '16px', padding: '12px 16px', borderRadius: '8px',
          background: msg.type === 'error' ? 'rgba(239,68,68,0.1)' : 'rgba(16,185,129,0.1)',
          border: `1px solid ${msg.type === 'error' ? 'rgba(239,68,68,0.3)' : 'rgba(16,185,129,0.3)'}`,
          color: msg.type === 'error' ? '#ef4444' : '#10b981', fontSize: '13px',
          display: 'flex', alignItems: 'center', gap: '8px' }}>
          {msg.type === 'error' ? <AlertTriangle size={14} /> : <CheckCircle2 size={14} />}
          {msg.text}
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '4px', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: '24px' }}>
        {[
          { id: 'settings',  label: 'Assessment Settings', icon: Settings },
          { id: 'questions', label: 'Question Bank',        icon: BookOpen },
          { id: 'results',   label: 'Results',              icon: BarChart2 }
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button key={tab.id} style={tabBtn(activeTab === tab.id)} onClick={() => setActiveTab(tab.id)}>
              <Icon size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ── TAB: Assessment Settings ─────────────────────── */}
      {activeTab === 'settings' && (
        <div>
          {/* Create new form */}
          {showCreateForm ? (
            <AssessmentForm
              title="Create New Entry Assessment"
              onSave={handleCreateAssessment}
              onCancel={() => setShowCreateForm(false)}
            />
          ) : editMode && selectedEA ? (
            <AssessmentForm
              title={`Edit: ${selectedEA.title}`}
              onSave={handleUpdateAssessment}
              onCancel={() => setEditMode(false)}
            />
          ) : (
            <button className="btn-neon" style={{ marginBottom: '20px', padding: '10px 20px', fontSize: '13px' }} onClick={() => setShowCreateForm(true)}>
              <Plus size={16} style={{ marginRight: '6px' }} /> Create New Entry Assessment
            </button>
          )}

          {/* Assessment list */}
          {loadingAssessments ? (
            <div style={{ color: 'var(--text-muted)', padding: '20px', textAlign: 'center' }}>Loading assessments...</div>
          ) : assessments.length === 0 ? (
            <div className="glass-panel" style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>
              <ClipboardCheck size={36} style={{ marginBottom: '12px', opacity: 0.3 }} />
              <p>No entry assessments created yet. Create one above to get started.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {assessments.map(ea => (
                <div key={ea.entryAssessmentId} className="glass-panel" style={{
                  padding: '20px 24px', border: `1px solid ${selectedEA?.entryAssessmentId === ea.entryAssessmentId ? 'rgba(0,191,255,0.3)' : 'var(--border-color)'}`,
                  cursor: 'pointer'
                }} onClick={() => setSelectedEA(ea)}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                        <span style={{ fontWeight: '700', fontSize: '16px', color: '#fff' }}>{ea.title}</span>
                        {badge(ea.isActive ? 'active' : 'inactive')}
                      </div>
                      <div style={{ display: 'flex', gap: '20px', fontSize: '12px', color: 'var(--text-muted)' }}>
                        <span>Duration: <b style={{ color: 'var(--primary-blue)' }}>{ea.duration} min</b></span>
                        <span>Total Marks: <b style={{ color: 'var(--primary-blue)' }}>{ea.totalMarks}</b></span>
                        <span>Passing: <b style={{ color: '#f59e0b' }}>{ea.passingMarks}</b></span>
                        <span>Max Attempts: <b style={{ color: 'var(--primary-blue)' }}>{ea.maxAttempts}</b></span>
                        <span>ID: <b style={{ fontFamily: 'var(--font-code)', color: 'var(--text-muted)' }}>{ea.entryAssessmentId}</b></span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', flexShrink: 0, marginLeft: '16px' }} onClick={e => e.stopPropagation()}>
                      <button
                        title={ea.isActive ? 'Deactivate' : 'Activate'}
                        onClick={() => handleToggleActive(ea.entryAssessmentId)}
                        style={{ padding: '6px 12px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontSize: '12px', fontWeight: '700',
                          background: ea.isActive ? 'rgba(239,68,68,0.1)' : 'rgba(16,185,129,0.1)',
                          color: ea.isActive ? '#ef4444' : '#10b981' }}>
                        {ea.isActive ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
                      </button>
                      <button title="Edit" onClick={() => startEdit(ea)} style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid rgba(0,191,255,0.2)', background: 'rgba(0,191,255,0.05)', color: 'var(--primary-blue)', cursor: 'pointer' }}>
                        <Edit2 size={14} />
                      </button>
                      <button title="Delete" onClick={() => handleDeleteAssessment(ea.entryAssessmentId)} style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid rgba(239,68,68,0.2)', background: 'rgba(239,68,68,0.05)', color: '#ef4444', cursor: 'pointer' }}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  {ea.instructions && (
                    <div style={{ marginTop: '10px', padding: '8px 12px', background: 'rgba(15,23,42,0.5)', borderRadius: '6px', fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                      {ea.instructions}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── TAB: Question Bank ───────────────────────────── */}
      {activeTab === 'questions' && (
        <div>
          {/* Assessment selector */}
          <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <label style={{ ...label, margin: 0 }}>Assessment:</label>
            <select
              value={selectedEA?.entryAssessmentId || ''}
              onChange={e => {
                const ea = assessments.find(a => a.entryAssessmentId === e.target.value);
                setSelectedEA(ea);
                if (ea) fetchQuestions(ea.entryAssessmentId);
              }}
              style={{ ...input, width: 'auto', minWidth: '280px', cursor: 'pointer' }}>
              {assessments.map(ea => <option key={ea.entryAssessmentId} value={ea.entryAssessmentId}>{ea.title}</option>)}
            </select>
            <button className="btn-neon" style={{ padding: '9px 16px', fontSize: '13px' }} onClick={() => { setShowQForm(true); setEditingQ(null); resetQForm(); }}>
              <Plus size={14} style={{ marginRight: '6px' }} /> Add Question
            </button>
          </div>

          {showQForm && <QuestionForm />}

          {/* Questions table */}
          {loadingQ ? (
            <div style={{ color: 'var(--text-muted)', padding: '20px', textAlign: 'center' }}>Loading questions...</div>
          ) : questions.length === 0 ? (
            <div className="glass-panel" style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>
              <BookOpen size={36} style={{ marginBottom: '12px', opacity: 0.3 }} />
              <p>No questions yet. Click "Add Question" to start building the question bank.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {questions.map((q) => (
                <div key={q.id} className="glass-panel" style={{
                  padding: '16px 20px', opacity: q.isEnabled ? 1 : 0.5,
                  border: `1px solid ${q.isEnabled ? 'var(--border-color)' : 'rgba(255,255,255,0.05)'}`
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap' }}>
                        <span style={{ fontFamily: 'var(--font-code)', fontSize: '11px', color: 'var(--primary-blue)', fontWeight: '700' }}>Q{q.questionNo}</span>
                        <span style={{ padding: '1px 8px', borderRadius: '100px', fontSize: '10px', fontWeight: '700',
                          background: q.questionType === 'coding' ? 'rgba(0,191,255,0.1)' : q.questionType === 'analyze' ? 'rgba(168,85,247,0.1)' : 'rgba(148,163,184,0.1)',
                          color: q.questionType === 'coding' ? 'var(--primary-blue)' : q.questionType === 'analyze' ? '#c084fc' : 'var(--text-muted)' }}>
                          {(q.questionType || 'mcq').toUpperCase()}
                        </span>
                        {q.language && <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{q.language}</span>}
                        <span style={{ padding: '1px 8px', borderRadius: '100px', fontSize: '10px', fontWeight: '700',
                          background: q.difficulty === 'Easy' ? 'rgba(16,185,129,0.1)' : q.difficulty === 'Hard' ? 'rgba(239,68,68,0.1)' : 'rgba(245,158,11,0.1)',
                          color: q.difficulty === 'Easy' ? '#10b981' : q.difficulty === 'Hard' ? '#ef4444' : '#f59e0b' }}>
                          {q.difficulty}
                        </span>
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{q.marks} mark{q.marks !== 1 ? 's' : ''}{q.negativeMark > 0 ? ` / -${q.negativeMark}` : ''}</span>
                        {!q.isEnabled && <span style={{ fontSize: '10px', color: '#ef4444', fontWeight: '700' }}>DISABLED</span>}
                      </div>
                      <p style={{ fontSize: '14px', fontWeight: '500', color: '#fff', marginBottom: '10px', lineHeight: '1.5' }}>{q.question}</p>
                      {q.codeSnippet && (
                        <pre style={{
                          margin: '0 0 10px',
                          padding: '10px 12px',
                          borderRadius: '6px',
                          background: 'rgba(2,8,23,0.7)',
                          border: '1px solid rgba(255,255,255,0.06)',
                          color: 'rgba(226,232,240,0.9)',
                          fontSize: '12px',
                          lineHeight: 1.5,
                          whiteSpace: 'pre-wrap',
                          overflowX: 'auto'
                        }}>{q.codeSnippet}</pre>
                      )}
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                        {['A','B','C','D'].map(k => (
                          <div key={k} style={{
                            padding: '6px 10px', borderRadius: '5px', fontSize: '12px',
                            background: q.correctAnswer === k ? 'rgba(16,185,129,0.08)' : 'rgba(15,23,42,0.4)',
                            border: `1px solid ${q.correctAnswer === k ? 'rgba(16,185,129,0.3)' : 'rgba(255,255,255,0.05)'}`,
                            color: q.correctAnswer === k ? '#10b981' : 'var(--text-muted)'
                          }}>
                            <b>{k}.</b> {q[`option${k}`]} {q.correctAnswer === k && '✓'}
                          </div>
                        ))}
                      </div>
                      {q.explanation && (
                        <div style={{ marginTop: '8px', padding: '6px 10px', background: 'rgba(0,191,255,0.04)', borderRadius: '5px', fontSize: '12px', color: 'var(--text-muted)' }}>
                          <b style={{ color: 'var(--primary-blue)' }}>Explanation:</b> {q.explanation}
                        </div>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                      <button title={q.isEnabled ? 'Disable' : 'Enable'} onClick={() => handleToggleQuestion(q.id)}
                        style={{ padding: '6px 8px', borderRadius: '6px', border: 'none', cursor: 'pointer',
                          background: q.isEnabled ? 'rgba(245,158,11,0.1)' : 'rgba(16,185,129,0.1)',
                          color: q.isEnabled ? '#f59e0b' : '#10b981' }}>
                        {q.isEnabled ? <ToggleRight size={14} /> : <ToggleLeft size={14} />}
                      </button>
                      <button title="Edit" onClick={() => startEditQuestion(q)}
                        style={{ padding: '6px 8px', borderRadius: '6px', border: '1px solid rgba(0,191,255,0.2)', background: 'rgba(0,191,255,0.05)', color: 'var(--primary-blue)', cursor: 'pointer' }}>
                        <Edit2 size={13} />
                      </button>
                      <button title="Delete" onClick={() => handleDeleteQuestion(q.id)}
                        style={{ padding: '6px 8px', borderRadius: '6px', border: '1px solid rgba(239,68,68,0.2)', background: 'rgba(239,68,68,0.05)', color: '#ef4444', cursor: 'pointer' }}>
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── TAB: Results ─────────────────────────────────── */}
      {activeTab === 'results' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{results.length} submission{results.length !== 1 ? 's' : ''} total</span>
            <button className="btn-cyber-outline" onClick={fetchResults} style={{ padding: '7px 14px', fontSize: '12px' }}>
              Refresh
            </button>
          </div>

          {loadingR ? (
            <div style={{ color: 'var(--text-muted)', padding: '20px', textAlign: 'center' }}>Loading results...</div>
          ) : results.length === 0 ? (
            <div className="glass-panel" style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>
              <Users size={36} style={{ marginBottom: '12px', opacity: 0.3 }} />
              <p>No submissions yet. Results will appear here once students complete the assessment.</p>
            </div>
          ) : (
            <div className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: 'rgba(15,23,42,0.8)', borderBottom: '1px solid var(--border-color)' }}>
                    {['#','Student Name','Email','Department','Assessment','Score','Percentage','Status','Attempt','Submitted'].map(h => (
                      <th key={h} style={{ padding: '12px 14px', textAlign: 'left', fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: '700' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {results.map((r) => (
                    <tr key={r.resultId} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', transition: 'background 0.15s' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,191,255,0.03)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <td style={{ padding: '12px 14px', fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-code)' }}>{results.indexOf(r) + 1}</td>
                      <td style={{ padding: '12px 14px', fontSize: '13px', fontWeight: '600', color: '#fff' }}>{r.studentName}</td>
                      <td style={{ padding: '12px 14px', fontSize: '12px', color: 'var(--text-muted)' }}>{r.email}</td>
                      <td style={{ padding: '12px 14px', fontSize: '12px', color: 'var(--text-muted)' }}>{r.department}</td>
                      <td style={{ padding: '12px 14px', fontSize: '12px', color: 'var(--text-muted)' }}>{r.assessmentTitle}</td>
                      <td style={{ padding: '12px 14px', fontSize: '13px', fontWeight: '700', color: 'var(--primary-blue)', fontFamily: 'var(--font-code)' }}>{r.totalScore}/{r.maxScore}</td>
                      <td style={{ padding: '12px 14px', fontSize: '13px', fontWeight: '700', fontFamily: 'var(--font-code)',
                        color: r.percentage >= 70 ? '#10b981' : r.percentage >= 40 ? '#f59e0b' : '#ef4444' }}>
                        {r.percentage}%
                      </td>
                      <td style={{ padding: '12px 14px' }}>{badge(r.isPassed ? 'pass' : 'fail')}</td>
                      <td style={{ padding: '12px 14px', fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center' }}>{r.attemptNumber}</td>
                      <td style={{ padding: '12px 14px', fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-code)' }}>
                        {new Date(r.submittedAt).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default EntryAssessmentPortal;
