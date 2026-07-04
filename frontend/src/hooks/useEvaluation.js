import { useState, useContext, useMemo } from 'react';
import { AuthContext, DataContext } from '../context';
import { APTITUDE_MODULES } from '../data/aptitude';
import { CODING_MCQ_MODULES } from '../data/codingMCQ';
import { DB_SQL_MODULES } from '../data/databaseSQL';
import { CF_MODULES } from '../data/computerFundamentals';
import { CODING_LANGUAGES } from '../data/codingModules';

export function useEvaluation() {
  const { currentUser } = useContext(AuthContext);
  const { students, completedModules } = useContext(DataContext);
  const [activeTab, setActiveTab] = useState('personal'); // 'personal' or 'cohort'
  const [expandedCategory, setExpandedCategory] = useState('aptitude'); // 'aptitude', 'coding_mcq', 'database_sql', 'computer_fundamentals', 'coding_sandbox'

  // Hierarchical completion mapper
  const getGroupedModuleCompletions = (modulesList, type) => {
    if (!Array.isArray(modulesList)) return [];

    return modulesList.map(m => {
      const subCompletions = [];
      
      if (m.subModules) {
        m.subModules.forEach(sm => {
          if (sm.groups) {
            sm.groups.forEach(g => {
              const completionKey = `${type}_${g.id}`;
              const compl = completedModules[completionKey];
              subCompletions.push({
                id: g.id,
                title: g.title,
                completed: !!compl,
                score: compl ? compl.score : null,
                date: compl ? compl.date : null
              });
            });
          } else {
            const completionKey = `${type}_${sm.id}`;
            const compl = completedModules[completionKey];
            subCompletions.push({
              id: sm.id,
              title: sm.title,
              completed: !!compl,
              score: compl ? compl.score : null,
              date: compl ? compl.date : null
            });
          }
        });
      }

      return {
        id: m.id || m.title || m.moduleName,
        moduleName: m.moduleName || m.title,
        icon: m.icon || '📚',
        subModules: subCompletions,
        completedCount: subCompletions.filter(s => s.completed).length,
        totalCount: subCompletions.length
      };
    });
  };

  // Compile module completion structures
  const aptitudeGrouped = useMemo(() => getGroupedModuleCompletions(APTITUDE_MODULES, 'aptitude'), [completedModules]);
  const codingMcqGrouped = useMemo(() => getGroupedModuleCompletions(CODING_MCQ_MODULES, 'coding_mcq'), [completedModules]);
  const dbSqlGrouped = useMemo(() => getGroupedModuleCompletions(DB_SQL_MODULES, 'database-sql'), [completedModules]);
  const cfGrouped = useMemo(() => getGroupedModuleCompletions(CF_MODULES, 'computer-fundamentals'), [completedModules]);

  // Coding Sandbox grouped modules across all languages
  const codingSandboxGrouped = useMemo(() => {
    const list = [];
    CODING_LANGUAGES.forEach(lang => {
      if (Array.isArray(lang.modules)) {
        const grouped = getGroupedModuleCompletions(lang.modules, 'coding_sandbox');
        grouped.forEach(m => {
          list.push({
            ...m,
            id: `${lang.id}_${m.id}`,
            moduleName: `${lang.title} - ${m.moduleName}`,
            langColor: lang.color
          });
        });
      }
    });
    return list;
  }, [completedModules]);

  // Total progression helper
  const getTotals = (groupedList) => {
    let completed = 0;
    let total = 0;
    groupedList.forEach(m => {
      completed += m.completedCount;
      total += m.totalCount;
    });
    return { completed, total };
  };

  // Category counts
  const aptitudeStats = useMemo(() => getTotals(aptitudeGrouped), [aptitudeGrouped]);
  const codingMcqStats = useMemo(() => getTotals(codingMcqGrouped), [codingMcqGrouped]);
  const dbSqlStats = useMemo(() => getTotals(dbSqlGrouped), [dbSqlGrouped]);
  const cfStats = useMemo(() => getTotals(cfGrouped), [cfGrouped]);
  const codingSandboxStats = useMemo(() => getTotals(codingSandboxGrouped), [codingSandboxGrouped]);

  // Scores and exam totals (for daily/saturday exams)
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
      case 'aptitude': return { title: 'Aptitude Modules Detail', list: aptitudeGrouped };
      case 'coding_mcq': return { title: 'Coding Fundamentals MCQ Detail', list: codingMcqGrouped };
      case 'database_sql': return { title: 'Database & SQL Modules Detail', list: dbSqlGrouped };
      case 'computer_fundamentals': return { title: 'Computer Fundamentals Detail', list: cfGrouped };
      case 'coding_sandbox': return { title: 'Coding Sandbox compiler Challenges', list: codingSandboxGrouped };
      default: return { title: 'Modules Detail', list: [] };
    }
  };

  return {
    currentUser,
    activeTab,
    setActiveTab,
    expandedCategory,
    setExpandedCategory,
    aptitudeCompleted: aptitudeStats.completed,
    aptitudeTotal: aptitudeStats.total,
    codingMcqCompleted: codingMcqStats.completed,
    codingMcqTotal: codingMcqStats.total,
    dbSqlCompleted: dbSqlStats.completed,
    dbSqlTotal: dbSqlStats.total,
    cfCompleted: cfStats.completed,
    cfTotal: cfStats.total,
    codingSandboxCompleted: codingSandboxStats.completed,
    codingSandboxTotal: codingSandboxStats.total,
    qScore,
    cScore,
    examTotalScore,
    leaderboard,
    myRank,
    activeDetails: getActiveDetailList()
  };
}
