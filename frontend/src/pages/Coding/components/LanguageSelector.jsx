import React, { useState } from 'react';
import styles from '../CodingStyle';
import { Code2 } from 'lucide-react';
import pythonLogo from '../../../assets/python-logo.svg';

const LanguageSelector = ({ languages, onSelectLanguage }) => {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div className="cyber-badge" style={styles.badge}>
          <Code2 size={12} style={{ marginRight: '4px' }} /> CODE SANDBOX
        </div>
        <h1 style={styles.title}>
          Choose a <span style={styles.titleSpan}>Language</span>
        </h1>
      </div>
      <p style={styles.description}>
        Select a programming language to start practicing. Each language has structured modules with hands-on coding exercises.
      </p>
      
      <div style={styles.grid}>
        {languages.map(lang => {
          const isHovered = hoveredId === lang.id;
          const cardStyle = {
            ...styles.card,
            borderTop: `3px solid ${lang.color}`,
            ...(isHovered ? styles.cardHover : {})
          };

          return (
            <div
              key={lang.id}
              className="glass-panel"
              style={cardStyle}
              onMouseEnter={() => setHoveredId(lang.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onSelectLanguage(lang)}
            >
              <div style={styles.iconWrapper}>
                {lang.icon === 'python-logo' ? (
                  <img src={pythonLogo} alt="Python" style={{ width: '36px', height: '36px' }} />
                ) : (
                  <span style={{ fontSize: '32px' }}>{lang.icon}</span>
                )}
              </div>
              <h3 style={styles.cardTitle}>{lang.title}</h3>
              <p style={styles.cardDesc}>{lang.description}</p>
              <div style={styles.cardMeta}>
                <span>Assigned Course Curriculum</span>
                <span style={styles.metaCount}>{lang.modules?.length || 0} modules</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default React.memo(LanguageSelector);
