import { memo } from 'react';

const PageHeader = memo(({ title, badge, icon, action, className = '', style }) => {
  return (
    <div className={`page-header${className ? ' ' + className : ''}`} style={style}>
      <div>
        {badge && (
          <div className="cyber-badge" style={{ marginBottom: '8px' }}>
            {badge}
          </div>
        )}
        <h1 className="page-title">
          {icon && <span>{icon}</span>}
          {title}
        </h1>
      </div>
      {action && <div>{action}</div>}
    </div>
  );
});

PageHeader.displayName = 'PageHeader';
export default PageHeader;
