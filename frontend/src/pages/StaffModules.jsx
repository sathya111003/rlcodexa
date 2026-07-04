import React, { memo } from 'react';
import { Box, Plus, Edit3, Trash2, Users, BookOpen, Building2, CheckCircle, XCircle } from 'lucide-react';
import useStaffModules from './useStaffModules';

const StaffModules = memo(({ departments, currentUser, addModule }) => {
  const h = useStaffModules({ addModule });
  const activeModules = h.allModules;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="glass-panel" style={{ padding: '20px' }}>
        <h3 style={s.sectionTitle}><Plus size={16} /> Create New Module</h3>
        <form onSubmit={h.handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '600px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px' }}>
            <div>
              <label className="cyber-label">Module Name</label>
              <input type="text" className="cyber-input" placeholder="e.g. Object Oriented Programming"
                value={h.name} onChange={e => h.setName(e.target.value)} />
            </div>
            <div>
              <label className="cyber-label">Department</label>
              <select className="cyber-select" value={h.deptId}
                onChange={e => h.setDeptId(e.target.value)}>
                {departments.map((d, i) => (
                  <option key={i} value={d.departmentId || d.departmentName}>{d.departmentName}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="cyber-label">Description (optional)</label>
            <textarea className="cyber-input" rows={2} placeholder="Brief description of the module..."
              value={h.description} onChange={e => h.setDescription(e.target.value)}
              style={{ resize: 'vertical' }} />
          </div>
          {currentUser?.college && (
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Building2 size={12} /> College: {currentUser.college}
            </div>
          )}
          <button type="submit" className="btn-neon" style={{ width: 'fit-content', padding: '10px 24px' }}>
            <Plus size={16} /> Create Module
          </button>
        </form>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={s.sectionTitle}><Box size={16} /> Active Modules ({activeModules.length})</h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '16px' }}>
        {activeModules.map(mod => {
          const modId = mod.moduleId || mod.id;
          const modName = mod.moduleName || mod.title || 'Untitled';
          const subModuleCount = Array.isArray(mod.subModules) ? mod.subModules.length : 0;
          const isEditing = h.editingId === modId;
          return (
            <div key={modId} className="glass-panel" style={s.moduleCard}>
              {isEditing ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <input type="text" className="cyber-input" value={h.editName}
                    onChange={e => h.setEditName(e.target.value)} />
                  <textarea className="cyber-input" rows={2} value={h.editDesc}
                    onChange={e => h.setEditDesc(e.target.value)} style={{ resize: 'vertical' }} />
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="btn-neon" style={{ padding: '6px 16px', fontSize: '12px' }}
                      onClick={h.handleEdit}><CheckCircle size={14} /> Save</button>
                    <button className="btn-cyber-outline" style={{ padding: '6px 16px', fontSize: '12px' }}
                      onClick={() => h.setEditingId(null)}><XCircle size={14} /> Cancel</button>
                  </div>
                </div>
              ) : (
                <>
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
                  <div style={s.moduleCardActions}>
                    <button className="btn-cyber-outline" style={{ padding: '6px 12px', fontSize: '11px' }}
                      onClick={() => h.startEdit(mod)}>
                      <Edit3 size={12} /> Edit
                    </button>
                    <button className="btn-cyber-outline" style={{ padding: '6px 12px', fontSize: '11px', borderColor: '#ef444444', color: '#ef4444' }}
                      onClick={() => h.handleDelete(modId)}>
                      <Trash2 size={12} /> Deactivate
                    </button>
                  </div>
                </>
              )}
            </div>
          );
        })}
        {activeModules.length === 0 && (
          <div className="glass-panel" style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)', gridColumn: '1 / -1' }}>
            <Box size={32} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
            <div>No active modules yet. Create your first module above.</div>
          </div>
        )}
      </div>

      <div className="glass-panel" style={{ padding: '20px' }}>
        <h3 style={s.sectionTitle}><Users size={16} /> Assign Module to Batch</h3>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'end', flexWrap: 'wrap' }}>
          <div>
            <label className="cyber-label">Module</label>
            <select className="cyber-select" value={h.assignModuleId}
              onChange={e => h.setAssignModuleId(e.target.value)} style={{ minWidth: '220px' }}>
              <option value="">Select module...</option>
              {activeModules.map(mod => (
                <option key={mod.moduleId || mod.id} value={mod.moduleId || mod.id}>
                  {mod.moduleName || mod.title || mod.moduleId}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="cyber-label">Batch (optional)</label>
            <input type="text" className="cyber-input" placeholder="e.g. BAT-DEPT001-2023"
              value={h.assignBatchId} onChange={e => h.setAssignBatchId(e.target.value)}
              style={{ minWidth: '200px' }} />
          </div>
          <button className="btn-neon" style={{ padding: '10px 20px' }}
            onClick={h.handleAssign}><Users size={15} /> Assign</button>
        </div>
        {h.assignStatus && (
          <div style={{ marginTop: '12px', padding: '10px 14px', borderRadius: '8px', fontSize: '13px',
            background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', color: '#10b981' }}>
            {h.assignStatus}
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
  moduleCardMeta: { display: 'flex', gap: '16px', marginTop: '12px', fontSize: '12px', color: 'var(--text-muted)', flexWrap: 'wrap' },
  moduleCardActions: { display: 'flex', gap: '8px', marginTop: '12px', flexWrap: 'wrap' },
};

export default StaffModules;