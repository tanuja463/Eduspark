import { Link } from 'react-router-dom';
import { allSubjects } from '../data/subjects';

export default function AllCategories() {
  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <section style={{ padding: '2rem', background: 'transparent', flexGrow: 1 }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h1 className="animate-fade-up" style={{ fontSize: '3rem', fontWeight: 800, color: '#fff', marginBottom: '1rem' }}>All Categories</h1>
            <p className="animate-fade-up delay-1" style={{ color: 'var(--text-muted)', fontSize: '1.25rem' }}>Browse our complete catalog of subjects</p>
          </div>
          
          <div className="animate-fade-up delay-2" style={{
             display: 'grid',
             gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
             gap: '2rem'
          }}>
             {allSubjects.map((cat, i) => (
                <Link key={i} to={cat.path} style={{
                  background: cat.bg, 
                  padding: '2rem', 
                  borderRadius: '1.5rem',
                  display: 'flex', 
                  flexDirection: 'column',
                  textDecoration: 'none',
                  color: 'white',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                  minHeight: '200px'
                }}
                className="category-card"
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)'; e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'; e.currentTarget.style.zIndex = 10; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'; e.currentTarget.style.zIndex = 1; }}
                >
                   <div style={{
                     backgroundColor: 'rgba(255, 255, 255, 0.2)', width: '64px', height: '64px',
                     borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center',
                     backdropFilter: 'blur(10px)', marginBottom: '1.5rem', flexShrink: 0,
                     transition: 'transform 0.5s ease',
                     isolation: 'isolate'
                   }}>
                     <cat.icon size={32} color="white" />
                   </div>
                   <div style={{ display: 'flex', flexDirection: 'column', marginTop: 'auto', zIndex: 1 }}>
                     <h3 style={{ fontWeight: 800, color: '#fff', fontSize: '1.5rem', marginBottom: '0.5rem', lineHeight: 1.2 }}>{cat.name}</h3>
                     <p style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '1rem', lineHeight: 1.5 }}>
                        {cat.desc}
                     </p>
                   </div>
                   <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 50%)', pointerEvents: 'none', zIndex: 0 }} />
                </Link>
             ))}
          </div>
        </div>
      </section>
    </div>
  );
}
