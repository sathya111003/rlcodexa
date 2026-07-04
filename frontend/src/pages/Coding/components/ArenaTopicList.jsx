import React, { useState } from 'react';
import styles from '../CodingStyle';
import { ArrowLeft, Layers, Code2 } from 'lucide-react';

const ArenaTopicList = ({ selectedConcept, onSelectTopic, onBack, completedModules }) => {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div style={styles.container}>
      <div className="page-header" style={styles.header}>
        <div>
          <div className="cyber-badge" style={styles.badge}>
            <Code2 size={12} style={{ marginRight: '4px' }} /> {selectedConcept.icon} {selectedConcept.title}
          </div>
          <h1 style={styles.title}>
            {selectedConcept.title} <span style={styles.titleSpan}>Topics</span>
          </h1>
        </div>
        <button className="btn-cyber-outline" onClick={onBack} style={{ padding: '8px 16px', fontSize: '13px' }}>
          <ArrowLeft size={14} style={{ marginRight: '6px' }} /> Back
        </button>
      </div>
      <p style={styles.description}>{selectedConcept.description}</p>

      <div style={styles.grid}>
        {selectedConcept.topics.map(topic => {
          const isHovered = hoveredId === topic.id;
          const totalModules = topic.modules.length;
          const completedMods = topic.modules.filter(m => completedModules?.[`coding_arena_${m.id}`]).length;
          return (
            <div
              key={topic.id}
              className="glass-panel"
              style={{
                ...styles.card,
                borderTop: '3px solid var(--primary-blue)',
                ...(isHovered ? styles.cardHover : {})
              }}
              onMouseEnter={() => setHoveredId(topic.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onSelectTopic(topic)}
            >
              <div style={styles.iconWrapper}>
                <Layers size={24} color="var(--primary-blue)" />
              </div>
              <h3 style={styles.cardTitle}>{topic.title}</h3>
              <div style={styles.progressBar}>
                <div style={{ ...styles.progressFill, width: `${totalModules === 0 ? 0 : Math.round((completedMods / totalModules) * 100)}%` }} />
              </div>
              <div style={styles.cardMeta}>
                <span>{completedMods}/{totalModules} modules</span>
                <span style={styles.metaCount}>{topic.modules.reduce((s, m) => s + (m.questions?.length || 0), 0)} tasks</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default React.memo(ArenaTopicList);
