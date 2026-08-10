import React, { createContext, useState, useEffect, useContext, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { INITIAL_STUDENT_WHITELIST } from '../data/whitelistData';
import { AuthContext } from './AuthContext';
import {
  fetchStudents,
  fetchSyslogs,
  fetchColleges,
  fetchDepartments,
  fetchBatches,
  fetchSections,
  fetchSemesters,
  fetchModules,
  fetchAnalytics,
  register,
  registerDirect,
  login,
  logout,
  saveCompletedModule
} from '../services/authService';

export const DataContext = createContext();

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://rlcodexafinal.onrender.com/api';

const DEPARTMENTS = [
  "Computer Science & Engineering",
  "Information Technology",
  "Artificial Intelligence & Data Science",
  "Electronics & Communication Engineering",
  "BCA"
];

const playSuccessSound = () => {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const playNote = (frequency, startTime, duration) => {
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;
      gainNode.gain.setValueAtTime(0.08, startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      oscillator.start(startTime);
      oscillator.stop(startTime + duration);
    };
    playNote(523.25, audioCtx.currentTime, 0.15);
    playNote(659.25, audioCtx.currentTime + 0.1, 0.15);
    playNote(783.99, audioCtx.currentTime + 0.2, 0.4);
  } catch (e) {
    console.error("Audio Context error:", e);
  }
};

export const DataProvider = ({ children }) => {
  const { isOnline, setIsOnline, currentUser, setCurrentUser, checkStatus } = useContext(AuthContext);

  const [currentDay, setCurrentDay] = useState('Monday-Friday');
  const [securityOverlay, setSecurityOverlay] = useState(null);

  const [students, setStudents] = useState([]);
  const [colleges, setColleges] = useState([]);
  const [activityLogs, setActivityLogs] = useState([]);

  const [departments, setDepartments] = useState([]);
  const [batches, setBatches] = useState([]);
  const [sections, setSections] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [modules, setModules] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [completedModules, setCompletedModules] = useState(() => {
    try {
      const saved = localStorage.getItem('codegate_v2_completed_modules');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  const processModuleData = (moduleData) => {
    let result = moduleData;
    try {
      const localMods = JSON.parse(localStorage.getItem('codegate_v2_modules') || '[]');
      if (Array.isArray(localMods) && localMods.length > 0) {
        const existingKeys = new Set((result || []).map(m => m.moduleId || m.id || m.moduleName || m.title));
        const merged = [...(result || [])];
        localMods.forEach(lm => {
          const key = lm.moduleId || lm.id || lm.moduleName || lm.title;
          if (!existingKeys.has(key)) merged.push(lm);
        });
        result = merged;
      }
    } catch (e) { }
    return result;
  };

  const fetchBackendData = async (deferNonCritical = false, userParam = undefined) => {
    const activeUser = userParam !== undefined ? userParam : currentUser;
    try {
      let studentsData = [];
      if (activeUser) {
        studentsData = await fetchStudents();
        setStudents(studentsData);

        setCurrentUser(prev => {
          if (prev && prev.role === 'student') {
            const fresh = studentsData.find(s => s.id === (prev.id || prev.studentId));
            if (fresh) {
              if (fresh.completedModules) {
                setCompletedModules(fresh.completedModules);
                try {
                  localStorage.setItem('codegate_v2_completed_modules', JSON.stringify(fresh.completedModules));
                } catch (e) { }
              }
              return { ...prev, ...fresh, role: 'student' };
            }
          }
          return prev;
        });
      }

      const loadRemaining = async () => {
        const promises = [
          activeUser ? fetchSyslogs() : Promise.resolve([]),
          fetchColleges(),
          fetchDepartments(),
          fetchBatches(),
          fetchSections(),
          fetchSemesters(),
          activeUser ? fetchModules() : Promise.resolve([]),
          fetchAnalytics(),
        ];
        const [logsData, collegesData, deptData, batchData, sectionData, semesterData, moduleData, analyticsData] = await Promise.all(promises);

        if (activeUser) {
          setActivityLogs(logsData);
        }
        setColleges(collegesData);
        setDepartments(deptData);
        setBatches(batchData);
        setSections(sectionData);
        setSemesters(semesterData);
        if (activeUser) {
          let processed = processModuleData(moduleData);
          if (activeUser.role === 'student') {
            if (isOnline) {
              try {
                const studentId = activeUser.id || activeUser.studentId;
                const res = await fetch(`${API_BASE_URL}/student/modules?studentId=${studentId}`);
                if (res.ok) {
                  const assigned = await res.json();
                  const assignedIds = new Set(assigned.map(a => a.moduleId));
                  processed = processed.map(m => ({
                    ...m,
                    isLocked: !assignedIds.has(m.moduleId || m.id)
                  }));
                } else {
                  processed = processed.map(m => ({ ...m, isLocked: true }));
                }
              } catch (e) {
                console.warn("Error filtering student modules online:", e);
                processed = processed.map(m => ({ ...m, isLocked: true }));
              }
            } else {
              processed = processed.map(m => ({ ...m, isLocked: false }));
            }
          }
          setModules(processed);
        }
        setAnalytics(analyticsData);
      };

      if (deferNonCritical) {
        loadRemaining().catch(error => console.error("Error loading deferred backend data:", error));
      } else {
        await loadRemaining();
      }
    } catch (error) {
      console.error("Error loading backend data:", error);
    }
  };

  const addModule = async (moduleObj) => {
    if (isOnline) {
      try {
        const res = await fetch(`${API_BASE_URL}/trainer/modules`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(moduleObj)
        });
        const data = await res.json();
        if (data && data.success) {
          await fetchBackendData();
          return { success: true, data };
        }
      } catch (e) {
        console.warn('Could not persist module to backend, saving locally.', e);
      }
    }
    try {
      setModules(prev => Array.isArray(prev) ? [...prev, moduleObj] : [moduleObj]);
      const existing = JSON.parse(localStorage.getItem('codegate_v2_modules') || '[]');
      localStorage.setItem('codegate_v2_modules', JSON.stringify([...(Array.isArray(existing) ? existing : []), moduleObj]));
      return { success: true, offline: true };
    } catch (e) {
      return { success: false, message: e.message };
    }
  };

  const addSubModule = async (moduleKey, subModuleObj) => {
    setModules(prev => {
      if (!Array.isArray(prev)) return prev;
      return prev.map(m => {
        const key = m.moduleId || m.id || m.moduleName || m.title;
        if (key !== moduleKey) return m;
        const copy = { ...m };
        if (!copy.subModules) copy.subModules = [];
        copy.subModules = [...copy.subModules, subModuleObj];
        return copy;
      });
    });
    try {
      const existing = JSON.parse(localStorage.getItem('codegate_v2_modules') || '[]');
      const updated = Array.isArray(existing) ? existing.map(m => {
        const key = m.moduleId || m.id || m.moduleName || m.title;
        if (key !== moduleKey) return m;
        const copy = { ...m };
        if (!copy.subModules) copy.subModules = [];
        copy.subModules = [...copy.subModules, subModuleObj];
        return copy;
      }) : existing;
      localStorage.setItem('codegate_v2_modules', JSON.stringify(updated));
    } catch (e) {
      // ignore
    }
    if (isOnline) {
      try {
        await fetch(`${API_BASE_URL}/trainer/modules/${encodeURIComponent(moduleKey)}/submodules`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(subModuleObj)
        });
      } catch (e) { /* ignore */ }
    }
    return { success: true };
  };

  const prevOnlineRef = useRef(false);

  useEffect(() => {
    checkStatus().then(online => {
      prevOnlineRef.current = online;
      if (online) {
        fetchBackendData(true);
      }
    });

    const interval = setInterval(async () => {
      const online = await checkStatus();
      if (online && !prevOnlineRef.current) {
        fetchBackendData(true);
      }
      prevOnlineRef.current = online;
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const calculateLevel = (points) => {
    if (points < 50) return "Novice";
    if (points < 100) return "Apprentice";
    if (points < 180) return "Specialist";
    if (points < 250) return "Expert";
    return "AI Architect";
  };

  const addActivityLog = async (user, role, action, details) => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    if (isOnline) {
      await fetchBackendData();
    } else {
      setActivityLogs(prev => [
        { time: timeStr, user, role, action, details },
        ...prev.slice(0, 49)
      ]);
    }
  };

  const registerStudent = async (rollNo, name, email, department, password) => {
    if (isOnline) {
      try {
        const data = await register({ rollNo, name, email, department, password });
        if (data.success) {
          await fetchBackendData();
          return { success: true, student: data.student };
        } else {
          return { success: false, message: data.message };
        }
      } catch (error) {
        return { success: false, message: error.message || "Network error during backend registration." };
      }
    } else {
      const targetIdx = students.findIndex(s => s.id.toUpperCase() === rollNo.toUpperCase());
      if (targetIdx === -1) {
        return { success: false, message: "Whitelist Denied: Roll Number is not pre-seeded in College whitelist." };
      }
      if (students[targetIdx].registered) {
        return { success: false, message: "Role conflict: Student is already registered. Go to Login page." };
      }

      const updatedStudents = [...students];
      updatedStudents[targetIdx] = {
        ...updatedStudents[targetIdx],
        name: name || updatedStudents[targetIdx].name,
        email: email.toLowerCase() || updatedStudents[targetIdx].email,
        department: department || updatedStudents[targetIdx].department,
        password,
        registered: true,
        points: 20
      };

      setStudents(updatedStudents);
      addActivityLog(name, "student", "REGISTRATION", `Registered Whitelist ID: ${rollNo}`);
      return { success: true, student: updatedStudents[targetIdx] };
    }
  };

  const registerDirectStudent = async (rollNo, name, email, college, department, password, hod = '', trainer = '') => {
    if (isOnline) {
      try {
        const data = await registerDirect({ rollNo, name, email, college, department, password, hod, trainer });
        if (data.success) {
          await fetchBackendData();
          return { success: true, student: data.student };
        } else {
          return { success: false, message: data.message };
        }
      } catch (error) {
        return { success: false, message: error.message || "Network error during direct registration." };
      }
    } else {
      const exists = students.some(s => s.id.toUpperCase() === rollNo.toUpperCase());
      if (exists) {
        return { success: false, message: "Student Roll/Register Number is already registered." };
      }

      const newStudent = {
        id: rollNo.toUpperCase(),
        name,
        email: email.toLowerCase(),
        department: department || "Computer Science & Engineering",
        college: college || "ABC Engineering College",
        hod: hod || 'Unassigned',
        trainer: trainer || 'Unassigned',
        registered: false,
        status: 'pending',
        password,
        completedQuiz: false,
        quizScore: 0,
        completedCoding: false,
        codingScore: 0,
        testCasesPassed: 0,
        points: 20,
        level: "Novice",
        dailyStreakBonusAdded: false,
        infractionCount: 0,
        infractionLogs: [],
        loginLogs: [],
        weeklyCertIssued: false
      };

      const updatedStudents = [...students, newStudent];
      setStudents(updatedStudents);
      addActivityLog(name, "student", "REGISTRATION", `Directly registered student ID: ${rollNo} under College: ${college} (HOD: ${hod || 'none'})`);
      return { success: true, student: newStudent };
    }
  };

  const loginStudent = async (email, password, role) => {
    if (isOnline) {
      try {
        const backendRole = role === 'assessment' ? 'student' : (role === 'staff' ? 'trainer' : role);
        const data = await login({ email, password, role: backendRole });
        if (data.success) {
          let sessionRole = data.user.role;
          if (sessionRole === 'trainer') sessionRole = 'staff';
          if (role === 'assessment') sessionRole = 'assessment';

          const sessionUser = {
            ...data.user,
            role: sessionRole
          };
          setCurrentUser(sessionUser);
          localStorage.setItem('currentUser', JSON.stringify(sessionUser));
          if (data.user.completedModules) {
            setCompletedModules(data.user.completedModules);
            try {
              localStorage.setItem('codegate_v2_completed_modules', JSON.stringify(data.user.completedModules));
            } catch (e) {
              // ignore
            }
          }
          await fetchBackendData(false, sessionUser);
          return { success: true, user: sessionUser, rewardAdded: data.rewardAdded };
        } else {
          return { success: false, message: data.message };
        }
      } catch (error) {
        return { success: false, message: "Connection to Express server failed." };
      }
    } else {
      return { success: false, message: "Database connection failed. Cannot log in." };
    }
  };

  const forgotPassword = async (email, role, newPassword) => {
    if (isOnline) {
      try {
        const backendRole = role === 'assessment' ? 'student' : (role === 'staff' ? 'trainer' : role);
        const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, role: backendRole, newPassword })
        });
        const data = await response.json();
        return data;
      } catch (e) {
        return { success: false, message: "Connection to Express server failed." };
      }
    } else {
      const backendRole = role === 'assessment' ? 'student' : (role === 'staff' ? 'trainer' : role);
      if (backendRole === 'student') {
        const studentIdx = students.findIndex(s => s.email?.toLowerCase() === email.trim().toLowerCase());
        if (studentIdx !== -1) {
          const updated = [...students];
          updated[studentIdx].password = newPassword;
          setStudents(updated);
          return { success: true, message: "Password reset successful (Offline Mode)!" };
        }
      }
      return { success: false, message: "Account not found in offline database." };
    }
  };

  const logoutStudent = async () => {
    if (currentUser) {
      if (isOnline) {
        try {
          await logout({ userId: currentUser.userId || (currentUser.role === 'student' ? currentUser.studentId : currentUser.id) });
        } catch (e) {
          console.error('Logout error', e);
        }
      }
      addActivityLog(currentUser.name, currentUser.role, "LOGOUT", `Logged out from session.`);
    }
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  const updateQuizScore = async (score) => {
    if (!currentUser || currentUser.role !== 'student') return;

    if (isOnline) {
      try {
        const res = await fetch(`${API_BASE_URL}/student/submissions/quiz`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            studentId: currentUser.id,
            assessmentId: "ASM001",
            score: score
          })
        });
        const data = await res.json();
        if (data.success) {
          setCurrentUser(prev => ({
            ...prev,
            points: data.points,
            level: data.level,
            completedQuiz: true,
            quizScore: score,
            completedAssessments: prev.completedAssessments + 1
          }));
          await fetchBackendData();
        }
      } catch (error) {
        console.error("Quiz submission error:", error);
      }
    } else {
      const updatedStudents = students.map(s => {
        if (s.id === currentUser.id) {
          const addedPoints = Math.round(score * 0.5);
          const finalPoints = s.points + addedPoints;
          const completeFlag = currentDay === 'Saturday' ? s.completedQuiz : true;

          return {
            ...s,
            completedQuiz: completeFlag,
            quizScore: score,
            points: finalPoints,
            level: calculateLevel(finalPoints),
            completedAssessments: s.completedAssessments + 1
          };
        }
        return s;
      });

      setStudents(updatedStudents);
      const updatedUser = updatedStudents.find(s => s.id === currentUser.id);
      setCurrentUser({ ...updatedUser, role: 'student' });
      addActivityLog(currentUser.name, "student", "QUIZ_SUBMIT", `Quiz completed. Scored: ${score}%`);
    }
  };

  const updateCodingScore = async (passedCases, totalCases, code, language) => {
    if (!currentUser || currentUser.role !== 'student') return;

    const score = Math.round((passedCases / totalCases) * 100);

    if (isOnline) {
      try {
        const res = await fetch(`${API_BASE_URL}/student/submissions/coding`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            studentId: currentUser.id,
            codingQuestionId: "CQ001",
            language,
            code,
            passedTestCases: passedCases,
            totalTestCases: totalCases
          })
        });
        const data = await res.json();
        if (data.success) {
          setCurrentUser(prev => ({
            ...prev,
            points: data.points,
            level: data.level,
            completedCoding: true,
            codingScore: score,
            testCasesPassed: passedCases,
            completedAssessments: prev.completedAssessments + 1,
            weeklyCertIssued: data.weeklyCertIssued || prev.weeklyCertIssued
          }));
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });
          playSuccessSound();
          await fetchBackendData();
        }
      } catch (error) {
        console.error("Coding submission error:", error);
      }
    } else {
      const updatedStudents = students.map(s => {
        if (s.id === currentUser.id) {
          const addedPoints = Math.round(score * 1.5);
          const finalPoints = s.points + addedPoints;
          const certIssued = finalPoints > 140;

          return {
            ...s,
            completedCoding: true,
            codingScore: score,
            testCasesPassed: passedCases,
            points: finalPoints,
            level: calculateLevel(finalPoints),
            completedAssessments: s.completedAssessments + 1,
            weeklyCertIssued: certIssued
          };
        }
        return s;
      });

      setStudents(updatedStudents);
      const updatedUser = updatedStudents.find(s => s.id === currentUser.id);
      setCurrentUser({ ...updatedUser, role: 'student' });
      addActivityLog(currentUser.name, "student", "CODING_SUBMIT", `Coding assessment submitted. Test cases: ${passedCases}/${totalCases}`);
    }
  };

  const addInfraction = async (type, desc) => {
    if (!currentUser) return;
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    if (isOnline) {
      try {
        await fetch(`${API_BASE_URL}/student/infractions`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            studentId: currentUser.id || "USR_UNKNOWN",
            assessmentId: "ASM001",
            type,
            desc
          })
        });
        await fetchBackendData();
      } catch (error) {
        console.error("Infraction log error:", error);
      }
    } else {
      if (currentUser.role === 'student') {
        const updatedStudents = students.map(s => {
          if (s.id === currentUser.id) {
            const updatedLogs = [{ time: timeStr, type, desc }, ...s.infractionLogs];
            return {
              ...s,
              infractionCount: s.infractionCount + 1,
              infractionLogs: updatedLogs
            };
          }
          return s;
        });
        setStudents(updatedStudents);
        const updatedUser = updatedStudents.find(s => s.id === currentUser.id);
        setCurrentUser({ ...updatedUser, role: 'student' });
      }
      addActivityLog(currentUser.name, currentUser.role, "INFRACTION", `Security Warning: ${type} - ${desc}`);
    }

    setSecurityOverlay({ type, message: desc });
  };

  const clearSecurityOverlay = () => {
    setSecurityOverlay(null);
  };

  const ASSESSMENT_ID_MAP = {
    aptitude: 'ASM_APT',
    coding_mcq: 'ASM_CODING',
    'database-sql': 'ASM_CODING',
    'computer-fundamentals': 'ASM_CODING',
  };

  const ASSESSMENT_LABELS = {
    aptitude: 'Aptitude',
    coding_mcq: 'Coding MCQ',
    'database-sql': 'Database & SQL',
    'computer-fundamentals': 'Computer Fundamentals',
  };

  const saveAssessmentResult = async (type, moduleId, score) => {
    if (!currentUser || currentUser.role !== 'student') return;

    const scoreKey = `${type}Score`;
    const completedKey = `completed${type.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('')}`;
    const label = ASSESSMENT_LABELS[type] || type;

    const modKey = `${type}_${moduleId}`;
    const updatedModules = { ...completedModules, [modKey]: { completed: true, score, date: new Date().toISOString() } };
    setCompletedModules(updatedModules);
    try {
      localStorage.setItem('codegate_v2_completed_modules', JSON.stringify(updatedModules));
    } catch (e) {
      // ignore
    }

    if (isOnline) {
      try {
        const res = await fetch(`${API_BASE_URL}/student/submissions/quiz`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            studentId: currentUser.id,
            assessmentId: ASSESSMENT_ID_MAP[type] || 'ASM_CODING',
            score: score
          })
        });
        const data = await res.json();
        if (data.success) {
          setCurrentUser(prev => ({
            ...prev,
            points: data.points || prev.points,
            level: data.level || prev.level,
            [scoreKey]: (prev[scoreKey] || 0) + score,
            quizScore: type === 'aptitude' ? (prev.quizScore || 0) + score : prev.quizScore,
            codingScore: type === 'coding_mcq' ? (prev.codingScore || 0) + score : prev.codingScore
          }));
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });
          playSuccessSound();
        }

        await saveCompletedModule({
          studentId: currentUser.id,
          type,
          moduleId,
          score
        });

        await fetchBackendData();
      } catch (error) {
        console.error("Assessment submission error:", error);
      }
    } else {
      const addedPoints = Math.round(score * 0.5);
      const updatedStudents = students.map(s => {
        if (s.id === currentUser.id) {
          const newScore = type === 'aptitude'
            ? (s.quizScore || 0) + score
            : type === 'coding_mcq'
              ? (s.codingScore || 0) + score
              : (s[scoreKey] || 0) + score;
          const finalPoints = s.points + addedPoints;
          return {
            ...s,
            [scoreKey]: newScore,
            [completedKey]: true,
            points: finalPoints,
            level: calculateLevel(finalPoints)
          };
        }
        return s;
      });

      setStudents(updatedStudents);
      const updatedUser = updatedStudents.find(s => s.id === currentUser.id);
      setCurrentUser({ ...updatedUser, role: 'student' });

      addActivityLog(currentUser.name, "student", `${type.toUpperCase().replace(/-/g, '_')}_SUBMIT`, `${label} completed. Module: ${moduleId}, Score: ${score}%`);
    }
  };

  const isModuleCompleted = (type, moduleId) => {
    return !!completedModules[`${type}_${moduleId}`];
  };

  const resetAllData = async () => {
    if (isOnline) {
      try {
        const res = await fetch(`${API_BASE_URL}/admin/reset`, { method: 'POST' });
        const data = await res.json();
        if (data.success) {
          setCurrentUser(null);
          await fetchBackendData(false, null);
          alert("Database successfully reset to default whitelist states.");
        }
      } catch (error) {
        alert("Failed to reset database on MongoDB server.");
      }
    } else {
      localStorage.removeItem('codegate_v2_students');
      localStorage.removeItem('codegate_v2_user');
      localStorage.removeItem('codegate_v2_activity_logs');
      localStorage.removeItem('codegate_v2_completed_modules');

      setCompletedModules({});
      setStudents(INITIAL_STUDENT_WHITELIST.map(s => {
        const idNum = parseInt(s.id.split('-').pop());
        const isRegistered = idNum > 1 && idNum <= 10;
        const isCompleted = isRegistered && idNum % 2 === 0;

        let points = 0;
        let quizScore = 0;
        let codingScore = 0;
        let completedQuiz = false;
        let completedCoding = false;

        if (isRegistered) {
          points = 40 + (idNum * 15) % 120;
          if (isCompleted) {
            completedQuiz = true;
            completedCoding = true;
            quizScore = 70 + (idNum * 4) % 31;
            codingScore = idNum % 3 === 0 ? 100 : (idNum % 3 === 1 ? 66 : 33);
            points += quizScore + codingScore;
          }
        }

        return {
          ...s,
          registered: isRegistered,
          password: isRegistered ? "password123" : "",
          completedQuiz,
          quizScore,
          completedCoding,
          codingScore,
          testCasesPassed: isCompleted ? (codingScore === 100 ? 3 : (codingScore === 66 ? 2 : 1)) : 0,
          points,
          level: calculateLevel(points),
          dailyStreakBonusAdded: false,
          infractionCount: 0,
          infractionLogs: [],
          loginLogs: isRegistered ? [`2026-06-15 09:${30 + idNum}:02 - Session Authenticated`] : [],
          weeklyCertIssued: isCompleted && (quizScore + codingScore > 140)
        };
      }));
      setCurrentUser(null);
      setActivityLogs([
        { time: "16:54:00", user: "System Monitor", role: "system", action: "RESET_COMPLETE", details: "Database parameters flushed back to default whitelist streaking." }
      ]);
      setAnalytics({
        totalStudents: 9,
        totalTrainers: 4,
        totalHods: 2,
        totalAssessments: 12,
        totalColleges: 4,
        totalDepartments: 5,
        totalModules: 8,
        completedAssessments: 45,
      });
    }
  };

  const approveStudent = async (studentId) => {
    if (isOnline) {
      try {
        const res = await fetch(`${API_BASE_URL}/admin/students/approve`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ studentId })
        });
        const data = await res.json();
        if (data.success) {
          await fetchBackendData();
          return { success: true };
        }
        return { success: false, message: data.message };
      } catch (e) {
        return { success: false, message: "Network error during approval." };
      }
    } else {
      setStudents(prev => prev.map(s => {
        if (s.id.toUpperCase() === studentId.toUpperCase()) {
          return { ...s, registered: true, status: 'active' };
        }
        return s;
      }));
      addActivityLog("Admin Controller", "admin", "APPROVE_STUDENT", `Approved and activated student: ${studentId}`);
      return { success: true };
    }
  };

  const deleteStudent = async (studentId) => {
    if (isOnline) {
      try {
        const res = await fetch(`${API_BASE_URL}/admin/students/${studentId}`, {
          method: 'DELETE'
        });
        const data = await res.json();
        if (data.success) {
          await fetchBackendData();
          return { success: true };
        }
        return { success: false, message: data.message };
      } catch (e) {
        return { success: false, message: "Network error during student deletion." };
      }
    } else {
      setStudents(prev => prev.filter(s => s.id.toUpperCase() !== studentId.toUpperCase()));
      addActivityLog("Admin Controller", "admin", "DELETE_STUDENT", `Deleted student: ${studentId}`);
      return { success: true };
    }
  };

  const deleteStaff = async (userId) => {
    if (isOnline) {
      try {
        const res = await fetch(`${API_BASE_URL}/admin/staff/${userId}`, {
          method: 'DELETE'
        });
        const data = await res.json();
        if (data.success) {
          await fetchBackendData();
          return { success: true };
        }
        return { success: false, message: data.message };
      } catch (e) {
        return { success: false, message: "Network error during staff deletion." };
      }
    } else {
      addActivityLog("Admin Controller", "admin", "DELETE_STAFF", `Deleted staff account: ${userId}`);
      return { success: true };
    }
  };

  const getDepartmentsForCollege = useCallback((collegeId) => {
    if (!collegeId || !Array.isArray(departments)) return [];
    return departments.filter(d => d.collegeId === collegeId);
  }, [departments]);

  const deleteCollege = async (collegeId) => {
    if (isOnline) {
      try {
        const res = await fetch(`${API_BASE_URL}/admin/colleges/${collegeId}`, {
          method: 'DELETE'
        });
        const data = await res.json();
        if (data.success) {
          await fetchBackendData();
          return { success: true };
        }
        return { success: false, message: data.message };
      } catch (e) {
        return { success: false, message: "Network error during college deletion." };
      }
    } else {
      setColleges(prev => prev.filter(c => c.collegeId !== collegeId));
      addActivityLog("Admin Controller", "admin", "DELETE_COLLEGE", `Deleted college record: ${collegeId}`);
      return { success: true };
    }
  };

  const value = {
    students,
    colleges,
    setColleges,
    currentDay,
    setCurrentDay,
    departments: departments.length > 0 ? departments : DEPARTMENTS.map(d => ({ departmentName: d, departmentId: d })),
    setDepartments,
    batches,
    setBatches,
    sections,
    setSections,
    semesters,
    setSemesters,
    modules,
    setModules,
    analytics,
    setAnalytics,
    activityLogs,
    securityOverlay,
    registerStudent,
    registerDirectStudent,
    loginStudent,
    forgotPassword,
    logoutStudent,
    updateQuizScore,
    updateCodingScore,
    addInfraction,
    clearSecurityOverlay,
    resetAllData,
    calculateLevel,
    addActivityLog,
    approveStudent,
    deleteStudent,
    deleteStaff,
    deleteCollege,
    refreshData: fetchBackendData,
    getDepartmentsForCollege,
    completedModules,
    saveAssessmentResult,
    isModuleCompleted,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};
