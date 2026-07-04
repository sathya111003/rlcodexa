import { memo } from 'react';

const GlassPanel = memo(({ children, style, className = '', glowing = false, ...rest }) => {
  const cls = `glass-panel${glowing ? ' glowing' : ''}${className ? ' ' + className : ''}`;

  return (
    <div className={cls} style={style} {...rest}>
      {children}
    </div>
  );
});

GlassPanel.displayName = 'GlassPanel';
export default GlassPanel;
