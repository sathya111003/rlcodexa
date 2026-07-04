import { useContext, useMemo } from 'react';
import { AuthContext, DataContext } from '../context';

export const useDashboard = () => {
  const { currentUser } = useContext(AuthContext);
  const { currentDay, setCurrentDay, students, activityLogs, resetAllData, analytics, colleges } = useContext(DataContext);

  const metrics = useMemo(() => {
    if (!currentUser) return null;

    const totalScore = (currentUser.completedQuiz ? currentUser.quizScore : 0) +
                       (currentUser.completedCoding ? currentUser.codingScore : 0);
    const maxScore = 200;
    const performancePct = Math.round((totalScore / maxScore) * 100);

    const registeredStudents = students.filter(s => s.registered);
    const registeredCount = registeredStudents.length;
    const completedBothCount = registeredStudents.filter(s => s.completedQuiz && s.completedCoding).length;

    const avgQuiz = registeredCount > 0
      ? Math.round(registeredStudents.reduce((sum, s) => sum + s.quizScore, 0) / registeredCount)
      : 0;
    const avgCoding = registeredCount > 0
      ? Math.round(registeredStudents.reduce((sum, s) => sum + s.codingScore, 0) / registeredCount)
      : 0;
    const totalInfractions = registeredStudents.reduce((sum, s) => sum + s.infractionCount, 0);

    const levelsCount = {
      Novice: registeredStudents.filter(s => s.level === 'Novice').length,
      Apprentice: registeredStudents.filter(s => s.level === 'Apprentice').length,
      Specialist: registeredStudents.filter(s => s.level === 'Specialist').length,
      Expert: registeredStudents.filter(s => s.level === 'Expert').length,
      'AI Architect': registeredStudents.filter(s => s.level === 'AI Architect').length,
    };

    const totalColleges = analytics?.totalColleges ?? colleges?.length ?? 0;
    const totalStaff = (analytics?.totalTrainers ?? 0) + (analytics?.totalHods ?? 0);
    const totalStudents = analytics?.totalStudents ?? registeredCount;

    return {
      totalScore, performancePct, registeredStudents, registeredCount, completedBothCount,
      avgQuiz, avgCoding, totalInfractions, levelsCount,
      totalColleges, totalStaff, totalStudents,
      totalDepartments: analytics?.totalDepartments ?? 0,
      totalModules: analytics?.totalModules ?? 0,
      totalAssessments: analytics?.totalAssessments ?? 0,
      totalHods: analytics?.totalHods ?? 0,
      totalTrainers: analytics?.totalTrainers ?? 0,
    };
  }, [currentUser, students, analytics, colleges]);

  const getLevelColor = (level) => {
    switch (level) {
      case 'AI Architect': return '#00BFFF';
      case 'Expert': return '#06B6D4';
      case 'Specialist': return '#38BDF8';
      case 'Apprentice': return '#a7f3d0';
      default: return '#94A3B8';
    }
  };

  return { currentUser, currentDay, setCurrentDay, activityLogs, resetAllData, metrics, getLevelColor };
};
