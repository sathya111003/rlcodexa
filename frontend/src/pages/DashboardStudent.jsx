import React, { memo } from 'react';
import { Calendar, Cpu, TrendingUp, Clock, ShieldAlert } from 'lucide-react';
import * as S from './DashboardStyle';

const DashboardStudent = memo(({ currentUser, currentDay, setCurrentDay, setCurrentPage }) => (
  <div>
    <div className="glass-panel glowing neon-border-blue" style={S.welcomeBanner}>
      <div style={S.bottomLogo}><Cpu size={180} /></div>
      <div style={S.welcomeRow}>
        <div style={S.avatarContainer}>
          <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent((currentUser.level || 'Novice') + '-' + currentUser.name)}`} alt="Avatar" style={S.avatarImg} />
        </div>
        <div style={S.flexGrow}>
          <h2 style={S.userName}>System Authenticated: {currentUser.name}</h2>
          <div style={S.badgeRow}>
            <span className="cyber-badge" style={{ background: 'rgba(6,182,212,0.1)', color: 'var(--secondary-cyan)' }}>Level: {currentUser.level}</span>
            <span className="cyber-badge" style={{ background: 'rgba(16,185,129,0.1)', color: '#10b981' }}>Daily points streak (+20 added today)</span>
          </div>
        </div>
        <div className="glass-panel" style={S.pointsCard}>
          <div style={S.pointsLabel}>Streaking Points</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', margin: '4px 0' }}>
            <span style={S.pointsValue}>{currentUser.points}</span>
            <span style={S.pointsUnit}>pts earned</span>
          </div>
        </div>
      </div>
    </div>

    <div className="glass-panel" style={S.daySelector}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Calendar size={18} color="var(--primary-blue)" />
        <div>
          <div style={{ fontSize: '13px', fontWeight: 'bold' }}>Demo Controls: Day Selector</div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Toggle to switch exam formats for college presentation</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button onClick={() => setCurrentDay('Monday-Friday')} className="btn-cyber-outline" style={S.dayBtn(currentDay === 'Monday-Friday', false)}>Mon - Fri (Daily Quiz)</button>
        <button onClick={() => setCurrentDay('Saturday')} className="btn-cyber-outline" style={S.dayBtn(currentDay === 'Saturday', true)}>Saturday (Weekly Test)</button>
      </div>
    </div>

    <h2 style={S.sectionTitle}>
      <TrendingUp size={14} color="var(--secondary-cyan)" /> Active Syllabus Gates ({currentDay === 'Saturday' ? 'Saturday Special Assessment' : 'Daily Practice (Quiz & Coding)'})
    </h2>

    {currentDay === 'Monday-Friday' ? (
      <div className="assessment-grid">
        <div className="glass-panel glowing test-card" style={S.testCard('var(--primary-blue)')}>
          <div className="test-card-header">
            <div>
              <span className="cyber-badge" style={{ background: 'rgba(0,191,255,0.05)', borderColor: 'rgba(0,191,255,0.25)', color: 'var(--primary-blue)' }}>Daily test</span>
              <h3 className="test-card-title">Computer Science & AI Fundamentals Quiz</h3>
            </div>
            <span className={`test-status-badge ${currentUser.completedQuiz ? 'status-completed' : 'status-active'}`}>
              {currentUser.completedQuiz ? 'COMPLETED' : 'OPEN FOR PRACTICE'}
            </span>
          </div>
          <p style={S.cardDesc}>Test your theoretical knowledge in cryptography, networks, database queries, and algorithms.</p>
          <div style={S.cardDivider}>
            <div className="test-info-row"><Clock size={14} /> Duration: 10 mins</div>
            <div className="test-info-row"><ShieldAlert size={14} /> Fullscreen locks, tab switch penalties active</div>
          </div>
          <button className="btn-neon" onClick={() => setCurrentPage('quiz')} disabled={currentUser.completedQuiz} style={S.fullWidthBtn}>
            {currentUser.completedQuiz ? 'Daily Quiz Completed' : 'Launch Daily Test Terminal'}
          </button>
        </div>
        <div className="glass-panel glowing test-card" style={S.testCard('var(--secondary-cyan)')}>
          <div className="test-card-header">
            <div>
              <span className="cyber-badge" style={{ background: 'rgba(6,182,212,0.05)', borderColor: 'rgba(6,182,212,0.25)', color: 'var(--secondary-cyan)' }}>Daily test</span>
              <h3 className="test-card-title">Algorithmic Sandbox Challenge</h3>
            </div>
            <span className={`test-status-badge ${currentUser.completedCoding ? 'status-completed' : 'status-active'}`}>
              {currentUser.completedCoding ? 'COMPLETED' : 'OPEN FOR PRACTICE'}
            </span>
          </div>
          <p style={S.cardDesc}>Solve 1 daily algorithmic coding challenge inside the secure compiler.</p>
          <div style={S.cardDivider}>
            <div className="test-info-row"><Clock size={14} /> Duration: 30 mins</div>
            <div className="test-info-row"><ShieldAlert size={14} /> Full copy-paste filters, focus tracking enabled</div>
          </div>
          <button className="btn-neon" onClick={() => setCurrentPage('coding')} disabled={false} style={{ ...S.fullWidthBtn, background: 'linear-gradient(135deg, var(--secondary-cyan), var(--primary-blue))' }}>
            {currentUser.completedCoding ? 'Daily Coding Submitted' : 'Launch Coding Terminal'}
          </button>
        </div>
      </div>
    ) : (
      <div className="assessment-grid">
        <div className="glass-panel" style={S.weekendPlaceholder}>
          <div style={S.weekendIconBox}><Calendar size={40} color="var(--text-muted)" /></div>
          <h4 style={S.weekendTitle}>Daily Practice is Suspended on Weekends</h4>
          <p style={S.weekendText}>Daily tests are closed on Saturdays. Focus on the main Weekly Saturday Assessment.</p>
        </div>
        <div className="glass-panel glowing test-card" style={S.satAssessmentCard}>
          <div className="test-card-header">
            <div>
              <span className="cyber-badge" style={{ background: 'rgba(245,158,11,0.05)', borderColor: 'rgba(245,158,11,0.25)', color: '#f59e0b' }}>Weekly Assessment</span>
              <h3 className="test-card-title">Comprehensive Saturday Evaluation</h3>
            </div>
            <span className={`test-status-badge ${currentUser.completedCoding ? 'status-completed' : 'status-active'}`}>
              {currentUser.completedCoding ? 'COMPLETED' : 'ACTIVE INBOX'}
            </span>
          </div>
          <p style={S.cardDesc}>Combined Quiz and Coding challenges evaluating your week's syllabus progress.</p>
          <div style={S.cardDivider}>
            <div className="test-info-row"><Clock size={14} /> Duration: 60 mins</div>
            <div className="test-info-row"><ShieldAlert size={14} /> Maximum secure proctoring enabled</div>
          </div>
          <button className="btn-neon" onClick={() => setCurrentPage('coding')} disabled={false} style={{ ...S.fullWidthBtn, background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
            {currentUser.completedCoding ? 'Weekly Assessment Submitted' : 'Launch Saturday Assessment'}
          </button>
        </div>
      </div>
    )}
  </div>
));

DashboardStudent.displayName = 'DashboardStudent';
export default DashboardStudent;
