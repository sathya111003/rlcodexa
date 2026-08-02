import React, { useState } from 'react';
import { CheckCircle2, XCircle, MinusCircle, ArrowUpDown } from 'lucide-react';

const STATUS = {
  correct: { label: 'Correct', color: '#10b981', icon: CheckCircle2 },
  wrong: { label: 'Wrong', color: '#ef4444', icon: XCircle },
  skipped: { label: 'Skipped', color: '#f59e0b', icon: MinusCircle },
};

const AnswerReview = React.memo(({ activeQuestions, selectedAnswers, completionId }) => {
  const [reverseOrder, setReverseOrder] = useState(false);

  const reviewList = activeQuestions.map((q, idx) => {
    const userAnswer = selectedAnswers[`${completionId}-${idx}`];
    const isCorrect = userAnswer === q.answer;
    const status = userAnswer === undefined ? 'skipped' : (isCorrect ? 'correct' : 'wrong');
    return { q, idx, userAnswer, isCorrect, status };
  });

  const ordered = reverseOrder ? [...reviewList].reverse() : reviewList;

  return (
    <div style={{ marginTop: '28px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
          <CheckCircle2 size={18} color="#10b981" /> Answer Review
        </h3>
        <button
          onClick={() => setReverseOrder(v => !v)}
          className="btn-cyber-outline"
          style={{ padding: '8px 14px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <ArrowUpDown size={14} /> {reverseOrder ? 'Show Original Order' : 'Show Reverse Order'}
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {ordered.map(({ q, idx, userAnswer, isCorrect, status }) => {
          const s = STATUS[status];
          const StatusIcon = s.icon;
          return (
            <div key={idx} className="glass-panel" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-muted)', letterSpacing: '1px' }}>
                  QUESTION {idx + 1}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '700', color: s.color }}>
                  <StatusIcon size={15} color={s.color} /> {s.label}
                </span>
              </div>

              <p style={{ fontSize: '15px', fontWeight: '600', lineHeight: '1.6', marginBottom: '14px' }}>{q.q}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {q.options.map((opt, oi) => {
                  const isCorrectOpt = oi === q.answer;
                  const isWrongPick = oi === userAnswer && !isCorrect;
                  const borderColor = isCorrectOpt ? '#10b981' : (isWrongPick ? '#ef4444' : 'var(--border-color)');
                  const background = isCorrectOpt ? 'rgba(16,185,129,0.1)' : (isWrongPick ? 'rgba(239,68,68,0.1)' : 'transparent');
                  const color = isCorrectOpt ? '#10b981' : (isWrongPick ? '#ef4444' : 'var(--text-muted)');
                  return (
                    <div
                      key={oi}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '10px 14px',
                        borderRadius: '8px',
                        border: `1px solid ${borderColor}`,
                        background,
                      }}
                    >
                      <div style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        border: `2px solid ${color}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        color,
                        flexShrink: 0,
                      }}>
                        {String.fromCharCode(65 + oi)}
                      </div>
                      <span style={{ fontSize: '14px', color }}>{opt}</span>
                      {isWrongPick ? (
                        <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', fontWeight: '700', color: '#ef4444' }}>
                          <XCircle size={14} /> Your answer
                        </span>
                      ) : isCorrectOpt ? (
                        <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', fontWeight: '700', color: '#10b981' }}>
                          <CheckCircle2 size={14} /> Correct answer
                        </span>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              <div style={{ marginTop: '12px', fontSize: '13px', color: 'var(--text-muted)' }}>
                {userAnswer === undefined ? (
                  <span>
                    Correct answer: <b style={{ color: '#10b981' }}>{String.fromCharCode(65 + q.answer)}. {q.options[q.answer]}</b>
                  </span>
                ) : (
                  <span>
                    Your answer: <b style={{ color: isCorrect ? '#10b981' : '#ef4444' }}>{String.fromCharCode(65 + userAnswer)}. {q.options[userAnswer]}</b>
                    {!isCorrect && (
                      <> · Correct answer: <b style={{ color: '#10b981' }}>{String.fromCharCode(65 + q.answer)}. {q.options[q.answer]}</b></>
                    )}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
});

AnswerReview.displayName = 'AnswerReview';
export default AnswerReview;
