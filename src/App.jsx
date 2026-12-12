import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { useApp } from './context/useApp';
import { LoginModal } from './components/LoginModal';
import { ToastContainer } from './components/Toast';
import { LandingLayout } from './pages/landing/LandingLayout';
import { HomePage } from './pages/landing/HomePage';
import { CoursesPage } from './pages/landing/CoursesPage';
import { CoinshopPage } from './pages/landing/CoinshopPage';
import { AboutPage } from './pages/landing/AboutPage';
import { ContactPage } from './pages/landing/ContactPage';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminCourses } from './pages/admin/AdminCourses';
import { AdminGroups } from './pages/admin/AdminGroups';
import { AdminStudents } from './pages/admin/AdminStudents';
import { AdminPayments } from './pages/admin/AdminPayments';
import { AdminPromoCodes } from './pages/admin/AdminPromoCodes';

function AppShell() {
  const { isAuthenticated, logout } = useApp();
  const [viewMode, setViewMode] = useState('landing'); // 'landing' | 'admin'
  const [landingPage, setLandingPage] = useState('home');
  const [adminTab, setAdminTab] = useState('dashboard');
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const navigateLanding = (page) => {
    setLandingPage(page);
    setViewMode('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAdmin = () => {
    if (isAuthenticated) {
      setViewMode('admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setLoginModalOpen(true);
    }
  };

  const handleLogout = () => {
    logout();
    setViewMode('landing');
  };

  const renderLandingPage = () => {
    switch (landingPage) {
      case 'courses':
        return <CoursesPage />;
      case 'coinshop':
        return <CoinshopPage onOpenLogin={() => setLoginModalOpen(true)} />;
      case 'about':
        return <AboutPage onNavigate={navigateLanding} />;
      case 'contact':
        return <ContactPage />;
      case 'home':
      default:
        return <HomePage onNavigate={navigateLanding} />;
    }
  };

  const renderAdminPage = () => {
    switch (adminTab) {
      case 'courses':
        return <AdminCourses />;
      case 'groups':
        return <AdminGroups />;
      case 'students':
        return <AdminStudents />;
      case 'payments':
        return <AdminPayments />;
      case 'promos':
        return <AdminPromoCodes />;
      case 'dashboard':
      default:
        return <AdminDashboard onSelectTab={setAdminTab} />;
    }
  };

  return (
    <>
      {viewMode === 'admin' && isAuthenticated ? (
        <AdminLayout
          activeTab={adminTab}
          onSelectTab={setAdminTab}
          onGoLanding={() => setViewMode('landing')}
          onLogout={handleLogout}
        >
          {renderAdminPage()}
        </AdminLayout>
      ) : (
        <LandingLayout
          activePage={landingPage}
          onNavigate={navigateLanding}
          onOpenLogin={() => setLoginModalOpen(true)}
          onOpenAdmin={openAdmin}
        >
          {renderLandingPage()}
        </LandingLayout>
      )}

      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSuccess={() => setViewMode('admin')}
      />
      <ToastContainer />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
