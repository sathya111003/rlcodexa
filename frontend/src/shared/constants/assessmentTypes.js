export const ASSESSMENT_ID_MAP = {
  aptitude: 'ASM_APT',
  coding_mcq: 'ASM_CODING',
  'database-sql': 'ASM_CODING',
  'computer-fundamentals': 'ASM_CODING',
};

export const ASSESSMENT_LABELS = {
  aptitude: 'Aptitude',
  coding_mcq: 'Coding MCQ',
  'database-sql': 'Database & SQL',
  'computer-fundamentals': 'Computer Fundamentals',
};

export const ASSESSMENT_TYPES = [
  { id: 'aptitude', label: 'Aptitude', icon: 'BrainCircuit' },
  { id: 'coding_mcq', label: 'Coding MCQ', icon: 'Code2' },
  { id: 'database-sql', label: 'Database & SQL', icon: 'Database' },
  { id: 'computer-fundamentals', label: 'Computer Fundamentals', icon: 'Monitor' },
];

export const QUIZ_DURATION_MINUTES = 10;
export const CODING_DURATION_MINUTES = 30;
export const MIN_TIMER_PER_QUESTION = 10;
