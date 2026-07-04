import { useContext, useState, useEffect } from 'react';
import { AuthContext, DataContext } from '../context';
import * as staffService from '../shared/services/staffService';

const useStaffPortal = ({ mode }) => {
  const { currentUser, isOnline } = useContext(AuthContext);
  const { students, departments, modules, setModules, fetchBackendData, addModule, addSubModule } = useContext(DataContext);

  const [activeTab, setActiveTab] = useState(mode || 'directory');
  const [selectedDept, setSelectedDept] = useState(
    currentUser?.department || (departments[0]?.departmentName || '')
  );
  const [mcqQuestions, setMcqQuestions] = useState([]);
  const [codingQuestions, setCodingQuestions] = useState([]);
  const [keysLoading, setKeysLoading] = useState(false);
  const [activeKeySubTab, setActiveKeySubTab] = useState('mcq');
  const [submissions, setSubmissions] = useState([]);
  const [assessments, setAssessments] = useState([]);
  const [selectedAssessmentId, setSelectedAssessmentId] = useState('');
  const [quizQ, setQuizQ] = useState('');
  const [quizOptA, setQuizOptA] = useState('');
  const [quizOptB, setQuizOptB] = useState('');
  const [quizOptC, setQuizOptC] = useState('');
  const [quizOptD, setQuizOptD] = useState('');
  const [quizAns, setQuizAns] = useState('');
  const [quizModule, setQuizModule] = useState('');
  const [customQuizModule, setCustomQuizModule] = useState('');
  const [newModuleName, setNewModuleName] = useState('');
  const [newModuleDept, setNewModuleDept] = useState(currentUser?.department || selectedDept || departments[0]?.departmentName || '');
  const [newSubModuleName, setNewSubModuleName] = useState('');
  const [newSubIsGrouped, setNewSubIsGrouped] = useState(false);
  const [newSubGroups, setNewSubGroups] = useState(1);
  const [newSubQsPerGroup, setNewSubQsPerGroup] = useState(5);
  const [codeTitle, setCodeTitle] = useState('');
  const [codeDesc, setCodeDesc] = useState('');
  const [codeDiff, setCodeDiff] = useState('Easy');
  const [codeLang, setCodeLang] = useState('JavaScript');
  const [testCases, setTestCases] = useState([{ input: '', output: '' }]);
  const [codeModule, setCodeModule] = useState('Module 1');
  const [customModule, setCustomModule] = useState('');

  const mockSubmissions = [
    { id: "SUB001", type: "Quiz", studentId: "STU02", studentName: "Aditi Patel", department: "Information Technology", title: "Java Fundamentals Quiz", score: 100, details: "Scored 100%", submittedAt: new Date().toISOString() }
  ];

  useEffect(() => {
    if (!selectedDept && departments && departments.length > 0) {
      const trainerDept = currentUser?.department;
      if (trainerDept && departments.some(d => d.departmentName === trainerDept)) {
        setSelectedDept(trainerDept);
      } else {
        setSelectedDept(departments[0].departmentName);
      }
    }
  }, [departments, currentUser, selectedDept]);

  useEffect(() => {
    if (mode) setActiveTab(mode);
  }, [mode]);

  useEffect(() => {
    if (selectedDept) setNewModuleDept(selectedDept);
  }, [selectedDept]);

  useEffect(() => {
    if (modules && modules.length > 0) {
      const firstModuleName = modules[0].moduleName || modules[0].title || modules[0].moduleId || modules[0].name || 'General';
      if (!quizModule) setQuizModule(firstModuleName);
      if (!codeModule || codeModule === 'Module 1') setCodeModule(firstModuleName);
    }
  }, [modules, quizModule, codeModule]);

  useEffect(() => {
    if (!quizModule && modules && modules.length > 0) {
      setQuizModule(modules[0].moduleName || modules[0].moduleId || 'General');
    }
  }, [modules, quizModule]);

  const fetchAssessments = async () => {
    if (isOnline) {
      try {
        const data = await staffService.fetchTrainerAssessments();
        setAssessments(data.filter(a => a.type === 'Quiz'));
        if (data.length > 0) setSelectedAssessmentId(data[0].assessmentId);
      } catch (e) { console.error(e); }
    }
  };

  const fetchSubmissions = async () => {
    if (isOnline) {
      try {
        const data = await staffService.fetchTrainerSubmissions();
        setSubmissions(data);
      } catch (e) { console.error(e); }
    } else {
      setSubmissions(mockSubmissions);
    }
  };

  const loadAnswerKeys = async () => {
    setKeysLoading(true);
    if (isOnline) {
      try {
        const codData = await staffService.fetchCodingQuestions();
        setCodingQuestions(Array.isArray(codData) ? codData : []);
        const quizData = await staffService.fetchQuizQuestions(selectedAssessmentId);
        setMcqQuestions(Array.isArray(quizData) ? quizData : []);
      } catch (e) { console.error("Error loading answer keys:", e); }
    } else {
      const offlineCoding = [];
      try {
        const { CODING_LANGUAGES } = await import('../data/codingModules');
        CODING_LANGUAGES.forEach(langObj => {
          if (langObj.modules) {
            langObj.modules.forEach(mod => {
              if (mod.subModules) {
                mod.subModules.forEach(sub => {
                  if (sub.questions) {
                    sub.questions.forEach(q => {
                      if (!offlineCoding.some(item => item.title === q.title)) {
                        offlineCoding.push({
                          codingQuestionId: q.id, title: q.title,
                          description: q.desc, difficulty: 'Sandbox',
                          language: [langObj.title],
                          testCases: q.inputExample ? [{ input: q.inputExample, output: q.outputExample }] : [],
                          module: mod.title
                        });
                      }
                    });
                  }
                });
              }
            });
          }
        });
      } catch (err) { console.error("Error loading offline coding modules:", err); }
      const localBulk = JSON.parse(localStorage.getItem('codegate_v2_bulk_questions') || '[]');
      const bulkCoding = localBulk.filter(q => q.type === 'coding');
      const bulkMcq = localBulk.filter(q => q.type === 'mcq' || !q.type);
      setCodingQuestions([...offlineCoding, ...bulkCoding]);
      const mockMcqs = [
        { question: "Which of the following is NOT a primitive data type in Java?", options: ["int", "double", "String", "boolean"], answer: "String", module: "Java Fundamentals" },
        { question: "What is the size of an int data type in Java?", options: ["8 bits", "16 bits", "32 bits", "64 bits"], answer: "32 bits", module: "Java Fundamentals" },
        { question: "Which operator is used to compare two values in Java?", options: ["=", "==", "equals", "match"], answer: "==", module: "Operators" },
        { question: "What does the 'break' statement do in a loop?", options: ["Skips one iteration", "Exits the loop", "Restarts the loop", "Throws an exception"], answer: "Exits the loop", module: "Control Flow" }
      ];
      setMcqQuestions([...mockMcqs, ...bulkMcq]);
    }
    setKeysLoading(false);
  };

  useEffect(() => {
    if (activeTab === 'keys') loadAnswerKeys();
  }, [activeTab, selectedAssessmentId, isOnline]);

  useEffect(() => {
    fetchSubmissions();
    fetchAssessments();
  }, [isOnline]);

  const filteredStudents = students.filter(s => s.department === selectedDept);

  const selectedDeptObj = departments.find(d => d.departmentName === selectedDept || d.departmentId === selectedDept);
  const filteredModules = Array.isArray(modules)
    ? modules.filter(m => {
        const moduleDept = m.departmentId || m.departmentName || m.department || '';
        return selectedDeptObj
          ? moduleDept === selectedDeptObj.departmentId || moduleDept === selectedDeptObj.departmentName || moduleDept === selectedDeptObj.department
          : selectedDept
            ? moduleDept === selectedDept
            : true;
      })
    : [];

  useEffect(() => {
    if (filteredModules.length > 0) {
      const defaultModuleName = filteredModules[0].moduleName || filteredModules[0].moduleId || filteredModules[0].title || 'General';
      if (!quizModule) setQuizModule(defaultModuleName);
      if (!codeModule || codeModule === 'Module 1') setCodeModule(defaultModuleName);
    }
  }, [filteredModules, quizModule, codeModule]);

  const handleToggleModule = async (studentId, moduleId, isCurrentlyUnlocked) => {
    const endpoint = isCurrentlyUnlocked ? 'lock' : 'unlock';
    try {
      const data = await staffService.toggleModuleAccess(studentId, moduleId, endpoint);
      if (data.success && fetchBackendData) await fetchBackendData();
    } catch (e) { console.error("Error toggling module access:", e); }
  };

  const handleAddQuizQuestion = async (e) => {
    e.preventDefault();
    const selectedModule = quizModule === 'Other' ? customQuizModule.trim() : quizModule;
    if (!selectedAssessmentId || !quizQ || !quizOptA || !quizOptB || !quizAns || !selectedModule) {
      return alert("Please fill in the question, first two options, correct answer, and select or enter a module.");
    }
    const options = [quizOptA, quizOptB];
    if (quizOptC) options.push(quizOptC);
    if (quizOptD) options.push(quizOptD);
    if (isOnline) {
      try {
        const data = await staffService.addQuizQuestion({ assessmentId: selectedAssessmentId, question: quizQ, options, answer: quizAns, module: selectedModule });
        if (data.success) {
          alert("MCQ Question added successfully!");
          setQuizQ(''); setQuizOptA(''); setQuizOptB(''); setQuizOptC(''); setQuizOptD(''); setQuizAns('');
          setCustomQuizModule('');
        }
      } catch (e) { alert("Error connecting to server."); }
    } else {
      alert("Offline Sandbox: Question saved to mock state (will not persist to DB). Module: " + selectedModule);
      setQuizQ(''); setQuizOptA(''); setQuizOptB(''); setQuizOptC(''); setQuizOptD(''); setQuizAns('');
      setCustomQuizModule('');
    }
  };

  const handleAddCodingQuestion = async (e) => {
    e.preventDefault();
    const validTestCases = testCases.filter(tc => tc.input.trim() !== '' && tc.output.trim() !== '');
    const selectedModule = codeModule === 'Other' ? customModule.trim() : codeModule;
    if (!codeTitle || !codeDesc || validTestCases.length === 0 || !selectedModule) {
      return alert("Please enter title, description, valid test case(s), and select or enter a module.");
    }
    if (isOnline) {
      try {
        const data = await staffService.addCodingQuestion({ title: codeTitle, description: codeDesc, difficulty: codeDiff, language: [codeLang], testCases: validTestCases, module: selectedModule });
        if (data.success) {
          alert("Coding Sandbox Question added successfully!");
          setCodeTitle(''); setCodeDesc(''); setTestCases([{ input: '', output: '' }]); setCustomModule('');
        }
      } catch (e) { alert("Error connecting to server."); }
    } else {
      alert(`Offline Sandbox: Coding question added under ${selectedModule} to mock state.`);
      setCodeTitle(''); setCodeDesc(''); setTestCases([{ input: '', output: '' }]); setCustomModule('');
    }
  };

  const handleCreateModule = async (e) => {
    e.preventDefault();
    const deptName = newModuleDept || selectedDept || currentUser?.department || departments[0]?.departmentName || '';
    const moduleName = newModuleName.trim();
    if (!moduleName) return alert('Enter a module name before adding it.');
    const newModId = `MOD${Date.now().toString().slice(-5)}`;
    const newModule = { moduleId: newModId, moduleName, departmentId: deptName, departmentName: deptName, createdBy: currentUser?.name || 'Staff Portal' };
    try {
      const res = await addModule(newModule);
      if (res && res.success) alert('Module added.');
      else alert('Module added locally.');
    } catch (e) {
      setModules(prev => Array.isArray(prev) ? [...prev, newModule] : [newModule]);
      alert('Module added locally.');
    }
    setNewModuleName('');
  };

  const handleCreateSubModule = async (e) => {
    e.preventDefault();
    const parentModule = filteredModules.find(m => (m.moduleName || m.moduleId || m.title) === quizModule);
    const targetModule = parentModule || (filteredModules.length > 0 ? filteredModules[0] : null);
    if (!targetModule) return alert('Select an existing module to attach sub-module to, or create a module first.');
    const name = newSubModuleName.trim();
    if (!name) return alert('Enter a sub-module name.');
    const makeQuestions = (count) => {
      const qs = [];
      for (let i = 1; i <= count; i++) qs.push({ q: `Placeholder question ${i} for ${name}`, options: ['A','B','C','D'], answer: 0 });
      return qs;
    };
    const newSub = {};
    if (newSubIsGrouped) {
      const groups = [];
      for (let g = 1; g <= Number(newSubGroups || 1); g++) {
        groups.push({ id: `${targetModule.moduleId || targetModule.id}-sub-${Date.now().toString().slice(-5)}-${g}`, title: `Group ${g}`, questions: makeQuestions(Number(newSubQsPerGroup || 5)) });
      }
      newSub.id = `${targetModule.moduleId || targetModule.id}-sub-${Date.now().toString().slice(-5)}`;
      newSub.title = name;
      newSub.groups = groups;
    } else {
      newSub.id = `${targetModule.moduleId || targetModule.id}-sub-${Date.now().toString().slice(-5)}`;
      newSub.title = name;
      newSub.questions = makeQuestions(Number(newSubQsPerGroup || 5));
    }
    const moduleKey = targetModule.moduleId || targetModule.id || targetModule.moduleName || targetModule.title;
    try {
      await addSubModule(moduleKey, newSub);
      alert('Sub-module/group created and attached to module.');
    } catch (e) {
      setModules(prev => {
        if (!Array.isArray(prev)) return prev;
        return prev.map(m => {
          const match = (m.moduleId || m.id || m.moduleName || m.title) === (targetModule.moduleId || targetModule.id || targetModule.moduleName || targetModule.title);
          if (!match) return m;
          const copy = { ...m };
          if (!copy.subModules) copy.subModules = [];
          copy.subModules = [...copy.subModules, newSub];
          return copy;
        });
      });
      alert('Sub-module/group created locally and attached to module.');
    }
    setNewSubModuleName(''); setNewSubIsGrouped(false); setNewSubGroups(1); setNewSubQsPerGroup(5);
  };

  return {
    currentUser, isOnline,
    departments, filteredStudents, filteredModules,
    activeTab, setActiveTab,
    selectedDept, setSelectedDept,
    mcqQuestions, codingQuestions, keysLoading, activeKeySubTab, setActiveKeySubTab,
    submissions, assessments, selectedAssessmentId, setSelectedAssessmentId,
    quizQ, setQuizQ, quizOptA, setQuizOptA, quizOptB, setQuizOptB,
    quizOptC, setQuizOptC, quizOptD, setQuizOptD, quizAns, setQuizAns,
    quizModule, setQuizModule, customQuizModule, setCustomQuizModule,
    newModuleName, setNewModuleName, newModuleDept, setNewModuleDept,
    newSubModuleName, setNewSubModuleName, newSubIsGrouped, setNewSubIsGrouped,
    newSubGroups, setNewSubGroups, newSubQsPerGroup, setNewSubQsPerGroup,
    codeTitle, setCodeTitle, codeDesc, setCodeDesc, codeDiff, setCodeDiff,
    codeLang, setCodeLang, testCases, setTestCases,
    codeModule, setCodeModule, customModule, setCustomModule,
    handleToggleModule, handleAddQuizQuestion, handleAddCodingQuestion,
    handleCreateModule, handleCreateSubModule,
    loadAnswerKeys,
  };
};

export default useStaffPortal;
