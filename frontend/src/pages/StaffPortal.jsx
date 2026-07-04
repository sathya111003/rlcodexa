import React from 'react';
import { ClipboardList } from 'lucide-react';
import BulkUpload from '../components/BulkUpload';
import useStaffPortal from './useStaffPortal';
import StaffDirectory from './StaffDirectory';
import StaffAnswerKeys from './StaffAnswerKeys';
import StaffAddQuiz from './StaffAddQuiz';
import StaffAddCoding from './StaffAddCoding';
import StaffEvaluations from './StaffEvaluations';

const TABS = [
  { key: 'directory', label: 'Student Cohorts' },
  { key: 'keys', label: 'Teaching Answer Key' },
  { key: 'addquiz', label: 'Add MCQ Question' },
  { key: 'addcoding', label: 'Add Coding Task' },
  { key: 'evals', label: 'Evaluate Submissions' },
  { key: 'bulk', label: 'Bulk Upload' },
];

const StaffPortal = ({ mode }) => {
  const h = useStaffPortal({ mode });

  const renderTab = () => {
    switch (h.activeTab) {
      case 'directory':
        return <StaffDirectory
          departments={h.departments} filteredStudents={h.filteredStudents}
          selectedDept={h.selectedDept} setSelectedDept={h.setSelectedDept}
          handleToggleModule={h.handleToggleModule}
        />;
      case 'keys':
        return <StaffAnswerKeys
          activeKeySubTab={h.activeKeySubTab} setActiveKeySubTab={h.setActiveKeySubTab}
          selectedAssessmentId={h.selectedAssessmentId} setSelectedAssessmentId={h.setSelectedAssessmentId}
          keysLoading={h.keysLoading} mcqQuestions={h.mcqQuestions} codingQuestions={h.codingQuestions}
        />;
      case 'addquiz':
        return <StaffAddQuiz
          assessments={h.assessments} filteredModules={h.filteredModules}
          selectedAssessmentId={h.selectedAssessmentId} setSelectedAssessmentId={h.setSelectedAssessmentId}
          quizModule={h.quizModule} setQuizModule={h.setQuizModule}
          customQuizModule={h.customQuizModule} setCustomQuizModule={h.setCustomQuizModule}
          quizQ={h.quizQ} setQuizQ={h.setQuizQ}
          quizOptA={h.quizOptA} setQuizOptA={h.setQuizOptA}
          quizOptB={h.quizOptB} setQuizOptB={h.setQuizOptB}
          quizOptC={h.quizOptC} setQuizOptC={h.setQuizOptC}
          quizOptD={h.quizOptD} setQuizOptD={h.setQuizOptD}
          quizAns={h.quizAns} setQuizAns={h.setQuizAns}
          newModuleName={h.newModuleName} setNewModuleName={h.setNewModuleName}
          newModuleDept={h.newModuleDept} setNewModuleDept={h.setNewModuleDept}
          newSubModuleName={h.newSubModuleName} setNewSubModuleName={h.setNewSubModuleName}
          newSubIsGrouped={h.newSubIsGrouped} setNewSubIsGrouped={h.setNewSubIsGrouped}
          newSubGroups={h.newSubGroups} setNewSubGroups={h.setNewSubGroups}
          newSubQsPerGroup={h.newSubQsPerGroup} setNewSubQsPerGroup={h.setNewSubQsPerGroup}
          handleAddQuizQuestion={h.handleAddQuizQuestion}
          handleCreateModule={h.handleCreateModule}
          handleCreateSubModule={h.handleCreateSubModule}
          departments={h.departments}
        />;
      case 'addcoding':
        return <StaffAddCoding
          filteredModules={h.filteredModules}
          codeTitle={h.codeTitle} setCodeTitle={h.setCodeTitle}
          codeDesc={h.codeDesc} setCodeDesc={h.setCodeDesc}
          codeDiff={h.codeDiff} setCodeDiff={h.setCodeDiff}
          codeLang={h.codeLang} setCodeLang={h.setCodeLang}
          testCases={h.testCases} setTestCases={h.setTestCases}
          codeModule={h.codeModule} setCodeModule={h.setCodeModule}
          customModule={h.customModule} setCustomModule={h.setCustomModule}
          handleAddCodingQuestion={h.handleAddCodingQuestion}
        />;
      case 'evals':
        return <StaffEvaluations submissions={h.submissions} />;
      case 'bulk':
        return (
          <div className="glass-panel" style={{ padding: '24px' }}>
            <BulkUpload />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div>
      <div className="page-header" style={{ marginBottom: '20px' }}>
        <div>
          <div className="cyber-badge" style={{ marginBottom: '8px' }}>
            <ClipboardList size={12} style={{ marginRight: '4px' }} /> ACADEMIC INSTRUCTOR PORTAL
          </div>
          <h1 className="page-title">
            Trainer <span>{h.activeTab.toUpperCase()} View</span>
          </h1>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', flexWrap: 'wrap' }}>
        {TABS.map(tab => (
          <button
            key={tab.key}
            onClick={() => h.setActiveTab(tab.key)}
            className="btn-cyber-outline"
            style={{ padding: '8px 16px', fontSize: '13px', background: h.activeTab === tab.key ? 'rgba(0, 191, 255, 0.1)' : 'transparent' }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {renderTab()}
    </div>
  );
};

export default StaffPortal;
