import { useState, useEffect } from 'react';
import * as staffService from '../shared/services/staffService';

const useStaffQuestions = ({ assessments, filteredModules, isOnline }) => {

  const [activeSubTab, setActiveSubTab] = useState('bank');
  const [activeKeyTab, setActiveKeyTab] = useState('mcq');

  // MCQ form
  const [selectedAssessmentId, setSelectedAssessmentId] = useState('');
  const [quizModule, setQuizModule] = useState('');
  const [customQuizModule, setCustomQuizModule] = useState('');
  const [quizQ, setQuizQ] = useState('');
  const [quizOptA, setQuizOptA] = useState('');
  const [quizOptB, setQuizOptB] = useState('');
  const [quizOptC, setQuizOptC] = useState('');
  const [quizOptD, setQuizOptD] = useState('');
  const [quizAns, setQuizAns] = useState('');

  // Coding form
  const [codeTitle, setCodeTitle] = useState('');
  const [codeDesc, setCodeDesc] = useState('');
  const [codeDiff, setCodeDiff] = useState('Easy');
  const [codeLang, setCodeLang] = useState('JavaScript');
  const [testCases, setTestCases] = useState([{ input: '', output: '' }]);
  const [codeModule, setCodeModule] = useState('');
  const [customModule, setCustomModule] = useState('');

  // Answer keys
  const [mcqQuestions, setMcqQuestions] = useState([]);
  const [codingQuestions, setCodingQuestions] = useState([]);
  const [keysLoading, setKeysLoading] = useState(false);

  useEffect(() => {
    if (assessments.length > 0 && !selectedAssessmentId) {
      setSelectedAssessmentId(assessments[0].assessmentId);
    }
  }, [assessments, selectedAssessmentId]);

  useEffect(() => {
    if (filteredModules.length > 0 && !quizModule) {
      setQuizModule(filteredModules[0].moduleName || filteredModules[0].moduleId || '');
    }
  }, [filteredModules, quizModule]);

  const loadAnswerKeys = async () => {
    setKeysLoading(true);
    if (isOnline) {
      try {
        const codData = await staffService.fetchCodingQuestions();
        setCodingQuestions(Array.isArray(codData) ? codData : []);
        if (selectedAssessmentId) {
          const quizData = await staffService.fetchQuizQuestions(selectedAssessmentId);
          setMcqQuestions(Array.isArray(quizData) ? quizData : []);
        }
      } catch { /* ignore */ }
    } else {
      const bulkData = JSON.parse(localStorage.getItem('codegate_v2_bulk_questions') || '[]');
      setCodingQuestions(bulkData.filter(q => q.type === 'coding'));
      setMcqQuestions(bulkData.filter(q => q.type === 'mcq' || !q.type));
    }
    setKeysLoading(false);
  };

  useEffect(() => {
    if (activeSubTab === 'keys') loadAnswerKeys();
  }, [activeSubTab, selectedAssessmentId, isOnline]);

  const handleAddQuiz = async (e) => {
    e.preventDefault();
    const selectedModule = quizModule === 'Other' ? customQuizModule.trim() : quizModule;
    if (!selectedAssessmentId || !quizQ || !quizOptA || !quizOptB || !quizAns || !selectedModule) {
      return alert('Fill in the question, first two options, answer, and module.');
    }
    const options = [quizOptA, quizOptB];
    if (quizOptC) options.push(quizOptC);
    if (quizOptD) options.push(quizOptD);
    if (isOnline) {
      try {
        const data = await staffService.addQuizQuestion({
          assessmentId: selectedAssessmentId, question: quizQ, options, answer: quizAns, module: selectedModule
        });
        if (data.success) {
          alert('MCQ Question added!');
          setQuizQ(''); setQuizOptA(''); setQuizOptB(''); setQuizOptC(''); setQuizOptD(''); setQuizAns('');
          setCustomQuizModule('');
        }
      } catch { alert('Error connecting to server.'); }
    } else {
      alert(`Offline: MCQ saved (module: ${selectedModule})`);
      setQuizQ(''); setQuizOptA(''); setQuizOptB(''); setQuizOptC(''); setQuizOptD(''); setQuizAns('');
      setCustomQuizModule('');
    }
  };

  const handleAddCoding = async (e) => {
    e.preventDefault();
    const validTC = testCases.filter(tc => tc.input.trim() && tc.output.trim());
    const selectedModule = codeModule === 'Other' ? customModule.trim() : codeModule;
    if (!codeTitle || !codeDesc || validTC.length === 0 || !selectedModule) {
      return alert('Fill in title, description, at least one test case, and module.');
    }
    if (isOnline) {
      try {
        const data = await staffService.addCodingQuestion({
          title: codeTitle, description: codeDesc, difficulty: codeDiff,
          language: [codeLang], testCases: validTC, module: selectedModule
        });
        if (data.success) {
          alert('Coding question added!');
          setCodeTitle(''); setCodeDesc(''); setTestCases([{ input: '', output: '' }]); setCustomModule('');
        }
      } catch { alert('Error connecting to server.'); }
    } else {
      alert(`Offline: Coding question added (module: ${selectedModule})`);
      setCodeTitle(''); setCodeDesc(''); setTestCases([{ input: '', output: '' }]); setCustomModule('');
    }
  };

  return {
    activeSubTab, setActiveSubTab,
    activeKeyTab, setActiveKeyTab,
    selectedAssessmentId, setSelectedAssessmentId,
    quizModule, setQuizModule, customQuizModule, setCustomQuizModule,
    quizQ, setQuizQ, quizOptA, setQuizOptA, quizOptB, setQuizOptB,
    quizOptC, setQuizOptC, quizOptD, setQuizOptD, quizAns, setQuizAns,
    codeTitle, setCodeTitle, codeDesc, setCodeDesc, codeDiff, setCodeDiff,
    codeLang, setCodeLang, testCases, setTestCases,
    codeModule, setCodeModule, customModule, setCustomModule,
    mcqQuestions, codingQuestions, keysLoading,
    handleAddQuiz, handleAddCoding, loadAnswerKeys,
    assessments, filteredModules,
  };
};

export default useStaffQuestions;