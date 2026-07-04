import React from 'react';
import { styles } from './StaffPortalStyle';

const StaffAddCoding = ({
  filteredModules, codeTitle, setCodeTitle, codeDesc, setCodeDesc,
  codeDiff, setCodeDiff, codeLang, setCodeLang, testCases, setTestCases,
  codeModule, setCodeModule, customModule, setCustomModule,
  handleAddCodingQuestion,
}) => (
  <div className="glass-panel" style={styles.panel}>
    <h2 style={styles.sectionTitle}>Upload Coding Challenge Problem</h2>
    <form onSubmit={handleAddCodingQuestion} style={styles.formStackWide}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '15px' }}>
        <div>
          <label className="cyber-label">Challenge Title</label>
          <input type="text" placeholder="e.g. Fibonacci Numbers" className="cyber-input" value={codeTitle} onChange={(e) => setCodeTitle(e.target.value)} />
        </div>
        <div>
          <label className="cyber-label">Module Selection</label>
          <select className="cyber-select" value={codeModule} onChange={(e) => setCodeModule(e.target.value)}>
            {filteredModules.length > 0 ? filteredModules.map(m => (
              <option key={m.moduleId || m.moduleName || m.title} value={m.moduleName || m.moduleId || m.title}>
                {m.moduleName || m.title || m.moduleId}
              </option>
            )) : (
              <>
                <option value="Module 1">Module 1</option>
                <option value="Module 2">Module 2</option>
                <option value="Module 3">Module 3</option>
              </>
            )}
            <option value="Other">Other (Manual Entry)</option>
          </select>
          {filteredModules.length === 0 && (
            <p style={{ marginTop: '8px', ...styles.muted }}>
              No modules are registered for this department, so please enter one manually.
            </p>
          )}
        </div>
      </div>

      {codeModule === 'Other' && (
        <div>
          <label className="cyber-label">Custom Module Name</label>
          <input type="text" placeholder="e.g. Advanced Python" className="cyber-input" value={customModule} onChange={(e) => setCustomModule(e.target.value)} />
        </div>
      )}

      <div>
        <label className="cyber-label">Problem Description</label>
        <textarea rows={6} placeholder="Write instructions, constraints, and inputs..." className="cyber-input" style={{ fontFamily: 'var(--font-cyber)', resize: 'vertical' }} value={codeDesc} onChange={(e) => setCodeDesc(e.target.value)} />
      </div>

      <div style={styles.twoCol}>
        <div>
          <label className="cyber-label">Difficulty</label>
          <select className="cyber-select" value={codeDiff} onChange={(e) => setCodeDiff(e.target.value)}>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>
        <div>
          <label className="cyber-label">Primary Language Sandbox</label>
          <select className="cyber-select" value={codeLang} onChange={(e) => setCodeLang(e.target.value)}>
            <option value="JavaScript">JavaScript</option>
            <option value="Python">Python</option>
            <option value="Java">Java</option>
          </select>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px', marginTop: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <label className="cyber-label" style={{ margin: 0 }}>Test Cases</label>
          <button
            type="button"
            onClick={() => setTestCases([...testCases, { input: '', output: '' }])}
            className="btn-cyber-outline"
            style={{ padding: '6px 12px', fontSize: '12px' }}
          >
            + Add Test Case
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {testCases.map((tc, index) => (
            <div key={index} style={styles.testCaseRow}>
              <div style={{ flex: 1 }}>
                <label className="cyber-label" style={{ fontSize: '11px' }}>Input {index + 1}</label>
                <textarea rows={2} placeholder="e.g. 5" className="cyber-input" value={tc.input} onChange={(e) => {
                  const newTc = [...testCases];
                  newTc[index].input = e.target.value;
                  setTestCases(newTc);
                }} style={{ resize: 'vertical' }} />
              </div>
              <div style={{ flex: 1 }}>
                <label className="cyber-label" style={{ fontSize: '11px' }}>Expected Output {index + 1}</label>
                <textarea rows={2} placeholder="e.g. 120" className="cyber-input" value={tc.output} onChange={(e) => {
                  const newTc = [...testCases];
                  newTc[index].output = e.target.value;
                  setTestCases(newTc);
                }} style={{ resize: 'vertical' }} />
              </div>
              {testCases.length > 1 && (
                <button
                  type="button"
                  onClick={() => { const newTc = testCases.filter((_, i) => i !== index); setTestCases(newTc); }}
                  style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', color: '#ef4444', padding: '8px', borderRadius: '6px', cursor: 'pointer', marginTop: '22px' }}
                  title="Remove Test Case"
                >
                  X
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <button type="submit" className="btn-neon" style={{ marginTop: '20px', padding: '14px', fontSize: '16px' }}>Publish Coding Problem</button>
    </form>
  </div>
);

export default StaffAddCoding;
