import React from 'react';
import { useEvaluation } from '../hooks/useEvaluation';
import { styles } from '../styles/EvaluationStyle';
import { 
  Award, ShieldAlert, CheckCircle, Clock, Zap, Target, BookOpen, Star, 
  Brain, Code2, Database, Monitor, Award as Trophy, ChevronRight, XCircle
} from 'lucide-react';

const Evaluation = () => {
  const {
    currentUser, activeTab, setActiveTab, expandedCategory, setExpandedCategory,
    aptitudeCompleted, aptitudeTotal, codingMcqCompleted, codingMcqTotal,
    dbSqlCompleted, dbSqlTotal, cfCompleted, cfTotal, qScore, cScore,
    examTotalScore, leaderboard, myRank, activeDetails
  } = useEvaluation();

  if (!currentUser) return null;

  const renderPersonalTab = () => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Profile Info Banner */}
        <div className="glass-panel glowing neon-border-blue" style={styles.profileCard}>
          <div style={styles.avatarContainer}>
            <img 
              src={`https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent((currentUser.level || 'Novice') + '-' + currentUser.name)}`}
              alt="Avatar"
              style={styles.avatarImg}
            />
          </div>
          <div style={styles.profileDetails}>
            <h2 style={styles.profileName}>{currentUser.name}</h2>
            <div style={styles.profileSubText}>
              <span><b>ID:</b> {currentUser.id}</span>
              <span><b>Email:</b> {currentUser.email}</span>
              <span><b>Dept:</b> {currentUser.department}</span>
              <span><b>College:</b> {currentUser.college}</span>
            </div>
            <div style={styles.badgeRow}>
              <span className="cyber-badge" style={{ background: 'rgba(0,191,255,0.08)', color: 'var(--primary-blue)', borderColor: 'rgba(0,191,255,0.3)' }}>
                Level: {currentUser.level}
              </span>
              <span className="cyber-badge" style={{ background: 'rgba(6,182,212,0.08)', color: 'var(--secondary-cyan)', borderColor: 'rgba(6,182,212,0.3)' }}>
                {currentUser.points} Profile Points
              </span>
              <span className="cyber-badge" style={{ background: 'rgba(16,185,129,0.08)', color: '#10b981', borderColor: 'rgba(16,185,129,0.3)' }}>
                Rank #{myRank} in Cohort
              </span>
            </div>
          </div>
        </div>

        {/* 4 Practice Cards */}
        <div style={styles.statsGrid}>
          {[
            { id: 'aptitude', title: 'Quantitative Aptitude', comp: aptitudeCompleted, tot: aptitudeTotal, icon: Brain, isGlow: false },
            { id: 'coding_mcq', title: 'Coding MCQ Fundamentals', comp: codingMcqCompleted, tot: codingMcqTotal, icon: Code2, isGlow: true },
            { id: 'database_sql', title: 'Database & SQL', comp: dbSqlCompleted, tot: dbSqlTotal, icon: Database, isGlow: true },
            { id: 'computer_fundamentals', title: 'Computer Fundamentals', comp: cfCompleted, tot: cfTotal, icon: Monitor, isGlow: false }
          ].map(card => {
            const Icon = card.icon;
            const pct = card.tot > 0 ? Math.round((card.comp / card.tot) * 100) : 0;
            const isActive = expandedCategory === card.id;

            return (
              <div 
                key={card.id}
                className="glass-panel glowing"
                style={styles.metricCard(card.isGlow, isActive)}
                onClick={() => setExpandedCategory(card.id)}
              >
                <div style={styles.metricHeader}>
                  <span style={styles.metricTitle}>{card.title}</span>
                  <div style={{ padding: '6px', borderRadius: '6px', background: card.isGlow ? 'rgba(6,182,212,0.1)' : 'rgba(0,191,255,0.1)', color: card.isGlow ? 'var(--secondary-cyan)' : 'var(--primary-blue)' }}>
                    <Icon size={18} />
                  </div>
                </div>
                <div>
                  <div style={styles.progressInfo}>
                    <span>Completion Progress</span>
                    <span style={styles.progressText}>{card.comp} / {card.tot} ({pct}%)</span>
                  </div>
                  <div className="custom-progress-bar" style={{ height: '6px' }}>
                    <div 
                      className="custom-progress-fill" 
                      style={{ 
                        width: `${pct}%`, 
                        background: card.isGlow ? 'linear-gradient(90deg, var(--secondary-cyan), var(--primary-blue))' : 'linear-gradient(90deg, var(--primary-blue), var(--secondary-cyan))' 
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Module List for the selected category */}
        {activeDetails.list.length > 0 && (
          <div className="glass-panel" style={{ padding: '24px', ...styles.detailContainer }}>
            <h3 style={styles.detailHeader}>
              <CheckCircle size={18} color="var(--primary-blue)" /> {activeDetails.title}
            </h3>
            <div style={styles.modulesGrid}>
              {activeDetails.list.map(module => (
                <div key={module.id} style={styles.moduleItem(module.completed)}>
                  <div style={{ color: module.completed ? '#10b981' : 'var(--text-muted)' }}>
                    {module.completed ? <CheckCircle size={20} /> : <XCircle size={20} style={{ opacity: 0.3 }} />}
                  </div>
                  <div style={styles.moduleInfo}>
                    <div style={styles.moduleTitle} title={module.title}>{module.title}</div>
                    <div style={styles.moduleStatus(module.completed)}>
                      {module.completed ? 'COMPLETED' : 'PENDING'}
                    </div>
                  </div>
                  {module.completed && (
                    <div style={styles.scoreBadge}>
                      Score: {module.score}%
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderCohortTab = () => {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        {/* Leaderboard */}
        <div className="glass-panel" style={{ padding: '24px', overflowX: 'auto', flexGrow: 2 }}>
          <h3 style={styles.detailHeader}>
            <Trophy size={16} color="var(--primary-blue)" /> Whitelist Cohort Standings (Top 10)
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginBottom: '15px' }}>
            Ranked out of the 50 students eligible on CodeGate whitelist. Only registered students who completed assessments are listed.
          </p>
          <table className="leaderboard-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Roll Number</th>
                <th>Name</th>
                <th>Department</th>
                <th>Total Score</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.slice(0, 10).map((student, index) => {
                const isMe = student.id === currentUser.id;
                const rankNum = index + 1;
                return (
                  <tr key={student.id} className={isMe ? 'leaderboard-row-active' : ''}>
                    <td>
                      <span className={`leaderboard-rank rank-${rankNum <= 3 ? rankNum : ''}`}>
                        {rankNum === 1 ? '🏆 1' : (rankNum === 2 ? '🥈 2' : (rankNum === 3 ? '🥉 3' : rankNum))}
                      </span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-code)', fontSize: '13px', color: isMe ? 'var(--primary-blue)' : 'var(--text-muted)' }}>
                      {student.id}
                    </td>
                    <td style={{ fontWeight: isMe ? '600' : '400' }}>
                      {student.name} {isMe && <span style={{ fontSize: '10px', color: 'var(--secondary-cyan)', marginLeft: '4px' }}>(You)</span>}
                    </td>
                    <td style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{student.department}</td>
                    <td style={{ fontWeight: 'bold', color: isMe ? 'var(--primary-blue)' : '#fff' }}>
                      {student.total} / 200
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Security / Infractions Audit */}
        <div className="glass-panel glowing neon-border-cyan" style={{ padding: '24px', flexGrow: 1 }}>
          <h3 style={styles.detailHeader}>
            <ShieldAlert size={16} color="var(--secondary-cyan)" /> Secure Exam Audit
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', background: 'rgba(15, 23, 42, 0.5)', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
              <div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>AI Honor Score</div>
                <div style={{ fontSize: '18px', fontWeight: 'bold', color: currentUser.infractionCount === 0 ? '#10b981' : (currentUser.infractionCount < 3 ? '#f59e0b' : '#ef4444') }}>
                  {currentUser.infractionCount === 0 ? 'INTEGRITY A+' : (currentUser.infractionCount < 3 ? 'WARNING STATUS' : 'FLAGGED TERMINATED')}
                </div>
              </div>
              <div style={{ fontSize: '24px', fontWeight: '800' }}>
                {Math.max(0, 100 - (currentUser.infractionCount * 25))}%
              </div>
            </div>

            <div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '6px' }}>INFRACTION LOGS</div>
              {currentUser.infractionLogs.length === 0 ? (
                <div style={{ fontSize: '13px', color: '#10b981', display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 0' }}>
                  <CheckCircle size={14} /> Zero warning notifications registered.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '180px', overflowY: 'auto' }}>
                  {currentUser.infractionLogs.map((log, index) => (
                    <div key={index} style={{ fontSize: '11px', display: 'flex', justifyContent: 'space-between', color: '#ef4444', background: 'rgba(239, 68, 68, 0.05)', padding: '4px 8px', borderRadius: '4px', borderLeft: '2px solid #ef4444' }}>
                      <span>[{log.time}] {log.type}</span>
                      <span>{log.desc.substring(0, 25)}...</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={styles.container}>
      {/* Page Header */}
      <div className="page-header" style={{ marginBottom: '15px' }}>
        <div>
          <div className="cyber-badge" style={{ marginBottom: '8px' }}>
            <Award size={12} style={{ marginRight: '4px' }} /> ACADEMIC PERFORMANCE SUMMARY
          </div>
          <h1 className="page-title" style={{ margin: 0 }}>
            Evaluation <span>& Results</span>
          </h1>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div style={styles.tabsContainer}>
        <button 
          style={styles.tabButton(activeTab === 'personal')} 
          onClick={() => setActiveTab('personal')}
        >
          Personal Stats
        </button>
        <button 
          style={styles.tabButton(activeTab === 'cohort')} 
          onClick={() => setActiveTab('cohort')}
        >
          Security & Standings
        </button>
      </div>

      {activeTab === 'personal' ? renderPersonalTab() : renderCohortTab()}
    </div>
  );
};

export default Evaluation;
