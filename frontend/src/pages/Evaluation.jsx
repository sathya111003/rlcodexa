import React from 'react';
import { useEvaluation } from '../hooks/useEvaluation';
import { styles } from '../styles/EvaluationStyle';
import { 
  Award, ShieldAlert, CheckCircle, Target, Clock, Zap, BookOpen, Star, 
  Brain, Code2, Database, Monitor, XCircle
} from 'lucide-react';

const Evaluation = () => {
  const {
    currentUser, activeTab, setActiveTab, expandedCategory, setExpandedCategory,
    aptitudeCompleted, aptitudeTotal, codingMcqCompleted, codingMcqTotal,
    dbSqlCompleted, dbSqlTotal, cfCompleted, cfTotal, codingSandboxCompleted, codingSandboxTotal,
    myRank, activeDetails
  } = useEvaluation();

  if (!currentUser) return null;

  const renderPersonalTab = () => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Profile Card */}
        <div className="glass-panel glowing neon-border-blue" style={styles.profileCard}>
          <div style={styles.avatarContainer}>
            <img 
              src={`https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent((currentUser.level || 'Novice') + '-' + currentUser.name)}`}
              alt="Avatar" style={styles.avatarImg}
            />
          </div>
          <div style={styles.profileDetails}>
            <h2 style={styles.profileName}>{currentUser.name}</h2>
            <div style={styles.profileSubText}>
              <span>ID: {currentUser.id}</span>
              <span>Dept: {currentUser.department}</span>
              <span>College: {currentUser.college}</span>
            </div>
            <div style={styles.badgeRow}>
              <span className="cyber-badge" style={{ background: 'rgba(0,191,255,0.08)', color: 'var(--primary-blue)' }}>Level: {currentUser.level}</span>
              <span className="cyber-badge" style={{ background: 'rgba(6,182,212,0.08)', color: 'var(--secondary-cyan)' }}>{currentUser.points} Pts</span>
              <span className="cyber-badge" style={{ background: 'rgba(16,185,129,0.08)', color: '#10b981' }}>Rank #{myRank}</span>
            </div>
          </div>
        </div>

        {/* Metric Cards Grid */}
        <div style={styles.statsGrid}>
          {[
            { id: 'aptitude', title: 'Quantitative Aptitude', comp: aptitudeCompleted, tot: aptitudeTotal, icon: Brain, isGlow: false },
            { id: 'coding_mcq', title: 'Coding MCQ', comp: codingMcqCompleted, tot: codingMcqTotal, icon: Code2, isGlow: true },
            { id: 'database_sql', title: 'Database & SQL', comp: dbSqlCompleted, tot: dbSqlTotal, icon: Database, isGlow: true },
            { id: 'computer_fundamentals', title: 'Fundamentals', comp: cfCompleted, tot: cfTotal, icon: Monitor, isGlow: false },
            { id: 'coding_sandbox', title: 'Sandbox Coding', comp: codingSandboxCompleted, tot: codingSandboxTotal, icon: Code2, isGlow: true }
          ].map(card => {
            const Icon = card.icon;
            const pct = card.tot > 0 ? Math.round((card.comp / card.tot) * 100) : 0;
            return (
              <div 
                key={card.id} className="glass-panel glowing"
                style={styles.metricCard(card.isGlow, expandedCategory === card.id)}
                onClick={() => setExpandedCategory(card.id)}
              >
                <div style={styles.metricHeader}>
                  <span style={styles.metricTitle}>{card.title}</span>
                  <Icon size={16} color={card.isGlow ? 'var(--secondary-cyan)' : 'var(--primary-blue)'} />
                </div>
                <div>
                  <div style={styles.progressInfo}>
                    <span>Progress</span>
                    <span style={styles.progressText}>{card.comp}/{card.tot}</span>
                  </div>
                  <div className="custom-progress-bar" style={{ height: '5px' }}>
                    <div className="custom-progress-fill" style={{ width: `${pct}%`, background: card.isGlow ? 'var(--secondary-cyan)' : 'var(--primary-blue)' }}></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Hierarchical Submodules Details */}
        {activeDetails.list.length > 0 && (
          <div className="glass-panel" style={{ padding: '24px', ...styles.detailContainer }}>
            <h3 style={styles.detailHeader}><CheckCircle size={18} /> {activeDetails.title}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {activeDetails.list.map(mod => (
                <div key={mod.id} style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '15px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                    <span>{mod.icon}</span>
                    <h4 style={{ fontSize: '14px', fontWeight: '800', color: '#fff', margin: 0 }}>{mod.moduleName}</h4>
                    <span className="cyber-badge" style={{ fontSize: '9px', marginLeft: 'auto' }}>{mod.completedCount}/{mod.totalCount}</span>
                  </div>
                  <div style={styles.modulesGrid}>
                    {mod.subModules.map(sm => (
                      <div key={sm.id} style={styles.moduleItem(sm.completed)}>
                        {sm.completed ? <CheckCircle size={16} color="#10b981" /> : <XCircle size={16} style={{ opacity: 0.3 }} />}
                        <div style={styles.moduleInfo}>
                          <div style={styles.moduleTitle}>{sm.title}</div>
                          <div style={styles.moduleStatus(sm.completed)}>{sm.completed ? 'COMPLETED' : 'PENDING'}</div>
                        </div>
                        {sm.completed && <div style={styles.scoreBadge}>{sm.score}%</div>}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderSecurityTab = () => {
    return (
      <div className="glass-panel glowing neon-border-cyan" style={{ padding: '24px', maxWidth: '600px', margin: '0 auto' }}>
        <h3 style={styles.detailHeader}><ShieldAlert size={16} /> Secure Exam Audit</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', background: 'rgba(15, 23, 42, 0.5)', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
            <div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>AI HONOR SCORE</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: currentUser.infractionCount === 0 ? '#10b981' : '#ef4444' }}>
                {currentUser.infractionCount === 0 ? 'INTEGRITY A+' : 'WARNING STATUS'}
              </div>
            </div>
            <div style={{ fontSize: '24px', fontWeight: '800' }}>{Math.max(0, 100 - (currentUser.infractionCount * 25))}%</div>
          </div>
          <div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px' }}>INFRACTION WARNINGS LOG</div>
            {currentUser.infractionLogs.length === 0 ? (
              <div style={{ fontSize: '13px', color: '#10b981' }}><CheckCircle size={14} /> Zero warning notifications registered.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '180px', overflowY: 'auto' }}>
                {currentUser.infractionLogs.map((log, index) => (
                  <div key={index} style={{ fontSize: '11px', display: 'flex', justifyContent: 'space-between', color: '#ef4444', background: 'rgba(239, 68, 68, 0.05)', padding: '4px 8px', borderRadius: '4px' }}>
                    <span>[{log.time}] {log.type}</span>
                    <span>{log.desc.substring(0, 30)}...</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={styles.container}>
      <div className="page-header" style={{ marginBottom: '15px' }}>
        <div>
          <div className="cyber-badge" style={{ marginBottom: '8px' }}><Award size={12} /> PERFORMANCE SUMMARY</div>
          <h1 className="page-title" style={{ margin: 0 }}>Evaluation <span>& Results</span></h1>
        </div>
      </div>
      <div style={styles.tabsContainer}>
        <button style={styles.tabButton(activeTab === 'personal')} onClick={() => setActiveTab('personal')}>Personal Stats</button>
        <button style={styles.tabButton(activeTab === 'cohort')} onClick={() => setActiveTab('cohort')}>Security Audit</button>
      </div>
      {activeTab === 'personal' ? renderPersonalTab() : renderSecurityTab()}
    </div>
  );
};

export default Evaluation;
