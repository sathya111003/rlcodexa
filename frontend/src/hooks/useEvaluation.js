import { useState, useContext, useMemo } from 'react';
import { AssessmentContext } from '../context/AssessmentContext';
import { APTITUDE_MODULES } from '../data/aptitude';
import { CODING_MCQ_MODULES } from '../data/codingMCQ';
import { DB_SQL_MODULES } from '../data/databaseSQL';
import { CF_MODULES } from '../data/computerFundamentals';

export function useEvaluation() {
  const { currentUser, students, completedModules } = useContext(AssessmentContext);
  const [activeTab, setActiveTab] = useState('personal'); // 'personal' or 'cohort'
  const [expandedCategory, setExpandedCategory] = useState('aptitude'); // 'aptitude', 'coding_mcq', 'database_sql', 'computer_fundamentals'

  // Flatten and join completions helper
  const getFlatModulesList = (modulesList, type) => {
    const list = [];
    if (!Array.isArray(modulesList)) return list;

    modulesList.forEach(m => {
      if (!m.subModules) return;
      m.subModules.forEach(sm => {
        if (sm.groups) {
          sm.groups.forEach(g => {
            const completionKey = `${type}_${g.id}`;
            const compl = completedModules[completionKey];
            list.push({
              id: g.id,
              moduleName: m.moduleName,
              title: `${m.moduleName} - ${g.title}`,
              completed: !!compl,
              score: compl ? compl.score : null,
              date: compl ? compl.date : null
            });
          });
        } else {
          const completionKey = `${type}_${sm.id}`;
          const compl = completedModules[completionKey];
          list.push({
            id: sm.id,
            moduleName: m.moduleName,
            title: `${m.moduleName} - ${sm.title}`,
            completed: !!compl,
            score: compl ? compl.score : null,
            date: compl ? compl.date : null
          });
        }
      });
    });
    return list;
  };

  // Compile module completion lists
  const aptitudeList = useMemo(() => getFlatModulesList(APTITUDE_MODULES, 'aptitude'), [completedModules]);
  const codingMcqList = useMemo(() => getFlatModulesList(CODING_MCQ_MODULES, 'coding_mcq'), [completedModules]);
  const dbSqlList = useMemo(() => getFlatModulesList(DB_SQL_MODULES, 'database-sql'), [completedModules]);
  const cfList = useMemo(() => getFlatModulesList(CF_MODULES, 'computer-fundamentals'), [completedModules]);

  // Counts
  const aptitudeCompleted = useMemo(() => aptitudeList.filter(item => item.completed).length, [aptitudeList]);
  const codingMcqCompleted = useMemo(() => codingMcqList.filter(item => item.completed).length, [codingMcqList]);
  const dbSqlCompleted = useMemo(() => dbSqlList.filter(item => item.completed).length, [dbSqlList]);
  const cfCompleted = useMemo(() => cfList.filter(item => item.completed).length, [cfList]);

  // Scores and totals (for daily/saturday exams)
  const qScore = currentUser?.completedQuiz ? currentUser.quizScore : 0;
  const cScore = currentUser?.completedCoding ? currentUser.codingScore : 0;
  const examTotalScore = qScore + cScore;

  // Leaderboard compilation
  const leaderboard = useMemo(() => {
    if (!Array.isArray(students)) return [];
    return [...students]
      .filter(s => s.registered)
      .map(s => {
        const qs = s.completedQuiz ? s.quizScore : 0;
        const cs = s.completedCoding ? s.codingScore : 0;
        return {
          ...s,
          total: qs + cs
        };
      })
      .sort((a, b) => b.total - a.total);
  }, [students]);

  // Current student rank
  const myRank = useMemo(() => {
    if (!currentUser) return 'N/A';
    const index = leaderboard.findIndex(s => s.id === currentUser.id);
    return index !== -1 ? index + 1 : 'N/A';
  }, [leaderboard, currentUser]);

  // Expanded list selector
  const getActiveDetailList = () => {
    switch (expandedCategory) {
      case 'aptitude': return { title: 'Aptitude Modules Detail', list: aptitudeList };
      case 'coding_mcq': return { title: 'Coding Fundamentals MCQ Detail', list: codingMcqList };
      case 'database_sql': return { title: 'Database & SQL Modules Detail', list: dbSqlList };
      case 'computer_fundamentals': return { title: 'Computer Fundamentals Detail', list: cfList };
      default: return { title: 'Modules Detail', list: [] };
    }
  };

  return {
    currentUser,
    activeTab,
    setActiveTab,
    expandedCategory,
    setExpandedCategory,
    aptitudeCompleted,
    aptitudeTotal: aptitudeList.length,
    codingMcqCompleted,
    codingMcqTotal: codingMcqList.length,
    dbSqlCompleted,
    dbSqlTotal: dbSqlList.length,
    cfCompleted,
    cfTotal: cfList.length,
    qScore,
    cScore,
    examTotalScore,
    leaderboard,
    myRank,
    activeDetails: getActiveDetailList()
  };
}
