export const LEVEL_THRESHOLDS = [
  { max: 50, name: 'Novice', color: '#94a3b8' },
  { max: 100, name: 'Apprentice', color: '#22c55e' },
  { max: 180, name: 'Specialist', color: '#00BFFF' },
  { max: 250, name: 'Expert', color: '#a855f7' },
  { max: Infinity, name: 'AI Architect', color: '#f59e0b' },
];

export const calculateLevel = (points) => {
  if (points < 50) return 'Novice';
  if (points < 100) return 'Apprentice';
  if (points < 180) return 'Specialist';
  if (points < 250) return 'Expert';
  return 'AI Architect';
};

export const getLevelColor = (level) => {
  const found = LEVEL_THRESHOLDS.find((t) => t.name === level);
  return found ? found.color : '#94a3b8';
};

export const getPointsForNextLevel = (points) => {
  for (const threshold of LEVEL_THRESHOLDS) {
    if (points < threshold.max) {
      return threshold.max - points;
    }
  }
  return 0;
};

export const getLevelProgress = (points) => {
  if (points >= 250) return 100;
  if (points < 50) return (points / 50) * 100;
  if (points < 100) return ((points - 50) / 50) * 100;
  if (points < 180) return ((points - 100) / 80) * 100;
  if (points < 250) return ((points - 180) / 70) * 100;
  return 100;
};
