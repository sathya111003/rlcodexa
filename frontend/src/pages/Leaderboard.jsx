import React from 'react';
import { useEvaluation } from '../hooks/useEvaluation';
import { styles } from '../styles/EvaluationStyle';
import { Award, Trophy } from 'lucide-react';

const Leaderboard = () => {
  const { currentUser, leaderboard, myRank } = useEvaluation();

  if (!currentUser) return null;

  return (
    <div style={styles.container}>
      {/* Page Header */}
      <div className="page-header" style={{ marginBottom: '20px' }}>
        <div>
          <div className="cyber-badge" style={{ marginBottom: '8px' }}>
            <Trophy size={12} style={{ marginRight: '4px' }} /> COLLEGE STANDINGS
          </div>
          <h1 className="page-title" style={{ margin: 0 }}>
            Cohort <span>Leaderboard</span>
          </h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="cyber-badge" style={{ background: 'rgba(0,191,255,0.08)', color: 'var(--primary-blue)' }}>
            Your Rank: #{myRank}
          </span>
          <span className="cyber-badge" style={{ background: 'rgba(6,182,212,0.08)', color: 'var(--secondary-cyan)' }}>
            Score: {currentUser.points} pts
          </span>
        </div>
      </div>

      <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px' }}>
        Overall rankings of all registered students whitelisted on CodeGate. Standings are recalculated in real time based on cumulative practice and exam points.
      </p>

      {/* Leaderboard Table Container */}
      <div className="glass-panel glowing neon-border-blue" style={{ padding: '24px', overflowX: 'auto' }}>
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Roll Number</th>
              <th>Name</th>
              <th>Department</th>
              <th>Level</th>
              <th>Total Score</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.map((student, index) => {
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
                  <td style={{ color: 'var(--text-muted)', fontSize: '13px' }}>
                    {student.department}
                  </td>
                  <td>
                    <span className="cyber-badge" style={{ fontSize: '11px', background: 'rgba(255,255,255,0.03)', color: 'var(--text-muted)' }}>
                      {student.level || 'Novice'}
                    </span>
                  </td>
                  <td style={{ fontWeight: 'bold', color: isMe ? 'var(--primary-blue)' : '#fff' }}>
                    {student.total} / 200
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Leaderboard;
