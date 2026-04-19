import { motion } from 'framer-motion';
import StatsCards from '../components/dashboard/StatsCards';
import ScamGauge from '../components/dashboard/ScamGauge';
import HistoryChart from '../components/dashboard/HistoryChart';
import RecentScansTable from '../components/dashboard/RecentScansTable';
import { useScans } from '../contexts/ScanContext';

export default function Dashboard() {
  const { scans } = useScans();

  // Show latest scan score in gauge, or average
  const latestScan = scans[0];
  const gaugeScore = latestScan ? latestScan.score : 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-heading)', marginBottom: '6px' }}>Dashboard</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Overview of your internship scam detection activity.</p>
      </div>

      <StatsCards />

      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '20px', marginBottom: '24px' }}>
        {/* Gauge */}
        <div className="glass-card-static" style={{ padding: '24px', textAlign: 'center' }}>
          <h3 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>
            Latest Scan Score
          </h3>
          <ScamGauge score={gaugeScore} size={220} />
          {latestScan && (
            <div style={{ marginTop: '8px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {latestScan.companyName}
            </div>
          )}
        </div>

        {/* Chart */}
        <HistoryChart />
      </div>

      <RecentScansTable />
    </motion.div>
  );
}
