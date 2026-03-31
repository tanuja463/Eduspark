import { Routes, Route, Navigate, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { LayoutDashboard, Grid, Users, LogOut, BookOpen, Brain, Award, Settings } from 'lucide-react';
import React from 'react';

// Placeholders for views
const ComingSoon = ({ title }) => (
  <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
    <h2 style={{ marginBottom: '1rem', color: 'var(--accent-primary)' }}>{title}</h2>
    <p style={{ color: 'var(--text-muted)' }}>Module is currently under development.</p>
  </div>
);



const SidebarItem = ({ icon: Icon, label, path, active, onClick }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', 
    cursor: 'pointer', borderRadius: 'var(--radius-md)', 
    backgroundColor: active ? 'var(--bg-tertiary)' : 'transparent',
    color: active ? 'var(--text-primary)' : 'var(--text-muted)',
    transition: 'var(--transition)'
  }}
  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-tertiary)'}
  onMouseLeave={(e) => !active && (e.currentTarget.style.backgroundColor = 'transparent')}
  onClick={onClick}
  >
    <Icon size={20} color={active ? 'var(--accent-primary)' : 'currentColor'} />
    <span style={{ fontWeight: 500 }}>{label}</span>
  </div>
);

export function AppLayout() {
  const { currentUser, userRole, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  const isAdmin = userRole === 'admin';
  const isActive = (path) => location.pathname === path;

  return (
    <div className="app-container" style={{ width: '100vw' }}>
      {/* Sidebar Navigation */}
      <aside className="glass-panel" style={{ 
        width: '280px', 
        height: '100vh', 
        borderRight: '1px solid var(--glass-border)',
        borderRadius: 0,
        display: 'flex',
        flexDirection: 'column',
        padding: '1.5rem',
        borderTop: 'none', borderBottom: 'none', borderLeft: 'none'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem' }}>
          <div style={{ 
            width: '40px', height: '40px', borderRadius: 'var(--radius-md)', 
            background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-hover))',
            display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#fff'
          }}>
            <Brain size={24} />
          </div>
          <div style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--text-primary)' }}>
            EduSpark AI
          </div>
        </div>

        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: 600 }}>Main</div>
          
          <SidebarItem icon={LayoutDashboard} label="Dashboard" path={isAdmin ? "/admin" : "/student"} active={isActive(isAdmin ? "/admin" : "/student")} onClick={() => navigate(isAdmin ? "/admin" : "/student")} />
          {!isAdmin && <SidebarItem icon={Grid} label="Browse Categories" path="/student/categories" active={isActive("/student/categories")} onClick={() => navigate("/student/categories")} />}
          <SidebarItem icon={BookOpen} label={isAdmin ? "Manage Subjects" : "My Learning"} path={isAdmin ? "/admin/subjects" : "/student/subjects"} active={isActive(isAdmin ? "/admin/subjects" : "/student/subjects")} onClick={() => navigate(isAdmin ? "/admin/subjects" : "/student/subjects")} />
          <SidebarItem icon={Brain} label="AI Summarizer" path={isAdmin ? "/admin/ai-tools" : "/student/ai-summary"} active={isActive(isAdmin ? "/admin/ai-tools" : "/student/ai-summary")} onClick={() => navigate(isAdmin ? "/admin/ai-tools" : "/student/ai-summary")} />
          
          {isAdmin ? (
            <>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 600 }}>Administration</div>
              <SidebarItem icon={Users} label="User Management" path="/admin/users" active={isActive("/admin/users")} onClick={() => navigate("/admin/users")} />
              <SidebarItem icon={Settings} label="System Configuration" path="/admin/settings" active={isActive("/admin/settings")} onClick={() => navigate("/admin/settings")} />
            </>
          ) : (
            <>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 600 }}>Progress</div>
              <SidebarItem icon={Award} label="Achievements" path="/student/achievements" active={isActive("/student/achievements")} onClick={() => navigate("/student/achievements")} />
            </>
          )}
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--bg-tertiary)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <span style={{ fontWeight: 600 }}>{currentUser.email.charAt(0).toUpperCase()}</span>
            </div>
            <div>
              <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>{currentUser.email.split('@')[0]}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{isAdmin ? 'Administrator' : 'Student'}</div>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            style={{ 
              width: '100%', padding: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
              backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--accent-danger)', borderRadius: 'var(--radius-md)', fontWeight: 600
            }}
          >
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content" style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflowY: 'auto', padding: 0 }}>
        <header style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(15, 23, 42, 0.85)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', position: 'sticky', top: 0, zIndex: 50 }}>
          <h2 style={{ fontSize: '1.25rem', margin: 0, fontWeight: 600 }}>{isAdmin ? 'Admin Portal' : 'Student Portal'}</h2>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </header>

        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '2rem', flexGrow: 1 }}>
          <Outlet />
        </div>

        <footer style={{ padding: '1.5rem 2rem', borderTop: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: 'auto' }}>
          &copy; {new Date().getFullYear()} EduSpark AI. All rights reserved.
        </footer>
      </main>
    </div>
  );
}

export function StudentDashboard() {
  const { stars, totalCoursesCompleted, performanceRate } = useProgress();
  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Student Dashboard</h1>
        <p style={{ color: 'var(--text-muted)' }}>Track your progress and access your learning materials.</p>
      </header>
      
      <div className="dashboard-grid">
        <div className="glass-panel" style={{ padding: '1.5rem', gridColumn: 'span 2' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem' }}>Recent Learning</h3>
            <span style={{ fontSize: '0.875rem', color: 'var(--accent-primary)', cursor: 'pointer' }}>View All</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Subject Cards */}
            {[1, 2, 3].map(i => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-tertiary)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <BookOpen size={24} color="var(--accent-primary)" />
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ marginBottom: '0.25rem' }}>Computer Science {100 + i}</h4>
                  <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--bg-tertiary)', borderRadius: '50px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${30 * i}%`, backgroundColor: 'var(--accent-success)', borderRadius: '50px' }}></div>
                  </div>
                </div>
                <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>{30 * i}%</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>My Achievements</h3>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
            <Award size={64} color="var(--accent-warning)" />
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>{stars}</div>
              <div style={{ color: 'var(--text-muted)' }}>Total Learning Stars</div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-success)' }}>{performanceRate}%</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Performance Rank</div>
              </div>
              <div style={{ textAlign: 'center', borderLeft: '1px solid var(--glass-border)', paddingLeft: '1rem' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-primary)' }}>{totalCoursesCompleted}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Courses Mastered</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdminDashboard() {
  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Admin Dashboard</h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage platform content, subjects, and users.</p>
      </header>
      
      <div className="dashboard-grid">
         <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid var(--accent-primary)' }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Total Students</div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>1,248</div>
         </div>
         <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid var(--accent-success)' }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Active Courses</div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>45</div>
         </div>
         <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid var(--accent-warning)' }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>AI Interactions (Today)</div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>342</div>
         </div>
      </div>
      
      <div style={{ marginTop: '2rem' }}>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Quick Actions</h3>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button style={{ backgroundColor: 'var(--accent-primary)', color: '#fff', padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-md)', fontWeight: 600 }}>Create Subject</button>
          <button style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)', padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-md)', fontWeight: 600 }}>Manage Users</button>
        </div>
      </div>
    </div>
  );
}
