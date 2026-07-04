import React, { Suspense, lazy, memo, useCallback } from 'react';
import { ClipboardList, LayoutDashboard, Users, Box, HelpCircle, FileText, ClipboardCheck, Upload } from 'lucide-react';
import useStaffPortal from './useStaffPortal';

const StaffDashboard = lazy(() => import('./StaffDashboard'));
const StaffDirectory = lazy(() => import('./StaffDirectory'));
const StaffModules = lazy(() => import('./StaffModules'));
const StaffQuestions = lazy(() => import('./StaffQuestions'));
const StaffReports = lazy(() => import('./StaffReports'));
const StaffEvaluations = lazy(() => import('./StaffEvaluations'));
const BulkUpload = lazy(() => import('../components/BulkUpload'));

const TABS = [
  { key: 'dashboard',  label: 'Dashboard',           icon: LayoutDashboard },
  { key: 'directory',  label: 'Student Directory',    icon: Users },
  { key: 'modules',    label: 'Modules',              icon: Box },
  { key: 'questions',  label: 'Questions',            icon: HelpCircle },
  { key: 'reports',    label: 'Reports',              icon: FileText },
  { key: 'evaluations', label: 'Evaluations',         icon: ClipboardCheck },
  { key: 'bulk',       label: 'Bulk Upload',          icon: Upload },
];

const TabFallback = () => (
  <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
    <div className="cyber-badge" style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Loading...</div>
  </div>
);

const StaffPortal = memo(({ mode }) => {
  const h = useStaffPortal({ mode });

  const renderTab = useCallback(() => {
    switch (h.activeTab) {
      case 'dashboard':
        return <StaffDashboard setActiveTab={h.setActiveTab} />;
      case 'directory':
        return <StaffDirectory
          departments={h.departments}
          filteredStudents={h.filteredStudents}
          selectedDept={h.selectedDept}
          setSelectedDept={h.setSelectedDept}
          handleToggleModule={h.handleToggleModule}
          currentUser={h.currentUser}
        />;
      case 'modules':
        return <StaffModules
          departments={h.departments}
          currentUser={h.currentUser}
          addModule={h.addModule}
        />;
      case 'questions':
        return <StaffQuestions
          assessments={h.assessments}
          filteredModules={h.filteredModules}
          isOnline={h.isOnline}
        />;
      case 'reports':
        return <StaffReports
          departments={h.departments}
          students={h.students}
          currentUser={h.currentUser}
          isOnline={h.isOnline}
        />;
      case 'evaluations':
        return <StaffEvaluations submissions={h.submissions} />;
      case 'bulk':
        return (
          <div className="glass-panel" style={{ padding: '24px' }}>
            <Suspense fallback={<TabFallback />}>
              <BulkUpload />
            </Suspense>
          </div>
        );
      default:
        return null;
    }
  }, [h.activeTab, h.departments, h.filteredStudents, h.selectedDept, h.setSelectedDept,
      h.handleToggleModule, h.currentUser, h.filteredModules, h.addModule,
      h.assessments, h.isOnline, h.students, h.submissions]);

  return (
    <div>
      <div className="page-header" style={{ marginBottom: '20px' }}>
        <div>
          <div className="cyber-badge" style={{ marginBottom: '8px' }}>
            <ClipboardList size={12} style={{ marginRight: '4px' }} /> ACADEMIC INSTRUCTOR PORTAL
          </div>
          <h1 className="page-title">
            Trainer <span>{TABS.find(t => t.key === h.activeTab)?.label || 'Dashboard'}</span>
          </h1>
        </div>
      </div>

      <div style={styles.tabBar}>
        {TABS.map(tab => {
          const Icon = tab.icon;
          const isActive = h.activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => h.setActiveTab(tab.key)}
              style={styles.tabButton(isActive)}
            >
              <Icon size={15} />
              <span>{tab.label}</span>
              {isActive && <div style={styles.tabActiveBar} />}
            </button>
          );
        })}
      </div>

      <Suspense fallback={<TabFallback />}>
        {renderTab()}
      </Suspense>
    </div>
  );
});

StaffPortal.displayName = 'StaffPortal';

const styles = {
  tabBar: {
    display: 'flex',
    gap: '4px',
    marginBottom: '24px',
    borderBottom: '1px solid var(--border-color)',
    paddingBottom: '0',
    flexWrap: 'wrap' ,
    background: 'rgba(15,23,42,0.3)',
    borderRadius: '12px 12px 0 0',
    padding: '8px 12px 0',
  },
  tabButton: (isActive) => ({
    display: 'inline-flex',
    alignItems: 'center',
    gap: '7px',
    padding: '10px 18px',
    fontSize: '13px',
    fontWeight: isActive ? '700' : '500',
    fontFamily: 'var(--font-cyber)',
    background: isActive ? 'rgba(0, 191, 255, 0.08)' : 'transparent',
    border: 'none',
    borderBottom: 'none',
    color: isActive ? '#fff' : 'var(--text-muted)',
    cursor: 'pointer',
    position: 'relative',
    borderRadius: '8px 8px 0 0',
    transition: 'all 0.2s ease',
    letterSpacing: '0.3px',
  }),
  tabActiveBar: {
    position: 'absolute',
    bottom: 0,
    left: '10%',
    right: '10%',
    height: '2px',
    background: 'linear-gradient(90deg, var(--primary-blue), var(--secondary-cyan))',
    borderRadius: '2px 2px 0 0',
    boxShadow: '0 0 8px var(--primary-blue)',
  },
};

export default StaffPortal;