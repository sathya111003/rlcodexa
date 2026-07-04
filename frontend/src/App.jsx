import React, { useState, useContext, useEffect, Suspense, lazy } from 'react';
import { AuthContext, AppProvider } from './context';
import { GlobalLoader } from './shared/components';
import ErrorBoundary from './components/ErrorBoundary';
import CyberGrid from './components/CyberGrid';
import Sidebar from './components/Sidebar';
import Register from './pages/Register';
import Login from './pages/Login';
import { NotificationProvider } from './context/NotificationContext';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Quiz = lazy(() => import('./pages/Quiz'));
const Coding = lazy(() => import('./pages/Coding'));
const Evaluation = lazy(() => import('./pages/Evaluation'));
const Certificate = lazy(() => import('./pages/Certificate'));
const Leaderboard = lazy(() => import('./pages/Leaderboard'));
const StaffPortal = lazy(() => import('./pages/StaffPortal'));
const HodPortal = lazy(() => import('./pages/HodPortal'));
const AdminPortal = lazy(() => import('./pages/AdminPortal'));
const AdminAddManage = lazy(() => import('./pages/AdminAddManage'));
const QuizHub = lazy(() => import('./pages/QuizHub'));
const Aptitude = lazy(() => import('./pages/Aptitude'));
const CodingMCQ = lazy(() => import('./pages/CodingMCQ'));
const DatabaseSQL = lazy(() => import('./pages/DatabaseSQL'));
const ComputerFundamentals = lazy(() => import('./pages/ComputerFundamentals'));

const MainAppContent = () => {
  const { currentUser, globalLoading } = useContext(AuthContext);
  const [currentPage, setCurrentPage] = useState('login');

  // Handle routing redirects on authentication state change
  useEffect(() => {
    if (currentUser) {
      if (currentPage === 'login' || currentPage === 'register') {
        setCurrentPage('dashboard');
      }
    } else {
      if (currentPage !== 'login' && currentPage !== 'register') {
        setCurrentPage('login');
      }
    }
  }, [currentUser]);

  const renderContent = () => {
    switch (currentPage) {
      case 'register':
        return <Register setCurrentPage={setCurrentPage} />;
      case 'login':
        return <Login setCurrentPage={setCurrentPage} />;
      
      // Student Pages
      case 'dashboard':
        return <Dashboard setCurrentPage={setCurrentPage} />;
      case 'quizhub':
        return <QuizHub setCurrentPage={setCurrentPage} />;
      case 'aptitude':
        return <Aptitude setCurrentPage={setCurrentPage} />;
      case 'coding-mcq':
        return <CodingMCQ setCurrentPage={setCurrentPage} />;
      case 'database-sql':
        return <DatabaseSQL setCurrentPage={setCurrentPage} />;
      case 'computer-fundamentals':
        return <ComputerFundamentals setCurrentPage={setCurrentPage} />;
      case 'quiz':
        return <Quiz setCurrentPage={setCurrentPage} />;
      case 'coding':
        return <Coding setCurrentPage={setCurrentPage} />;
      case 'evaluation':
        return <Evaluation />;
      case 'leaderboard':
        return <Leaderboard setCurrentPage={setCurrentPage} />;
      case 'certificate':
        return <Certificate />;
      
      // Staff Pages
      case 'staff-directory':
        return <StaffPortal mode="directory" />;
      case 'staff-keys':
        return <StaffPortal mode="keys" />;
      
      // HOD Pages
      case 'hod-analytics':
        return <HodPortal mode="analytics" />;
      case 'hod-infractions':
        return <HodPortal mode="infractions" />;
      
      // Admin Pages
      case 'admin-add':
        return <AdminAddManage />;
      case 'admin-logs':
        return <AdminPortal mode="admin-logs" />;
      
      default:
        return <Dashboard setCurrentPage={setCurrentPage} />;
    }
  };

  const renderWithSuspense = (content) => (
    <Suspense fallback={<GlobalLoader visible={true} />}>
      {content}
    </Suspense>
  );

  // Auth pages (no sidebar)
  if (!currentUser) {
    return (
      <div style={{ minHeight: '100vh', position: 'relative' }}>
        <GlobalLoader visible={globalLoading} />
        <CyberGrid />
        {renderWithSuspense(renderContent())}
      </div>
    );
  }

  // Logged in layouts (sidebar + content workspace)
  return (
    <div className="app-layout" style={{ position: 'relative' }}>
      <GlobalLoader visible={globalLoading} />
      <CyberGrid />
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="main-content">
        {renderWithSuspense(renderContent())}
      </main>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <ErrorBoundary>
        <NotificationProvider>
          <MainAppContent />
        </NotificationProvider>
      </ErrorBoundary>
    </AppProvider>
  );
}

export default App;
