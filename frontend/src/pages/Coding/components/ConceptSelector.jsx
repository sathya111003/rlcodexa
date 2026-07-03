import React from 'react';
import { useConceptSelector } from '../hooks/useConceptSelector';
import styles from '../CodingStyle';
import { Code2, Lock } from 'lucide-react';

const ConceptSelector = ({ concepts, onSelectConcept, onBack, completedModules }) => {
  const { hoveredId, setHoveredId, getProgress, isUnlocked } = useConceptSelector({
    concepts,
    completedModules
  });

  return (
    <div style={styles.container}>
      <div className="page-header" style={styles.header}>
        <div>
          <div className="cyber-badge" style={styles.badge}>
            <Code2 size={12} style={{ marginRight: '4px' }} /> PYTHON ARENA
          </div>
          <h1 style={styles.title}>
            Choose a <span style={styles.titleSpan}>Concept</span>
          </h1>
        </div>
        <button className="btn-cyber-outline" onClick={onBack} style={{ padding: '8px 16px', fontSize: '13px' }}>
          Back to Languages
        </button>
      </div>
      <p style={styles.description}>
        Master Python through progressive learning. Each concept builds on the previous one.
        Complete all modules in a concept to unlock the next.
      </p>

      <div style={styles.conceptGrid}>
        {concepts.map(concept => {
          const isHovered = hoveredId === concept.id;
          const unlocked = isUnlocked(concept);
          const progress = getProgress(concept);
          const cardStyle = {
            ...styles.conceptCard,
            opacity: unlocked ? 1 : 0.5,
            ...(isHovered && unlocked ? styles.cardHover : {}),
            cursor: unlocked ? 'pointer' : 'not-allowed'
          };
          const totalModules = concept.topics.reduce((sum, t) => sum + t.modules.length, 0);
          const completedModulesCount = concept.topics.reduce((sum, t) =>
            sum + t.modules.filter(m => completedModules[`coding_arena_${m.id}`]).length, 0);

          return (
            <div
              key={concept.id}
              className="glass-panel"
              style={cardStyle}
              onMouseEnter={() => setHoveredId(concept.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => unlocked && onSelectConcept(concept)}
            >
              {!unlocked && (
                <div style={styles.lockOverlay}>
                  <Lock size={32} color="var(--text-muted)" />
                </div>
              )}
              <div style={styles.iconWrapper}>
                <span style={{ fontSize: '28px' }}>{concept.icon}</span>
              </div>
              <h3 style={styles.cardTitle}>{concept.title}</h3>
              <p style={styles.cardDesc}>{concept.description}</p>
              <div style={styles.cardMeta}>
                <span>{completedModulesCount}/{totalModules} modules</span>
                <span style={styles.metaCount}>{Math.round(progress)}%</span>
              </div>
              <div style={styles.progressBar}>
                <div style={{ ...styles.progressFill, width: `${progress}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default React.memo(ConceptSelector);
