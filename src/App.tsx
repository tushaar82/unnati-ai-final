import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { Login } from '@/pages/Login';
import { LandingPage } from '@/pages/LandingPage';
import { Dashboard } from '@/pages/Dashboard';
import { Students } from '@/pages/Students';
import { Apaar } from '@/pages/Apaar';
import { Credits } from '@/pages/Credits';
import { Compliance } from '@/pages/Compliance';
import { UsersPage } from '@/pages/Users';
import { SettingsPage } from '@/pages/Settings';
import { Analytics } from '@/pages/Analytics';
import { GovernmentReports } from '@/pages/GovernmentReports';
import { AuditReports } from '@/pages/AuditReports';
import { GSTCompliance } from '@/pages/GSTCompliance';
import { CustomReports } from '@/pages/CustomReports';
import { DataVisualization } from '@/pages/DataVisualization';
import { Library } from '@/pages/Library';
import { ExamManagement } from '@/pages/ExamManagement';
import { Timetable } from '@/pages/Timetable';
import { HR } from '@/pages/HR';
import AnnualReportGenerator from '@/pages/AnnualReportGenerator';
import ComplianceCalendar from '@/pages/ComplianceCalendar';
import { InspectionDocumentPack } from '@/pages/InspectionDocumentPack';
import ComplianceScore from '@/pages/ComplianceScore';
import { cn } from '@/lib/utils';

// Protected Route wrapper
const ProtectedRoute: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-10 h-10 border-3 border-blue-500/30 border-t-blue-500 rounded-full"
        />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

// Main Layout with Sidebar
const MainLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-50 lg:hidden transition-transform duration-300',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="lg:ml-[280px] min-h-screen flex flex-col">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

// App Routes
const AppRoutes: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <LandingPage />} />
      <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/students/new" element={<Students />} />
          <Route path="/apaar" element={<Apaar />} />
          <Route path="/credits" element={<Credits />} />
          <Route path="/compliance" element={<Compliance />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/government-reports" element={<GovernmentReports />} />
          <Route path="/audit-reports" element={<AuditReports />} />
          <Route path="/gst-compliance" element={<GSTCompliance />} />
          <Route path="/custom-reports" element={<CustomReports />} />
          <Route path="/data-visualization" element={<DataVisualization />} />
          <Route path="/library" element={<Library />} />
          <Route path="/exams" element={<ExamManagement />} />
          <Route path="/timetable" element={<Timetable />} />
          <Route path="/hr" element={<HR />} />
          <Route path="/annual-report" element={<AnnualReportGenerator />} />
          <Route path="/compliance-calendar" element={<ComplianceCalendar />} />
          <Route path="/inspection-pack" element={<InspectionDocumentPack />} />
          <Route path="/compliance-score" element={<ComplianceScore />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

// Main App Component
function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
