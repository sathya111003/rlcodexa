import React, { memo } from 'react';
import { ArrowRight, Trophy, Zap, BookOpen, Lock } from 'lucide-react';
import { useQuizHub } from './useQuizHub';
import * as S from './QuizHubStyle';

const AssessmentCard = memo(({ item, onSelect }) => {
  const isUnlocked = true;
  const Icon = item.icon;

  const handleClick = () => {
    if (isUnlocked) onSelect(item.id);
  };

  return (
    <div
      className={`glass-panel ${isUnlocked ? 'glowing' : ''}`}
      style={S.card(item, isUnlocked)}
      onClick={handleClick}
      onMouseEnter={(e) => {
        if (isUnlocked) { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 0 30px ${item.borderColor}`; }
      }}
      onMouseLeave={(e) => {
        if (isUnlocked) { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--glow-shadow)'; }
      }}
    >
      <div style={S.cardHeader}>
        <div style={S.iconBox(item, isUnlocked)}>
          {isUnlocked ? <Icon size={28} /> : <Lock size={28} />}
        </div>
        <span className="cyber-badge" style={S.badge(item, isUnlocked)}>
          {isUnlocked ? item.badge : 'Locked'}
        </span>
      </div>
      <h3 style={S.cardTitle(isUnlocked)}>{item.title}</h3>
      <p style={S.cardDesc}>{item.description}</p>
      <button
        className={isUnlocked ? 'btn-neon' : 'btn-cyber-outline'}
        style={S.actionBtn(item, isUnlocked)}
        onClick={(e) => { e.stopPropagation(); handleClick(); }}
        disabled={!isUnlocked}
      >
        {isUnlocked ? (
          <>{item.action} <ArrowRight size={16} style={{ marginLeft: '8px' }} /></>
        ) : (
          <>Locked by Trainer <Lock size={14} style={{ marginLeft: '8px' }} /></>
        )}
      </button>
    </div>
  );
});

AssessmentCard.displayName = 'AssessmentCard';

const QuizHub = ({ setCurrentPage }) => {
  const { currentUser, assessments } = useQuizHub();

  if (!currentUser) return null;

  return (
    <div>
      <div className="page-header" style={S.pageHeader}>
        <div style={S.headerRow}>
          <button onClick={() => setCurrentPage('dashboard')} className="btn-cyber-outline" style={S.backBtn}>
            <ArrowRight size={16} style={S.backIcon} /> Back
          </button>
          <div>
            <div className="cyber-badge" style={{ marginBottom: '8px' }}>
              <BookOpen size={12} style={{ marginRight: '4px' }} /> ASSESSMENT HUB
            </div>
            <h1 className="page-title" style={{ margin: 0 }}>Quiz <span>& Assessment Center</span></h1>
          </div>
        </div>
        <div style={S.pointsBar}>
          <Zap size={16} color="var(--primary-blue)" />
          <span>Points: <b style={{ color: '#fff' }}>{currentUser.points}</b></span>
          <Trophy size={16} color="var(--secondary-cyan)" />
          <span>Level: <b style={{ color: 'var(--secondary-cyan)' }}>{currentUser.level}</b></span>
        </div>
      </div>
      <p style={S.description}>
        Select an assessment type below. Each module has multiple sub-modules with 5 MCQs each.
        Complete all sub-modules to earn points and improve your standing on the leaderboard.
      </p>
      <div style={S.grid}>
        {assessments.map(item => (
          <AssessmentCard key={item.id} item={item} onSelect={setCurrentPage} />
        ))}
      </div>
    </div>
  );
};

export default memo(QuizHub);
