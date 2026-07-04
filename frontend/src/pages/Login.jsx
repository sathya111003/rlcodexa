import React from 'react';
import { ShieldAlert, Key, Users, Award, Lock, Mail, ArrowRight, Sparkles } from 'lucide-react';
import useLogin from './useLogin';
import { styles } from './LoginStyle';

const ROLE_LABELS = { student: 'Student', assessment: 'Test Mode', staff: 'Trainer', hod: 'HOD', admin: 'Admin' };

const Login = ({ setCurrentPage }) => {
  const { email, setEmail, password, setPassword, role, setRole, error, streakPopup, handleLogin } = useLogin({ setCurrentPage });

  return (
    <div className="auth-container" style={styles.container}>
      <div style={styles.glowTop}></div>
      <div style={styles.glowBottom}></div>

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

      <div style={styles.card}>
        <div style={styles.leftPanel}>
          <div style={styles.leftGlow}></div>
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
              <Users size={24} color="var(--primary-blue)" />
            </div>
            <div>
              <div style={{ color: '#fff', fontWeight: '600', fontSize: '14px' }}>Over 10,000+ Students</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>Actively learning & coding</div>
            </div>
          </div>
        </div>

        <div style={styles.rightPanel}>
          <div style={{ marginBottom: '40px' }}>
            <div style={styles.badge}><Sparkles size={14} /> Student Portal</div>
            <h2 style={styles.welcomeTitle}>Welcome Back</h2>
            <p style={styles.welcomeSub}>Enter your institutional credentials to access your dashboard.</p>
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
                  <button key={r} type="button" onClick={() => setRole(r)} style={styles.roleBtn(role === r)}>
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
                  onFocus={(e) => e.target.style.borderColor = 'var(--primary-blue)'}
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
                  onFocus={(e) => e.target.style.borderColor = 'var(--primary-blue)'}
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
              onMouseOver={(e) => e.target.style.color = 'var(--primary-blue)'}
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
