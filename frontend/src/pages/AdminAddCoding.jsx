import React from 'react';
import { styles } from './AdminPortalStyle';

const AdminAddCoding = ({
  codeTitle, setCodeTitle, codeDesc, setCodeDesc, codeDiff, setCodeDiff,
  codeLang, setCodeLang, tcInput, setTcInput, tcOutput, setTcOutput,
  codeModule, setCodeModule, handleAddCodingQuestion,
}) => (
  <div className="glass-panel" style={styles.panelLg}>
    <h2 style={styles.pageHeaderTitle}>Upload Coding Challenge Problem</h2>
    <form onSubmit={handleAddCodingQuestion} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '600px' }}>
      <div>
        <label className="cyber-label">Challenge Title</label>
        <input type="text" placeholder="e.g. Fibonacci Numbers" className="cyber-input" value={codeTitle} onChange={(e) => setCodeTitle(e.target.value)} />
      </div>

      <div>
        <label className="cyber-label">Select Module</label>
        <select className="cyber-select" value={codeModule} onChange={(e) => setCodeModule(e.target.value)}>
          <option value="Module 1">Module 1</option>
          <option value="Module 2">Module 2</option>
          <option value="Module 3">Module 3</option>
          <option value="Module 4">Module 4</option>
          <option value="Module 5">Module 5</option>
        </select>
      </div>

      <div>
        <label className="cyber-label">Problem Description</label>
        <textarea rows={4} placeholder="Write instructions, constraints, and inputs..." className="cyber-input" style={{ fontFamily: 'var(--font-cyber)', resize: 'vertical' }} value={codeDesc} onChange={(e) => setCodeDesc(e.target.value)} />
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

      <div style={styles.twoCol}>
        <div>
          <label className="cyber-label">Test Case Input</label>
          <input type="text" placeholder="e.g. 5" className="cyber-input" value={tcInput} onChange={(e) => setTcInput(e.target.value)} />
        </div>
        <div>
          <label className="cyber-label">Expected Output</label>
          <input type="text" placeholder="e.g. 5" className="cyber-input" value={tcOutput} onChange={(e) => setTcOutput(e.target.value)} />
        </div>
      </div>

      <button type="submit" className="btn-neon" style={{ marginTop: '10px' }}>Publish Problem</button>
    </form>
  </div>
);

export default AdminAddCoding;
