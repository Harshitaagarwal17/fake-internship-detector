import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column', 
      alignItems: 'center', justifyContent: 'center', textAlign: 'center',
      padding: '20px'
    }}>
      <div className="animated-grid" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ position: 'relative', zIndex: 1 }}
      >
        <div style={{ fontSize: '8rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent-teal)', lineHeight: 1, textShadow: '0 0 40px rgba(0,229,204,0.3)' }}>
          404
        </div>
        <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-heading)', margin: '20px 0 10px' }}>
          Page Not Found
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '40px' }}>
          This page doesn't exist. Just like that "too good to be true" internship offer.
        </p>
        <Link to="/dashboard" className="btn-primary" style={{ textDecoration: 'none' }}>
          Return to Safety
        </Link>
      </motion.div>
    </div>
  );
}
