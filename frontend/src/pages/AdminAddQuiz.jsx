import React from 'react';
import { styles } from './AdminPortalStyle';

const AdminAddQuiz = ({
  assessments, selectedAssessmentId, setSelectedAssessmentId,
  qModule, setQModule, quizQ, setQuizQ, quizOptA, setQuizOptA,
  quizOptB, setQuizOptB, quizOptC, setQuizOptC, quizOptD, setQuizOptD,
  quizAns, setQuizAns, handleAddQuizQuestion,
}) => (
  <div className="glass-panel" style={styles.panelLg}>
    <h2 style={styles.pageHeaderTitle}>Upload MCQ Quiz Question</h2>
    <form onSubmit={handleAddQuizQuestion} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '600px' }}>
      <div>
        <label className="cyber-label">Select Associated Quiz Assessment</label>
        <select className="cyber-select" value={selectedAssessmentId} onChange={(e) => setSelectedAssessmentId(e.target.value)}>
          {assessments.filter(a => a.type === 'Quiz').map((a, i) => (
            <option key={i} value={a.assessmentId}>{a.title} ({a.assessmentId})</option>
          ))}
          {assessments.filter(a => a.type === 'Quiz').length === 0 && (
            <option value="ASM001">Java Fundamentals Quiz (ASM001)</option>
          )}
        </select>
      </div>

      <div>
        <label className="cyber-label">Select Module</label>
        <select className="cyber-select" value={qModule} onChange={(e) => setQModule(e.target.value)}>
          <option value="Module 1">Module 1</option>
          <option value="Module 2">Module 2</option>
          <option value="Module 3">Module 3</option>
          <option value="Module 4">Module 4</option>
          <option value="Module 5">Module 5</option>
        </select>
      </div>

      <div>
        <label className="cyber-label">Question Text</label>
        <input type="text" placeholder="e.g. What does JVM stand for?" className="cyber-input" value={quizQ} onChange={(e) => setQuizQ(e.target.value)} />
      </div>

      <div style={styles.twoCol}>
        <div>
          <label className="cyber-label">Option A</label>
          <input type="text" className="cyber-input" value={quizOptA} onChange={(e) => setQuizOptA(e.target.value)} />
        </div>
        <div>
          <label className="cyber-label">Option B</label>
          <input type="text" className="cyber-input" value={quizOptB} onChange={(e) => setQuizOptB(e.target.value)} />
        </div>
        <div>
          <label className="cyber-label">Option C</label>
          <input type="text" className="cyber-input" value={quizOptC} onChange={(e) => setQuizOptC(e.target.value)} />
        </div>
        <div>
          <label className="cyber-label">Option D</label>
          <input type="text" className="cyber-input" value={quizOptD} onChange={(e) => setQuizOptD(e.target.value)} />
        </div>
      </div>

      <div>
        <label className="cyber-label">Correct Answer (Write exact text matching the option)</label>
        <input type="text" placeholder="e.g. Java Virtual Machine" className="cyber-input" value={quizAns} onChange={(e) => setQuizAns(e.target.value)} />
      </div>

      <button type="submit" className="btn-neon" style={{ marginTop: '10px' }}>Upload Question</button>
    </form>
  </div>
);

export default AdminAddQuiz;
