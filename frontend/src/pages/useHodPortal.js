import { useContext, useState, useEffect } from 'react';
import { AuthContext, DataContext } from '../context';
import * as hodService from '../shared/services/hodService';

const useHodPortal = () => {
  const { isOnline } = useContext(AuthContext);
  const { students, departments } = useContext(DataContext);
  const [selectedDept, setSelectedDept] = useState(departments[0]);
  const [mode, setMode] = useState('analytics');
  const [reportData, setReportData] = useState({
    registeredCount: 0,
    avgQuiz: 0,
    avgCoding: 0,
    students: []
  });
  const [infractions, setInfractions] = useState([]);

  const fetchHodData = async () => {
    if (isOnline) {
      try {
        const repData = await hodService.fetchReports(selectedDept);
        setReportData(repData);
        const infData = await hodService.fetchInfractions(selectedDept);
        setInfractions(infData);
      } catch (error) {
        console.error("Error fetching HOD data:", error);
      }
    } else {
      const deptStudents = students.filter(s => s.department === selectedDept && s.registered);
      const count = deptStudents.length;
      const avgQuiz = count > 0 ? Math.round(deptStudents.reduce((sum, s) => sum + (s.quizScore || 0), 0) / count) : 0;
      const avgCoding = count > 0 ? Math.round(deptStudents.reduce((sum, s) => sum + (s.codingScore || 0), 0) / count) : 0;
      setReportData({
        registeredCount: count,
        avgQuiz, avgCoding,
        students: deptStudents.map(s => ({
          id: s.id, name: s.name, points: s.points, level: s.level,
          completedQuiz: s.completedQuiz, completedCoding: s.completedCoding
        }))
      });
      const allInfractions = [];
      deptStudents.forEach(s => {
        if (s.infractionLogs) {
          s.infractionLogs.forEach(log => {
            allInfractions.push({ rollNo: s.id, name: s.name, time: log.time, type: log.type, desc: log.desc });
          });
        }
      });
      setInfractions(allInfractions);
    }
  };

  useEffect(() => { fetchHodData(); }, [selectedDept, students, isOnline]);

  return { mode, setMode, selectedDept, setSelectedDept, reportData, infractions, departments };
};

export default useHodPortal;
