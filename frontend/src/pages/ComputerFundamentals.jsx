import React, { useContext } from 'react';
import { DataContext } from '../context';
import { Monitor, ArrowLeft } from 'lucide-react';
import { CF_MODULES } from '../data/computerFundamentals';
import { useAssessment } from '../hooks/useAssessment';
import ModuleSelection from '../components/quiz/ModuleSelection';
import SubModuleSelection from '../components/quiz/SubModuleSelection';
import GroupSelection from '../components/quiz/GroupSelection';
import QuestionView from '../components/quiz/QuestionView';
import TestRules from '../components/TestRules';

const ComputerFundamentals = ({ setCurrentPage }) => {
  const { addActivityLog } = useContext(DataContext);
  const [rulesAccepted, setRulesAccepted] = React.useState(false);

  const {
    selectedModule, setSelectedModule,
    selectedSubModule, setSelectedSubModule,
    selectedGroup, setSelectedGroup,
    currentIdx,
    selectedAnswers,
    submitted,
    score,
    activeQuestions,
    completionId,
    isSubModuleComplete,
    subModuleQsCount,
    isModuleComplete,
    isGroupComplete,
    handleSelectAnswer,
    handleSubmit,
    handleNext,
    handlePrev,
    handleBackToModules,
    handleBackToTopics,
    handleBackToSubModules,
  } = useAssessment({ setCurrentPage, addActivityLog, moduleType: 'computer-fundamentals' });

  // Reset rules accepted state when selection changes or test is submitted
  React.useEffect(() => {
    if (!selectedSubModule || (selectedSubModule.groups && !selectedGroup) || submitted) {
      setRulesAccepted(false);
    }
  }, [selectedSubModule, selectedGroup, submitted]);

  if (!selectedModule) {
    return (
      <div>
        <button
          onClick={() => setCurrentPage('quizhub')}
          className="btn-neon"
          style={{ padding: '8px 16px', fontSize: '13px', marginBottom: '16px', borderColor: 'var(--primary-blue)', color: '#fff' }}
        >
          <ArrowLeft size={14} style={{ marginRight: '6px' }} /> Back to Quiz Hub
        </button>
        <div className="page-header" style={{ marginBottom: '20px' }}>
          <div>
            <div className="cyber-badge" style={{ marginBottom: '8px' }}>
              <Monitor size={12} style={{ marginRight: '4px' }} /> COMPUTER FUNDAMENTALS ASSESSMENT
            </div>
            <h1 className="page-title">
              Computer <span>Fundamentals</span>
            </h1>
          </div>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px' }}>
          Select a module to begin. Each module contains sub-modules with grouped topics and real question counts.
        </p>
        <ModuleSelection
          modules={CF_MODULES}
          onSelectModule={setSelectedModule}
          isModuleComplete={isModuleComplete}
        />
      </div>
    );
  }

  if (!selectedSubModule) {
    return (
      <SubModuleSelection
        module={selectedModule}
        onSelectSubModule={setSelectedSubModule}
        onBack={handleBackToTopics}
        isSubModuleComplete={isSubModuleComplete}
        subModuleQsCount={subModuleQsCount}
      />
    );
  }

  if (selectedSubModule.groups && !selectedGroup) {
    return (
      <GroupSelection
        subModule={selectedSubModule}
        onSelectGroup={setSelectedGroup}
        onBack={handleBackToModules}
        isGroupComplete={isGroupComplete}
      />
    );
  }

  const currentQuestion = activeQuestions[currentIdx];
  const progressPct = ((currentIdx + 1) / activeQuestions.length) * 100;

  if (!rulesAccepted && !submitted) {
    return (
      <TestRules
        title={`${selectedSubModule?.title || 'Computer Fundamentals'} Test`}
        duration="15 Mins"
        questionsCount={activeQuestions.length}
        onAccept={() => setRulesAccepted(true)}
      />
    );
  }

  return (
    <QuestionView
      selectedModule={selectedModule}
      selectedSubModule={selectedSubModule}
      selectedGroup={selectedGroup}
      activeQuestions={activeQuestions}
      currentIdx={currentIdx}
      currentQuestion={currentQuestion}
      progressPct={progressPct}
      selectedAnswers={selectedAnswers}
      completionId={completionId}
      submitted={submitted}
      score={score}
      onSelectAnswer={handleSelectAnswer}
      onSubmit={handleSubmit}
      onNext={handleNext}
      onPrev={handlePrev}
      onBack={handleBackToModules}
      onBackToTopics={handleBackToTopics}
    />
  );
};

export default ComputerFundamentals;
