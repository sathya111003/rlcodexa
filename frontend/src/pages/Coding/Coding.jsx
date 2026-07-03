import React from 'react';
import { useCoding } from './useCoding';
import LanguageSelector from './components/LanguageSelector';
import ModuleSelector from './components/ModuleSelector';
import CodingWorkspace from './components/CodingWorkspace';
import { CODING_LANGUAGES } from '../../data/codingModules';

const Coding = ({ setCurrentPage }) => {
  const {
    selectedLanguage,
    selectedModule,
    selectedSubModule,
    selectedSubSubModule,
    language,
    handleSelectLanguage,
    handleSelectModule,
    handleSelectSubModule,
    handleSelectSubSubModule,
    handleExitWorkspace,
    handleBack
  } = useCoding({ setCurrentPage });

  // 1. CODING WORKSPACE VIEW (Active Question Playground)
  const activeSub = selectedSubSubModule || selectedSubModule;
  const hasQuestions = activeSub && activeSub.questions && activeSub.questions.length > 0;
  const isWorkspaceActive = hasQuestions && (!selectedSubModule.subModules || selectedSubSubModule);

  if (isWorkspaceActive) {
    return (
      <CodingWorkspace
        selectedSubSubModule={selectedSubSubModule}
        selectedSubModule={selectedSubModule}
        language={language}
        selectedLanguage={selectedLanguage}
        onExitWorkspace={handleExitWorkspace}
      />
    );
  }

  // 2. CURRICULUM SELECTORS (Language, Module, Topic)
  if (!selectedLanguage) {
    return (
      <LanguageSelector
        languages={CODING_LANGUAGES}
        onSelectLanguage={handleSelectLanguage}
      />
    );
  }

  return (
    <ModuleSelector
      selectedLanguage={selectedLanguage}
      selectedModule={selectedModule}
      selectedSubModule={selectedSubModule}
      onSelectModule={handleSelectModule}
      onSelectSubModule={handleSelectSubModule}
      onSelectSubSubModule={handleSelectSubSubModule}
      onBack={handleBack}
    />
  );
};

export default React.memo(Coding);
