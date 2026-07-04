import React from 'react';
import { useCoding } from './useCoding';
import LanguageSelector from './components/LanguageSelector';
import ModuleSelector from './components/ModuleSelector';
import CodingWorkspace from './components/CodingWorkspace';
import ConceptSelector from './components/ConceptSelector';
import ArenaTopicList from './components/ArenaTopicList';
import ArenaModuleList from './components/ArenaModuleList';
import { CODING_LANGUAGES } from '../../data/codingModules';
import { PYTHON_CONCEPTS, JAVA_CONCEPTS, SQL_CONCEPTS, JS_CONCEPTS, DSA_CONCEPTS } from '../../data/codingArena';

const CONCEPT_MAP = {
  python: PYTHON_CONCEPTS,
  java: JAVA_CONCEPTS,
  sql: SQL_CONCEPTS,
  javascript: JS_CONCEPTS,
  dsa: DSA_CONCEPTS
};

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

  const arenaConcepts = selectedLanguage && CONCEPT_MAP[selectedLanguage.id];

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
  if (arenaConcepts && selectedTopic && !selectedModule) {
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
  if (arenaConcepts && selectedConcept && !selectedTopic) {
    return (
      <ArenaTopicList
        selectedConcept={selectedConcept}
        onSelectTopic={(topic) => handleSelectTopic(topic)}
        onBack={handleBack}
        completedModules={completedModules}
      />
    );
  }

  // 4. ARENA: CONCEPT SELECTION (language with arena data selected)
  if (arenaConcepts && !selectedConcept) {
    return (
      <ConceptSelector
        concepts={arenaConcepts}
        onSelectConcept={handleSelectConcept}
        onBack={handleBack}
        completedModules={completedModules}
      />
    );
  }

  // 5. CLASSIC FLOW: Language selection
  if (!selectedLanguage) {
    return (
      <LanguageSelector
        languages={CODING_LANGUAGES}
        onSelectLanguage={handleSelectLanguage}
      />
    );
  }

  // 6. CLASSIC: Module browsing (languages without arena data fall through here)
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
