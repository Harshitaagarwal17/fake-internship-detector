import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function ScamGauge({ score = 0, size = 220 }) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(score), 300);
    return () => clearTimeout(timer);
  }, [score]);

  const radius = (size - 30) / 2;
  const cx = size / 2;
  const cy = size / 2 + 10;
  const startAngle = Math.PI;
  const endAngle = 0;
  const sweepAngle = Math.PI;

  // Full arc path
  const arcPath = (startA, endA) => {
    const x1 = cx + radius * Math.cos(startA);
    const y1 = cy - radius * Math.sin(startA);
    const x2 = cx + radius * Math.cos(endA);
    const y2 = cy - radius * Math.sin(endA);
    return `M ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2}`;
  };

  const circumference = Math.PI * radius;
  const progress = (animatedScore / 100) * circumference;

  const getColor = (s) => {
    if (s <= 30) return 'var(--accent-safe)';
    if (s <= 60) return 'var(--accent-warn)';
    return 'var(--accent-danger)';
  };

  const getLabel = (s) => {
    if (s <= 30) return 'LOW RISK';
    if (s <= 60) return 'SUSPICIOUS';
    return 'HIGH RISK';
  };

  const color = getColor(animatedScore);

  return (
    <div style={{ textAlign: 'center', position: 'relative' }}>
      <svg width={size} height={size / 2 + 40} viewBox={`0 0 ${size} ${size / 2 + 40}`}>
        {/* Background arc */}
        <path
          d={arcPath(startAngle, endAngle)}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="14"
          strokeLinecap="round"
        />
        {/* Filled arc */}
        <path
          d={arcPath(startAngle, endAngle)}
          fill="none"
          stroke={color}
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.5s' }}
          filter={`drop-shadow(0 0 8px ${color})`}
        />
      </svg>

      {/* Score display */}
      <div style={{
        position: 'absolute', bottom: '24px', left: '50%', transform: 'translateX(-50%)',
        textAlign: 'center'
      }}>
        <motion.div
          key={score}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '2.8rem', fontWeight: 700, color, lineHeight: 1 }}>
            {animatedScore}
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color,
            letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: '4px',
            fontWeight: 600
          }}>
            {getLabel(animatedScore)}
          </div>
        </motion.div>
      </div>

      {/* Pulse ring */}
      <div style={{
        position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)',
        width: '80px', height: '80px', pointerEvents: 'none'
      }}>
        <div className={`pulse-ring ${animatedScore <= 30 ? 'pulse-ring-safe' : animatedScore <= 60 ? 'pulse-ring-warn' : 'pulse-ring-danger'}`}
          style={{ width: '100%', height: '100%' }}
        />
      </div>
    </div>
  );
}
