import React, { useState, useEffect, useCallback, useContext, memo } from 'react';
import {
  Menu, Search, Flame, Award, Bell, Clock,
  Check, Calendar, Lock, ArrowRight, ChevronRight,
  MessageSquare, User, Trophy, BookOpen, GraduationCap, CheckCheck
} from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { fetchNotifications, markAllNotificationsRead } from '../shared/services/notificationService';

const DashboardStudent = memo(({ currentUser, setCurrentPage }) => {
  const { isOnline } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('assignment');
  const [batchSchedule, setBatchSchedule] = useState("MWF Evening 9:00 PM (IST)");
  const [batchName, setBatchName] = useState("Academy Jul26 Beginner");
  const [mentorName, setMentorName] = useState("Jitender Gangwar");
  const [notifications, setNotifications] = useState([]);
  const [bellOpen, setBellOpen] = useState(false);
  const [bellLoading, setBellLoading] = useState(false);

  const userId = currentUser.userId || currentUser.id;

  const loadNotifications = useCallback(async () => {
    if (!userId) return;
    setBellLoading(true);
    try {
      const res = await fetchNotifications(userId, 50);
      if (res?.success) {
        const list = Array.isArray(res.notifications) ? res.notifications : [];
        setNotifications(list);
      }
    } catch { /* silent */ }
    setBellLoading(false);
  }, [userId]);

  useEffect(() => {
    if (isOnline) loadNotifications();
    else setNotifications([]);
  }, [isOnline, loadNotifications]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleBellClick = () => {
    setBellOpen(prev => !prev);
    if (!bellOpen && notifications.length === 0) loadNotifications();
  };

  const handleMarkAllRead = async () => {
    if (!userId) return;
    try {
      await markAllNotificationsRead(userId);
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    } catch { /* silent */ }
  };

  const handleToggleSidebar = () => {
    window.dispatchEvent(new Event('toggle-sidebar'));
  };

  const handleChangeBatch = () => {
    const nextOptions = [
      "MWF Evening 9:00 PM (IST)",
      "TTS Evening 7:00 PM (IST)",
      "MWF Morning 8:00 AM (IST)",
      "TTS Morning 10:00 AM (IST)"
    ];
    const currentIdx = nextOptions.indexOf(batchSchedule);
    const nextIdx = (currentIdx + 1) % nextOptions.length;
    setBatchSchedule(nextOptions[nextIdx]);
    alert(`Batch schedule timings updated to: ${nextOptions[nextIdx]}`);
  };

  const handleSayHello = () => {
    setCurrentPage('messages');
  };

  const handleScheduleSession = () => {
    const confirm = window.confirm(`Would you like to schedule a 1:1 mentor session with ${mentorName} for tomorrow?`);
    if (confirm) {
      alert(`Mentor session successfully scheduled with ${mentorName}!`);
    }
  };

  const handleAskSupport = () => {
    const issue = window.prompt("Ask Support - Please type your question or issue:", "");
    if (issue) {
      alert("Support ticket raised successfully. We will get back to you shortly.");
    }
  };

  const handleViewBatchmates = () => {
    alert(`Your Batch-mates in ${batchName}:\n\n1. Vikram Das\n2. Priya Nair\n3. Rohan Gupta\n4. Sneha Patel\n5. Arjun Reddy\n6. Kavya Singh`);
  };

  const handleEventClick = (event) => {
    if (event.title.includes("Quiz") || event.title.includes("Meet")) {
      setCurrentPage('quizhub');
    } else {
      setCurrentPage('coding');
    }
  };

  // Static/Mock data representing the design in the uploaded image
  const batchInfo = {
    name: batchName,
    schedule: batchSchedule,
    timeLeft: "12d : 10h : 43m"
  };

  const mentorInfo = {
    name: mentorName,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    sessionExpiry: "11d : 5h : 13m"
  };

  const events = [
    { date: "16 JUL", title: "Meet & Greet", completed: true },
    { date: "17 JUL", title: "Beginner: Programming Foundations & AI Awareness", completed: true },
    { date: "19 JUL", title: "The Journey Beyond Database Queries", completed: false },
    { date: "20 JUL", title: "Beginner: Operators & Expressions", completed: false },
    { date: "22 JUL", title: "Beginner: Data Types 1", completed: false }
  ];

  const assignments = [
    { title: "Day 2: Print A B C D E", points: 10, difficulty: "Very easy" },
    { title: "Day 2: Hello World !", points: 11, difficulty: "Very easy" },
    { title: "Day 2: Simple Arithmetic", points: 12, difficulty: "Very easy" }
  ];

  return (
    <div style={styles.container}>
      {/* ── CUSTOM SCALER NAVBAR ────────────────────────────────────────── */}
      <div style={styles.navbar}>
        <div style={styles.navLeft}>
          <button style={styles.menuBtn} onClick={handleToggleSidebar}>
            <Menu size={20} color="#64748b" />
          </button>
          <div style={styles.batchPill}>
            <span style={styles.dotActive} />
            <span style={styles.courseActiveText}>Course Active</span>
          </div>
          <button style={styles.manageBatchLink} onClick={handleChangeBatch}>
            Manage Batch/Timings &gt;
          </button>
        </div>

        <div style={styles.navMiddle}>
          <div style={styles.searchContainer}>
            <Search size={16} color="#94a3b8" />
          </div>
          <div style={styles.degreePill}>
            <GraduationCap size={14} color="#a855f7" style={{ marginRight: '6px' }} />
            <span>MS Degree from Europe</span>
          </div>
        </div>

        <div style={styles.navRight}>
          <div style={styles.statItem} title="Flame Streak">
            <Flame size={18} color="#f97316" />
            <span style={styles.statText}>0</span>
            <span style={styles.statSubText}>1 hours left</span>
          </div>
          <div style={styles.statItem} title="Points Earned">
            <div style={styles.coinIcon}>🪙</div>
            <span style={styles.statText}>{currentUser.points || 68}</span>
          </div>
          <div style={styles.statItem} title="Trophy Rank">
            <Trophy size={18} color="#ef4444" />
          </div>
          <div style={styles.notificationBell} onClick={handleBellClick} title="Notifications">
            <Bell size={18} color="#64748b" />
            {unreadCount > 0 && <span style={styles.bellBadge}>{unreadCount > 99 ? '99+' : unreadCount}</span>}
            {bellOpen && (
              <div style={styles.bellDropdown}>
                <div style={styles.bellHeader}>
                  <span style={{ fontWeight: 'bold', fontSize: '12px' }}>Notifications</span>
                  {unreadCount > 0 && (
                    <button style={styles.markAllBtn} onClick={handleMarkAllRead}>
                      <CheckCheck size={12} style={{ marginRight: '4px' }} /> Mark all read
                    </button>
                  )}
                </div>
                <div style={styles.bellList}>
                  {bellLoading && <div style={styles.bellEmpty}>Loading...</div>}
                  {!bellLoading && notifications.length === 0 && (
                    <div style={styles.bellEmpty}>No notifications yet.</div>
                  )}
                  {!bellLoading && notifications.map(n => (
                    <div key={n.id} style={{ ...styles.bellItem, ...(n.isRead ? styles.bellItemRead : {}) }}>
                      <div style={styles.bellDot(n.isRead)} />
                      <div style={{ minWidth: 0 }}>
                        <div style={styles.bellTitle}>{n.title}</div>
                        {n.message && <div style={styles.bellMsg}>{n.message}</div>}
                        <div style={styles.bellTime}>
                          {new Date(n.createdAt).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <button style={styles.askSupportBtn} onClick={handleAskSupport}>
            <MessageSquare size={14} style={{ marginRight: '6px' }} /> Ask Support
          </button>
          <div style={styles.profileDropdown}>
            <div style={styles.profileAvatar}>
              <User size={14} color="#64748b" />
            </div>
            <span style={styles.profileName}>{currentUser.name || "Student"}</span>
          </div>
        </div>
      </div>

      {/* ── TOP BATCH & MENTOR CARDS ROW ────────────────────────────────── */}
      <div style={styles.topCardsGrid}>
        {/* Find your Batch */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <div style={styles.checkIconWrapper}>
              <Check size={12} color="#10b981" />
            </div>
            <h4 style={styles.cardTitle}>Find your Batch</h4>
          </div>
          <div style={styles.cardContent}>
            <div style={styles.batchInfoContainer}>
              <p style={styles.infoLabel}>Your batch has been allocated</p>
              <div style={styles.infoRow}>
                <span style={styles.infoSubLabel}>Confirmed Batch Type</span>
                <span style={styles.infoValue}>{batchInfo.name}</span>
              </div>
              <div style={styles.infoRow}>
                <span style={styles.infoSubLabel}>Confirmed Batch Timings</span>
                <span style={styles.infoValue}>{batchInfo.schedule}</span>
              </div>
            </div>
            <div style={styles.expiryTextContainer}>
              <span style={styles.timeLabel}>Time left to change batch: </span>
              <span style={styles.timeValue}>{batchInfo.timeLeft}</span>
            </div>
            <button style={styles.btnOutlineBlue} onClick={handleChangeBatch}>Change My Batch</button>
          </div>
        </div>

        {/* Mentor Selected */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <div style={styles.checkIconWrapper}>
              <Check size={12} color="#10b981" />
            </div>
            <h4 style={styles.cardTitle}>Mentor Selected</h4>
          </div>
          <div style={styles.cardContent}>
            <div style={styles.mentorRow}>
              <img src={mentorInfo.avatar} alt="Mentor" style={styles.mentorAvatar} />
              <div>
                <h5 style={styles.mentorName}>{mentorInfo.name}</h5>
                <button style={styles.viewProfileLink} onClick={() => alert(`Mentor: ${mentorName}\nRole: Senior Upskilling Guide`)}>View Mentor Profile</button>
              </div>
            </div>
            <p style={styles.mentorDesc}>
              You can book your free 1:1 mentor session with Mentor after 16 Jul, please ignore if you have already Scheduled/connected.
            </p>
            <button style={styles.btnSolidBlue} onClick={handleSayHello}>Say "Hello" to your mentor</button>
          </div>
        </div>

        {/* Schedule Mentor Session */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h4 style={styles.cardTitle}>Schedule and Join Mentor Session</h4>
          </div>
          <div style={styles.cardContent}>
            <p style={styles.mentorDescBold}>Take this Free Session to know-</p>
            <ul style={styles.mentorList}>
              <li>✨ How to get best out of the Program!</li>
              <li>📈 How to approach upskilling journey</li>
              <li>🤝 How we can help you achieve your dreams</li>
            </ul>
            <div style={styles.expiryTextContainer}>
              <Clock size={12} color="#f59e0b" style={{ marginRight: '6px' }} />
              <span style={styles.timeLabel}>Expires in: </span>
              <span style={styles.timeValue}>{mentorInfo.sessionExpiry}</span>
            </div>
            <button style={styles.btnSolidBlue} onClick={handleScheduleSession}>Schedule Mentor Session</button>
          </div>
        </div>
      </div>

      {/* ── MAIN WORKSPACE SECTION (Calendar, Assessment, Performance) ── */}
      <div style={styles.workspaceGrid}>

        {/* Left Column: Calendar & Assessment Details */}
        <div style={styles.leftWorkspace}>
          {/* Upcoming Events Calendar */}
          <div style={styles.glassPanel}>
            <h4 style={styles.panelTitle}>Upcoming Events</h4>
            <div style={styles.calendarList}>
              {events.map((e, idx) => (
                <div key={idx} style={styles.calendarRow} onClick={() => handleEventClick(e)} role="button" style={{ ...styles.calendarRow, cursor: 'pointer' }}>
                  <div style={styles.dateBadge(e.completed)}>{e.date}</div>
                  <span style={styles.eventTitle(e.completed)}>{e.title}</span>
                  <div style={{ marginLeft: 'auto' }}>
                    {e.completed ? (
                      <div style={styles.eventCompletedIcon}>✓</div>
                    ) : (
                      <Lock size={14} color="#64748b" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Daily Assessment Tabbed Box */}
          <div style={styles.glassPanel}>
            {/* Tabs */}
            <div style={styles.tabHeader}>
              <button
                style={styles.tabButton(activeTab === 'lecture')}
                onClick={() => setActiveTab('lecture')}
              >
                Lecture
              </button>
              <button
                style={styles.tabButton(activeTab === 'assignment')}
                onClick={() => setActiveTab('assignment')}
              >
                Assignment
              </button>
              <button
                style={styles.timeManagementText}
                onClick={() => setCurrentPage('computer-fundamentals')}
              >
                ▶ Time Management Strategies
              </button>
            </div>

            {/* Tab content */}
            <div style={styles.tabContentPanel}>
              <h3 style={styles.assignmentTitle}>
                Assignment - Beginner: Programming Foundations & AI Awareness
              </h3>
              <p style={styles.assignmentSub}>
                Problems bow down to the coder who dares to solve them!
              </p>

              <div style={styles.assignmentGrid}>
                {/* Score card */}
                <div style={styles.scoreCard}>
                  <div style={styles.scoreBig}>0/5</div>
                  <div style={styles.scoreLabel}>questions completed</div>
                </div>

                {/* Assignment Slider */}
                <div style={styles.assignmentSlider}>
                  {assignments.map((ass, i) => (
                    <div key={i} style={styles.assignmentItemCard} onClick={() => setCurrentPage('coding')}>
                      <div style={styles.itemHeader}>
                        <span style={styles.itemTitle}>{ass.title}</span>
                      </div>
                      <div style={styles.itemFooter}>
                        <span style={styles.itemBadge}>{ass.difficulty}</span>
                        <span style={styles.itemPoints}>⭐️ {ass.points} / 100</span>
                        <ChevronRight size={14} color="#3b82f6" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={styles.viewAllWrapper}>
                <button style={styles.viewAllLink} onClick={() => setCurrentPage('coding-mcq')}>
                  View All Problems
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Performance & Batch-mates */}
        <div style={styles.rightWorkspace}>
          {/* Meet your batchmates */}
          <div style={styles.glassPanel}>
            <h4 style={styles.panelTitle}>Meet Your batch-mates</h4>
            <p style={styles.panelSubText}>Checkout learners who are just like you</p>
            <div style={styles.avatarListRow}>
              {["👦", "👩", "👨", "👧"].map((emoji, index) => (
                <div key={index} style={styles.batchmateAvatar} title="Batchmate">
                  {emoji}
                </div>
              ))}
              <span style={styles.viewDetailsLink} onClick={handleViewBatchmates}>View Details</span>
            </div>
          </div>

          {/* Feedback banner */}
          <div style={styles.feedbackBanner}>
            <span>Got any Feedback regarding your SCALER experience?</span>
            <button style={styles.feedbackLink} onClick={() => setCurrentPage('computer-fundamentals')}>Click here &gt;</button>
          </div>

          {/* Performance Box */}
          <div style={styles.glassPanel}>
            <h4 style={styles.panelTitle}>📈 Performance</h4>
            <p style={styles.panelSubText}>Updated every 30 mins. Refresh page to see latest metrics.</p>

            <div style={styles.metricsContainer}>
              <div style={styles.metricRow}>
                <span>Rank</span>
                <span style={styles.metricValue}>🏆 6</span>
              </div>
              <div style={styles.metricRow}>
                <span>Skill Certificates</span>
                <span style={styles.metricValue}>🎓 0</span>
              </div>
              <div style={styles.attendanceBlock}>
                <div style={styles.attendanceLabel}>Attendance</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginTop: '10px' }}>
                  {/* Attendance Circle Mock */}
                  <div style={styles.circleProgress}>
                    <span style={styles.circlePercentage}>100%</span>
                  </div>
                  <div style={styles.streakBlock}>
                    <Flame size={16} color="#f97316" />
                    <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#fff' }}>1 Day Streak</span>
                  </div>
                </div>
              </div>
              <div style={styles.metricRow}>
                <span>Problem Solving</span>
                <span style={styles.metricValue}>0</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
});

DashboardStudent.displayName = 'DashboardStudent';

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    padding: '0px',
    color: '#fff',
    animation: 'fadeIn 0.25s ease'
  },
  navbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 20px',
    background: 'rgba(15, 23, 42, 0.4)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '16px',
    flexWrap: 'wrap',
    gap: '12px'
  },
  navLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  menuBtn: {
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: '4px'
  },
  batchPill: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '4px 10px',
    background: 'rgba(16, 185, 129, 0.08)',
    border: '1px solid rgba(16, 185, 129, 0.3)',
    borderRadius: '20px'
  },
  dotActive: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: '#10b981',
    boxShadow: '0 0 8px #10b981'
  },
  courseActiveText: {
    fontSize: '11px',
    fontWeight: 'bold',
    color: '#10b981',
    textTransform: 'uppercase'
  },
  manageBatchLink: {
    background: 'transparent',
    border: 'none',
    color: '#3b82f6',
    fontSize: '12px',
    fontWeight: 'bold',
    cursor: 'pointer'
  },
  navMiddle: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexGrow: 1,
    maxWidth: '400px'
  },
  searchContainer: {
    display: 'flex',
    alignItems: 'center',
    padding: '6px 12px',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '20px'
  },
  degreePill: {
    display: 'flex',
    alignItems: 'center',
    padding: '4px 10px',
    background: 'rgba(168, 85, 247, 0.08)',
    border: '1px solid rgba(168, 85, 247, 0.3)',
    borderRadius: '20px',
    fontSize: '11px',
    color: '#c084fc',
    fontWeight: 'bold'
  },
  navRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  },
  statItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
    fontWeight: 'bold'
  },
  statText: {
    color: '#fff'
  },
  statSubText: {
    fontSize: '9px',
    color: '#ef4444',
    marginLeft: '2px'
  },
  coinIcon: {
    fontSize: '16px'
  },
  notificationBell: {
    position: 'relative',
    cursor: 'pointer'
  },
  bellBadge: {
    position: 'absolute',
    top: '-4px',
    right: '-4px',
    background: '#ef4444',
    color: '#fff',
    fontSize: '9px',
    fontWeight: 'bold',
    borderRadius: '50%',
    width: '12px',
    height: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  bellDropdown: {
    position: 'absolute',
    top: '28px',
    right: '0',
    width: '320px',
    maxWidth: '80vw',
    background: '#0b1220',
    border: '1px solid rgba(148,163,184,0.25)',
    borderRadius: '10px',
    boxShadow: '0 12px 32px rgba(0,0,0,0.5)',
    zIndex: 100,
    overflow: 'hidden'
  },
  bellHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 12px',
    borderBottom: '1px solid rgba(148,163,184,0.15)',
    color: '#fff'
  },
  markAllBtn: {
    display: 'flex',
    alignItems: 'center',
    background: 'none',
    border: 'none',
    color: '#38bdf8',
    fontSize: '11px',
    cursor: 'pointer',
    padding: '2px 0'
  },
  bellList: {
    maxHeight: '300px',
    overflowY: 'auto'
  },
  bellItem: {
    display: 'flex',
    gap: '8px',
    padding: '10px 12px',
    borderBottom: '1px solid rgba(148,163,184,0.08)',
    alignItems: 'flex-start',
    background: 'rgba(56,189,248,0.05)'
  },
  bellItemRead: {
    background: 'transparent',
    opacity: '0.75'
  },
  bellDot(isRead) {
    return {
      width: '7px',
      height: '7px',
      borderRadius: '50%',
      flexShrink: 0,
      marginTop: '5px',
      background: isRead ? 'transparent' : '#38bdf8',
      border: isRead ? '1px solid #475569' : 'none'
    };
  },
  bellTitle: {
    color: '#fff',
    fontSize: '12px',
    fontWeight: '600',
    lineHeight: '1.3'
  },
  bellMsg: {
    color: '#94a3b8',
    fontSize: '11px',
    marginTop: '2px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    WebkitLineClamp: '2',
    WebkitBoxOrient: 'vertical'
  },
  bellTime: {
    color: '#64748b',
    fontSize: '10px',
    marginTop: '4px'
  },
  bellEmpty: {
    padding: '20px',
    textAlign: 'center',
    color: '#64748b',
    fontSize: '12px'
  },
  askSupportBtn: {
    display: 'flex',
    alignItems: 'center',
    padding: '6px 14px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '20px',
    color: '#fff',
    fontSize: '12px',
    fontWeight: 'bold',
    cursor: 'pointer'
  },
  profileDropdown: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer'
  },
  profileAvatar: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.05)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid rgba(255,255,255,0.1)'
  },
  profileName: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#94a3b8'
  },
  topCardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '16px'
  },
  card: {
    background: 'rgba(15, 23, 42, 0.3)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '16px',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px'
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  checkIconWrapper: {
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    background: 'rgba(16, 185, 129, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  cardTitle: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#fff',
    margin: 0
  },
  cardContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    height: '100%'
  },
  batchInfoContainer: {
    padding: '10px 12px',
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid rgba(255,255,255,0.05)',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  infoLabel: {
    fontSize: '12px',
    fontWeight: 'bold',
    color: '#fff',
    margin: 0
  },
  infoRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    marginTop: '4px'
  },
  infoSubLabel: {
    fontSize: '10px',
    color: '#64748b'
  },
  infoValue: {
    fontSize: '11px',
    fontWeight: 'bold',
    color: '#fff'
  },
  expiryTextContainer: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '11px'
  },
  timeLabel: {
    color: '#64748b'
  },
  timeValue: {
    color: '#ef4444',
    fontWeight: 'bold',
    marginLeft: '4px'
  },
  btnOutlineBlue: {
    background: 'transparent',
    border: '1px solid #3b82f6',
    borderRadius: '8px',
    color: '#3b82f6',
    padding: '8px',
    fontSize: '12px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: 'auto',
    textAlign: 'center'
  },
  mentorRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  mentorAvatar: {
    width: '40px',
    height: '40px',
    borderRadius: '8px',
    objectFit: 'cover'
  },
  mentorName: {
    fontSize: '13px',
    fontWeight: 'bold',
    color: '#fff',
    margin: 0
  },
  viewProfileLink: {
    background: 'transparent',
    border: 'none',
    color: '#3b82f6',
    fontSize: '10px',
    padding: 0,
    cursor: 'pointer',
    textAlign: 'left'
  },
  mentorDesc: {
    fontSize: '11px',
    color: '#94a3b8',
    lineHeight: '1.5',
    margin: 0
  },
  btnSolidBlue: {
    background: '#1d4ed8',
    border: 'none',
    borderRadius: '8px',
    color: '#fff',
    padding: '8px',
    fontSize: '12px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: 'auto',
    textAlign: 'center'
  },
  mentorDescBold: {
    fontSize: '12px',
    fontWeight: 'bold',
    margin: 0
  },
  mentorList: {
    fontSize: '11px',
    color: '#94a3b8',
    paddingLeft: '16px',
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  workspaceGrid: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '20px',
    alignItems: 'flex-start',
    '@media (max-width: 900px)': {
      gridTemplateColumns: '1fr'
    }
  },
  leftWorkspace: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  rightWorkspace: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  glassPanel: {
    background: 'rgba(15, 23, 42, 0.3)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '16px',
    padding: '20px'
  },
  panelTitle: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#fff',
    margin: '0 0 12px 0'
  },
  calendarList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  calendarRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '8px 10px',
    borderRadius: '8px',
    background: 'rgba(255,255,255,0.01)',
    border: '1px solid rgba(255,255,255,0.03)'
  },
  dateBadge: (completed) => ({
    padding: '4px 8px',
    fontSize: '10px',
    fontWeight: 'bold',
    color: completed ? '#10b981' : '#64748b',
    background: completed ? 'rgba(16, 185, 129, 0.08)' : 'rgba(255,255,255,0.02)',
    border: `1px solid ${completed ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.05)'}`,
    borderRadius: '6px'
  }),
  eventTitle: (completed) => ({
    fontSize: '12px',
    color: completed ? '#e2e8f0' : '#64748b',
    fontWeight: completed ? '600' : 'normal'
  }),
  eventCompletedIcon: {
    color: '#10b981',
    fontWeight: 'bold',
    fontSize: '12px'
  },
  tabHeader: {
    display: 'flex',
    borderBottom: '1px solid rgba(255,255,255,0.08)',
    paddingBottom: '8px',
    gap: '16px',
    alignItems: 'center',
    flexWrap: 'wrap'
  },
  tabButton: (active) => ({
    background: 'transparent',
    border: 'none',
    borderBottom: active ? '2px solid #3b82f6' : 'none',
    color: active ? '#fff' : '#64748b',
    padding: '6px 12px',
    fontSize: '13px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.2s'
  }),
  timeManagementText: {
    background: 'transparent',
    border: 'none',
    color: '#3b82f6',
    fontSize: '11px',
    fontWeight: 'bold',
    marginLeft: 'auto',
    cursor: 'pointer'
  },
  tabContentPanel: {
    marginTop: '16px'
  },
  assignmentTitle: {
    fontSize: '14px',
    fontWeight: 'bold',
    margin: '0 0 4px 0',
    color: '#f8fafc'
  },
  assignmentSub: {
    fontSize: '11px',
    color: '#64748b',
    margin: '0 0 16px 0'
  },
  assignmentGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 3fr',
    gap: '16px',
    '@media (max-width: 600px)': {
      gridTemplateColumns: '1fr'
    }
  },
  scoreCard: {
    background: 'rgba(59, 130, 246, 0.05)',
    border: '1px solid rgba(59, 130, 246, 0.2)',
    borderRadius: '12px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px',
    textAlign: 'center'
  },
  scoreBig: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#3b82f6'
  },
  scoreLabel: {
    fontSize: '10px',
    color: '#64748b',
    marginTop: '4px'
  },
  assignmentSlider: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    overflowY: 'auto',
    maxHeight: '180px'
  },
  assignmentItemCard: {
    background: 'rgba(255,255,255,0.01)',
    border: '1px solid rgba(255,255,255,0.04)',
    borderRadius: '8px',
    padding: '10px 14px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    ':hover': {
      background: 'rgba(255,255,255,0.03)'
    }
  },
  itemHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  itemTitle: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#e2e8f0'
  },
  itemFooter: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '10px',
    color: '#64748b'
  },
  itemBadge: {
    padding: '2px 6px',
    borderRadius: '4px',
    background: 'rgba(16, 185, 129, 0.08)',
    border: '1px solid rgba(16, 185, 129, 0.2)',
    color: '#10b981',
    fontWeight: 'bold'
  },
  itemPoints: {
    fontWeight: '600',
    color: '#3b82f6'
  },
  viewAllWrapper: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginTop: '12px'
  },
  viewAllLink: {
    background: 'transparent',
    border: 'none',
    color: '#3b82f6',
    fontSize: '12px',
    fontWeight: 'bold',
    cursor: 'pointer'
  },
  panelSubText: {
    fontSize: '11px',
    color: '#64748b',
    margin: '-8px 0 12px 0'
  },
  avatarListRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  batchmateAvatar: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.05)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    border: '1px solid rgba(255,255,255,0.1)'
  },
  viewDetailsLink: {
    fontSize: '11px',
    color: '#3b82f6',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginLeft: 'auto'
  },
  feedbackBanner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 16px',
    background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(16, 185, 129, 0.05))',
    border: '1px solid rgba(59, 130, 246, 0.2)',
    borderRadius: '12px',
    fontSize: '11px',
    color: '#94a3b8'
  },
  feedbackLink: {
    background: 'transparent',
    border: 'none',
    color: '#3b82f6',
    fontWeight: 'bold',
    cursor: 'pointer'
  },
  metricsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  metricRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '8px 0',
    borderBottom: '1px solid rgba(255,255,255,0.03)',
    fontSize: '12px',
    color: '#94a3b8'
  },
  metricValue: {
    color: '#fff',
    fontWeight: 'bold'
  },
  attendanceBlock: {
    padding: '8px 0',
    borderBottom: '1px solid rgba(255,255,255,0.03)'
  },
  attendanceLabel: {
    fontSize: '12px',
    color: '#94a3b8'
  },
  circleProgress: {
    width: '45px',
    height: '45px',
    borderRadius: '50%',
    border: '3px solid #10b981',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  circlePercentage: {
    fontSize: '11px',
    fontWeight: 'bold',
    color: '#fff'
  },
  streakBlock: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px'
  }
};

export default DashboardStudent;
