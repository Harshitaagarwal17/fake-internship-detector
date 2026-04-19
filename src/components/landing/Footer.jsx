import { Link } from 'react-router-dom';
import { HiShieldCheck } from 'react-icons/hi2';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '60px 0 30px',
      background: 'var(--bg-primary)',
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '40px' }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <HiShieldCheck style={{ color: 'var(--accent-teal)', fontSize: '1.6rem' }} />
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.2rem' }}>InternShield</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.7, maxWidth: '280px' }}>
              AI-powered fake internship detection. Protecting students from scam offers since 2024.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px', fontFamily: 'var(--font-mono)' }}>Product</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link to="/auth" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Free Scan</Link>
              <Link to="/auth" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Dashboard</Link>
              <Link to="/" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Features</Link>
              <Link to="/" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>API Access</Link>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px', fontFamily: 'var(--font-mono)' }}>Resources</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link to="/" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Scam Red Flags Guide</Link>
              <Link to="/" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Verify a Company</Link>
              <Link to="/" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Report a Scam</Link>
              <Link to="/" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Blog</Link>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px', fontFamily: 'var(--font-mono)' }}>Legal</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link to="/" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Privacy Policy</Link>
              <Link to="/" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Terms of Service</Link>
              <Link to="/" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Cookie Policy</Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid var(--border)', paddingTop: '20px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px'
        }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
            © 2024 InternShield. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            {['Twitter', 'GitHub', 'LinkedIn'].map(social => (
              <a key={social} href="#" style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{social}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
