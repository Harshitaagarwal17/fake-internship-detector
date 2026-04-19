import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useScans } from '../../contexts/ScanContext';
import { HiDocumentMagnifyingGlass, HiExclamationTriangle, HiCheckBadge, HiBolt } from 'react-icons/hi2';

const icons = [HiDocumentMagnifyingGlass, HiExclamationTriangle, HiCheckBadge, HiBolt];
const colors = ['var(--accent-teal)', 'var(--accent-danger)', 'var(--accent-safe)', 'var(--accent-warn)'];
const dimColors = ['var(--accent-teal-dim)', 'var(--accent-danger-dim)', 'var(--accent-safe-dim)', 'var(--accent-warn-dim)'];

export default function StatsCards() {
  const { stats } = useScans();

  const cards = [
    { label: 'Total Scans', value: stats.totalScans },
    { label: 'Scams Detected', value: stats.scamsDetected },
    { label: 'Safe Offers', value: stats.safeOffers },
    { label: 'Accuracy Rate', value: stats.accuracyRate, suffix: '%', decimals: 1 },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '32px' }}>
      {cards.map((card, i) => {
        const Icon = icons[i];
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="glass-card-static"
            style={{ padding: '24px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 500 }}>{card.label}</span>
              <div style={{
                width: '40px', height: '40px', borderRadius: '10px',
                background: dimColors[i], display: 'flex',
                alignItems: 'center', justifyContent: 'center'
              }}>
                <Icon style={{ fontSize: '1.2rem', color: colors[i] }} />
              </div>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '2rem', fontWeight: 700, color: colors[i] }}>
              {card.value}{card.suffix || ''}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
