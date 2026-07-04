import React from 'react';
import { Clock, ShieldCheck, ChevronRight, ChevronLeft, Send, Sparkles, AlertTriangle } from 'lucide-react';
import SecureMonitor from '../components/SecureMonitor';
import useQuiz from './useQuiz';
import { styles } from './QuizStyle';

const Quiz = ({ setCurrentPage }) => {
  const h = useQuiz({ setCurrentPage });
  if (!h.currentUser || h.currentUser.completedQuiz) return null;

  const currentQuestion = h.questions[h.currentIdx];
  const progressPercentage = ((h.currentIdx + 1) / h.questions.length) * 100;
  const isUrgent = h.globalTimer < 120;

  return (
    <div ref={h.quizRootRef} style={styles.root}>
      <SecureMonitor active={!h.quizFinished} />

      <div className="page-header" style={{ marginBottom: '20px' }}>
        <div>
          <div className="cyber-badge" style={{ marginBottom: '8px' }}>
            <Sparkles size={12} style={{ marginRight: '4px' }} /> SECURE GATEWAY ACTIVE
          </div>
          <h1 className="page-title">Daily <span>Quiz Test</span></h1>
        </div>

        <div className="glass-panel neon-border-cyan" style={{ ...styles.timerPanel, ...(isUrgent ? styles.timerPanelUrgent : styles.timerPanelNormal) }}>
          <Clock size={20} color={isUrgent ? "#ef4444" : "var(--secondary-cyan)"} />
          <div>
            <div style={styles.timerLabel}>Test Timer</div>
            <div style={{ ...styles.timerValue, color: isUrgent ? "#ef4444" : "#fff" }}>{h.formatTime(h.globalTimer)}</div>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <div style={styles.progressRow}>
          <span>ACADEMIC COMPLIANCE RATIO</span>
          <span>Question {h.currentIdx + 1} of {h.questions.length}</span>
        </div>
        <div className="progress-track" style={styles.progressTrack}>
          <div className="progress-bar-fill" style={{ width: `${progressPercentage}%`, background: 'var(--secondary-cyan)' }}></div>
        </div>
      </div>

      <div className="glass-panel" style={styles.quizPanel}>
        {h.quizFinished ? (
          <div style={styles.finishedContainer}>
            <div style={styles.checkCircle}><ShieldCheck size={32} color="#10b981" /></div>
            <h2 style={styles.finishedTitle}>Compiling Scores...</h2>
            <p style={styles.finishedText}>Autosaving answer matrices and uploading integrity warning logs...</p>
          </div>
        ) : (
          <div>
            <div style={{ minHeight: '90px' }}>
              <span style={styles.qHeader}>Q{currentQuestion.id} // {currentQuestion.module?.toUpperCase() || 'MODULE 1'}</span>
              <h2 style={styles.qText}>{currentQuestion.question}</h2>
            </div>

            <div className="quiz-option-container">
              {currentQuestion.options.map((opt) => {
                const isSelected = h.selectedAnswers[h.currentIdx] === opt.key;
                return (
                  <div key={opt.key} className={`quiz-option-card ${isSelected ? 'selected' : ''}`} onClick={() => h.handleSelectOption(opt.key)}>
                    <div className="quiz-option-indicator">
                      {isSelected && <div className="quiz-indicator-dot"></div>}
                    </div>
                    <div style={styles.optionText(isSelected)}>
                      <span style={styles.optionKey}>{opt.key}.</span>
                      {opt.text}
                    </div>
                  </div>
                );
              })}
            </div>

            {h.minTimer > 0 && (
              <div style={styles.minTimerBanner}>
                <AlertTriangle size={14} />
                <span>Minimum analysis lock active: You must spend {h.minTimer}s more on this question.</span>
              </div>
            )}

            <div style={styles.navRow}>
              <button className="btn-cyber-outline" onClick={h.handlePrev} disabled={h.currentIdx === 0} style={{ padding: '10px 20px', fontSize: '14px' }}>
                <ChevronLeft size={16} /> Prev Question
              </button>

              {h.currentIdx === h.questions.length - 1 ? (
                <button className="btn-neon" onClick={h.handleSubmitQuiz} disabled={h.minTimer > 0} style={styles.submitBtn}>
                  {h.minTimer > 0 ? `Submit (${h.minTimer}s)` : 'Submit Quiz'} <Send size={16} />
                </button>
              ) : (
                <button className="btn-neon" onClick={h.handleNext} disabled={h.minTimer > 0} style={{ padding: '10px 24px', fontSize: '14px' }}>
                  {h.minTimer > 0 ? `Next (${h.minTimer}s)` : 'Next Question'} <ChevronRight size={16} />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="glass-panel" style={styles.securityFooter}>
        <ShieldCheck size={20} color="var(--primary-blue)" />
        <div style={styles.securityText}>
          <b>Security Safeguard:</b> Page copy-paste is disabled. Navigation or tab minimizing constitutes an exam violation, logging an infraction score penalty automatically.
        </div>
      </div>
    </div>
  );
};

export default Quiz;
