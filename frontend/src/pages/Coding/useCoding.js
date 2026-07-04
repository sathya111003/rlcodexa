import { useState, useEffect, useContext, useCallback } from 'react';
import { AuthContext, DataContext } from '../../context';

export const useCoding = ({ setCurrentPage }) => {
  const { currentUser } = useContext(AuthContext);
  const { addActivityLog, completedModules } = useContext(DataContext);

  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [selectedModule, setSelectedModule] = useState(null);
  const [selectedSubModule, setSelectedSubModule] = useState(null);
  const [selectedSubSubModule, setSelectedSubSubModule] = useState(null);
  const [language, setLanguage] = useState('python');

  // Arena-specific state
  const [selectedConcept, setSelectedConcept] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);

  // Verify auth on mount
  useEffect(() => {
    if (!currentUser) {
      setCurrentPage('dashboard');
      return;
    }
    addActivityLog(currentUser.name, "student", "CODING_START", "Opened Code Sandbox.");
  }, [currentUser, setCurrentPage, addActivityLog]);

  const handleSelectLanguage = useCallback((lang) => {
    setSelectedLanguage(lang);
    setLanguage(lang.id === 'javascript' ? 'javascript' : lang.id === 'java' ? 'java' : lang.id === 'sql' ? 'sql' : 'python');
    addActivityLog(currentUser?.name, "student", "CODING_LANGUAGE", `Selected language: ${lang.title}`);
  }, [currentUser, addActivityLog]);

  const handleSelectConcept = useCallback((concept) => {
    setSelectedConcept(concept);
    addActivityLog(currentUser?.name, "student", "CODING_CONCEPT", `Selected concept: ${concept.title}`);
  }, [currentUser, addActivityLog]);

  const handleSelectTopic = useCallback((topic) => {
    setSelectedTopic(topic);
    addActivityLog(currentUser?.name, "student", "CODING_TOPIC", `Selected topic: ${topic.title}`);
  }, [currentUser, addActivityLog]);

  const handleSelectModule = useCallback((mod) => {
    setSelectedModule(mod);
    addActivityLog(currentUser?.name, "student", "CODING_MODULE", `Selected module: ${mod.title}`);
  }, [currentUser, addActivityLog]);

  const handleSelectSubModule = useCallback((sm) => {
    if (sm.subModules) {
      setSelectedSubModule(sm);
    } else {
      setSelectedSubModule(sm);
    }
    addActivityLog(currentUser?.name, "student", "CODING_SUBMODULE", `Selected sub-module: ${sm.title}`);
  }, [currentUser, addActivityLog]);

  const handleSelectSubSubModule = useCallback((ssm) => {
    setSelectedSubSubModule(ssm);
    addActivityLog(currentUser?.name, "student", "CODING_SUBMODULE", `Selected topic: ${ssm.title}`);
  }, [currentUser, addActivityLog]);

  const handleExitWorkspace = useCallback(() => {
    if (selectedConcept) {
      // Arena mode: go back to module list within topic
      setSelectedModule(null);
      setSelectedSubModule(null);
    } else {
      // Classic mode: go back to sub-module list
      setSelectedSubSubModule(null);
      setSelectedSubModule(null);
    }
  }, [selectedConcept]);

  const handleBack = useCallback(() => {
    if (selectedSubSubModule) {
      setSelectedSubSubModule(null);
    } else if (selectedSubModule) {
      setSelectedSubModule(null);
    } else if (selectedModule && selectedTopic) {
      setSelectedModule(null);
    } else if (selectedTopic) {
      setSelectedTopic(null);
    } else if (selectedConcept) {
      setSelectedConcept(null);
    } else if (selectedLanguage) {
      setSelectedLanguage(null);
    }
  }, [selectedSubSubModule, selectedSubModule, selectedModule, selectedTopic, selectedConcept, selectedLanguage]);

  // Check if a module in the arena is unlocked
  const isModuleUnlocked = useCallback((topicModules, mod) => {
    const sorted = [...topicModules].sort((a, b) => a.order - b.order);
    const idx = sorted.findIndex(m => m.id === mod.id);
    if (idx === 0) return true;
    const prevModule = sorted[idx - 1];
    return !!completedModules[`coding_arena_${prevModule.id}`];
  }, [completedModules]);

  return {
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
  };
};
