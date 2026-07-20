import React, { memo } from 'react';
import { useDashboard } from './useDashboard';
import * as S from './DashboardStyle';
import DashboardStudent from './DashboardStudent';
import DashboardStaff from './DashboardStaff';
import DashboardHod from './DashboardHod';
import DashboardAdmin from './DashboardAdmin';

const ROLE_DASHBOARDS = {
  student: DashboardStudent,
  staff: DashboardStaff,
  hod: DashboardHod,
  admin: DashboardAdmin,
};

const Dashboard = ({ setCurrentPage }) => {
  const { currentUser, currentDay, setCurrentDay, activityLogs, resetAllData, metrics, getLevelColor } = useDashboard();

  if (!currentUser) return null;

  const RoleDashboard = ROLE_DASHBOARDS[currentUser.role] || DashboardStudent;

  return (
    <div>
      {currentUser.role !== 'student' && (
        <div className="page-header" style={S.pageHeader}>
          <div>
            <h1 className="page-title">Assessment <span>Dashboard</span></h1>
          </div>
          <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
            Session Authorized as: <b>{currentUser.name}</b>
          </div>
        </div>
      )}
      <RoleDashboard
        currentUser={currentUser}
        currentDay={currentDay}
        setCurrentDay={setCurrentDay}
        setCurrentPage={setCurrentPage}
        metrics={metrics}
        activityLogs={activityLogs}
        resetAllData={resetAllData}
        getLevelColor={getLevelColor}
      />
    </div>
  );
};

export default memo(Dashboard);
