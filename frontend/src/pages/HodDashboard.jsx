import React, { memo, useCallback } from 'react';
import { User, Building2, GraduationCap, BookOpen, ShieldAlert, Users, Mail, Code2, Braces, Trophy, AlertTriangle, ShieldCheck } from 'lucide-react';
import useHodDashboard from './useHodDashboard';
import { styles } from './HodDashboardStyle';

const TabButton = memo(({ tab, active, onClick, icon: Icon, label }) => (
  <button onClick={onClick} style={styles.tabItem(active)}>
    <Icon size={16} />
    {label}
  </button>
));
TabButton.displayName = 'TabButton';

const ProfileCard = memo(({ profile }) => (
  <div className="glass-panel" style={styles.profileCard}>
    <div style={styles.profileAvatar}>
      <User size={28} color="#10b981" />
    </div>
    <div style={styles.profileInfo}>
      <div style={styles.profileRole}>Head of Department</div>
      <h2 style={styles.profileName}>{profile.name}</h2>
      <div style={styles.profileDetails}>
        <span style={styles.profileDetail}>
          <Building2 size={14} />
          <span style={styles.profileDetailLabel}>College:</span>
          <span style={styles.profileDetailValue}>{profile.college}</span>
        </span>
        <span style={styles.profileDetail}>
          <GraduationCap size={14} />
          <span style={styles.profileDetailLabel}>Department:</span>
          <span style={styles.profileDetailValue}>{profile.department}</span>
        </span>
        <span style={styles.profileDetail}>
          <Mail size={14} />
          <span style={styles.profileDetailValue}>{profile.email}</span>
        </span>
      </div>
    </div>
  </div>
));
ProfileCard.displayName = 'ProfileCard';

const StatCard = memo(({ label, value, color, icon: Icon, sub }) => (
  <div className="glass-panel stat-card">
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
      <Icon size={18} color={color} />
      <div className="stat-label">{label}</div>
    </div>
    <div className="stat-value" style={{ color }}>{value}</div>
    {sub && <p style={{ color: 'var(--text-muted)', fontSize: '12px', marginTop: '4px' }}>{sub}</p>}
  </div>
));
StatCard.displayName = 'StatCard';

const LevelBar = memo(({ level, count, total, color }) => (
  <div>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px' }}>
      <span style={{ fontWeight: 500, color }}>{level}</span>
      <span style={{ color: 'var(--text-muted)' }}>{count} students</span>
    </div>
    <div className="custom-progress-bar" style={{ height: '6px' }}>
      <div className="custom-progress-fill" style={{
        width: total > 0 ? `${(count / total) * 100}%` : '0%',
        background: color,
      }} />
    </div>
  </div>
));
LevelBar.displayName = 'LevelBar';

const OverviewTab = memo(({ hodProfile, reportData, levelsCount, getLevelColor, selectedDept, setSelectedDept, departments }) => (
  <>
    <ProfileCard profile={hodProfile} />
    <div style={styles.statsGrid}>
      <StatCard label="Enrolled Students" value={`${reportData.registeredCount} active`} color="var(--primary-blue)" icon={Users} sub="Registered in whitelist database" />
      <StatCard label="Avg Quiz Score" value={`${reportData.avgQuiz}%`} color="var(--secondary-cyan)" icon={BookOpen} sub="Based on assessment scores" />
      <StatCard label="Avg Coding Score" value={`${reportData.avgCoding}%`} color="#10b981" icon={Code2} sub="Based on coding submissions" />
    </div>
    <div className="glass-panel" style={{ padding: '24px' }}>
      <h3 style={styles.sectionTitle}>
        <Trophy size={18} color="var(--secondary-cyan)" />
        Skill Level Distribution
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
        {Object.keys(levelsCount).length > 0
          ? Object.entries(levelsCount).map(([level, count]) => (
              <LevelBar key={level} level={level} count={count} total={reportData.registeredCount} color={getLevelColor(level)} />
            ))
          : <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>No student data available for this department.</p>
        }
      </div>
    </div>
  </>
));
OverviewTab.displayName = 'OverviewTab';

