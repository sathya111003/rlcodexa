import React from 'react';
import { styles } from './StaffPortalStyle';

const StaffAddQuiz = ({
  assessments, filteredModules, selectedAssessmentId, setSelectedAssessmentId,
  quizModule, setQuizModule, customQuizModule, setCustomQuizModule,
  quizQ, setQuizQ, quizOptA, setQuizOptA, quizOptB, setQuizOptB,
  quizOptC, setQuizOptC, quizOptD, setQuizOptD, quizAns, setQuizAns,
  newModuleName, setNewModuleName, newModuleDept, setNewModuleDept,
  newSubModuleName, setNewSubModuleName, newSubIsGrouped, setNewSubIsGrouped,
  newSubGroups, setNewSubGroups, newSubQsPerGroup, setNewSubQsPerGroup,
  handleAddQuizQuestion, handleCreateModule, handleCreateSubModule,
  departments,
}) => (
  <div className="glass-panel" style={styles.panel}>
    <h2 style={styles.sectionTitle}>Upload MCQ Quiz Question</h2>
    <form onSubmit={handleAddQuizQuestion} style={styles.formStack}>
      <div style={styles.twoCol}>
        <div>
          <label className="cyber-label">Select Associated Quiz Assessment</label>
          <select className="cyber-select" value={selectedAssessmentId} onChange={(e) => setSelectedAssessmentId(e.target.value)}>
            {assessments.map((a, i) => (
              <option key={i} value={a.assessmentId}>{a.title} ({a.assessmentId})</option>
            ))}
            {assessments.length === 0 && (
              <option value="ASM001">Java Fundamentals Quiz (ASM001)</option>
            )}
          </select>
        </div>
        <div>
          <label className="cyber-label">Module Assignment</label>
          <select className="cyber-select" value={quizModule} onChange={(e) => setQuizModule(e.target.value)}>
            {filteredModules.length > 0 ? filteredModules.map((m, i) => (
              <option key={i} value={m.moduleName || m.moduleId || m.title || `module-${i}`}>
                {m.moduleName || m.moduleId || m.title}
              </option>
            )) : (
              <>
                <option value="Java Fundamentals">Java Fundamentals</option>
                <option value="Control Flow">Control Flow</option>
                <option value="Data Structures">Data Structures</option>
              </>
            )}
            <option value="Other">Other (manual)</option>
          </select>
          {filteredModules.length === 0 && (
            <p style={{ marginTop: '8px', ...styles.muted }}>
              No modules found for the selected department. Create one below or choose Other to assign manually.
            </p>
          )}
        </div>
      </div>

      {quizModule === 'Other' && (
        <div>
          <label className="cyber-label">Custom Module Name</label>
          <input type="text" placeholder="e.g. Recursion" className="cyber-input" value={customQuizModule} onChange={(e) => setCustomQuizModule(e.target.value)} />
        </div>
      )}

      <div style={styles.formSection}>
        <h3 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '12px' }}>Create a new department module</h3>
        <div style={styles.twoCol}>
          <div>
            <label className="cyber-label">Module Name</label>
            <input type="text" placeholder="e.g. Object Oriented Programming" className="cyber-input" value={newModuleName} onChange={(e) => setNewModuleName(e.target.value)} />
          </div>
          <div>
            <label className="cyber-label">Department</label>
            <select className="cyber-select" value={newModuleDept} onChange={(e) => setNewModuleDept(e.target.value)}>
              {departments.map((d, idx) => (
                <option key={idx} value={d.departmentName || d.departmentId}>{d.departmentName || d.departmentId}</option>
              ))}
            </select>
          </div>
        </div>
        <button type="button" onClick={handleCreateModule} className="btn-cyber-outline" style={{ marginTop: '15px', width: 'fit-content' }}>
          Add Module
        </button>

        <div style={{ marginTop: '18px', ...styles.divider }}>
          <h4 style={{ fontSize: '13px', fontWeight: '700', marginBottom: '8px' }}>Create Sub-Module / Group</h4>
          <div style={styles.twoCol}>
            <div>
              <label className="cyber-label">Attach To Module</label>
              <select className="cyber-select" value={quizModule} onChange={(e) => setQuizModule(e.target.value)}>
                {filteredModules.length > 0 ? filteredModules.map((m, i) => (
                  <option key={i} value={m.moduleName || m.moduleId || m.title || `module-${i}`}>
                    {m.moduleName || m.moduleId || m.title}
                  </option>
                )) : (
                  <option value="">No modules available</option>
                )}
              </select>
            </div>
            <div>
              <label className="cyber-label">Sub-Module Name</label>
              <input type="text" className="cyber-input" value={newSubModuleName} onChange={(e) => setNewSubModuleName(e.target.value)} placeholder="e.g. Basics & Properties" />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '12px', alignItems: 'center' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" checked={newSubIsGrouped} onChange={(e) => setNewSubIsGrouped(e.target.checked)} />
              <span style={{ fontSize: '13px' }}>Create as grouped sub-module (multiple topic groups)</span>
            </label>
          </div>
          <div style={styles.twoCol}>
            <div>
              <label className="cyber-label">Groups (if grouped)</label>
              <input type="number" min={1} className="cyber-input" value={newSubGroups} onChange={(e) => setNewSubGroups(Number(e.target.value))} />
            </div>
            <div>
              <label className="cyber-label">Questions per group / sub-module</label>
              <input type="number" min={1} className="cyber-input" value={newSubQsPerGroup} onChange={(e) => setNewSubQsPerGroup(Number(e.target.value))} />
            </div>
          </div>
          <div style={{ marginTop: '12px' }}>
            <button type="button" onClick={handleCreateSubModule} className="btn-cyber-outline">Create Sub-Module / Groups</button>
          </div>
        </div>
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

export default StaffAddQuiz;
