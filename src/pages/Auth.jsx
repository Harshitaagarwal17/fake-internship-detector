import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { HiShieldCheck, HiEye, HiEyeSlash, HiCheckCircle } from 'react-icons/hi2';
import { FcGoogle } from 'react-icons/fc';

function getPasswordStrength(password) {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
}

const strengthColors = ['var(--accent-danger)', 'var(--accent-danger)', 'var(--accent-warn)', 'var(--accent-safe)', 'var(--accent-safe)'];
const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong'];

export default function Auth() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);

  const { user, login, signup, loginWithGoogle, resetPassword } = useAuth();
  const navigate = useNavigate();

  if (user && !success) return <Navigate to="/dashboard" replace />;

  const strength = getPasswordStrength(password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (forgotMode) {
        await resetPassword(email);
        setError('');
        alert('Password reset email sent (mock mode)');
        setForgotMode(false);
      } else if (isSignUp) {
        await signup(email, password, name);
      } else {
        await login(email, password);
      }
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      setError(err.message || 'Authentication failed');
    }
    setLoading(false);
  };

  const handleGoogle = async () => {
    setError('');
    setLoading(true);
    try {
      await loginWithGoogle();
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      setError(err.message || 'Google sign-in failed');
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
      {/* Left — Brand Panel */}
      <div className="hide-mobile" style={{
        background: 'var(--bg-surface)', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', padding: '60px',
        position: 'relative', overflow: 'hidden'
      }}>
        <div className="animated-grid" />
        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
          {/* Glowing shield */}
          <motion.div
            animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{ marginBottom: '40px' }}
          >
            <div style={{
              width: '120px', height: '120px', borderRadius: '50%', margin: '0 auto',
              background: 'var(--accent-teal-dim)', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 60px var(--accent-teal-glow), 0 0 120px rgba(0,229,204,0.1)',
              border: '2px solid var(--accent-teal)'
            }}>
              <HiShieldCheck style={{ fontSize: '3.5rem', color: 'var(--accent-teal)' }} />
            </div>
          </motion.div>

          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', marginBottom: '16px' }}>
            InternShield
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '320px', lineHeight: 1.7 }}>
            Your AI-powered guardian against fake internship offers. Scan, detect, protect.
          </p>

          <div style={{ marginTop: '40px', display: 'flex', gap: '30px', justifyContent: 'center' }}>
            {[
              { value: '12K+', label: 'Scans' },
              { value: '98%', label: 'Accuracy' },
              { value: '24/7', label: 'Protection' },
            ].map((stat, i) => (
              <div key={i}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--accent-teal)' }}>{stat.value}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right — Auth Form */}
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', padding: '40px', background: 'var(--bg-primary)'
      }}>
        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              key="success"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              style={{ textAlign: 'center' }}
            >
              <motion.div
                animate={{ scale: [0.8, 1.2, 1] }}
                transition={{ duration: 0.6 }}
                style={{
                  width: '100px', height: '100px', borderRadius: '50%', margin: '0 auto 24px',
                  background: 'var(--accent-safe-dim)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  border: '2px solid var(--accent-safe)',
                  boxShadow: '0 0 40px rgba(34, 197, 94, 0.3)'
                }}
              >
                <HiCheckCircle style={{ fontSize: '3rem', color: 'var(--accent-safe)' }} />
              </motion.div>
              <h2 style={{ fontFamily: 'var(--font-heading)', marginBottom: '8px' }}>Welcome!</h2>
              <p style={{ color: 'var(--text-muted)' }}>Redirecting to dashboard...</p>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ width: '100%', maxWidth: '420px' }}
            >
              {/* Mobile logo */}
              <div style={{ display: 'none', textAlign: 'center', marginBottom: '30px' }} className="show-mobile-flex">
                <HiShieldCheck style={{ color: 'var(--accent-teal)', fontSize: '2rem' }} />
              </div>

              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', marginBottom: '8px' }}>
                {forgotMode ? 'Reset Password' : (isSignUp ? 'Create Account' : 'Welcome Back')}
              </h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '30px', fontSize: '0.9rem' }}>
                {forgotMode ? 'Enter your email to receive a reset link.' : (isSignUp ? 'Start protecting yourself from scam internships.' : 'Sign in to access your InternShield dashboard.')}
              </p>

              {/* Tabs */}
              {!forgotMode && (
                <div className="tabs" style={{ marginBottom: '28px' }}>
                  <button className={`tab ${!isSignUp ? 'active' : ''}`} onClick={() => { setIsSignUp(false); setError(''); }}>Sign In</button>
                  <button className={`tab ${isSignUp ? 'active' : ''}`} onClick={() => { setIsSignUp(true); setError(''); }}>Create Account</button>
                </div>
              )}

              {error && (
                <div style={{ padding: '12px 16px', background: 'var(--accent-danger-dim)', border: '1px solid rgba(255,59,59,0.3)', borderRadius: '10px', color: 'var(--accent-danger)', fontSize: '0.85rem', marginBottom: '20px' }}>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                {isSignUp && !forgotMode && (
                  <div style={{ marginBottom: '18px' }}>
                    <label className="input-label">Full Name</label>
                    <input
                      className="input-field"
                      type="text"
                      placeholder="John Doe"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      required
                    />
                  </div>
                )}

                <div style={{ marginBottom: '18px' }}>
                  <label className="input-label">Email Address</label>
                  <input
                    className="input-field"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                </div>

                {!forgotMode && (
                  <div style={{ marginBottom: '18px' }}>
                    <label className="input-label">Password</label>
                    <div style={{ position: 'relative' }}>
                      <input
                        className="input-field"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                        style={{ paddingRight: '44px' }}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{
                          position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                          background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1.2rem'
                        }}
                      >
                        {showPassword ? <HiEyeSlash /> : <HiEye />}
                      </button>
                    </div>

                    {isSignUp && password.length > 0 && (
                      <>
                        <div className="password-strength">
                          <div className="password-strength-bar" style={{
                            width: `${(strength / 5) * 100}%`,
                            background: strengthColors[strength - 1] || 'var(--accent-danger)'
                          }} />
                        </div>
                        <div style={{ fontSize: '0.75rem', color: strengthColors[strength - 1] || 'var(--text-muted)', marginTop: '4px' }}>
                          {strengthLabels[strength - 1] || 'Very Weak'}
                        </div>
                      </>
                    )}
                  </div>
                )}

                {!isSignUp && !forgotMode && (
                  <div style={{ textAlign: 'right', marginBottom: '20px' }}>
                    <button type="button" onClick={() => setForgotMode(true)} style={{
                      background: 'none', border: 'none', color: 'var(--accent-teal)', cursor: 'pointer', fontSize: '0.85rem'
                    }}>
                      Forgot password?
                    </button>
                  </div>
                )}

                <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center', padding: '14px', opacity: loading ? 0.7 : 1 }}>
                  {loading ? 'Please wait...' : (forgotMode ? 'Send Reset Link' : (isSignUp ? 'Create Account' : 'Sign In'))}
                </button>
              </form>

              {forgotMode ? (
                <div style={{ textAlign: 'center', marginTop: '20px' }}>
                  <button onClick={() => setForgotMode(false)} style={{
                    background: 'none', border: 'none', color: 'var(--accent-teal)', cursor: 'pointer', fontSize: '0.9rem'
                  }}>
                    ← Back to sign in
                  </button>
                </div>
              ) : (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', margin: '24px 0' }}>
                    <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>OR</span>
                    <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
                  </div>

                  <button onClick={handleGoogle} className="btn-secondary" style={{ width: '100%', justifyContent: 'center', padding: '14px' }}>
                    <FcGoogle style={{ fontSize: '1.2rem' }} />
                    Continue with Google
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
