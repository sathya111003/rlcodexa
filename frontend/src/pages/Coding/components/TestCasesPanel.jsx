import React, { useState } from 'react';
import styles from '../styles/WorkspaceStyle';
import { Terminal, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';

const TestCasesPanel = ({ logs, testCases, activeTab, setActiveTab }) => {
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);

  return (
    <div style={styles.consoleWrapper}>
      {/* Console Tab Header */}
      <div style={styles.consoleHeader}>
        <div style={styles.consoleTabs}>
          <button
            style={{
              ...styles.consoleTabBtn,
              ...(activeTab === 'logs' ? styles.consoleTabActive : {})
            }}
            onClick={() => setActiveTab('logs')}
          >
            <Terminal size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
            Console Logs
          </button>
          <button
            style={{
              ...styles.consoleTabBtn,
              ...(activeTab === 'testcases' ? styles.consoleTabActive : {})
            }}
            onClick={() => setActiveTab('testcases')}
          >
            Test Cases
            {testCases && testCases.length > 0 && (
              <span style={{
                marginLeft: '6px',
                fontSize: '10px',
                background: testCases.every(c => c.passed) ? '#10b981' : '#f59e0b',
                color: '#fff',
                padding: '1px 5px',
                borderRadius: '3px'
              }}>
                {testCases.filter(c => c.passed).length}/{testCases.length} Passed
              </span>
            )}
          </button>
        </div>
        <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>COMPILER_OUTPUT_SHELL</span>
      </div>

      {/* Console Output Workspace */}
      <div style={styles.consoleBody}>
        {activeTab === 'logs' ? (
          <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'var(--font-code)' }}>
            {logs || 'No output logs yet. Press "Run Code" to compile.'}
          </pre>
        ) : (
          <div style={styles.testCaseContainer}>
            {/* Test Case Selection Tabs */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
              {testCases.map((tc, idx) => {
                const isActive = activeCaseIdx === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveCaseIdx(idx)}
                    style={{
                      padding: '5px 12px',
                      borderRadius: '4px',
                      fontSize: '11px',
                      cursor: 'pointer',
                      border: '1px solid',
                      borderColor: isActive ? 'var(--secondary-cyan)' : 'rgba(255, 255, 255, 0.05)',
                      background: isActive ? 'rgba(6, 182, 212, 0.08)' : 'rgba(15, 23, 42, 0.4)',
                      color: tc.passed ? '#10b981' : '#ef4444',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontWeight: 'bold'
                    }}
                  >
                    {tc.passed ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                    Case {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Selected Test Case Details */}
            {testCases[activeCaseIdx] ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', animation: 'fadeIn 0.15s ease' }}>
                <div>
                  <div style={styles.sectionLabel}>Test Case Input</div>
                  <pre style={styles.exampleBlock}>{testCases[activeCaseIdx].input}</pre>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <div style={styles.sectionLabel}>Expected Output</div>
                    <pre style={{
                      ...styles.exampleBlock,
                      borderColor: 'rgba(16, 185, 129, 0.2)',
                      background: 'rgba(16, 185, 129, 0.02)',
                      color: '#10b981'
                    }}>
                      {testCases[activeCaseIdx].expected}
                    </pre>
                  </div>
                  <div>
                    <div style={styles.sectionLabel}>Your Output</div>
                    <pre style={{
                      ...styles.exampleBlock,
                      borderColor: testCases[activeCaseIdx].passed ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                      background: testCases[activeCaseIdx].passed ? 'rgba(16, 185, 129, 0.02)' : 'rgba(239, 68, 68, 0.02)',
                      color: testCases[activeCaseIdx].passed ? '#10b981' : '#ef4444'
                    }}>
                      {testCases[activeCaseIdx].got === undefined ? 'undefined' : String(testCases[activeCaseIdx].got)}
                    </pre>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '24px' }}>
                <AlertTriangle size={24} style={{ marginBottom: '8px', color: '#f59e0b' }} />
                <div>Run your code to evaluate test cases.</div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(TestCasesPanel);
