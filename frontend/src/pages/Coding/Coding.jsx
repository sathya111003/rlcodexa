import React from 'react';
import { useCoding } from './useCoding';
import LanguageSelector from './components/LanguageSelector';
import ModuleSelector from './components/ModuleSelector';
import CodingWorkspace from './components/CodingWorkspace';
import ConceptSelector from './components/ConceptSelector';
import ArenaTopicList from './components/ArenaTopicList';
import ArenaModuleList from './components/ArenaModuleList';
import { CODING_LANGUAGES } from '../../data/codingModules';
import { PYTHON_CONCEPTS } from '../../data/codingArena';

const Coding = ({ setCurrentPage }) => {
  const {
    selectedLanguage,
    selectedModule,
    selectedSubModule,
    selectedSubSubModule,
    selectedConcept,
    selectedTopic,
    language,
    completedModules,
    handleSelectLanguage,
    handleSelectConcept,
    handleSelectTopic,
    handleSelectModule,
    handleSelectSubModule,
    handleSelectSubSubModule,
    handleExitWorkspace,
    handleBack,
    isModuleUnlocked
  } = useCoding({ setCurrentPage });

  const isPython = selectedLanguage?.id === 'python';

  // 1. WORKSPACE VIEW — Active question playground
  const activeSub = selectedSubSubModule || selectedSubModule;
  const hasQuestions = activeSub && activeSub.questions && activeSub.questions.length > 0;
  const isWorkspaceActive = hasQuestions && (!selectedSubModule?.subModules || selectedSubSubModule);

  if (isWorkspaceActive) {
    return (
      <CodingWorkspace
        selectedSubSubModule={selectedSubSubModule}
        selectedSubModule={selectedSubModule}
        selectedConcept={selectedConcept}
        selectedTopic={selectedTopic}
        language={language}
        selectedLanguage={selectedLanguage}
        onExitWorkspace={handleExitWorkspace}
      />
    );
  }

  // 2. ARENA: MODULE SELECTION (topic selected, showing modules within topic)
  if (isPython && selectedTopic && !selectedModule) {
    return (
      <ArenaModuleList
        selectedConcept={selectedConcept}
        selectedTopic={selectedTopic}
        modules={selectedTopic.modules}
        onSelectModule={(mod) => {
          handleSelectModule(mod);
          handleSelectSubModule(mod);
        }}
        onBack={handleBack}
        isModuleUnlocked={isModuleUnlocked}
        completedModules={completedModules}
      />
    );
  }

  // 3. ARENA: TOPIC SELECTION (concept selected, showing topics within concept)
  if (isPython && selectedConcept && !selectedTopic) {
    return (
      <ArenaTopicList
        selectedConcept={selectedConcept}
        onSelectTopic={(topic) => handleSelectTopic(topic)}
        onBack={handleBack}
        completedModules={completedModules}
      />
    );
  }

  // 4. ARENA: CONCEPT SELECTION (python selected, showing concepts)
  if (isPython && !selectedConcept) {
    return (
      <ConceptSelector
        concepts={PYTHON_CONCEPTS}
        onSelectConcept={handleSelectConcept}
        onBack={handleBack}
        completedModules={completedModules}
      />
    );
  }

  // 5. CLASSIC FLOW: Language selection or module browsing for non-Python
  if (!selectedLanguage) {
    return (
      <LanguageSelector
        languages={CODING_LANGUAGES}
        onSelectLanguage={handleSelectLanguage}
      />
    );
  }

  // 6. CLASSIC: Module browsing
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
