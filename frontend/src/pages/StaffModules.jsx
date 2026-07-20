import React, { memo } from 'react';
import { Box, BookOpen, Building2 } from 'lucide-react';
import useStaffModules from './useStaffModules';

const StaffModules = memo(({ currentUser, addModule }) => {
  const h = useStaffModules({ addModule });
  const activeModules = h.allModules;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="glass-panel" style={{ padding: '20px' }}>
        <h3 style={s.sectionTitle}><BookOpen size={16} /> Course Modules Information</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '13px', margin: 0 }}>
          Course module configurations are fully managed in the Admin Portal. Trainers have read-only access to view active modules.
        </p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={s.sectionTitle}><Box size={16} /> Active Modules ({activeModules.length})</h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '16px' }}>
        {activeModules.map(mod => {
          const modId = mod.moduleId || mod.id;
          const modName = mod.moduleName || mod.title || 'Untitled';
          const subModuleCount = Array.isArray(mod.subModules) ? mod.subModules.length : 0;
          return (
            <div key={modId} className="glass-panel" style={s.moduleCard}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h4 style={s.moduleCardName}>{modName}</h4>
                  <p style={s.moduleCardDesc}>{mod.description || 'No description'}</p>
                </div>
                <span className="cyber-badge" style={{ fontSize: '10px', background: 'rgba(16,185,129,0.1)', borderColor: '#10b98144', color: '#10b981', flexShrink: 0 }}>
                  Active
                </span>
              </div>
              <div style={s.moduleCardMeta}>
                <span><Building2 size={12} /> {mod.collegeId || currentUser?.college || 'N/A'}</span>
                <span><BookOpen size={12} /> {subModuleCount} sub-modules</span>
              </div>
              <div style={{ padding: '10px 0 0 0', borderTop: '1px solid rgba(255,255,255,0.03)', fontSize: '11px', color: 'var(--text-muted)', marginTop: '12px' }}>
                Read-only module configuration
              </div>
            </div>
          );
        })}
        {activeModules.length === 0 && (
          <div className="glass-panel" style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)', gridColumn: '1 / -1' }}>
            <Box size={32} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
            <div>No active modules synced.</div>
          </div>
        )}
      </div>
    </div>
  );
});

StaffModules.displayName = 'StaffModules';

const s = {
  sectionTitle: { fontSize: '15px', fontWeight: '700', marginBottom: '16px', letterSpacing: '0.5px', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' },
  moduleCard: { padding: '18px', background: 'rgba(15,23,42,0.5)', borderRadius: '10px', border: '1px solid var(--border-color)' },
  moduleCardName: { fontSize: '16px', fontWeight: '700', color: '#fff', marginBottom: '4px' },
  moduleCardDesc: { fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.4' },
  moduleCardMeta: { display: 'flex', gap: '16px', marginTop: '12px', fontSize: '12px', color: 'var(--text-muted)', flexWrap: 'wrap' }
};

export default StaffModules;