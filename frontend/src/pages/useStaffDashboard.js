import { useContext, useState, useEffect } from 'react';
import { AuthContext, DataContext } from '../context';
import { fetchHodInfo } from '../shared/services/staffService';

const useStaffDashboard = () => {
  const { currentUser, isOnline } = useContext(AuthContext);
  const { students, modules } = useContext(DataContext);

  const [hodInfo, setHodInfo] = useState({ hodName: '', hodEmail: '' });
  const [recentSubmissions] = useState([]);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (isOnline && currentUser?.collegeId) {
      fetchHodInfo(currentUser.collegeId, currentUser.departmentId)
        .then(data => {
          if (data?.success) {
            setHodInfo({ hodName: data.hodName, hodEmail: data.hodEmail });
          }
        })
        .catch(() => {});

      const rawUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const apiBase = rawUrl.replace('https://localhost', 'http://localhost');
      fetch(`${apiBase}/trainer/notifications?userId=${currentUser.userId || 'USR200'}`)
        .then(res => res.json())
        .then(data => {
          if (data?.success) {
            setNotifications(data.notifications || []);
          }
        })
        .catch(() => {});
    }
  }, [isOnline, currentUser?.collegeId, currentUser?.departmentId, currentUser?.userId]);

  const registeredStudents = students.filter(s => s.registered);
  const registeredCount = registeredStudents.length;

  const quizScores = registeredStudents.filter(s => s.completedQuiz).map(s => s.quizScore || 0);
  const codingScores = registeredStudents.filter(s => s.completedCoding).map(s => s.codingScore || 0);
  const avgQuiz = quizScores.length > 0
    ? Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length)
    : 0;
  const avgCoding = codingScores.length > 0
    ? Math.round(codingScores.reduce((a, b) => a + b, 0) / codingScores.length)
    : 0;

  const levelCounts = {};
  registeredStudents.forEach(s => {
    const lvl = s.level || 'Novice';
    levelCounts[lvl] = (levelCounts[lvl] || 0) + 1;
  });

  const activeModules = Array.isArray(modules) ? modules.filter(m => m.status !== 'inactive').length : 0;

  return {
    currentUser,
    hodInfo,
    metrics: { registeredCount, avgQuiz, avgCoding, activeModules, totalStudents: students.length },
    levelCounts,
    recentSubmissions,
    notifications,
  };
};

export default useStaffDashboard;