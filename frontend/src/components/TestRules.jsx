import React from 'react';
import { ShieldAlert, BookOpen, Clock, Play } from 'lucide-react';

const TestRules = ({ title, duration, questionsCount, onAccept }) => {
  return (
    <div style={{
      maxWidth: '650px',
      margin: '40px auto',
      background: 'rgba(15, 23, 42, 0.4)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(0, 191, 255, 0.2)',
      borderRadius: '24px',
      padding: '40px',
      boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.7)',
      animation: 'fadeIn 0.3s ease'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '24px' }}>
        <div style={{
          width: '50px', height: '50px', borderRadius: '12px',
          background: 'rgba(0, 191, 255, 0.1)', border: '1px solid rgba(0, 191, 255, 0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--primary-blue)'
        }}>
          <ShieldAlert size={28} />
        </div>
        <div>
          <span style={{ fontSize: '11px', color: 'var(--primary-blue)', fontWeight: 'bold', letterSpacing: '2px', textTransform: 'uppercase' }}>
            Security Compliance Gateway
          </span>
          <h2 style={{ fontSize: '26px', fontWeight: '800', color: '#fff', margin: 0 }}>
            {title || 'Assessment'} Rules
          </h2>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '15px', marginBottom: '30px' }}>
        <div style={{
          flex: 1, padding: '15px', background: 'rgba(15, 23, 42, 0.6)',
          border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '12px',
          display: 'flex', alignItems: 'center', gap: '10px'
        }}>
          <Clock size={20} color="var(--secondary-cyan)" />
          <div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Duration Limit</div>
            <div style={{ fontSize: '15px', fontWeight: 'bold', color: '#fff' }}>{duration || '30 mins'}</div>
          </div>
        </div>
        <div style={{
          flex: 1, padding: '15px', background: 'rgba(15, 23, 42, 0.6)',
          border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '12px',
          display: 'flex', alignItems: 'center', gap: '10px'
        }}>
          <BookOpen size={20} color="var(--primary-blue)" />
          <div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Assessment Depth</div>
            <div style={{ fontSize: '15px', fontWeight: 'bold', color: '#fff' }}>{questionsCount || 'Multiple'} Questions</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '35px' }}>
        <h4 style={{ fontSize: '13px', color: '#fff', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', margin: 0 }}>
          Code of Conduct & Testing Terms:
        </h4>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ fontSize: '14px', color: 'var(--primary-blue)', fontWeight: 'bold' }}>01.</div>
          <div style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
            <strong style={{ color: '#fff' }}>Zero Window Switching:</strong> Do not change tabs, minimize the browser, or switch to external applications. Doing so will trigger automatic security infraction logging.
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ fontSize: '14px', color: 'var(--primary-blue)', fontWeight: 'bold' }}>02.</div>
          <div style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
            <strong style={{ color: '#fff' }}>No Interruption:</strong> Leaving the test page or closing the session prior to completion will immediately terminate the test and discard all unsubmitted progress.
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ fontSize: '14px', color: 'var(--primary-blue)', fontWeight: 'bold' }}>03.</div>
          <div style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
            <strong style={{ color: '#fff' }}>Automatic Submission:</strong> Once the global countdown timer reaches zero, your answers will be automatically submitted as-is.
          </div>
        </div>
      </div>

      <button
        onClick={onAccept}
        className="btn-neon"
        style={{
          width: '100%', padding: '16px', fontSize: '15px', fontWeight: 'bold',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
          boxShadow: '0 0 20px rgba(0, 191, 255, 0.3)'
        }}
      >
        I AGREE & START TEST <Play size={16} fill="currentColor" />
      </button>
    </div>
  );
};

export default TestRules;
