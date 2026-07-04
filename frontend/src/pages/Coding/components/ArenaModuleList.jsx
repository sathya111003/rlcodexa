import React, { useState } from 'react';
import styles from '../CodingStyle';
import { ArrowLeft, BookOpen, Lock, Unlock, Code2 } from 'lucide-react';

const ArenaModuleList = ({ selectedConcept, selectedTopic, modules, onSelectModule, onBack, isModuleUnlocked, completedModules }) => {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div style={styles.container}>
      <div className="page-header" style={styles.header}>
        <div>
          <div className="cyber-badge" style={styles.badge}>
            <Code2 size={12} style={{ marginRight: '4px' }} /> {selectedConcept.icon} {selectedConcept.title} / {selectedTopic.title}
          </div>
          <h1 style={styles.title}>
            {selectedTopic.title} <span style={styles.titleSpan}>Modules</span>
          </h1>
        </div>
        <button className="btn-cyber-outline" onClick={onBack} style={{ padding: '8px 16px', fontSize: '13px' }}>
          <ArrowLeft size={14} style={{ marginRight: '6px' }} /> Back
        </button>
      </div>

      <div style={styles.grid}>
        {modules.map(mod => {
          const isHovered = hoveredId === mod.id;
          const unlocked = isModuleUnlocked ? isModuleUnlocked(modules, mod) : true;
          const modCompleted = completedModules?.[`coding_arena_${mod.id}`];
          const cardStyle = {
            ...styles.card,
            borderTop: modCompleted ? '3px solid #10b981' : '3px solid var(--secondary-cyan)',
            opacity: unlocked ? 1 : 0.5,
            cursor: unlocked ? 'pointer' : 'not-allowed',
            ...(isHovered && unlocked ? styles.cardHover : {})
          };

          return (
            <div
              key={mod.id}
              className="glass-panel"
              style={cardStyle}
              onMouseEnter={() => setHoveredId(mod.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => unlocked && onSelectModule(mod)}
            >
              {!unlocked && (
                <div style={styles.lockOverlay}>
                  <Lock size={28} color="var(--text-muted)" />
                </div>
              )}
              <div style={styles.iconWrapper}>
                {modCompleted ? (
                  <Unlock size={24} color="#10b981" />
                ) : (
                  <BookOpen size={24} color="var(--secondary-cyan)" />
                )}
              </div>
              <h3 style={styles.cardTitle}>
                {modCompleted && <span style={{ color: '#10b981', marginRight: '6px' }}>✓</span>}
                {mod.title}
              </h3>
              <p style={styles.cardDesc}>
                {modCompleted ? 'Module completed!' : `${mod.questions?.length || 0} coding challenges`}
              </p>
              <div style={styles.cardMeta}>
                <span>{modCompleted ? 'Completed' : `${mod.questions?.length || 0} challenges`}</span>
                <span style={{
                  ...styles.metaCount,
                  background: modCompleted ? 'rgba(16, 185, 129, 0.1)' : 'rgba(6, 182, 212, 0.08)',
                  color: modCompleted ? '#10b981' : 'var(--secondary-cyan)'
                }}>
                  {modCompleted ? '100%' : '0%'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default React.memo(ArenaModuleList);
