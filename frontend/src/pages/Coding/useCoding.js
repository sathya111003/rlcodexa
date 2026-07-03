import { useState, useEffect, useContext, useCallback } from 'react';
import { AssessmentContext } from '../../context/AssessmentContext';

export const useCoding = ({ setCurrentPage }) => {
  const { currentUser, addActivityLog } = useContext(AssessmentContext);

  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [selectedModule, setSelectedModule] = useState(null);
  const [selectedSubModule, setSelectedSubModule] = useState(null);
  const [selectedSubSubModule, setSelectedSubSubModule] = useState(null);
  const [language, setLanguage] = useState('python');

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
    setSelectedSubModule(null);
    setSelectedSubSubModule(null);
  }, []);

  const handleBack = useCallback(() => {
    if (selectedSubSubModule) {
      setSelectedSubSubModule(null);
    } else if (selectedSubModule) {
      setSelectedSubModule(null);
    } else if (selectedModule) {
      setSelectedModule(null);
    } else if (selectedLanguage) {
      setSelectedLanguage(null);
    }
  }, [selectedSubSubModule, selectedSubModule, selectedModule, selectedLanguage]);

  return {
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
  };
};
