import { useState, useCallback, useMemo } from 'react';

export const useConceptSelector = ({ concepts, completedModules }) => {
  const [hoveredId, setHoveredId] = useState(null);

  const isUnlocked = useCallback((concept) => {
    if (concept.order === 1) return true;
    const prevConcept = concepts.find(c => c.order === concept.order - 1);
    if (!prevConcept) return true;
    const allPrevModulesComplete = prevConcept.topics.every(topic =>
      topic.modules.every(mod => completedModules[`coding_arena_${mod.id}`])
    );
    return allPrevModulesComplete;
  }, [concepts, completedModules]);

  const getProgress = useCallback((concept) => {
    let total = 0;
    let done = 0;
    concept.topics.forEach(topic => {
      topic.modules.forEach(mod => {
        total++;
        if (completedModules[`coding_arena_${mod.id}`]) done++;
      });
    });
    return total === 0 ? 0 : Math.round((done / total) * 100);
  }, [completedModules]);

  return { hoveredId, setHoveredId, getProgress, isUnlocked };
};
