import { Link } from 'react-router-dom';
import { Brain, Search } from 'lucide-react';

export default function PublicNavbar() {
  return (
    <nav 
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backgroundColor: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--glass-border)',
        padding: '1rem 2rem'
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Logo Section */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-primary)' }}>
          <div style={{ 
            width: '40px', height: '40px', borderRadius: 'var(--radius-md)', 
            background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-hover))',
            display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#fff'
          }}>
            <Brain size={24} />
          </div>
          <div style={{ fontWeight: 700, fontSize: '1.25rem' }}>EduSpark AI</div>
        </Link>

        {/* Navigation Links (Desktop) */}
        <div style={{ display: 'flex', flex: 1, justifyContent: 'center', gap: '2rem' }} className="hidden-mobile">
          <a href="/#home" style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Home</a>
          <a href="/#courses" style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Courses</a>
          <a href="/#faqs" style={{ color: 'var(--text-primary)', fontWeight: 500 }}>FAQs</a>
          <a href="/#contact" style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Contact</a>
        </div>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/login" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Log In</Link>
          <Link to="/signup" style={{ 
            backgroundColor: 'var(--accent-primary)', 
            color: 'white', 
            padding: '0.5rem 1.25rem', 
            borderRadius: 'var(--radius-full)', 
            fontWeight: 600 
          }}>
            Sign Up
          </Link>

        </div>
      </div>
    </nav>
  );
}
