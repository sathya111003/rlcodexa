import { useContext, useState, useEffect } from 'react';
import { AuthContext, DataContext } from '../context';
import * as adminService from '../shared/services/adminService';
import * as staffService from '../shared/services/staffService';
import { useNotification } from '../context/NotificationContext';

const useAdminPortal = () => {
  const { isOnline } = useContext(AuthContext);
  const { students, colleges, departments, batches, modules, setDepartments, setModules, setColleges, activityLogs, resetAllData, refreshData, approveStudent, deleteStudent, deleteStaff, deleteCollege } = useContext(DataContext);

  const [activeTab, setActiveTab] = useState('whitelist');
  const [filterType, setFilterType] = useState('all');
  const [newClgId, setNewClgId] = useState('');
  const [newClgName, setNewClgName] = useState('');
  const [newClgLoc, setNewClgLoc] = useState('');
  const [newDeptId, setNewDeptId] = useState('');
  const [newDeptName, setNewDeptName] = useState('');
  const [newDeptCollege, setNewDeptCollege] = useState('');
  const [newModId, setNewModId] = useState('');
  const [newModName, setNewModName] = useState('');
  const [newModTopics, setNewModTopics] = useState(10);
  const [newModDept, setNewModDept] = useState('');
  const [staff, setStaff] = useState([]);
  const [staffName, setStaffName] = useState('');
  const [staffEmail, setStaffEmail] = useState('');
  const [staffPass, setStaffPass] = useState('staff123');
  const [staffRole, setStaffRole] = useState('trainer');
  const [staffPhone, setStaffPhone] = useState('');
  const [staffDept, setStaffDept] = useState('Computer Science & Engineering');
  const [staffSpec, setStaffSpec] = useState('Java');
  const [staffExp, setStaffExp] = useState(3);
  const [staffCollege, setStaffCollege] = useState('');
  const [selectedHubCollege, setSelectedHubCollege] = useState('');
  const [studentCollege, setStudentCollege] = useState('');
  const [studentHod, setStudentHod] = useState('');
  const [studentTrainer, setStudentTrainer] = useState('');
  const [studentDepartment, setStudentDepartment] = useState('Computer Science & Engineering');
  const [studentId, setStudentId] = useState('');
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [studentPassword, setStudentPassword] = useState('student123');
  const [assessments, setAssessments] = useState([]);
  const [assTitle, setAssTitle] = useState('');
  const [assType, setAssType] = useState('Quiz');
  const [assDuration, setAssDuration] = useState(30);
  const [assMarks, setAssMarks] = useState(100);
  const [newId, setNewId] = useState('');
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [whitelistCollege, setWhitelistCollege] = useState('');
  const [selectedAssessmentId, setSelectedAssessmentId] = useState('');
  const [quizQ, setQuizQ] = useState('');
  const [quizOptA, setQuizOptA] = useState('');
  const [quizOptB, setQuizOptB] = useState('');
  const [quizOptC, setQuizOptC] = useState('');
  const [quizOptD, setQuizOptD] = useState('');
  const [quizAns, setQuizAns] = useState('');
  const [qModule, setQModule] = useState('Module 1');
  const [codeTitle, setCodeTitle] = useState('');
  const [codeDesc, setCodeDesc] = useState('');
  const [codeDiff, setCodeDiff] = useState('Easy');
  const [codeLang, setCodeLang] = useState('JavaScript');
  const [tcInput, setTcInput] = useState('');
  const [tcOutput, setTcOutput] = useState('');
  const [codeModule, setCodeModule] = useState('Module 1');
  const { showToast } = useNotification();

  const mockColleges = [
    { collegeId: "CLG001", collegeName: "ABC Engineering College", location: "Coimbatore", status: "active", createdAt: new Date().toISOString() }
  ];
  const mockStaff = [
    { userId: "USR020", name: "Dr. Raman Saxena (HOD)", email: "hod.cse@codegate.edu", role: "hod", status: "active", phone: "9876543211", details: { department: "Computer Science & Engineering" } },
    { userId: "USR010", name: "Prof. Tanu Mishra (Trainer)", email: "staff@codegate.edu", role: "trainer", status: "active", phone: "9876543212", details: { specialization: ["Java", "Python"] } }
  ];
  const mockAssessments = [
    { assessmentId: "ASM001", title: "Java Fundamentals Quiz", type: "Quiz", duration: 30, totalMarks: 100, status: "active" },
    { assessmentId: "ASM002", title: "Reverse String Challenge", type: "Coding", duration: 30, totalMarks: 100, status: "active" }
  ];

  useEffect(() => {
    if (colleges && colleges.length > 0) {
      if (!staffCollege) setStaffCollege(colleges[0].collegeName);
      if (!whitelistCollege) setWhitelistCollege(colleges[0].collegeName);
      if (!selectedHubCollege) setSelectedHubCollege(colleges[0].collegeName);
      if (!studentCollege) setStudentCollege(colleges[0].collegeName);
    }
  }, [colleges]);

  const fetchColleges = async () => {
    if (isOnline) {
      try {
        const data = await adminService.fetchColleges();
        setColleges(data);
      } catch (e) { console.error(e); }
    } else {
      setColleges(mockColleges);
    }
  };

  const fetchStaff = async () => {
    if (isOnline) {
      try {
        const data = await adminService.fetchStaff();
        setStaff(data);
      } catch (e) { console.error(e); }
    } else {
      setStaff(mockStaff);
    }
  };

  const fetchAssessments = async () => {
    if (isOnline) {
      try {
        const data = await staffService.fetchTrainerAssessments();
        setAssessments(data);
        const quizAss = data.filter(a => a.type === 'Quiz');
        if (quizAss.length > 0) {
          setSelectedAssessmentId(quizAss[0].assessmentId);
        }
      } catch (e) { console.error(e); }
    } else {
      setAssessments(mockAssessments);
      setSelectedAssessmentId('ASM001');
    }
  };

  useEffect(() => {
    fetchColleges();
    fetchStaff();
    fetchAssessments();
  }, [isOnline]);

  const filteredStudents = students.filter(s => {
    if (filterType === 'registered') return s.registered;
    if (filterType === 'unregistered') return !s.registered;
    if (filterType === 'flagged') return s.infractionCount > 0;
    return true;
  });

  const getHodsForCollege = (collegeName) => staff.filter(s => s.role === 'hod' && s.details?.college === collegeName);
  const getTrainersForCollege = (collegeName) => staff.filter(s => s.role === 'trainer' && s.details?.college === collegeName);

  const handleCreateCollege = async (e) => {
    e.preventDefault();
    if (!newClgId || !newClgName || !newClgLoc) return showToast("Fill in all college fields.", 'error');
    if (isOnline) {
      try {
        const data = await adminService.createCollege({ collegeId: newClgId, collegeName: newClgName, location: newClgLoc });
        if (data.success) {
          showToast("College created successfully!", 'success');
          fetchColleges();
          setNewClgId(''); setNewClgName(''); setNewClgLoc('');
        } else {
          showToast(data.message, 'info');
        }
      } catch (error) { showToast("Error connecting to server.", 'error'); }
    } else {
      setColleges([...colleges, { collegeId: newClgId, collegeName: newClgName, location: newClgLoc, status: 'active', createdAt: new Date() }]);
      showToast("College added to offline sandbox state.", 'info');
      setNewClgId(''); setNewClgName(''); setNewClgLoc('');
    }
  };

  const handleCreateDepartment = async (e) => {
    e.preventDefault();
    if (!newDeptId || !newDeptName) return showToast("Fill in all department fields.", 'error');
    if (isOnline) {
      showToast("Online creation of departments not fully implemented in backend yet. Switching to offline sandbox state.", 'info');
    }
    const currentDepts = Array.isArray(departments) ? departments : [];
    setDepartments([...currentDepts, { departmentId: newDeptId, departmentName: newDeptName, collegeId: newDeptCollege || (colleges[0]?.collegeId || 'CLG001'), status: 'active' }]);
    showToast("Department added to offline sandbox state.", 'info');
    setNewDeptId(''); setNewDeptName('');
  };

  const handleCreateModule = async (e) => {
    e.preventDefault();
    if (!newModId || !newModName) return showToast("Fill in all module fields.", 'error');
    if (isOnline) {
      showToast("Online creation of modules not fully implemented in backend yet. Switching to offline sandbox state.", 'info');
    }
    const currentMods = Array.isArray(modules) ? modules : [];
    setModules([...currentMods, { moduleId: newModId, moduleName: newModName, totalTopics: newModTopics, departmentId: newModDept || (departments[0]?.departmentId || 'DPT001') }]);
    showToast("Module added to offline sandbox state.", 'info');
    setNewModId(''); setNewModName('');
  };

  const handleCreateStaff = async (e) => {
    e.preventDefault();
    if (!staffName || !staffEmail || !staffPass) return showToast("Fill in name, email, and password.", 'error');
    if (isOnline) {
      try {
        const data = await adminService.createStaff({
          name: staffName, email: staffEmail, password: staffPass, role: staffRole,
          phone: staffPhone, department: staffDept,
          college: staffCollege || (colleges[0]?.collegeName || "ABC Engineering College"),
          specialization: staffSpec, experience: staffExp
        });
        if (data.success) {
          showToast(`Staff user (${staffRole}) created successfully!`, 'success');
          fetchStaff();
          setStaffName(''); setStaffEmail(''); setStaffPhone('');
        } else {
          showToast(data.message, 'info');
        }
      } catch (error) { showToast("Error connecting to server.", 'error'); }
    } else {
      setStaff([...staff, {
        userId: 'USR' + Math.floor(1000 + Math.random()*9000),
        name: staffName, email: staffEmail, role: staffRole, status: 'active', phone: staffPhone,
        details: { department: staffDept, specialization: [staffSpec], college: staffCollege || (colleges[0]?.collegeName || "ABC Engineering College") }
      }]);
      showToast("Staff user added to offline sandbox state.", 'info');
      setStaffName(''); setStaffEmail(''); setStaffPhone('');
    }
  };

  const handleCreateStudent = async (e) => {
    e.preventDefault();
    if (!studentCollege || !studentDepartment || !studentId || !studentName || !studentEmail || !studentPassword) {
      return showToast("Please complete all student fields.", 'error');
    }
    if (isOnline) {
      try {
        const data = await adminService.createStudent({
          studentId: studentId.trim(),
          name: studentName.trim(),
          email: studentEmail.trim(),
          password: studentPassword,
          college: studentCollege,
          department: studentDepartment,
          hodId: studentHod,
          trainerId: studentTrainer,
        });
        if (data.success) {
          showToast(`Student ${studentName} created successfully.`, 'success');
          setStudentId(''); setStudentName(''); setStudentEmail(''); setStudentPassword('');
          setStudentHod(''); setStudentTrainer('');
          refreshData();
        } else {
          showToast(data.message, 'info');
        }
      } catch (error) {
        showToast("Error connecting to server.", 'error');
      }
    } else {
      students.push({
        id: studentId.trim().toUpperCase(),
        name: studentName.trim(),
        email: studentEmail.trim().toLowerCase(),
        password: studentPassword,
        department: studentDepartment,
        college: studentCollege,
        hod: studentHod || 'Unassigned',
        trainer: studentTrainer || 'Unassigned',
        registered: true,
        status: 'active',
        completedQuiz: false, quizScore: 0,
        completedCoding: false, codingScore: 0,
        testCasesPassed: 0,
        points: 20, level: "Novice",
        dailyStreakBonusAdded: false,
        infractionCount: 0, infractionLogs: [],
        loginLogs: [], weeklyCertIssued: false
      });
      showToast(`Student ${studentName} created successfully.`, 'success');
      setStudentId(''); setStudentName(''); setStudentEmail(''); setStudentPassword('');
      setStudentHod(''); setStudentTrainer('');
    }
  };

  const handleCreateAssessment = async (e) => {
    e.preventDefault();
    if (!assTitle) return showToast("Fill in assessment title.", 'error');
    if (isOnline) {
      try {
        const data = await staffService.createAssessment({ title: assTitle, type: assType, duration: assDuration, totalMarks: assMarks, createdBy: "TR001" });
        if (data.success) {
          showToast("Assessment created successfully!", 'success');
          fetchAssessments();
          setAssTitle('');
        } else {
          showToast(data.message, 'info');
        }
      } catch (error) { showToast("Error connecting to server.", 'error'); }
    } else {
      setAssessments([...assessments, { assessmentId: 'ASM' + Math.floor(100+Math.random()*900), title: assTitle, type: assType, duration: assDuration, totalMarks: assMarks, status: 'active' }]);
      showToast("Assessment header added to offline sandbox state.", 'info');
      setAssTitle('');
    }
  };

  const handleAddQuizQuestion = async (e) => {
    e.preventDefault();
    if (!selectedAssessmentId || !quizQ || !quizOptA || !quizOptB || !quizAns) {
      return showToast("Please fill in the question, first two options, correct answer, and module.", 'error');
    }
    const options = [quizOptA, quizOptB];
    if (quizOptC) options.push(quizOptC);
    if (quizOptD) options.push(quizOptD);
    if (isOnline) {
      try {
        const data = await staffService.addQuizQuestion({
          assessmentId: selectedAssessmentId, question: quizQ, options, answer: quizAns, module: qModule
        });
        if (data.success) {
          showToast("MCQ Question added successfully!", 'success');
          setQuizQ(''); setQuizOptA(''); setQuizOptB(''); setQuizOptC(''); setQuizOptD(''); setQuizAns('');
        }
      } catch (e) { showToast("Error connecting to server.", 'error'); }
    } else {
      showToast(`Offline Sandbox: Question saved under ${qModule} (mock state).`, 'info');
      setQuizQ(''); setQuizOptA(''); setQuizOptB(''); setQuizOptC(''); setQuizOptD(''); setQuizAns('');
    }
  };

  const handleAddCodingQuestion = async (e) => {
    e.preventDefault();
    if (!codeTitle || !codeDesc || !tcInput || !tcOutput) {
      return showToast("Please enter title, description, and at least one test case.", 'error');
    }
    if (isOnline) {
      try {
        const data = await staffService.addCodingQuestion({
          title: codeTitle, description: codeDesc, difficulty: codeDiff,
          language: [codeLang], testCases: [{ input: tcInput, output: tcOutput }], module: codeModule
        });
        if (data.success) {
          showToast("Coding Sandbox Question added successfully!", 'success');
          setCodeTitle(''); setCodeDesc(''); setTcInput(''); setTcOutput('');
        }
      } catch (e) { showToast("Error connecting to server.", 'error'); }
    } else {
      showToast(`Offline Sandbox: Coding question added under ${codeModule} (mock state).`, 'info');
      setCodeTitle(''); setCodeDesc(''); setTcInput(''); setTcOutput('');
    }
  };

  const handleCreateWhitelistSlot = async (e) => {
    e.preventDefault();
    if (!newId || !newName) return showToast("Please enter both ID and Name.", 'error');
    if (isOnline) {
      try {
        const data = await adminService.createWhitelistSlot({
          rollNo: newId, name: newName,
          email: newEmail || `${newName.toLowerCase().replace(' ', '.')}@codegate.edu`,
          password: newPassword || 'default123',
          college: whitelistCollege || (colleges[0]?.collegeName || "ABC Engineering College")
        });
        if (data.success) {
          showToast(`Successfully whitelisted student slot: ${newId}`, 'success');
          refreshData();
          setNewId(''); setNewName(''); setNewEmail(''); setNewPassword('');
        } else {
          showToast(data.message, 'info');
        }
      } catch (error) { showToast("Error connecting to server.", 'error'); }
    } else {
      students.push({
        id: newId.toUpperCase(), name: newName,
        email: newEmail || `${newName.toLowerCase().replace(' ', '.')}@codegate.edu`,
        department: "Computer Science & Engineering",
        college: whitelistCollege || (colleges[0]?.collegeName || "ABC Engineering College"),
        registered: false, password: newPassword || 'default123',
        completedQuiz: false, quizScore: 0, completedCoding: false, codingScore: 0,
        testCasesPassed: 0, points: 0, level: "Novice",
        dailyStreakBonusAdded: false, infractionCount: 0, infractionLogs: [],
        loginLogs: [], weeklyCertIssued: false
      });
      showToast(`Offline whitelist slot injected successfully: ${newId}`, 'info');
      setNewId(''); setNewName(''); setNewEmail(''); setNewPassword('');
    }
  };

  return {
    isOnline, students, colleges, departments, batches, modules,
    activityLogs, resetAllData, refreshData, approveStudent, deleteStudent, deleteStaff, deleteCollege,
    activeTab, setActiveTab, filterType, setFilterType,
    newClgId, setNewClgId, newClgName, setNewClgName, newClgLoc, setNewClgLoc,
    newDeptId, setNewDeptId, newDeptName, setNewDeptName, newDeptCollege, setNewDeptCollege,
    newModId, setNewModId, newModName, setNewModName, newModTopics, setNewModTopics, newModDept, setNewModDept,
    staff, setStaff, staffName, setStaffName, staffEmail, setStaffEmail, staffPass, setStaffPass,
    staffRole, setStaffRole, staffPhone, setStaffPhone, staffDept, setStaffDept,
    staffSpec, setStaffSpec, staffExp, setStaffExp, staffCollege, setStaffCollege,
    selectedHubCollege, setSelectedHubCollege,
    studentCollege, setStudentCollege, studentHod, setStudentHod, studentTrainer, setStudentTrainer,
    studentDepartment, setStudentDepartment, studentId, setStudentId, studentName, setStudentName,
    studentEmail, setStudentEmail, studentPassword, setStudentPassword,
    assessments, assTitle, setAssTitle, assType, setAssType, assDuration, setAssDuration, assMarks, setAssMarks,
    newId, setNewId, newName, setNewName, newEmail, setNewEmail, newPassword, setNewPassword,
    whitelistCollege, setWhitelistCollege,
    selectedAssessmentId, setSelectedAssessmentId,
    quizQ, setQuizQ, quizOptA, setQuizOptA, quizOptB, setQuizOptB,
    quizOptC, setQuizOptC, quizOptD, setQuizOptD, quizAns, setQuizAns, qModule, setQModule,
    codeTitle, setCodeTitle, codeDesc, setCodeDesc, codeDiff, setCodeDiff,
    codeLang, setCodeLang, tcInput, setTcInput, tcOutput, setTcOutput, codeModule, setCodeModule,
    filteredStudents, getHodsForCollege, getTrainersForCollege,
    handleCreateCollege, handleCreateDepartment, handleCreateModule,
    handleCreateStaff, handleCreateStudent, handleCreateAssessment,
    handleAddQuizQuestion, handleAddCodingQuestion, handleCreateWhitelistSlot,
    fetchStaff, fetchColleges, fetchAssessments,
    mockColleges, mockStaff, mockAssessments,
  };
};

export default useAdminPortal;
