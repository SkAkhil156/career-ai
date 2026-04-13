import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import Layout from './components/Layout.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import ResumeUploadPage from './pages/ResumeUploadPage.jsx';
import SkillGapPage from './pages/SkillGapPage.jsx';
import JobTrackerPage from './pages/JobTrackerPage.jsx';
import SuggestionsPage from './pages/SuggestionsPage.jsx';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-bg">
        <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full spinner" />
      </div>
    );
  }
  return user ? children : <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? <Navigate to="/" replace /> : children;
};

const AppRoutes = () => (
  <Routes>
    <Route
      path="/login"
      element={<PublicRoute><LoginPage /></PublicRoute>}
    />
    <Route
      path="/register"
      element={<PublicRoute><RegisterPage /></PublicRoute>}
    />
    <Route
      path="/"
      element={<PrivateRoute><Layout /></PrivateRoute>}
    >
      <Route index element={<DashboardPage />} />
      <Route path="resume" element={<ResumeUploadPage />} />
      <Route path="skill-gap" element={<SkillGapPage />} />
      <Route path="jobs" element={<JobTrackerPage />} />
      <Route path="suggestions" element={<SuggestionsPage />} />
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
