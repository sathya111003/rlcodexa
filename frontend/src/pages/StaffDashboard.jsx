import React, { memo } from 'react';
import { LayoutDashboard, Users, Box, HelpCircle, FileText, ClipboardCheck, Upload, Building2, GraduationCap, Mail, Award, BookOpen, Code2 } from 'lucide-react';
import useStaffDashboard from './useStaffDashboard';

const QUICK_ACTIONS = [
  { key: 'directory',  label: 'Student Directory',    icon: Users,          color: '#00BFFF' },
  { key: 'modules',    label: 'Create Module',        icon: Box,            color: '#10b981' },
  { key: 'questions',  label: 'Add Question',         icon: HelpCircle,     color: '#f59e0b' },
  { key: 'reports',    label: 'Generate Report',      icon: FileText,       color: '#8b5cf6' },
  { key: 'evaluations', label: 'View Evaluations',    icon: ClipboardCheck, color: '#06B6D4' },
  { key: 'bulk',       label: 'Bulk Upload',          icon: Upload,         color: '#ec4899' },
  { key: 'messages',   label: 'Student Messages',     icon: Mail,           color: '#3b82f6', external: true },
];

const LEVEL_ORDER = ['Novice', 'Apprentice', 'Specialist', 'Expert', 'AI Architect'];

const StaffDashboard = memo(({ setActiveTab, setCurrentPage }) => {
  const { currentUser, hodInfo, metrics, levelCounts, notifications } = useStaffDashboard();

  if (!currentUser) return null;

  const maxLevel = Math.max(...Object.values(levelCounts), 1);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="glass-panel" style={s.welcomeCard}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <div style={s.avatarLarge}>
                <GraduationCap size={28} color="#00BFFF" />
              </div>
              <div>
                <h2 style={s.welcomeName}>{currentUser.name}</h2>
                <div style={s.roleBadge}>Academic Instructor</div>
              </div>
            </div>
            <div style={s.detailRow}>
              <Building2 size={15} color="#00BFFF" />
              <span>{currentUser.college || 'N/A'}</span>
              <span style={{ color: 'var(--border-color)', margin: '0 8px' }}>|</span>
              <BookOpen size={15} color="#06B6D4" />
              <span>{currentUser.department || 'N/A'}</span>
            </div>
            <div style={s.detailRow}>
              <Mail size={15} color="#94a3b8" />
              <span>{currentUser.email}</span>
            </div>
            {hodInfo.hodName && (
              <div style={{ ...s.detailRow, marginTop: '4px' }}>
                <Award size={15} color="#f59e0b" />
                <span>HOD: <strong>{hodInfo.hodName}</strong></span>
                {hodInfo.hodEmail && <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>({hodInfo.hodEmail})</span>}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="glass-panel stat-card" style={s.statCard}>
          <Users size={32} style={s.statIcon} />
          <div className="stat-label">Registered Students</div>
          <div className="stat-value">{metrics.registeredCount} <span style={{ fontSize: '16px', color: 'var(--text-muted)' }}>/ {metrics.totalStudents}</span></div>
        </div>
        <div className="glass-panel stat-card" style={s.statCard}>
          <Code2 size={32} style={s.statIcon} />
          <div className="stat-label">Average Quiz Score</div>
          <div className="stat-value" style={{ color: 'var(--primary-blue)' }}>{metrics.avgQuiz}%</div>
        </div>
        <div className="glass-panel stat-card" style={s.statCard}>
          <Code2 size={32} style={{ ...s.statIcon, right: '14px', top: '14px' }} />
          <div className="stat-label">Average Coding Score</div>
          <div className="stat-value" style={{ color: 'var(--secondary-cyan)' }}>{metrics.avgCoding}%</div>
        </div>
        <div className="glass-panel stat-card" style={s.statCard}>
          <Box size={32} style={s.statIcon} />
          <div className="stat-label">Active Modules</div>
          <div className="stat-value" style={{ color: '#10b981' }}>{metrics.activeModules}</div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '20px' }}>
        <h3 style={s.sectionTitle}>💬 Recent Student Messages</h3>
        {(!notifications || notifications.length === 0) ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '13px', margin: 0 }}>No messages from students yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {notifications.map((notif, idx) => (
              <div key={idx} style={{
                padding: '12px',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <strong style={{ color: '#fff', fontSize: '14px' }}>{notif.title}</strong>
                  <p style={{ color: 'var(--text-muted)', fontSize: '13px', margin: '4px 0 0 0' }}>{notif.message}</p>
                </div>
                <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>
                  {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="glass-panel" style={{ padding: '20px' }}>
        <h3 style={s.sectionTitle}>Quick Actions</h3>
        <div style={s.quickActionGrid}>
          {QUICK_ACTIONS.map(action => {
            const Icon = action.icon;
            return (
              <button
                key={action.key}
                className="btn-cyber-outline"
                style={{ ...s.quickActionBtn, borderColor: `${action.color}44`, color: action.color }}
                onClick={() => action.external ? setCurrentPage?.('messages') : setActiveTab?.(action.key)}
              >
                <Icon size={16} />
                {action.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '20px' }}>
        <h3 style={s.sectionTitle}>Student Level Distribution</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {LEVEL_ORDER.map(level => {
            const count = levelCounts[level] || 0;
            const pct = maxLevel > 0 ? Math.round((count / maxLevel) * 100) : 0;
            return (
              <div key={level}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{level}</span>
                  <span style={{ color: '#fff', fontWeight: '600' }}>{count} students</span>
                </div>
                <div style={s.levelBar}>
                  <div style={s.levelFill(pct)} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
});

StaffDashboard.displayName = 'StaffDashboard';

const s = {
  welcomeCard: { padding: '24px', marginBottom: '0', background: 'linear-gradient(135deg, rgba(15,23,42,0.8) 0%, rgba(2,8,23,0.9) 100%)', border: '1px solid rgba(0,191,255,0.2)', borderRadius: '12px' },
  welcomeName: { fontSize: '22px', fontWeight: '800', marginBottom: '4px' },
  roleBadge: { fontSize: '12px', color: 'var(--secondary-cyan)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' },
  avatarLarge: { width: '52px', height: '52px', borderRadius: '12px', background: 'rgba(0,191,255,0.1)', border: '1px solid rgba(0,191,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  detailRow: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--text-muted)', marginBottom: '4px' },
  statCard: { padding: '20px', borderRadius: '10px', background: 'rgba(15,23,42,0.6)', border: '1px solid var(--border-color)', position: 'relative', overflow: 'hidden' },
  statIcon: { position: 'absolute', right: '16px', top: '16px', opacity: '0.15' },
  sectionTitle: { fontSize: '15px', fontWeight: '700', marginBottom: '16px', letterSpacing: '0.5px', textTransform: 'uppercase', color: 'var(--text-muted)' },
  quickActionGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' },
  quickActionBtn: { padding: '14px 18px', fontSize: '13px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' },
  levelBar: { height: '4px', borderRadius: '2px', background: '#1e293b', overflow: 'hidden' },
  levelFill: (pct) => ({ height: '100%', width: `${pct}%`, background: 'linear-gradient(90deg, var(--secondary-cyan), var(--primary-blue))', borderRadius: '2px', boxShadow: '0 0 6px var(--primary-blue)' }),
};

export default StaffDashboard;