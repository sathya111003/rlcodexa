import React from 'react';
import { CheckCircle, CheckCircle2, XCircle, ListChecks } from 'lucide-react';

const statBox = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  background: 'rgba(15, 23, 42, 0.6)',
  border: '1px solid var(--border-color)',
  borderRadius: '10px',
  padding: '12px 22px',
};

const statValue = { fontSize: '22px', fontWeight: '800', lineHeight: 1.2 };
const statLabel = { fontSize: '11px', color: 'var(--text-muted)', letterSpacing: '1px', marginTop: '2px' };

const SubmittedResult = React.memo(({ score, headerTitle, onBack, onBackToTopics, isGroup, correctCount = 0, wrongCount = 0, totalQuestions = 0 }) => {
  return (
    <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
      <div className="aptitude-score-circle" style={{
        background: score >= 60 ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)',
        border: `1px solid ${score >= 60 ? 'rgba(16,185,129,0.3)' : 'rgba(245,158,11,0.3)'}`,
      }}>
        <CheckCircle size={36} color={score >= 60 ? '#10b981' : '#f59e0b'} />
      </div>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>Assessment Submitted!</h2>
      <p style={{ color: 'var(--text-muted)', fontSize: '15px', marginBottom: '8px' }}>
        {headerTitle}
      </p>
      <div className="aptitude-score-value" style={{ color: score >= 60 ? '#10b981' : '#f59e0b' }}>
        {score}%
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px' }}>
        Score saved to your record. Points added to your profile.
      </p>
      <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '24px' }}>
        <div style={statBox}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <CheckCircle2 size={16} color="#10b981" />
            <span style={{ ...statValue, color: '#10b981' }}>{correctCount}</span>
          </span>
          <span style={statLabel}>CORRECT</span>
        </div>
        <div style={statBox}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <XCircle size={16} color="#ef4444" />
            <span style={{ ...statValue, color: '#ef4444' }}>{wrongCount}</span>
          </span>
          <span style={statLabel}>WRONG</span>
        </div>
        <div style={statBox}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ListChecks size={16} color="var(--secondary-cyan)" />
            <span style={{ ...statValue, color: 'var(--secondary-cyan)' }}>{totalQuestions}</span>
          </span>
          <span style={statLabel}>TOTAL</span>
        </div>
      </div>
      <div className="aptitude-submitted-actions">
        <button className="btn-cyber-outline" onClick={onBack} style={{ padding: '10px 20px' }}>
          Back to {isGroup ? 'Modules' : 'Sub-Modules'}
        </button>
        <button className="btn-neon" onClick={onBackToTopics} style={{ padding: '10px 20px' }}>
          Back to Module Selection
        </button>
      </div>
    </div>
  );
});

SubmittedResult.displayName = 'SubmittedResult';
export default SubmittedResult;
