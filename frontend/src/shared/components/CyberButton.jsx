import { memo } from 'react';

const CyberButton = memo(({
  variant = 'neon',
  children,
  style,
  className = '',
  disabled = false,
  ...rest
}) => {
  const baseClass = variant === 'outline' ? 'btn-cyber-outline' : 'btn-neon';
  const cls = `${baseClass}${className ? ' ' + className : ''}`;

  return (
    <button className={cls} style={style} disabled={disabled} {...rest}>
      {children}
    </button>
  );
});

CyberButton.displayName = 'CyberButton';
export default CyberButton;
