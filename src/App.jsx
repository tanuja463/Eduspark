import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProgressProvider } from './context/ProgressContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ProtectedRoute from './components/ProtectedRoute';
import { AppLayout, StudentDashboard, AdminDashboard } from './components/AppLayout';
import ManageSubjects from './pages/admin/ManageSubjects';
import StudentSubjects from './pages/student/StudentSubjects';
import StudentAISummary from './pages/student/StudentAISummary';
import LandingPage from './pages/LandingPage';
import AllCategories from './pages/AllCategories';
import CourseDetail from './pages/student/CourseDetail';

// Quick Role Redirector for Dashboard
function DashboardRedirect() {
  const { userRole } = useAuth();
  if (userRole === 'admin') return <Navigate to="/admin" replace />;
  return <Navigate to="/student/categories" replace />;
}

function App() {
  return (
    <Router>
      <ProgressProvider>
        <AuthProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/categories" element={<Navigate to="/student/categories" replace />} />
          
          {/* Protected Area wrapped in layout */}
          <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
            
            {/* Student Routes */}
            <Route path="student" element={<ProtectedRoute allowedRole="student"><StudentDashboard /></ProtectedRoute>} />
            <Route path="student/categories" element={<ProtectedRoute allowedRole="student"><AllCategories /></ProtectedRoute>} />
            <Route path="student/course/:courseId" element={<ProtectedRoute allowedRole="student"><CourseDetail /></ProtectedRoute>} />
            <Route path="student/subjects" element={<ProtectedRoute allowedRole="student"><StudentSubjects /></ProtectedRoute>} />
            <Route path="student/ai-summary" element={<ProtectedRoute allowedRole="student"><StudentAISummary /></ProtectedRoute>} />
            <Route path="student/achievements" element={<div className="glass-panel p-6 m-4" style={{padding: '2rem'}}><h2>Leaderboard Coming Soon</h2></div>} />

            {/* Admin Routes */}
            <Route path="admin" element={<ProtectedRoute allowedRole="admin"><AdminDashboard /></ProtectedRoute>} />
            <Route path="admin/subjects" element={<ProtectedRoute allowedRole="admin"><ManageSubjects /></ProtectedRoute>} />
            <Route path="admin/ai-tools" element={<div className="glass-panel p-6 m-4" style={{padding: '2rem'}}><h2>Monitor AI Usage Coming Soon</h2></div>} />
            <Route path="admin/users" element={<div className="glass-panel p-6 m-4" style={{padding: '2rem'}}><h2>User Management Coming Soon</h2></div>} />
            <Route path="admin/settings" element={<div className="glass-panel p-6 m-4" style={{padding: '2rem'}}><h2>Settings Coming Soon</h2></div>} />
          </Route>
        </Routes>
      </AuthProvider>
      </ProgressProvider>
    </Router>
  );
}

export default App;
