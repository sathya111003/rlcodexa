import React, { useContext, useState, useEffect } from 'react';
import { AuthContext, DataContext } from '../context';
import {
  LayoutDashboard, HelpCircle, Code2, Award, ShieldCheck, LogOut,
  User, Terminal, Compass, FileCheck, ClipboardList, Trophy,
  PlusCircle, ChevronLeft, ChevronRight, MessageSquare,
} from 'lucide-react';

const navItemStyle = (isActive, isCollapsed) => ({
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: isCollapsed ? 'center' : 'flex-start',
  gap: isCollapsed ? '0' : '12px',
  padding: isCollapsed ? '12px 0' : '12px 16px',
  background: isActive ? 'rgba(0, 191, 255, 0.08)' : 'transparent',
  border: '1px solid',
  borderColor: isActive ? 'rgba(0, 191, 255, 0.25)' : 'transparent',
  borderRadius: '8px',
  color: isActive ? 'var(--primary-blue)' : 'var(--text-muted)',
  cursor: 'pointer',
  textAlign: isCollapsed ? 'center' : 'left',
  transition: 'all 0.2s ease',
  fontFamily: 'var(--font-cyber)',
  fontWeight: isActive ? '600' : '400',
  fontSize: '14px',
});

const Sidebar = ({ currentPage, setCurrentPage }) => {
  const { currentUser, isOnline } = useContext(AuthContext);
  const { logoutStudent, students } = useContext(DataContext);
  const [isCollapsed, setIsCollapsed] = useState(() => {
    return localStorage.getItem('sidebar_collapsed') === 'true';
  });

  useEffect(() => {
    const handleToggle = () => {
      setIsCollapsed(prev => {
        const next = !prev;
        localStorage.setItem('sidebar_collapsed', String(next));
        return next;
      });
    };
    window.addEventListener('toggle-sidebar', handleToggle);
    return () => window.removeEventListener('toggle-sidebar', handleToggle);
  }, []);

  if (!currentUser) return null;

  const toggleCollapse = () => {
    const newValue = !isCollapsed;
    setIsCollapsed(newValue);
    localStorage.setItem('sidebar_collapsed', String(newValue));
  };

  const handleNavClick = (itemId) => {
    const TEST_PAGES = ['quiz', 'coding', 'aptitude', 'coding-mcq', 'database-sql', 'computer-fundamentals'];
    if (TEST_PAGES.includes(currentPage) && itemId !== currentPage) {
      const confirmExit = window.confirm("Leaving this page will terminate your active test session and discard all progress. Are you sure you want to exit?");
      if (!confirmExit) return;
    }
    setCurrentPage(itemId);
  };

  const handleLogoutClick = () => {
    const TEST_PAGES = ['quiz', 'coding', 'aptitude', 'coding-mcq', 'database-sql', 'computer-fundamentals'];
    if (TEST_PAGES.includes(currentPage)) {
      const confirmExit = window.confirm("Leaving this page will terminate your active test session and discard all progress. Are you sure you want to exit?");
      if (!confirmExit) return;
    }
    logoutStudent();
    setCurrentPage('login');
  };

  const certActive = currentUser.weeklyCertIssued;

  const studentItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'quizhub', label: 'Quiz', icon: HelpCircle },
    { id: 'coding', label: 'Code Arena', icon: Code2, badge: currentUser.completedCoding ? 'Done' : 'Active' },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'evaluation', label: 'My Analytics', icon: Award },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    { id: 'certificate', label: 'Certificate', icon: FileCheck, disabled: !certActive, badge: certActive ? 'Ready' : 'Locked' },
  ];
  const staffItems = [
    { id: 'staff', label: 'Staff Portal', icon: ClipboardList },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
  ];
  const hodItems = [
    { id: 'hod-dashboard', label: 'HOD Dashboard', icon: LayoutDashboard },
  ];
  const adminItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'admin-add', label: 'Add Management', icon: PlusCircle },
    { id: 'admin-logs', label: 'System Logs', icon: Terminal },
  ];

  const getRoleBadgeColor = () => {
    switch (currentUser.role) {
      case 'admin': return 'rgba(129, 140, 248, 0.15)';
      case 'staff': return 'rgba(245, 158, 11, 0.15)';
      case 'hod': return 'rgba(16, 185, 129, 0.15)';
      default: return 'rgba(0, 191, 255, 0.1)';
    }
  };
  const getRoleTextColor = () => {
    switch (currentUser.role) {
      case 'admin': return '#818cf8';
      case 'staff': return '#f59e0b';
      case 'hod': return '#10b981';
      default: return 'var(--primary-blue)';
    }
  };

  const registeredCount = students.filter(s => s.registered).length;

  const menuItems =
    currentUser.role === 'student' ? studentItems :
    currentUser.role === 'staff' ? staffItems :
    currentUser.role === 'hod' ? hodItems :
    currentUser.role === 'admin' ? adminItems : [];

  return (
    <div className="glass-panel" style={{
      width: isCollapsed ? '80px' : '280px', height: '100vh', borderRadius: '0',
      borderTop: 'none', borderBottom: 'none', borderLeft: 'none',
      display: 'flex', flexDirection: 'column', padding: isCollapsed ? '24px 10px' : '24px 20px', flexShrink: 0,
      transition: 'all 0.3s ease', position: 'relative',
    }}>
      {/* Collapse/Expand toggle button */}
      <button onClick={toggleCollapse} style={{
        position: 'absolute', right: '-12px', top: '32px',
        width: '24px', height: '24px', borderRadius: '50%',
        background: '#090d16', border: '1px solid rgba(0, 191, 255, 0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff', cursor: 'pointer', zIndex: 100, boxShadow: '0 0 10px rgba(0, 191, 255, 0.2)'
      }} title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}>
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '15px', padding: isCollapsed ? '0' : '0 8px', justifyContent: isCollapsed ? 'center' : 'flex-start' }}>
        <div style={{
          width: '38px', height: '38px', borderRadius: '8px',
          background: 'linear-gradient(135deg, var(--primary-blue), var(--secondary-cyan))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 15px rgba(0, 191, 255, 0.4)',
          flexShrink: 0
        }}>
          <Terminal size={20} color="#000" strokeWidth={2.5} />
        </div>
        {!isCollapsed && (
          <div>
            <h1 style={{ fontSize: '20px', fontWeight: '800', letterSpacing: '0.5px', background: 'linear-gradient(90deg, #fff, var(--primary-blue))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              CODE<span style={{ color: 'var(--secondary-cyan)' }}>GATE</span>
            </h1>
            <div style={{ fontSize: '10px', color: 'var(--secondary-cyan)', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: '700', marginTop: '-3px' }}>
              Assessment OS
            </div>
          </div>
        )}
      </div>

      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px',
        color: isOnline ? '#10b981' : '#f59e0b', fontWeight: '700',
        padding: isCollapsed ? '0' : '0 8px', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '0.5px',
        justifyContent: isCollapsed ? 'center' : 'flex-start'
      }} title={isOnline ? `${currentUser.name} - Online` : `${currentUser.name} - Offline`}>
        <span style={{
          width: '8px', height: '8px', borderRadius: '50%',
          background: isOnline ? '#10b981' : '#f59e0b',
          boxShadow: isOnline ? '0 0 10px #10b981' : '0 0 10px #f59e0b',
          display: 'inline-block',
          flexShrink: 0
        }}></span>
        {!isCollapsed && (isOnline ? `${currentUser.name.split(' ')[0]} - Live` : `${currentUser.name.split(' ')[0]} - Local`)}
      </div>

      {!isCollapsed ? (
        <div style={{
          background: getRoleBadgeColor(), border: `1px solid ${getRoleTextColor()}40`,
          borderRadius: '6px', padding: '8px 12px', marginBottom: '25px',
          fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase',
          letterSpacing: '1px', color: getRoleTextColor(), textAlign: 'center',
        }}>
          {currentUser.role} PORTAL
        </div>
      ) : (
        <div style={{
          width: '8px', height: '8px', borderRadius: '50%', background: getRoleTextColor(), margin: '0 auto 20px auto'
        }} title={`${currentUser.role.toUpperCase()} PORTAL`} />
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexGrow: 1 }}>
        {!isCollapsed && <div className="cyber-label" style={{ paddingLeft: '8px', fontSize: '11px' }}>Portal Navigation</div>}
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              disabled={item.disabled}
              style={navItemStyle(isActive, isCollapsed)}
              title={item.label}
            >
              <Icon size={18} />
              {!isCollapsed && <span style={{ flex: 1 }}>{item.label}</span>}
              {!isCollapsed && item.badge && (
                <span style={{
                  fontSize: '10px', padding: '2px 8px', borderRadius: '100px',
                  background: item.badge === 'Done' ? 'rgba(16, 185, 129, 0.1)' : (item.badge === 'Ready' ? 'rgba(0, 191, 255, 0.1)' : 'rgba(245, 158, 11, 0.1)'),
                  border: '1px solid',
                  borderColor: item.badge === 'Done' ? 'rgba(16, 185, 129, 0.2)' : (item.badge === 'Ready' ? 'rgba(0, 191, 255, 0.2)' : 'rgba(245, 158, 11, 0.2)'),
                  color: item.badge === 'Done' ? '#10b981' : (item.badge === 'Ready' ? 'var(--primary-blue)' : '#f59e0b'),
                }}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div style={{
        marginTop: 'auto', borderTop: '1px solid var(--border-color)',
        paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '15px',
      }}>
        {currentUser.role !== 'student' && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: isCollapsed ? '0' : '15px', justifyContent: isCollapsed ? 'center' : 'flex-start' }}>
              <div style={{
                width: '42px', height: '42px', borderRadius: '50%',
                background: 'rgba(0, 191, 255, 0.1)', border: '1px solid rgba(0, 191, 255, 0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 10px rgba(0, 191, 255, 0.1)', overflow: 'hidden',
                flexShrink: 0
              }}>
                <User size={20} color="var(--primary-blue)" />
              </div>
              {!isCollapsed && (
                <div style={{ overflow: 'hidden' }}>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#fff', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                    {currentUser.name}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    {currentUser.email}
                  </div>
                </div>
              )}
            </div>

            {!isCollapsed && (
              <div style={{ background: 'rgba(15, 23, 42, 0.6)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '10px 12px', fontSize: '11px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Whitelisted Cohort:</span>
                  <span style={{ color: 'var(--primary-blue)', fontWeight: 'bold' }}>{registeredCount}/50 Active</span>
                </div>
              </div>
            )}
          </>
        )}

        <button
          onClick={handleLogoutClick}
          style={{
            width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: isCollapsed ? '0' : '8px',
            padding: '10px', background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.2)',
            borderRadius: '8px', color: '#ef4444', cursor: 'pointer', fontFamily: 'var(--font-cyber)',
            fontSize: '13px', fontWeight: '600', transition: 'all 0.2s ease',
          }}
          title="Terminate Session"
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.15)'; e.currentTarget.style.boxShadow = '0 0 10px rgba(239, 68, 68, 0.2)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.05)'; e.currentTarget.style.boxShadow = 'none'; }}
        >
          <LogOut size={14} />
          {!isCollapsed && "Terminate Session"}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