const StudentsTab = memo(({ reportData, getScoreColor }) => (
  <div className="glass-panel" style={{ padding: '24px' }}>
    <h3 style={styles.sectionTitle}>
      <Users size={18} color="var(--primary-blue)" />
      Student Performance
    </h3>
    <div style={styles.tableWrapper}>
      <table className="leaderboard-table" style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Roll No</th>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Quiz</th>
            <th style={styles.th}>Coding</th>
            <th style={styles.th}>Points</th>
            <th style={styles.th}>Level</th>
          </tr>
        </thead>
        <tbody>
          {reportData.students.map((s, i) => (
            <tr key={i}>
              <td style={{ ...styles.td, ...styles.code }}>{s.id}</td>
              <td style={{ ...styles.td, ...styles.name }}>{s.name}</td>
              <td style={{ ...styles.td, ...styles.email }}>{s.email || '—'}</td>
              <td style={{ ...styles.td, color: getScoreColor(s.quizScore) }}>
                {s.completedQuiz ? `${s.quizScore}%` : <span style={{ color: 'var(--text-muted)' }}>—</span>}
              </td>
              <td style={{ ...styles.td, color: getScoreColor(s.codingScore) }}>
                {s.completedCoding ? `${s.codingScore}%` : <span style={{ color: 'var(--text-muted)' }}>—</span>}
              </td>
              <td style={{ ...styles.td, ...styles.points }}>{s.points} pts</td>
              <td style={styles.td}>
                <span className="cyber-badge" style={{ ...styles.level, background: 'rgba(0,191,255,0.1)', color: 'var(--primary-blue)' }}>
                  {s.level}
                </span>
              </td>
            </tr>
          ))}
          {reportData.students.length === 0 && (
            <tr><td colSpan="7" style={styles.emptyRow}>No students found in this department.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
));
StudentsTab.displayName = 'StudentsTab';

const StaffTab = memo(({ staffList }) => (
  <div className="glass-panel" style={{ padding: '24px' }}>
    <h3 style={styles.sectionTitle}>
      <Braces size={18} color="#f59e0b" />
      Staff Directory
    </h3>
    <div style={styles.tableWrapper}>
      <table className="leaderboard-table" style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Specialization</th>
          </tr>
        </thead>
        <tbody>
          {staffList.map((staff, i) => (
            <tr key={i}>
              <td style={{ ...styles.td, ...styles.name }}>{staff.name}</td>
              <td style={{ ...styles.td, ...styles.email }}>{staff.email}</td>
              <td style={styles.td}>
                {staff.specialization
                  ? (Array.isArray(staff.specialization) ? staff.specialization.join(', ') : staff.specialization)
                  : '—'}
              </td>
            </tr>
          ))}
          {staffList.length === 0 && (
            <tr><td colSpan="3" style={styles.emptyRow}>No staff assigned to this department.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
));
StaffTab.displayName = 'StaffTab';

const InfractionsTab = memo(({ infractions }) => (
  <div className="glass-panel" style={{ padding: '24px' }}>
    <h3 style={{ ...styles.sectionTitle, color: infractions.length > 0 ? '#ef4444' : '#10b981' }}>
      <ShieldAlert size={18} />
      Security Violations
    </h3>
    {infractions.length > 0 ? (
      <div style={styles.tableWrapper}>
        <table className="leaderboard-table" style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Time</th>
              <th style={styles.th}>Roll No</th>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Type</th>
              <th style={styles.th}>Description</th>
            </tr>
          </thead>
          <tbody>
            {infractions.map((inf, i) => (
              <tr key={i} style={i % 2 === 0 ? styles.infRow : undefined}>
                <td style={{ ...styles.td, ...styles.code }}>{inf.time}</td>
                <td style={{ ...styles.td, ...styles.code }}>{inf.rollNo}</td>
                <td style={{ ...styles.td, ...styles.name }}>{inf.name}</td>
                <td style={{ ...styles.td, ...styles.infType }}>{inf.type}</td>
                <td style={styles.td}>{inf.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ) : (
      <div style={styles.infEmpty}>
        <ShieldCheck size={32} style={{ marginBottom: '10px', opacity: 0.6 }} />
        <div>Academic compliance verified — no violations recorded.</div>
      </div>
    )}
  </div>
));
InfractionsTab.displayName = 'InfractionsTab';

const HodDashboard = () => {
  const h = useHodDashboard();

  const handleTabChange = useCallback((tab) => h.setActiveTab(tab), []);
  const handleDeptChange = useCallback((e) => h.setSelectedDept(e.target.value), []);

  return (
    <div style={styles.container}>
      <div className="page-header" style={{ marginBottom: '4px' }}>
        <div>
          <div className="cyber-badge" style={{ marginBottom: '8px' }}>
            <Building2 size={12} style={{ marginRight: '4px' }} /> HOD CONTROL CENTER
          </div>
          <h1 className="page-title">Department <span>Dashboard</span></h1>
        </div>
        <div style={styles.filterRow}>
          <span style={styles.filterLabel}>Department:</span>
          <select className="cyber-select" value={h.selectedDept} onChange={handleDeptChange} style={{ width: '260px' }}>
            {h.departments.map((d, i) => (
              <option key={i} value={d.departmentName || d}>{d.departmentName || d}</option>
            ))}
          </select>
        </div>
      </div>

      <div style={styles.tabBar}>
        {[
          { id: 'overview', label: 'Overview', icon: User },
          { id: 'students', label: 'Students', icon: Users },
          { id: 'staff', label: 'Staff', icon: Braces },
          { id: 'security', label: 'Security', icon: ShieldAlert },
        ].map(tab => (
          <TabButton
            key={tab.id}
            tab={tab.id}
            active={h.activeTab === tab.id}
            onClick={() => handleTabChange(tab.id)}
            icon={tab.icon}
            label={tab.label}
          />
        ))}
      </div>

      {h.activeTab === 'overview' && (
        <OverviewTab
          hodProfile={h.hodProfile}
          reportData={h.reportData}
          levelsCount={h.levelsCount}
          getLevelColor={h.getLevelColor}
          selectedDept={h.selectedDept}
          setSelectedDept={h.setSelectedDept}
          departments={h.departments}
        />
      )}
      {h.activeTab === 'students' && (
        <StudentsTab reportData={h.reportData} getScoreColor={h.getScoreColor} />
      )}
      {h.activeTab === 'staff' && (
        <StaffTab staffList={h.staffList} />
      )}
      {h.activeTab === 'security' && (
        <InfractionsTab infractions={h.infractions} />
      )}
    </div>
  );
};

export default memo(HodDashboard);
