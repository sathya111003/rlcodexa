import { useState, useEffect, useContext } from 'react';
import { AssessmentContext, API_BASE_URL } from '../context/AssessmentContext';
import SecureMonitor from '../components/SecureMonitor';
import confetti from 'canvas-confetti';
import {
  Clock, ShieldCheck, ChevronRight, ChevronLeft, Send,
  AlertTriangle, CheckCircle2, XCircle, Sparkles, BookOpen,
  ClipboardCheck, Trophy, AlertCircle, LayoutDashboard
} from 'lucide-react';

// ── Styles ────────────────────────────────────────────────────
const styles = {
  page: { position: 'relative', minHeight: 'calc(100vh - 60px)' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' },
  timerPanel: {
    padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '12px',
    background: 'rgba(15, 23, 42, 0.9)', borderRadius: '8px',
    border: '1px solid rgba(0, 191, 255, 0.2)'
  },
  progressRow: { display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '6px' },
  questionPanel: { padding: '30px', position: 'relative' },
  optionCard: (selected) => ({
    display: 'flex', alignItems: 'center', gap: '16px',
    padding: '16px 20px', borderRadius: '8px', marginBottom: '12px',
    cursor: 'pointer', transition: 'all 0.2s ease',
    background: selected ? 'rgba(0, 191, 255, 0.08)' : 'rgba(15, 23, 42, 0.4)',
    border: `1px solid ${selected ? 'rgba(0, 191, 255, 0.4)' : 'rgba(255,255,255,0.06)'}`,
    boxShadow: selected ? '0 0 12px rgba(0, 191, 255, 0.15)' : 'none'
  }),
  optionKey: (selected) => ({
    width: '32px', height: '32px', borderRadius: '6px', flexShrink: 0,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontWeight: 'bold', fontSize: '13px', fontFamily: 'var(--font-code)',
    background: selected ? 'rgba(0, 191, 255, 0.2)' : 'rgba(255,255,255,0.05)',
    border: `1px solid ${selected ? 'rgba(0, 191, 255, 0.5)' : 'rgba(255,255,255,0.1)'}`,
    color: selected ? 'var(--primary-blue)' : 'var(--text-muted)'
  }),
  navDot: (answered, current) => ({
    width: '32px', height: '32px', borderRadius: '6px', border: '1px solid',
    cursor: 'pointer', fontSize: '11px', fontWeight: 'bold', fontFamily: 'var(--font-code)',
    borderColor: current ? 'var(--primary-blue)' : answered ? 'rgba(16,185,129,0.5)' : 'rgba(255,255,255,0.1)',
    background: current ? 'rgba(0,191,255,0.1)' : answered ? 'rgba(16,185,129,0.1)' : 'transparent',
    color: current ? 'var(--primary-blue)' : answered ? '#10b981' : 'var(--text-muted)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s'
  }),
  resultCard: (isPassed) => ({
    textAlign: 'center', padding: '50px 30px',
    background: isPassed ? 'rgba(16,185,129,0.04)' : 'rgba(239,68,68,0.04)',
    borderRadius: '12px', border: `1px solid ${isPassed ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.15)'}`
  }),
  resultIcon: (isPassed) => ({
    width: '72px', height: '72px', borderRadius: '50%', margin: '0 auto 24px auto',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: isPassed ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
    border: `2px solid ${isPassed ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}`
  }),
  scoreBar: (pct) => ({
    height: '8px', borderRadius: '4px',
    width: `${pct}%`, transition: 'width 1.5s ease',
    background: pct >= 70 ? '#10b981' : pct >= 40 ? '#f59e0b' : '#ef4444'
  })
};

// ═════════════════════════════════════════════════════════════
// StudentAssessment Component
// ═════════════════════════════════════════════════════════════
const StudentAssessment = ({ setCurrentPage }) => {
  const { submitEntryAssessment } = useContext(AssessmentContext);

  // Assessment state
  const [assessment, setAssessment]     = useState(null);
  const [questions, setQuestions]       = useState([]);
  const [loading, setLoading]           = useState(true);
  const [noAssessment, setNoAssessment] = useState(false);
  const [error, setError]               = useState('');

  // In-progress state
  const [currentIdx, setCurrentIdx]     = useState(0);
  const [answers, setAnswers]           = useState({});      // { questionId: 'A'|'B'|'C'|'D' }
  const [codingAnswers, setCodingAnswers] = useState({});    // { questionId: 'code string' }
  const [globalTimer, setGlobalTimer]   = useState(0);
  const [minTimer, setMinTimer]         = useState(10);
  const [submitted, setSubmitted]       = useState(false);
  const [submitting, setSubmitting]     = useState(false);

  // Result state (shown after submit)
  const [result, setResult]             = useState(null);
  const [questionDetails, setQuestionDetails] = useState(null);
  const [showDetails, setShowDetails]   = useState(false);

  // ── Fetch active assessment on mount ──────────────────────
  useEffect(() => {
    const fetchAssessment = async () => {
      setLoading(true);
      try {
        const res  = await fetch(`${API_BASE_URL}/entry-assessment/active`);
        const data = await res.json();
        if (data.success) {
          setAssessment(data.assessment);
          setQuestions(data.questions);
          setGlobalTimer(data.assessment.duration * 60);
        } else {
          setNoAssessment(true);
        }
      } catch {
        setError('Could not load assessment. Please check your connection.');
      } finally {
        setLoading(false);
      }
    };
    fetchAssessment();
  }, []);

  // ── Handlers (declared before useEffects that reference them) ──
  const handleSelectAnswer = (questionId, key) => {
    setAnswers(prev => ({ ...prev, [questionId]: key }));
  };

  const handleCodingAnswer = (questionId, code) => {
    setCodingAnswers(prev => ({ ...prev, [questionId]: code }));
  };

  const handleNext = () => {
    if (minTimer > 0) return;
    if (currentIdx < questions.length - 1) setCurrentIdx(prev => prev + 1);
  };

  const handlePrev = () => {
    if (currentIdx > 0) setCurrentIdx(prev => prev - 1);
  };

  const handleSubmit = async () => {
    if (submitted || submitting) return;
    setSubmitting(true);

    const answerPayload = questions.map(q => ({
      questionId:     q.id,
      selectedAnswer: q.questionType === 'coding' ? '' : (answers[q.id] || ''),
      codingAnswer:   q.questionType === 'coding' ? (codingAnswers[q.id] || '') : ''
    }));

    const data = await submitEntryAssessment(assessment.entryAssessmentId, answerPayload);

    if (data && data.success) {
      setResult(data.result);
      setQuestionDetails(data.questionDetails);
      setSubmitted(true);
      if (data.result.isPassed) {
        confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
      }
    } else {
      setError(data?.message || 'Submission failed. Please try again.');
      setSubmitting(false);
    }
  };

  // ── Global countdown ──────────────────────────────────────
  useEffect(() => {
    if (!assessment || submitted || globalTimer <= 0) return;
    const t = setInterval(() => setGlobalTimer(prev => {
      if (prev <= 1) { clearInterval(t); return 0; }
      return prev - 1;
    }), 1000);
    return () => clearInterval(t);
  }, [assessment, submitted]); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-submit when timer hits zero
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (globalTimer === 0 && assessment && !submitted) handleSubmit();
  }, [globalTimer]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Per-question minimum viewing time lock ────────────────
  useEffect(() => {
    setTimeout(() => setMinTimer(8), 0);
  }, [currentIdx]);
  useEffect(() => {
    if (minTimer <= 0) return;
    const t = setTimeout(() => setMinTimer(prev => prev - 1), 1000);
    return () => clearTimeout(t);
  }, [minTimer, currentIdx]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const answeredCount = Object.keys(answers).length + Object.keys(codingAnswers).filter(k => codingAnswers[k]?.trim()).length;
  const progressPct   = questions.length > 0 ? ((currentIdx + 1) / questions.length) * 100 : 0;
  const currentQ      = questions[currentIdx];

  // ── Render: Loading ───────────────────────────────────────
  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: '16px' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '4px solid rgba(0,191,255,0.2)', borderTop: '4px solid var(--primary-blue)', animation: 'spin 1s linear infinite' }} />
        <div style={{ color: 'var(--primary-blue)', fontWeight: 'bold', letterSpacing: '2px' }}>LOADING ASSESSMENT...</div>
        <style>{`@keyframes spin { 0%{transform:rotate(0deg)} 100%{transform:rotate(360deg)} }`}</style>
      </div>
    );
  }

  // ── Render: No active assessment ──────────────────────────
  if (noAssessment) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center', gap: '20px' }}>
        <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'rgba(245,158,11,0.1)', border: '2px solid rgba(245,158,11,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <AlertCircle size={36} color="#f59e0b" />
        </div>
        <h2 style={{ fontSize: '22px', fontWeight: '700' }}>No Assessment Available</h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '400px', lineHeight: '1.6' }}>
          No entry assessment is currently active. Please contact your instructor to activate one. You currently cannot access other modules.
        </p>
        <div style={{ padding: '12px 20px', background: 'rgba(245,158,11,0.05)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: '8px', color: '#f59e0b', fontSize: '13px' }}>
          <AlertTriangle size={14} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
          Contact your trainer / staff to activate the Entry Assessment.
        </div>
      </div>
    );
  }

  // ── Render: Error ─────────────────────────────────────────
  if (error) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center', gap: '16px' }}>
        <XCircle size={48} color="#ef4444" />
        <h2 style={{ fontSize: '20px', fontWeight: '700' }}>Error</h2>
        <p style={{ color: 'var(--text-muted)' }}>{error}</p>
      </div>
    );
  }

  // ── Render: Result screen ─────────────────────────────────
  if (submitted && result) {
    const pct = result.percentage;
    return (
      <div style={styles.page}>
        <div className="page-header" style={{ marginBottom: '24px' }}>
          <div>
            <div className="cyber-badge" style={{ marginBottom: '8px' }}>
              <Sparkles size={12} style={{ marginRight: '4px' }} /> ENTRY ASSESSMENT COMPLETE
            </div>
            <h1 className="page-title">Assessment <span>Result</span></h1>
          </div>
        </div>

        <div className="glass-panel" style={styles.resultCard(result.isPassed)}>
          <div style={styles.resultIcon(result.isPassed)}>
            {result.isPassed
              ? <Trophy size={36} color="#10b981" />
              : <XCircle size={36} color="#ef4444" />}
          </div>
          <h2 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px', color: result.isPassed ? '#10b981' : '#ef4444' }}>
            {result.isPassed ? 'PASSED!' : 'NOT PASSED'}
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '32px', fontSize: '15px' }}>
            {result.isPassed
              ? 'Congratulations! You have cleared the entry assessment. Full LMS access is now unlocked.'
              : `You scored ${result.totalScore}/${result.maxScore}. The passing score is ${result.passingMarks}. Your LMS access has been granted anyway.`}
          </p>

          {/* Score breakdown */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px', maxWidth: '480px', margin: '0 auto 32px auto' }}>
            {[
              { label: 'Score', value: `${result.totalScore}/${result.maxScore}`, color: 'var(--primary-blue)' },
              { label: 'Percentage', value: `${pct}%`, color: pct >= 70 ? '#10b981' : pct >= 40 ? '#f59e0b' : '#ef4444' },
              { label: 'Status', value: result.isPassed ? 'PASS' : 'FAIL', color: result.isPassed ? '#10b981' : '#ef4444' }
            ].map(item => (
              <div key={item.label} style={{ background: 'rgba(15,23,42,0.6)', borderRadius: '8px', padding: '16px', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>{item.label}</div>
                <div style={{ fontSize: '22px', fontWeight: '800', color: item.color, fontFamily: 'var(--font-code)' }}>{item.value}</div>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '4px', height: '8px', overflow: 'hidden', maxWidth: '400px', margin: '0 auto 32px auto' }}>
            <div style={styles.scoreBar(pct)} />
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="btn-neon"
              style={{ padding: '12px 28px', fontSize: '14px', background: 'linear-gradient(135deg, #10b981, #059669)', boxShadow: '0 0 15px rgba(16,185,129,0.3)' }}
              onClick={() => setCurrentPage('dashboard')}
            >
              <LayoutDashboard size={16} style={{ marginRight: '8px' }} />
              Go to Dashboard
            </button>
            {questionDetails && (
              <button
                className="btn-cyber-outline"
                style={{ padding: '12px 28px', fontSize: '14px' }}
                onClick={() => setShowDetails(prev => !prev)}
              >
                <BookOpen size={16} style={{ marginRight: '8px' }} />
                {showDetails ? 'Hide' : 'View'} Answer Review
              </button>
            )}
          </div>
        </div>

        {/* Answer review section */}
        {showDetails && questionDetails && (
          <div className="glass-panel" style={{ marginTop: '24px', padding: '28px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px', color: 'var(--primary-blue)' }}>
              Answer Review
            </h3>
            {questionDetails.map((q) => (
              <div key={q.id} style={{
                marginBottom: '20px', padding: '20px', borderRadius: '8px',
                background: q.questionType === 'coding' ? 'rgba(0,191,255,0.03)' : q.isCorrect ? 'rgba(16,185,129,0.04)' : 'rgba(239,68,68,0.04)',
                border: `1px solid ${q.questionType === 'coding' ? 'rgba(0,191,255,0.15)' : q.isCorrect ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.15)'}`
              }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '12px' }}>
                  {q.questionType === 'coding' ? (
                    <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: 'rgba(0,191,255,0.1)', border: '1px solid rgba(0,191,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                      <span style={{ fontSize: '10px', color: 'var(--primary-blue)' }}>?</span>
                    </div>
                  ) : q.isCorrect ? (
                    <CheckCircle2 size={18} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} />
                  ) : (
                    <XCircle size={18} color="#ef4444" style={{ flexShrink: 0, marginTop: '2px' }} />
                  )}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-code)' }}>Q{q.questionNo}</span>
                      {q.questionType === 'coding' && (
                        <span style={{ padding: '1px 6px', borderRadius: '100px', fontSize: '9px', fontWeight: '700',
                          background: 'rgba(0,191,255,0.1)', color: 'var(--primary-blue)' }}>CODING</span>
                      )}
                    </div>
                    <p style={{ fontSize: '15px', fontWeight: '500', marginTop: '4px', lineHeight: '1.5' }}>{q.question}</p>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '10px' }}>
                  {q.questionType !== 'coding' ? ['A','B','C','D'].map(key => {
                    const text       = q[`option${key}`];
                    const isCorrect  = key === q.correctAnswer;
                    const isSelected = key === q.selectedAnswer;
                    return (
                      <div key={key} style={{
                        padding: '8px 12px', borderRadius: '6px', fontSize: '13px',
                        background: isCorrect ? 'rgba(16,185,129,0.1)' : isSelected && !isCorrect ? 'rgba(239,68,68,0.1)' : 'rgba(255,255,255,0.03)',
                        border: `1px solid ${isCorrect ? 'rgba(16,185,129,0.3)' : isSelected && !isCorrect ? 'rgba(239,68,68,0.3)' : 'rgba(255,255,255,0.06)'}`,
                        color: isCorrect ? '#10b981' : isSelected && !isCorrect ? '#ef4444' : 'var(--text-muted)'
                      }}>
                        <span style={{ fontWeight: 'bold', marginRight: '6px' }}>{key}.</span>{text}
                        {isCorrect && ' ✓'}
                        {isSelected && !isCorrect && ' ✗'}
                      </div>
                    );
                  }) : (
                    <div style={{ gridColumn: '1 / -1', padding: '8px 12px', borderRadius: '6px', fontSize: '13px',
                      background: 'rgba(0,191,255,0.05)', border: '1px solid rgba(0,191,255,0.15)', color: 'var(--primary-blue)' }}>
                      Coding Question — Code submitted for manual review
                    </div>
                  )}
                </div>
                {q.codingAnswer && q.questionType === 'coding' && (
                  <div style={{ marginTop: '10px', padding: '12px', borderRadius: '6px', background: 'rgba(2,8,23,0.7)', border: '1px solid rgba(0,191,255,0.15)' }}>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>Your Code:</div>
                    <pre style={{
                      margin: 0, padding: '10px', borderRadius: '4px',
                      background: 'rgba(15,23,42,0.5)', border: '1px solid rgba(255,255,255,0.06)',
                      color: 'rgba(226,232,240,0.9)', fontFamily: 'var(--font-code)',
                      fontSize: '12px', lineHeight: 1.5, whiteSpace: 'pre-wrap', overflowX: 'auto'
                    }}>{q.codingAnswer}</pre>
                    <div style={{ marginTop: '8px', fontSize: '11px', color: 'var(--text-muted)' }}>
                      <span style={{ color: '#f59e0b' }}>* Coding answers are reviewed manually. 50% marks awarded for valid submission.</span>
                    </div>
                  </div>
                )}
                {q.explanation && (
                  <div style={{ padding: '8px 12px', borderRadius: '6px', background: 'rgba(0,191,255,0.05)', border: '1px solid rgba(0,191,255,0.1)', fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                    <span style={{ color: 'var(--primary-blue)', fontWeight: '600' }}>Explanation: </span>{q.explanation}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ── Render: Quiz interface ────────────────────────────────
  const timerDanger = globalTimer < 120;
  return (
    <div style={styles.page}>
      <SecureMonitor active={!submitted} />

      {/* Header */}
      <div className="page-header" style={styles.header}>
        <div>
          <div className="cyber-badge" style={{ marginBottom: '8px' }}>
            <ClipboardCheck size={12} style={{ marginRight: '4px' }} /> ENTRY ASSESSMENT — SECURE GATE
          </div>
          <h1 className="page-title">{assessment?.title || 'Entry'} <span>Assessment</span></h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '4px' }}>
            {answeredCount}/{questions.length} answered · {questions.length - answeredCount} remaining
          </p>
        </div>
        <div style={{ ...styles.timerPanel, boxShadow: timerDanger ? '0 0 15px rgba(239,68,68,0.3)' : 'var(--glow-shadow)', borderColor: timerDanger ? 'rgba(239,68,68,0.4)' : 'rgba(0,191,255,0.2)' }}>
          <Clock size={20} color={timerDanger ? '#ef4444' : 'var(--secondary-cyan)'} />
          <div>
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Time Remaining</div>
            <div style={{ fontSize: '22px', fontWeight: '800', fontFamily: 'var(--font-code)', color: timerDanger ? '#ef4444' : '#fff' }}>
              {formatTime(globalTimer)}
            </div>
          </div>
        </div>
      </div>

      {/* Instructions banner */}
      {assessment?.instructions && (
        <div style={{ marginBottom: '16px', padding: '12px 16px', background: 'rgba(0,191,255,0.04)', border: '1px solid rgba(0,191,255,0.15)', borderRadius: '8px', fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
          <BookOpen size={14} color="var(--primary-blue)" style={{ marginRight: '8px', verticalAlign: 'middle' }} />
          {assessment.instructions}
        </div>
      )}

      {/* Overall progress bar */}
      <div style={{ marginBottom: '20px' }}>
        <div style={styles.progressRow}>
          <span>QUESTION PROGRESS</span>
          <span>Q{currentIdx + 1} of {questions.length}</span>
        </div>
        <div className="progress-track" style={{ height: '5px' }}>
          <div className="progress-bar-fill" style={{ width: `${progressPct}%`, background: 'var(--secondary-cyan)' }} />
        </div>
      </div>

      {/* Main question card */}
      <div className="glass-panel" style={styles.questionPanel}>
        {/* Question header */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <span style={{ fontSize: '12px', color: 'var(--primary-blue)', fontWeight: 'bold', fontFamily: 'var(--font-code)' }}>
              Q{currentQ?.questionNo}
            </span>
            {currentQ?.difficulty && (
              <span style={{
                padding: '2px 8px', borderRadius: '100px', fontSize: '10px', fontWeight: '700',
                background: currentQ.difficulty === 'Easy' ? 'rgba(16,185,129,0.1)' : currentQ.difficulty === 'Hard' ? 'rgba(239,68,68,0.1)' : 'rgba(245,158,11,0.1)',
                border: `1px solid ${currentQ.difficulty === 'Easy' ? 'rgba(16,185,129,0.3)' : currentQ.difficulty === 'Hard' ? 'rgba(239,68,68,0.3)' : 'rgba(245,158,11,0.3)'}`,
                color: currentQ.difficulty === 'Easy' ? '#10b981' : currentQ.difficulty === 'Hard' ? '#ef4444' : '#f59e0b'
              }}>
                {currentQ.difficulty}
              </span>
            )}
            {currentQ?.marks && (
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{currentQ.marks} mark{currentQ.marks !== 1 ? 's' : ''}</span>
            )}
            {currentQ?.questionType && currentQ.questionType !== 'mcq' && (
              <span style={{ fontSize: '11px', color: 'var(--primary-blue)', textTransform: 'uppercase', fontWeight: 700 }}>
                {currentQ.questionType === 'analyze' ? 'Analyze' : 'Coding'}
              </span>
            )}
          </div>
          <h2 style={{ fontSize: '18px', fontWeight: '600', lineHeight: '1.6', color: '#fff' }}>
            {currentQ?.question}
          </h2>
          {currentQ?.codeSnippet && (
            <pre style={{
              marginTop: '14px',
              padding: '14px',
              borderRadius: '8px',
              background: 'rgba(2,8,23,0.82)',
              border: '1px solid rgba(0,191,255,0.12)',
              color: 'rgba(226,232,240,0.95)',
              fontFamily: 'var(--font-code)',
              fontSize: '13px',
              lineHeight: 1.6,
              whiteSpace: 'pre-wrap',
              overflowX: 'auto'
            }}>{currentQ.codeSnippet}</pre>
          )}
        </div>

        {/* Options — MCQ for mcq/analyze types, code editor for coding */}
        {currentQ && (
          <div>
            {currentQ.questionType === 'coding' ? (
              <div>
                <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Write your code below
                  </span>
                  {currentQ.language && (
                    <span style={{ padding: '2px 8px', borderRadius: '100px', fontSize: '10px', fontWeight: '700',
                      background: 'rgba(0,191,255,0.1)', color: 'var(--primary-blue)' }}>
                      {currentQ.language}
                    </span>
                  )}
                </div>
                <textarea
                  value={codingAnswers[currentQ.id] || ''}
                  onChange={(e) => handleCodingAnswer(currentQ.id, e.target.value)}
                  placeholder={`// Write your ${currentQ.language || 'code'} solution here...\n// Press Enter for new lines.`}
                  style={{
                    width: '100%', minHeight: '200px', padding: '16px',
                    background: 'rgba(2,8,23,0.9)', border: '1px solid rgba(0,191,255,0.2)',
                    borderRadius: '8px', color: 'rgba(226,232,240,0.95)',
                    fontFamily: 'var(--font-code)', fontSize: '13px', lineHeight: 1.6,
                    resize: 'vertical', outline: 'none', boxSizing: 'border-box',
                    tabSize: 4
                  }}
                  spellCheck="false"
                  onKeyDown={(e) => {
                    if (e.key === 'Tab') {
                      e.preventDefault();
                      const start = e.target.selectionStart;
                      const end = e.target.selectionEnd;
                      const value = e.target.value;
                      const newValue = value.substring(0, start) + '    ' + value.substring(end);
                      handleCodingAnswer(currentQ.id, newValue);
                      setTimeout(() => {
                        e.target.selectionStart = e.target.selectionEnd = start + 4;
                      }, 0);
                    }
                  }}
                />
                {codingAnswers[currentQ.id]?.trim() && (
                  <div style={{ marginTop: '8px', fontSize: '11px', color: 'var(--text-muted)' }}>
                    {codingAnswers[currentQ.id].trim().split('\n').length} lines · {codingAnswers[currentQ.id].trim().length} characters
                  </div>
                )}
              </div>
            ) : (
              ['A', 'B', 'C', 'D'].map(key => {
                const text     = currentQ[`option${key}`];
                const selected = answers[currentQ.id] === key;
                return (
                  <div
                    key={key}
                    style={styles.optionCard(selected)}
                    onClick={() => handleSelectAnswer(currentQ.id, key)}
                  >
                    <div style={styles.optionKey(selected)}>{key}</div>
                    <span style={{ fontSize: '15px', color: selected ? '#fff' : 'var(--text-muted)', fontWeight: selected ? '500' : '400', lineHeight: '1.4' }}>
                      {text}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Min timer lock warning */}
        {minTimer > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#f59e0b', fontSize: '12px', background: 'rgba(245,158,11,0.05)', padding: '8px 12px', borderRadius: '4px', marginTop: '16px', width: 'fit-content' }}>
            <AlertTriangle size={14} />
            <span>Minimum review time: {minTimer}s remaining on this question.</span>
          </div>
        )}

        {/* Navigation buttons */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '28px', borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
          <button className="btn-cyber-outline" onClick={handlePrev} disabled={currentIdx === 0} style={{ padding: '10px 20px', fontSize: '14px' }}>
            <ChevronLeft size={16} style={{ marginRight: '6px' }} /> Previous
          </button>

          {currentIdx === questions.length - 1 ? (
            <button
              className="btn-neon"
              onClick={handleSubmit}
              disabled={minTimer > 0 || submitting}
              style={{ padding: '10px 24px', fontSize: '14px', background: 'linear-gradient(135deg, #10b981, #059669)', boxShadow: '0 0 15px rgba(16,185,129,0.3)', opacity: submitting ? 0.7 : 1 }}
            >
              {submitting ? 'Submitting...' : minTimer > 0 ? `Submit (${minTimer}s)` : 'Submit Assessment'}
              <Send size={16} style={{ marginLeft: '8px' }} />
            </button>
          ) : (
            <button className="btn-neon" onClick={handleNext} disabled={minTimer > 0} style={{ padding: '10px 24px', fontSize: '14px' }}>
              {minTimer > 0 ? `Next (${minTimer}s)` : 'Next Question'}
              <ChevronRight size={16} style={{ marginLeft: '8px' }} />
            </button>
          )}
        </div>
      </div>

      {/* Question navigator */}
      <div className="glass-panel" style={{ marginTop: '16px', padding: '16px 20px' }}>
        <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px' }}>Question Navigator</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {questions.map((q, i) => {
            const isAnswered = q.questionType === 'coding' ? !!codingAnswers[q.id]?.trim() : !!answers[q.id];
            return (
              <button
                key={q.id}
                style={styles.navDot(isAnswered, i === currentIdx)}
                onClick={() => setCurrentIdx(i)}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
        <div style={{ display: 'flex', gap: '16px', marginTop: '12px', fontSize: '11px', color: 'var(--text-muted)' }}>
          <span><span style={{ color: 'var(--primary-blue)' }}>■</span> Current</span>
          <span><span style={{ color: '#10b981' }}>■</span> Answered ({answeredCount})</span>
          <span><span style={{ color: 'rgba(255,255,255,0.1)' }}>■</span> Not answered ({questions.length - answeredCount})</span>
        </div>
      </div>

      {/* Security notice */}
      <div className="glass-panel" style={{ marginTop: '16px', padding: '14px 20px', display: 'flex', gap: '12px', alignItems: 'center', borderColor: 'rgba(239,68,68,0.15)', background: 'rgba(239,68,68,0.02)' }}>
        <ShieldCheck size={18} color="var(--primary-blue)" />
        <div style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.4' }}>
          <b>Security Active:</b> Tab switching, copy-paste, and navigation are monitored. Each violation is logged and may result in an infraction penalty.
        </div>
      </div>
    </div>
  );
};

export default StudentAssessment;
