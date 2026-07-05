import { useContext, useState, useEffect, useMemo } from 'react';
import { AuthContext, DataContext } from '../context';
import * as hodService from '../shared/services/hodService';

const TABS = ['overview', 'students', 'staff', 'security'];

const useHodDashboard = () => {
  const { currentUser, isOnline } = useContext(AuthContext);
  const { students: allStudents, departments } = useContext(DataContext);

  const [activeTab, setActiveTab] = useState('overview');
  const [selectedDept, setSelectedDept] = useState(
    currentUser?.department || departments[0]?.departmentName || departments[0] || ''
  );
  const [reportData, setReportData] = useState({
    registeredCount: 0, avgQuiz: 0, avgCoding: 0, students: []
  });
  const [staffList, setStaffList] = useState([]);
  const [infractions, setInfractions] = useState([]);
  const [loading, setLoading] = useState(false);

  const hodProfile = useMemo(() => {
    if (!currentUser) return null;
    return {
      name: currentUser.name,
      email: currentUser.email,
      college: currentUser.college || 'CodeGate Institute',
      department: selectedDept || currentUser.department || 'N/A',
      role: 'Head of Department',
    };
  }, [currentUser, selectedDept]);

  const filteredDepartments = useMemo(() => {
    const hodCollegeId = currentUser?.collegeId || '';
    if (!hodCollegeId || !Array.isArray(departments)) return departments;
    return departments.filter(d => d.collegeId === hodCollegeId);
  }, [departments, currentUser?.collegeId]);

  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981';
    if (score >= 50) return '#f59e0b';
    return '#ef4444';
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'AI Architect': return '#00BFFF';
      case 'Expert': return '#06B6D4';
      case 'Specialist': return '#38BDF8';
      case 'Apprentice': return '#a7f3d0';
      default: return '#94A3B8';
    }
  };

  const fetchAllData = async () => {
    setLoading(true);
    const dept = selectedDept;

    if (isOnline) {
      try {
        const [repData, staffData, infData] = await Promise.all([
          hodService.fetchReports(dept),
          hodService.fetchTrainers(dept),
          hodService.fetchInfractions(dept),
        ]);
        setReportData(repData);
        setStaffList(Array.isArray(staffData) ? staffData : []);
        setInfractions(Array.isArray(infData) ? infData : []);
      } catch (error) {
        console.error("Error fetching HOD data:", error);
        fallbackOffline(dept);
      }
    } else {
      fallbackOffline(dept);
    }
    setLoading(false);
  };

  const fallbackOffline = (dept) => {
    const deptStudents = (allStudents || []).filter(
      s => s.department === dept && s.registered
    );
    const count = deptStudents.length;
    const avgQuiz = count > 0
      ? Math.round(deptStudents.reduce((sum, s) => sum + (s.quizScore || 0), 0) / count)
      : 0;
    const avgCoding = count > 0
      ? Math.round(deptStudents.reduce((sum, s) => sum + (s.codingScore || 0), 0) / count)
      : 0;
    setReportData({
      registeredCount: count, avgQuiz, avgCoding,
      students: deptStudents.map(s => ({
        id: s.id, name: s.name, email: s.email || '',
        points: s.points || 0, level: s.level || 'Novice',
        quizScore: s.quizScore || 0, codingScore: s.codingScore || 0,
        completedQuiz: !!s.completedQuiz, completedCoding: !!s.completedCoding,
      }))
    });

    setStaffList([
      { name: 'Dr. Ananya Patel', email: 'ananya.patel@codegate.edu', specialization: 'Data Structures, Algorithms', department: dept },
      { name: 'Prof. Vikram Singh', email: 'vikram.singh@codegate.edu', specialization: 'Web Development, DBMS', department: dept },
    ]);

    const allInfractions = [];
    deptStudents.forEach(s => {
      if (s.infractionLogs) {
        s.infractionLogs.forEach(log => {
          allInfractions.push({
            rollNo: s.id, name: s.name,
            time: log.time, type: log.type, desc: log.desc,
          });
        });
      }
    });
    setInfractions(allInfractions);
  };

  useEffect(() => {
    if (selectedDept) fetchAllData();
  }, [selectedDept, allStudents, isOnline]);

  const levelsCount = useMemo(() => {
    const counts = {};
    reportData.students.forEach(s => {
      const lvl = s.level || 'Novice';
      counts[lvl] = (counts[lvl] || 0) + 1;
    });
    return counts;
  }, [reportData.students]);

  return {
    activeTab, setActiveTab,
    selectedDept, setSelectedDept,
    reportData, staffList, infractions,
    hodProfile, departments: filteredDepartments, loading,
    levelsCount, getScoreColor, getLevelColor,
    TABS,
  };
};

export default useHodDashboard;
