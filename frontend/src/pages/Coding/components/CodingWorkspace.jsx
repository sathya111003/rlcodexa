import React from 'react';
import { useCodingWorkspace } from '../hooks/useCodingWorkspace';
import styles from '../styles/WorkspaceStyle';
import SecureMonitor from '../../../components/SecureMonitor';
import TestCasesPanel from './TestCasesPanel';
import Editor from '@monaco-editor/react';
import TestRules from '../../../components/TestRules';
import { Play, Send, Clock, ArrowLeft, Terminal, ShieldAlert, Loader2, FlaskConical, ChevronRight, CheckCircle } from 'lucide-react';

const CodingWorkspace = ({
  selectedSubSubModule,
  selectedSubModule,
  selectedConcept,
  selectedTopic,
  language,
  selectedLanguage,
  onExitWorkspace
}) => {
  const {
    activeQuestionIdx,
    setActiveQuestionIdx,
    answersCode,
    setAnswersCode,
    testStatus,
    globalTimer,
    isSubmitting,
    logs,
    consoleTab,
    setConsoleTab,
    executionPhase,
    hasRunSuccessfully,
    activeQuestion,
    activeStatus,
    activeQuestions,
    handleRunCode,
    handleSubmitCoding,
    rulesAccepted,
    setRulesAccepted
  } = useCodingWorkspace({
    selectedSubSubModule,
    selectedSubModule,
    selectedConcept,
    selectedTopic,
    language,
    onExitWorkspace
  });

  if (!rulesAccepted) {
    return (
      <TestRules
        title={`${selectedLanguage?.title || 'Coding'} Workspace`}
        duration="30 Mins"
        questionsCount={activeQuestions.length}
        onAccept={() => setRulesAccepted(true)}
      />
    );
  }

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  const activeSubModule = selectedSubSubModule || selectedSubModule;
  const isArena = !!(selectedConcept && selectedTopic);
  const isLastQuestion = activeQuestionIdx === activeQuestions.length - 1;
  const currentStatus = testStatus[activeQuestionIdx];
  const isCurrentComplete = currentStatus?.hasRun && currentStatus.passed === 3;
  const nextQuestionIdx = isCurrentComplete && !isLastQuestion ? activeQuestionIdx + 1 : null;

  const handleNextQuestion = () => {
    if (nextQuestionIdx !== null) {
      setActiveQuestionIdx(nextQuestionIdx);
    }
  };

  return (
    <div style={{ height: 'calc(100vh - 60px)', display: 'flex', flexDirection: 'column', gap: '16px', minHeight: 0, animation: 'fadeIn 0.2s ease' }}>
      <SecureMonitor active={!isSubmitting} />

      {/* Header bar */}
      <div className="page-header" style={{ marginBottom: 0, flexShrink: 0 }}>
        <div>
          <div className="cyber-badge" style={{ marginBottom: '4px' }}>
            {selectedLanguage.icon} {selectedLanguage.title}
            {isArena && (
              <> / {selectedConcept.icon} {selectedConcept.title} / {selectedTopic.title}</>
            )}
            {' / '}{activeSubModule.title}
          </div>
          <h1 className="page-title" style={{ fontSize: '20px', margin: 0 }}>
            {activeSubModule.title} <span>Workspace</span>
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          {nextQuestionIdx !== null && (
            <button className="btn-neon" onClick={handleNextQuestion} style={{ padding: '6px 14px', fontSize: '12px', background: 'linear-gradient(135deg, #10b981, #059669)' }}>
              Next <ChevronRight size={14} style={{ marginLeft: '4px' }} />
            </button>
          )}
          <button className="btn-cyber-outline" onClick={onExitWorkspace} style={{ padding: '6px 14px', fontSize: '12px' }}>
            <ArrowLeft size={14} style={{ marginRight: '4px' }} /> Exit
          </button>
          <div className="glass-panel neon-border-cyan" style={{ padding: '6px 14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Clock size={14} color="var(--secondary-cyan)" />
            <span style={{ fontSize: '12px', fontFamily: 'var(--font-code)', color: '#fff', fontWeight: 'bold' }}>
              {formatTime(globalTimer)}
            </span>
          </div>
          <button
            id="btn-run-code"
            className="btn-cyber-outline"
            onClick={handleRunCode}
            disabled={executionPhase !== 'idle'}
            style={{
              padding: '6px 14px',
              fontSize: '12px',
              opacity: executionPhase !== 'idle' ? 0.7 : 1,
              cursor: executionPhase !== 'idle' ? 'not-allowed' : 'pointer',
              display: 'flex', alignItems: 'center', gap: '6px'
            }}
          >
            {executionPhase === 'running_code' && (
              <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} />
            )}
            {executionPhase === 'running_tests' && (
              <FlaskConical size={14} style={{ animation: 'spin 1s linear infinite' }} />
            )}
            {executionPhase === 'idle' && <Play size={14} />}
            {executionPhase === 'running_code' ? 'Compiling...' :
             executionPhase === 'running_tests' ? 'Testing...' : 'Run Code'}
          </button>
          <button
            className="btn-neon"
            onClick={handleSubmitCoding}
            disabled={!hasRunSuccessfully}
            style={{
              padding: '6px 16px', fontSize: '12px',
              background: hasRunSuccessfully ? 'linear-gradient(135deg, var(--secondary-cyan), var(--primary-blue))' : 'rgba(255,255,255,0.05)',
              opacity: hasRunSuccessfully ? 1 : 0.5,
              cursor: hasRunSuccessfully ? 'pointer' : 'not-allowed'
            }}
          >
            <Send size={14} style={{ marginLeft: '4px' }} />
            {hasRunSuccessfully ? 'Submit' : 'Run Code First'}
          </button>
        </div>
      </div>

      {/* Module progress bar (arena mode) */}
      {isArena && (
        <div style={{ display: 'flex', gap: '6px', padding: '0 4px', flexShrink: 0 }}>
          {activeQuestions.map((q, idx) => {
            const status = testStatus[idx];
            const isPassed = status?.hasRun && status.passed === 3;
            const isPartial = status?.hasRun && status.passed > 0 && status.passed < 3;
            return (
              <div
                key={q.id}
                onClick={() => setActiveQuestionIdx(idx)}
                style={{
                  flex: 1, height: '6px', borderRadius: '3px', cursor: 'pointer',
                  background: isPassed ? '#10b981' : isPartial ? '#f59e0b' : idx === activeQuestionIdx ? 'var(--secondary-cyan)' : 'rgba(255,255,255,0.08)',
                  transition: 'all 0.2s'
                }}
                title={`Q${idx + 1}: ${q.title}`}
              />
            );
          })}
        </div>
      )}

      {/* Main split workspace */}
      <div style={styles.workspace}>
        
        {/* LEFT PANEL: Challenges List + Prompt */}
        <div style={styles.leftSide}>
          {/* Challenge Tabs */}
          <div style={styles.challengeSidebar}>
            {activeQuestions.map((q, idx) => {
              const isSelected = activeQuestionIdx === idx;
              const status = testStatus[idx];
              const isPassed = status?.hasRun && status.passed === 3;
              return (
                <button
                  key={q.id}
                  onClick={() => setActiveQuestionIdx(idx)}
                  style={{
                    ...styles.challengeBtn,
                    borderColor: isSelected ? 'var(--primary-blue)' : 'rgba(255, 255, 255, 0.05)',
                    background: isSelected ? 'rgba(0, 191, 255, 0.08)' : 'rgba(15, 23, 42, 0.4)',
                    fontWeight: isSelected ? 'bold' : 'normal'
                  }}
                >
                  {isPassed && <CheckCircle size={12} color="#10b981" style={{ marginRight: '4px', flexShrink: 0 }} />}
                  <span>{idx + 1}. {q.title}</span>
                  <span style={{
                    color: isPassed ? '#10b981' : '#f59e0b',
                    fontSize: '10px',
                    fontWeight: 'bold',
                    marginLeft: 'auto'
                  }}>
                    ({status?.hasRun ? `${status.passed}/3` : '0/3'})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Problem description panel */}
          <div className="glass-panel" style={styles.promptPanel}>
            <h3 style={styles.qTitle}>
              {activeQuestion?.title}
              <span style={{
                ...styles.difficulty,
                background: 'rgba(16, 185, 129, 0.1)',
                color: '#10b981'
              }}>
                Easy
              </span>
            </h3>
            
            <p style={styles.qDesc}>{activeQuestion?.desc}</p>
            
            <div>
              <div style={styles.sectionLabel}>Constraints</div>
              <ul style={{ paddingLeft: '16px', fontSize: '12px', color: 'var(--text-muted)', margin: 0, lineHeight: '1.6' }}>
                {activeQuestion?.constraints?.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
            
            <div style={{ marginTop: 'auto', paddingTop: '16px', display: 'flex', gap: '6px', alignItems: 'center', color: '#ef4444', fontSize: '11px', fontWeight: 'bold' }}>
              <ShieldAlert size={12} /> Proctor Active. All tabs switches are evaluated.
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Editor + Testcases console */}
        <div style={styles.rightSide}>
          {/* Editor Container */}
          <div style={styles.editorWrapper}>
            <div style={styles.editorHeader}>
              <span style={styles.editorTitle}>
                <Terminal size={12} color="var(--primary-blue)" /> CODE_COMPILER
              </span>
              <span style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Language: {language}
              </span>
            </div>
            <div style={{ flexGrow: 1, overflow: 'hidden' }}>
              <Editor
                key={activeQuestion?.id || activeQuestionIdx}
                height="100%"
                language={language === 'javascript' ? 'javascript' : language === 'python' ? 'python' : language === 'java' ? 'java' : 'sql'}
                theme="vs-dark"
                value={answersCode[activeQuestionIdx] || ''}
                onChange={(val) => {
                  setAnswersCode(prev => ({ ...prev, [activeQuestionIdx]: val }));
                }}
                loading={null}
                options={{
                  minimap: { enabled: false },
                  fontSize: 13.5,
                  fontFamily: "'Fira Code', 'Cascadia Code', 'Consolas', monospace",
                  lineNumbers: 'on',
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  tabSize: 4,
                  padding: { top: 12, bottom: 12 }
                }}
              />
            </div>
          </div>

          {/* Tabbed Console Panel */}
          <TestCasesPanel
            logs={logs}
            testCases={activeStatus.testCases || []}
            activeTab={consoleTab}
            setActiveTab={setConsoleTab}
          />
        </div>

      </div>
    </div>
  );
};

export default React.memo(CodingWorkspace);
