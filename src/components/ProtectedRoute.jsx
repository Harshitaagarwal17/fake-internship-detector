import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-grid">
          {[...Array(5)].map((_, i) => (
            <div
              key={`h-${i}`}
              className="loading-grid-line horizontal"
              style={{ top: `${i * 25}%`, animationDelay: `${i * 0.2}s` }}
            />
          ))}
          {[...Array(5)].map((_, i) => (
            <div
              key={`v-${i}`}
              className="loading-grid-line vertical"
              style={{ left: `${i * 25}%`, animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
        <p style={{ marginTop: 24, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.875rem' }}>
          Initializing InternShield...
        </p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return children;
}
