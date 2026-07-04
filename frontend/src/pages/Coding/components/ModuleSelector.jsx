import React, { useState } from 'react';
import styles from '../CodingStyle';
import { ArrowLeft, BookOpen, Layers } from 'lucide-react';

const ModuleSelector = ({
  selectedLanguage,
  selectedModule,
  selectedSubModule,
  onSelectModule,
  onSelectSubModule,
  onSelectSubSubModule,
  onBack
}) => {
  const [hoveredId, setHoveredId] = useState(null);

  // 1. TOPIC (SUB-SUB-MODULE) LIST VIEW
  if (selectedSubModule && selectedSubModule.subModules) {
    return (
      <div style={styles.container}>
        <div className="page-header" style={styles.header}>
          <div>
            <div className="cyber-badge" style={styles.badge}>
              {selectedLanguage.icon} {selectedLanguage.title} / {selectedModule.title} / {selectedSubModule.title}
            </div>
            <h1 style={styles.title}>
              {selectedSubModule.title} <span style={styles.titleSpan}>Topics</span>
            </h1>
          </div>
          <button className="btn-cyber-outline" onClick={onBack} style={{ padding: '8px 16px', fontSize: '13px' }}>
            <ArrowLeft size={14} style={{ marginRight: '6px' }} /> Back
          </button>
        </div>
        
        <div style={styles.grid}>
          {selectedSubModule.subModules.map(ssm => {
            const isHovered = hoveredId === ssm.id;
            const cardStyle = {
              ...styles.card,
              borderTop: '3px solid var(--secondary-cyan)',
              ...(isHovered ? styles.cardHover : {})
            };
            return (
              <div
                key={ssm.id}
                className="glass-panel"
                style={cardStyle}
                onMouseEnter={() => setHoveredId(ssm.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onSelectSubSubModule(ssm)}
              >
                <div style={styles.iconWrapper}>
                  <Layers size={24} color="var(--secondary-cyan)" />
                </div>
                <h3 style={styles.cardTitle}>{ssm.title}</h3>
                <div style={styles.cardMeta}>
                  <span>Challenges available</span>
                  <span style={styles.metaCount}>{ssm.questions?.length || 0} tasks</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 2. SUB-MODULE LIST VIEW
  if (selectedModule) {
    return (
      <div style={styles.container}>
        <div className="page-header" style={styles.header}>
          <div>
            <div className="cyber-badge" style={styles.badge}>
              {selectedLanguage.icon} {selectedLanguage.title} / {selectedModule.icon} {selectedModule.title}
            </div>
            <h1 style={styles.title}>
              {selectedModule.title} <span style={styles.titleSpan}>Sub-Modules</span>
            </h1>
          </div>
          <button className="btn-cyber-outline" onClick={onBack} style={{ padding: '8px 16px', fontSize: '13px' }}>
            <ArrowLeft size={14} style={{ marginRight: '6px' }} /> Back
          </button>
        </div>
        
        <div style={styles.grid}>
          {selectedModule.subModules.map(sm => {
            const isHovered = hoveredId === sm.id;
            const cardStyle = {
              ...styles.card,
              borderTop: '3px solid var(--secondary-cyan)',
              ...(isHovered ? styles.cardHover : {})
            };
            const challengeCount = sm.questions ? sm.questions.length : (sm.subModules ? sm.subModules.length : 0);
            const challengeLabel = sm.questions ? "challenges" : "topics";

            return (
              <div
                key={sm.id}
                className="glass-panel"
                style={cardStyle}
                onMouseEnter={() => setHoveredId(sm.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onSelectSubModule(sm)}
              >
                <div style={styles.iconWrapper}>
                  <BookOpen size={24} color="var(--secondary-cyan)" />
                </div>
                <h3 style={styles.cardTitle}>{sm.title}</h3>
                <p style={styles.cardDesc}>Hands-on coding with {selectedLanguage.title}</p>
                <div style={styles.cardMeta}>
                  <span>Curriculum Block</span>
                  <span style={styles.metaCount}>{challengeCount} {challengeLabel}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 3. CORE MODULE LIST VIEW
  return (
    <div style={styles.container}>
      <div className="page-header" style={styles.header}>
        <div>
          <div className="cyber-badge" style={styles.badge}>
            {selectedLanguage.icon} {selectedLanguage.title}
          </div>
          <h1 style={styles.title}>
            {selectedLanguage.title} <span style={styles.titleSpan}>Modules</span>
          </h1>
        </div>
        <button className="btn-cyber-outline" onClick={onBack} style={{ padding: '8px 16px', fontSize: '13px' }}>
          <ArrowLeft size={14} style={{ marginRight: '6px' }} /> Back
        </button>
      </div>
      <p style={styles.description}>{selectedLanguage.description}</p>
      
      <div style={styles.grid}>
        {selectedLanguage.modules.map(mod => {
          const isHovered = hoveredId === mod.id;
          const cardStyle = {
            ...styles.card,
            borderTop: '3px solid var(--primary-blue)',
            ...(isHovered ? styles.cardHover : {})
          };

          return (
            <div
              key={mod.id}
              className="glass-panel"
              style={cardStyle}
              onMouseEnter={() => setHoveredId(mod.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onSelectModule(mod)}
            >
              <div style={styles.iconWrapper}>
                <span style={{ fontSize: '24px' }}>{mod.icon}</span>
              </div>
              <h3 style={styles.cardTitle}>{mod.title}</h3>
              <div style={styles.cardMeta}>
                <span>Topics Syllabus</span>
                <span style={styles.metaCount}>{mod.subModules?.length || 0} sections</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default React.memo(ModuleSelector);
