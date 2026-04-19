import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ScanProvider } from './contexts/ScanContext';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import NewScan from './pages/NewScan';
import ScanResults from './pages/ScanResults';
import History from './pages/History';
import NotFound from './pages/NotFound';
import DashboardLayout from './components/layout/DashboardLayout';
import ShieldBot from './components/ShieldBot';
import CursorGlow from './components/CursorGlow';

function DashboardRoute({ children }) {
  return (
    <ProtectedRoute>
      <DashboardLayout>{children}</DashboardLayout>
    </ProtectedRoute>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ScanProvider>
          <CursorGlow />
          <Routes>
             <Route path="/" element={<Landing />} />
             <Route path="/auth" element={<Auth />} />
             <Route path="/dashboard" element={<DashboardRoute><Dashboard /></DashboardRoute>} />
             <Route path="/scan" element={<DashboardRoute><NewScan /></DashboardRoute>} />
             <Route path="/scan/results/:id" element={<DashboardRoute><ScanResults /></DashboardRoute>} />
             <Route path="/history" element={<DashboardRoute><History /></DashboardRoute>} />
             <Route path="/404" element={<NotFound />} />
             <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
          <ShieldBot />
        </ScanProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
