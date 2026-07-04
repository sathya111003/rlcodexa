import React from 'react';
import { HelpCircle, Code2 } from 'lucide-react';
import { styles } from './StaffPortalStyle';

const StaffAnswerKeys = ({
  activeKeySubTab, setActiveKeySubTab, selectedAssessmentId, setSelectedAssessmentId,
  keysLoading, mcqQuestions, codingQuestions,
}) => (
  <div className="glass-panel" style={styles.panel}>
    <div style={styles.flexBetween}>
      <div>
        <h2 style={styles.pageTitle}>Teaching Answer Key Explorer</h2>
        <p style={styles.muted}>Verify quiz questions and coding sandbox structures.</p>
      </div>
      <div style={{ display: 'flex', gap: '12px' }}>
        <button
          onClick={() => setActiveKeySubTab('mcq')}
          className={`bulk-mode-btn ${activeKeySubTab === 'mcq' ? 'active' : ''}`}
          style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <HelpCircle size={14} /> MCQ Questions
        </button>
        <button
          onClick={() => setActiveKeySubTab('coding')}
          className={`bulk-mode-btn ${activeKeySubTab === 'coding' ? 'active' : ''}`}
          style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <Code2 size={14} /> Coding Sandbox
        </button>
      </div>
    </div>

    {activeKeySubTab === 'mcq' ? (
      <div>
        <div style={{ marginBottom: '16px', display: 'flex', gap: '12px', alignItems: 'center' }}>
          <span style={styles.muted}>Filter Assessment:</span>
          <select className="cyber-select" value={selectedAssessmentId} onChange={(e) => setSelectedAssessmentId(e.target.value)} style={{ width: '220px' }}>
            <option value="ASM001">Java Quiz (ASM001)</option>
            <option value="ASM002">Aptitude Quiz (ASM002)</option>
            <option value="ASM003">SQL Database Quiz (ASM003)</option>
          </select>
        </div>

        {keysLoading ? (
          <p style={styles.muted}>Querying MCQ Schema...</p>
        ) : mcqQuestions.length === 0 ? (
          <p style={styles.muted}>No MCQ questions found for this assessment.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {mcqQuestions.map((q, idx) => (
              <div key={idx} style={styles.keysCard}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', alignItems: 'flex-start' }}>
                  <h4 style={styles.keysQuestion}>Q{idx + 1}: {q.question}</h4>
                  <span className="cyber-badge" style={{ fontSize: '10px' }}>{q.module || 'General'}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '10px' }}>
                  {q.options.map((opt, oIdx) => {
                    const isCorrect = opt === q.answer;
                    return (
                      <div key={oIdx} style={isCorrect ? styles.optionCorrect : styles.optionNormal}>
                        <span style={{ marginRight: '6px' }}>{String.fromCharCode(65 + oIdx)}.</span>
                        {opt}{isCorrect && ' ✓'}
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
        {keysLoading ? (
          <p style={styles.muted}>Querying Coding Schema...</p>
        ) : codingQuestions.length === 0 ? (
          <p style={styles.muted}>No coding challenges found.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {codingQuestions.map((q, idx) => (
              <div key={idx} style={styles.codingCard}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', alignItems: 'flex-start' }}>
                  <h4 style={styles.codingTitle}>{q.title}</h4>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <span className="cyber-badge" style={styles.diffBadge(q.difficulty)}>{q.difficulty}</span>
                    <span className="cyber-badge">{q.module || 'Sandbox Track'}</span>
                  </div>
                </div>
                <p style={styles.codingDesc}>{q.description}</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '12px', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
                  <div>
                    <strong style={{ fontSize: '12px', color: '#fff' }}>Sandbox Languages:</strong>
                    <div style={{ display: 'flex', gap: '6px', marginTop: '4px' }}>
                      {(Array.isArray(q.language) ? q.language : [q.language]).map((lang, lIdx) => (
                        <span key={lIdx} className="cyber-badge" style={{ fontSize: '10px' }}>{lang}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <strong style={{ fontSize: '12px', color: '#fff' }}>Sample Test Case:</strong>
                    <div style={styles.testCaseBox}>
                      <div>Input: {q.testCases?.[0]?.input || 'None'}</div>
                      <div>Output: {q.testCases?.[0]?.output || 'None'}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    )}
  </div>
);

export default StaffAnswerKeys;
