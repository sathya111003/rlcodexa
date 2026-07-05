import React from 'react';
import { ShieldAlert, Key, Users, Award, Lock, Mail, ArrowRight, Sparkles } from 'lucide-react';
import useLogin from './useLogin';
import { styles } from './LoginStyle';

const ROLE_LABELS = { student: 'Student', assessment: 'Test Mode', staff: 'Trainer', hod: 'HOD', admin: 'Admin' };
const ROLE_COLORS = { student: 'var(--primary-blue)', assessment: '#a855f7', staff: '#f59e0b', hod: '#10b981', admin: '#818cf8' };

const Login = ({ setCurrentPage }) => {
  const { email, setEmail, password, setPassword, role, setRole, error, streakPopup, handleLogin } = useLogin({ setCurrentPage });
  const roleColor = ROLE_COLORS[role] || 'var(--primary-blue)';

  return (
    <div className="auth-container" style={styles.container}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '40vh',
        background: 'radial-gradient(circle at 30% 20%, rgba(0, 191, 255, 0.08), transparent 60%)',
        pointerEvents: 'none',
      }}></div>
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '40vh',
        background: 'radial-gradient(circle at 70% 80%, rgba(0, 191, 255, 0.05), transparent 50%)',
        pointerEvents: 'none',
      }}></div>

      {streakPopup && (
        <div className="security-alert-overlay" style={styles.streakOverlay}>
          <div className="security-alert-box" style={styles.streakBox}>
            <div style={{ color: 'var(--primary-blue)', marginBottom: '15px' }}><Award size={64} /></div>
            <h2 className="security-alert-title" style={styles.streakTitle}>DAILY LOG STREAK!</h2>
            <p className="security-alert-text" style={{ fontSize: '16px', color: '#fff' }}>
              Authentication successful. Welcome back!
            </p>
            <div style={styles.streakPoints}>+20 Points Added!</div>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Syncing level indicators...</p>
          </div>
        </div>
      )}

      <div style={{
        ...styles.card,
        borderColor: 'rgba(255,255,255,0.05)',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
      }}>
        <div style={styles.leftPanel}>
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            background: 'radial-gradient(circle at 30% 20%, rgba(0, 191, 255, 0.05), transparent 60%)',
            pointerEvents: 'none',
          }}></div>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={styles.brand}>
              <div style={styles.brandIcon}><Key size={18} color="#000" /></div>
              <span style={styles.brandText}>CODEGATE</span>
            </div>
            <h1 style={styles.headingGradient}>Unlock Your<br />Coding Potential.</h1>
            <p style={styles.subtitle}>Join the elite assessment platform. Practice, compete, and climb the leaderboard to prove your skills.</p>
          </div>
          <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{ display: 'flex', WebkitBoxReflect: 'below 0px linear-gradient(transparent, transparent, rgba(0,0,0,0.2))' }}>
              <Users size={24} color={roleColor} />
            </div>
            <div>
              <div style={{ color: '#fff', fontWeight: '600', fontSize: '14px' }}>Over 10,000+ Students</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>Actively learning & coding</div>
            </div>
          </div>
        </div>

        <div style={{
          ...styles.rightPanel,
          background: 'rgba(2, 8, 23, 0.4)',
        }}>
          <div style={{ marginBottom: '40px' }}>
            <div style={{
              ...styles.badge,
              background: 'rgba(0,191,255,0.1)',
              borderColor: 'rgba(0,191,255,0.2)',
              color: 'var(--primary-blue)',
            }}>
              <Sparkles size={14} />
              {ROLE_LABELS[role]} Portal
            </div>
            <h2 style={styles.welcomeTitle}>Welcome Back</h2>
            <p style={styles.welcomeSub}>
              Enter your institutional credentials to access your dashboard.
            </p>
          </div>

          {error && (
            <div style={styles.errorBox}>
              <ShieldAlert size={18} />
              <div>{error}</div>
            </div>
          )}

          <form onSubmit={handleLogin} style={styles.form}>
            <div>
              <label style={styles.label}>Login As</label>
              <div style={styles.roleRow}>
                {Object.entries(ROLE_LABELS).map(([r, label]) => (
                  <button key={r} type="button" onClick={() => setRole(r)} style={{
                    ...styles.roleBtn(role === r),
                    borderColor: role === r ? ROLE_COLORS[r] : 'rgba(255,255,255,0.1)',
                    background: role === r ? `${ROLE_COLORS[r]}22` : 'rgba(15, 23, 42, 0.6)',
                    color: role === r ? '#fff' : 'var(--text-muted)',
                  }}>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label style={styles.label}>Email Address</label>
              <div style={styles.inputWrapper}>
                <div style={styles.inputIcon}><Mail size={18} /></div>
                <input type="email" placeholder="name@codegate.edu" value={email} onChange={(e) => setEmail(e.target.value)}
                  style={styles.input}
                  onFocus={(e) => e.target.style.borderColor = roleColor}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <label style={styles.label}>Password</label>
                <button type="button" onClick={() => alert("Password reset link has been sent to your email.")} style={styles.forgotBtn}>
                  Forgot Password?
                </button>
              </div>
              <div style={styles.inputWrapper}>
                <div style={styles.inputIcon}><Lock size={18} /></div>
                <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)}
                  style={styles.inputPassword(!!password)}
                  onFocus={(e) => e.target.style.borderColor = roleColor}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
              </div>
            </div>

            <button type="submit" style={styles.submitBtn}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              Sign In to Portal <ArrowRight size={18} />
            </button>
          </form>

          <p style={styles.footer}>
            Don't have an account?{' '}
            <button onClick={() => setCurrentPage('register')} style={styles.linkBtn}
              onMouseOver={(e) => e.target.style.color = roleColor}
              onMouseOut={(e) => e.target.style.color = '#fff'}>
              Create Account
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
