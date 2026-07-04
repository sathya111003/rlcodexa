import { useContext, useState, useEffect } from 'react';
import { AuthContext, DataContext } from '../context';
import * as staffService from '../shared/services/staffService';

const useStaffPortal = ({ mode }) => {
  const { currentUser, isOnline } = useContext(AuthContext);
  const { students, departments, modules, setModules,
          fetchBackendData, addModule } = useContext(DataContext);

  const [activeTab, setActiveTab] = useState(mode || 'dashboard');
  const [selectedDept, setSelectedDept] = useState('');
  const [submissions, setSubmissions] = useState([]);
  const [assessments, setAssessments] = useState([]);

  const mockSubmissions = [
    { id: "SUB001", type: "Quiz", studentId: "STU02", studentName: "Aditi Patel",
      department: "Information Technology", title: "Java Fundamentals Quiz",
      score: 100, details: "Scored 100%", submittedAt: new Date().toISOString() }
  ];

  useEffect(() => {
    if (mode) setActiveTab(mode);
  }, [mode]);

  useEffect(() => {
    if (!selectedDept) {
      const trainerDept = currentUser?.department;
      if (trainerDept && departments.some(d => d.departmentName === trainerDept)) {
        setSelectedDept(trainerDept);
      } else if (departments.length > 0) {
        setSelectedDept(departments[0].departmentName);
      }
    }
  }, [departments, currentUser, selectedDept]);

  const filteredStudents = students.filter(s =>
    s.department === selectedDept || !selectedDept
  );

  const selectedDeptObj = departments.find(d =>
    d.departmentName === selectedDept || d.departmentId === selectedDept
  );

  const filteredModules = Array.isArray(modules)
    ? modules.filter(m => {
        const moduleDept = m.departmentId || m.departmentName || m.department || '';
        if (!selectedDeptObj) return true;
        return moduleDept === selectedDeptObj.departmentId
          || moduleDept === selectedDeptObj.departmentName
          || moduleDept === selectedDeptObj.department;
      })
    : [];

  useEffect(() => {
    if (isOnline) {
      staffService.fetchTrainerAssessments()
        .then(data => {
          setAssessments(data.filter(a => a.type === 'Quiz'));
        })
        .catch(() => {});
      staffService.fetchTrainerSubmissions()
        .then(setSubmissions)
        .catch(() => setSubmissions(mockSubmissions));
    } else {
      setSubmissions(mockSubmissions);
    }
  }, [isOnline]);

  const handleToggleModule = async (studentId, moduleId, isCurrentlyUnlocked) => {
    const endpoint = isCurrentlyUnlocked ? 'lock' : 'unlock';
    try {
      const data = await staffService.toggleModuleAccess(studentId, moduleId, endpoint);
      if (data.success && fetchBackendData) await fetchBackendData();
    } catch (e) { console.error("Error toggling module access:", e); }
  };

  return {
    currentUser, isOnline,
    departments, students, modules, setModules,
    filteredStudents, filteredModules, addModule,
    activeTab, setActiveTab,
    selectedDept, setSelectedDept,
    submissions, assessments,
    handleToggleModule,
  };
};

export default useStaffPortal;