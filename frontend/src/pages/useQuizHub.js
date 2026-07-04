import { useContext } from 'react';
import { AuthContext } from '../context';
import { Brain, Code2, Database, Monitor } from 'lucide-react';

export const useQuizHub = () => {
  const { currentUser } = useContext(AuthContext);

  const assessments = [
    {
      id: 'aptitude',
      title: 'Aptitude Assessment',
      description: 'Test your quantitative aptitude across 11 modules — Number System, Percentage, Time & Work, and more.',
      icon: Brain,
      color: 'var(--primary-blue)',
      gradient: 'linear-gradient(135deg, rgba(0,191,255,0.15), rgba(6,182,212,0.05))',
      borderColor: 'rgba(0,191,255,0.3)',
      badge: '11 Modules',
      action: 'Start Aptitude'
    },
    {
      id: 'coding-mcq',
      title: 'Coding Fundamentals MCQ',
      description: 'Master programming concepts across 10 topics — Data Structures, OOP, DBMS, Networks, and more.',
      icon: Code2,
      color: 'var(--secondary-cyan)',
      gradient: 'linear-gradient(135deg, rgba(6,182,212,0.15), rgba(16,185,129,0.05))',
      borderColor: 'rgba(6,182,212,0.3)',
      badge: '10 Topics',
      action: 'Start Coding MCQ'
    },
    {
      id: 'database-sql',
      title: 'Database & SQL',
      description: 'Master SQL queries, joins, normalization, indexing, transactions, and database design concepts.',
      icon: Database,
      color: '#f59e0b',
      gradient: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(239,68,68,0.05))',
      borderColor: 'rgba(245,158,11,0.3)',
      badge: '7 Modules',
      action: 'Start Database & SQL'
    },
    {
      id: 'computer-fundamentals',
      title: 'Computer Fundamentals',
      description: 'Learn hardware, operating systems, memory, networks, number systems, architecture, and software concepts.',
      icon: Monitor,
      color: '#10b981',
      gradient: 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(6,182,212,0.05))',
      borderColor: 'rgba(16,185,129,0.3)',
      badge: '7 Modules',
      action: 'Start Computer Fundamentals'
    }
  ];

  return { currentUser, assessments };
};
