export const calculateQuizScore = (selectedAnswers, questions) => {
  if (!questions || questions.length === 0) return 0;
  const correct = questions.filter(
    (q, i) => selectedAnswers[i] === q.answer
  ).length;
  return Math.round((correct / questions.length) * 100);
};

export const calculateCodingScore = (passedCases, totalCases) => {
  if (totalCases === 0) return 0;
  return Math.round((passedCases / totalCases) * 100);
};

export const calculatePoints = (score, multiplier = 0.5) => {
  return Math.round(score * multiplier);
};

export const calculateSecurityScore = (infractionCount) => {
  return Math.max(0, 100 - (infractionCount * 25));
};

export const getRankDisplay = (rank) => {
  if (rank === 1) return '🥇';
  if (rank === 2) return '🥈';
  if (rank === 3) return '🥉';
  return `#${rank}`;
};
