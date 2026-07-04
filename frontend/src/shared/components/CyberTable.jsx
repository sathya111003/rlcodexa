import { memo } from 'react';

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  marginTop: '15px'
};

const thStyle = {
  textAlign: 'left',
  padding: '12px 16px',
  borderBottom: '1px solid var(--border-color)',
  color: 'var(--text-muted)',
  fontSize: '13px',
  textTransform: 'uppercase',
  letterSpacing: '0.5px',
  fontWeight: 600
};

const tdStyle = {
  padding: '16px',
  borderBottom: '1px solid var(--border-color)',
  fontSize: '15px'
};

const CyberTable = memo(({ columns, rows, renderRow, className = '', style, emptyMessage = 'No data available' }) => {
  return (
    <table className={`leaderboard-table${className ? ' ' + className : ''}`} style={{ ...tableStyle, ...style }}>
      {columns && (
        <thead>
          <tr>
            {columns.map((col, i) => (
              <th key={i} style={{ ...thStyle, ...(col.style || {}) }}>
                {col.label || col}
              </th>
            ))}
          </tr>
        </thead>
      )}
      <tbody>
        {rows && rows.length > 0 ? (
          renderRow ? (
            rows.map((row, i) => renderRow(row, i))
          ) : (
            rows.map((row, i) => (
              <tr key={i}>
                {columns.map((col, j) => (
                  <td key={j} style={tdStyle}>
                    {row[col.key || col]}
                  </td>
                ))}
              </tr>
            ))
          )
        ) : (
          <tr>
            <td colSpan={columns ? columns.length : 1} style={{ ...tdStyle, textAlign: 'center', color: 'var(--text-muted)' }}>
              {emptyMessage}
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
});

CyberTable.displayName = 'CyberTable';
export default CyberTable;
