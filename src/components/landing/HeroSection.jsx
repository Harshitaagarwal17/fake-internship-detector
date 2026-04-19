import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { HiShieldCheck, HiArrowRight } from 'react-icons/hi2';

const WORDS = ['Real?', 'Legitimate?', 'Safe?', 'Verified?'];

export default function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef(null);

  // Typewriter effect
  useEffect(() => {
    const currentWord = WORDS[wordIndex];
    let timeout;

    if (!isDeleting) {
      if (displayText.length < currentWord.length) {
        timeout = setTimeout(() => setDisplayText(currentWord.slice(0, displayText.length + 1)), 100);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => setDisplayText(displayText.slice(0, -1)), 60);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % WORDS.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, wordIndex]);

  // Stats intersection observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsVisible(true); },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section style={{ minHeight: '100vh', position: 'relative', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      {/* Animated Grid Background */}
      <div className="animated-grid" />
      <div className="scan-line" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <HiShieldCheck style={{ color: 'var(--accent-teal)', fontSize: '1.5rem' }} />
              <span style={{ color: 'var(--accent-teal)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                InternShield v2.0
              </span>
            </div>

            <h1 style={{ fontSize: '3.5rem', lineHeight: 1.1, marginBottom: '24px', fontFamily: 'var(--font-heading)' }}>
              Is Your Internship{' '}
              <br />
              <span style={{ color: 'var(--accent-teal)' }}>
                {displayText}
                <span className="typewriter-cursor" />
              </span>
            </h1>

            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '500px', marginBottom: '36px', lineHeight: 1.7 }}>
              AI-powered detection trained on real scam data. Upload. Analyze. Know.
            </p>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <Link to="/auth" className="btn-primary btn-pulse" style={{ textDecoration: 'none' }}>
                Start Free Scan <HiArrowRight />
              </Link>
              <Link to="/auth" className="btn-secondary" style={{ textDecoration: 'none' }}>
                Sign In
              </Link>
            </div>

            {/* Stats */}
            <div ref={statsRef} style={{ display: 'flex', gap: '40px', marginTop: '60px' }}>
              {[
                { end: 12400, suffix: '+', label: 'Scams Detected' },
                { end: 98.3, decimals: 1, suffix: '%', label: 'Accuracy' },
                { end: 4, suffix: '', label: 'Detection Layers' },
              ].map((stat, i) => (
                <div key={i}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.8rem', fontWeight: 700, color: 'var(--accent-teal)' }}>
                    {statsVisible ? stat.end + (stat.suffix || '') : '0'}
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="hide-mobile"
          >
            <div className="glass-card-static" style={{ padding: '24px', borderColor: 'var(--border-glow)' }}>
              {/* Mini dashboard mockup */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent-danger)' }} />
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent-warn)' }} />
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent-safe)' }} />
                <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>internshield.app/dashboard</span>
              </div>

              {/* Fake gauge */}
              <div style={{ textAlign: 'center', padding: '30px 0' }}>
                <svg width="180" height="100" viewBox="0 0 180 100">
                  <path d="M 10 90 A 80 80 0 0 1 170 90" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="12" strokeLinecap="round" />
                  <path d="M 10 90 A 80 80 0 0 1 140 25" fill="none" stroke="var(--accent-danger)" strokeWidth="12" strokeLinecap="round" opacity="0.8" />
                </svg>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '2rem', fontWeight: 700, color: 'var(--accent-danger)', marginTop: '-10px' }}>87</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.15em' }}>High Risk</div>
              </div>

              {/* Fake signal rows */}
              {[
                { color: 'var(--accent-danger)', label: 'AI Text Analysis', status: 'FLAGGED' },
                { color: 'var(--accent-danger)', label: 'Email Domain', status: 'SUSPICIOUS' },
                { color: 'var(--accent-safe)', label: 'Grammar Check', status: 'PASSED' },
              ].map((signal, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 14px', borderRadius: '8px', background: 'var(--bg-card)', marginBottom: '6px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: signal.color, boxShadow: `0 0 6px ${signal.color}` }} />
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', flex: 1 }}>{signal.label}</span>
                  <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: signal.color, fontWeight: 600 }}>{signal.status}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
