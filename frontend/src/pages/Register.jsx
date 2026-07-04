import React from 'react';
import { ShieldAlert, Cpu } from 'lucide-react';
import useRegister from './useRegister';
import { styles } from './RegisterStyle';

const Register = ({ setCurrentPage }) => {
  const h = useRegister({ setCurrentPage });

  return (
    <div className="auth-container">
      <div className="auth-hero-panel">
        <div style={styles.heroPanel}>
          <div style={styles.brandBox}></div>
          <span style={styles.brandLabel}>CODEGATE</span>
        </div>

        <div style={styles.heroCenter}>
          <div className="glow-vector" style={{ marginBottom: '40px' }}>
            <div className="vector-circle-outer"></div>
            <div className="vector-circle-inner"></div>
            <div className="vector-core"><Cpu size={40} color="#000" /></div>
            <div style={{ position: 'absolute', top: '15%', left: '5%', color: 'var(--primary-blue)', fontSize: '11px', fontFamily: 'var(--font-code)' }}>SYS.VER_2.6</div>
            <div style={{ position: 'absolute', bottom: '15%', right: '5%', color: 'var(--secondary-cyan)', fontSize: '11px', fontFamily: 'var(--font-code)' }}>SECURE_PASS</div>
          </div>

          <h2 style={styles.heroTitle}>
            {h.regType === 'whitelist' ? 'AI-Secured Whitelist Entrance' : 'Direct Admissions Registry'}
          </h2>
          <p style={styles.heroText}>
            {h.regType === 'whitelist'
              ? 'Verify your academic enrollment status. Registration is restricted exclusively to the pre-seeded college students in the whitelisting registry.'
              : 'Direct registration gateway for individual/independent student cohorts. Select your college and enter your credentials to initialize your assessment workspace.'}
          </p>

          {h.regType === 'whitelist' && h.unregistered.length > 0 && (
            <div className="glass-panel" style={styles.demoTip}>
              <div style={styles.demoTipTitle}><ShieldAlert size={14} /> Demo Assistance (Unregistered Slots)</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {h.unregistered.map(u => (
                  <button key={u.id} onClick={() => { h.setRollNo(u.id); h.setName(u.name); h.setEmail(u.email); h.setDepartment(u.department); }}
                    style={styles.demoBtn} title="Click to auto-fill this whitelisted student for quick testing">
                    {u.id} ({u.name.split(' ')[0]})
                  </button>
                ))}
              </div>
              <div style={styles.demoFooter}>* Select a code above to auto-fill whitelisted details for immediate testing!</div>
            </div>
          )}

          {h.regType === 'direct' && (
            <div className="glass-panel" style={styles.directTip}>
              <div style={styles.directTipTitle}><Cpu size={14} /> Direct Student Registration</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                Type in your registration roll number, name, institutional email, and select your specific college from the list. Your student credentials will be committed directly to our MongoDB database.
              </div>
            </div>
          )}
        </div>

        <div style={styles.footerText}>CodeGate Assessment Systems © 2026. All rights reserved.</div>
      </div>

      <div className="auth-panel">
        <div style={styles.formPanel}>
          <div className="cyber-badge" style={{ marginBottom: '15px' }}>Registration Gate</div>
          <h2 style={styles.formTitle}>Verify Identity</h2>
          <p style={styles.formSub}>Enter your student credentials to register into the CodeGate cohort.</p>

          <div style={styles.tabRow}>
            <button type="button" onClick={() => { h.setRegType('whitelist'); h.setError(''); h.setSuccess(''); }} style={styles.tabBtn(h.regType === 'whitelist')}>
              Whitelist Entrance
            </button>
            <button type="button" onClick={() => { h.setRegType('direct'); h.setError(''); h.setSuccess(''); }} style={styles.tabBtnDirect(h.regType === 'direct')}>
              Direct Admissions
            </button>
          </div>

          {h.error && (
            <div className="glass-panel" style={{ ...styles.msgBox, ...styles.msgBoxError }}>
              <ShieldAlert size={16} style={{ flexShrink: 0 }} />
              <div>{h.error}</div>
            </div>
          )}

          {h.success && (
            <div className="glass-panel" style={{ ...styles.msgBox, ...styles.msgBoxSuccess }}>
              <ShieldAlert size={16} style={{ flexShrink: 0 }} />
              <div>{h.success}</div>
            </div>
          )}

          <form onSubmit={h.handleRegister} style={styles.form}>
            <div>
              <label className="cyber-label">{h.regType === 'whitelist' ? 'Student Whitelist ID (Roll Number)' : 'Roll Number / Student ID'}</label>
              <input type="text" placeholder={h.regType === 'whitelist' ? 'e.g. CG-2026-01' : 'e.g. 22BCA099'}
                className="cyber-input" style={{ textTransform: 'uppercase' }} value={h.rollNo} onChange={(e) => h.setRollNo(e.target.value)} />
            </div>

            <div>
              <label className="cyber-label">Student Full Name</label>
              <input type="text" placeholder="Enter full name" className="cyber-input" value={h.name} onChange={(e) => h.setName(e.target.value)} />
            </div>

            <div>
              <label className="cyber-label">Institutional Email</label>
              <input type="email" placeholder="name@institution.edu" className="cyber-input" value={h.email} onChange={(e) => h.setEmail(e.target.value)} />
            </div>

            {h.regType === 'direct' && (
              <div>
                <label className="cyber-label">College Selection</label>
                <select className="cyber-select" value={h.college} onChange={(e) => h.setCollege(e.target.value)}>
                  {h.colleges.map((c, index) => (
                    <option key={index} value={c.collegeName}>{c.collegeName}</option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="cyber-label">Department</label>
              <select className="cyber-select" value={h.department} onChange={(e) => h.setDepartment(e.target.value)}>
                {h.departments.map((dept, index) => (
                  <option key={index} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="cyber-label">Access Password</label>
              <input type="password" placeholder="••••••••" className="cyber-input" value={h.password} onChange={(e) => h.setPassword(e.target.value)} />
            </div>

            <button type="submit" className="btn-neon" style={{ width: '100%', marginTop: '10px' }}>
              {h.regType === 'whitelist' ? 'Register & Request Access' : 'Register Direct Admission'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '24px', color: 'var(--text-muted)', fontSize: '14px' }}>
            Already verified your whitelist ID?{' '}
            <button onClick={() => setCurrentPage('login')} style={{ background: 'none', border: 'none', color: 'var(--primary-blue)', fontWeight: '600', cursor: 'pointer', fontFamily: 'var(--font-cyber)' }}>
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
