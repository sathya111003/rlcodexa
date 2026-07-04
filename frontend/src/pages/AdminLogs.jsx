import React, { useContext } from 'react';
import { Terminal } from 'lucide-react';
import { DataContext } from '../context';
import { styles } from './AdminPortalStyle';

const AdminLogs = () => {
  const { activityLogs } = useContext(DataContext);
  return (
    <div className="glass-panel" style={styles.panelLg}>
      <h3 style={styles.sectionTitleLgFlex}>
        <Terminal size={18} color="var(--primary-blue)" /> Realtime Syslog Activity Audit Trail
      </h3>
      <div style={styles.logViewer}>
        {(!activityLogs || activityLogs.length === 0) && (
          <div style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>
            No log entries yet.
          </div>
        )}
        {(activityLogs || []).map((log, index) => (
          <div key={index} style={styles.logEntry}>
            <span style={{ color: '#8b949e' }}>[{log.time}]</span>{' '}
            <span style={{ color: 'var(--primary-blue)', fontWeight: 'bold' }}>{log.role?.toUpperCase()}</span>{' '}
            <span style={{ color: '#58a6ff' }}>({log.user})</span>{' '}
            <span style={{ color: '#ff7b72', fontWeight: 'bold' }}>[{log.action}]</span>{' '}
            <span style={{ color: '#e6edf3' }}>- {log.details}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminLogs;
