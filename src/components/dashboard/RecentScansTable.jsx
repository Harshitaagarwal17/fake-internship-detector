import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useScans } from '../../contexts/ScanContext';
import { HiDocumentText, HiCamera, HiDocumentArrowUp, HiEye } from 'react-icons/hi2';

const typeIcons = {
  text: HiDocumentText,
  screenshot: HiCamera,
  pdf: HiDocumentArrowUp,
};

const statusConfig = {
  scam: { className: 'badge-scam', label: 'SCAM' },
  suspicious: { className: 'badge-suspicious', label: 'SUSPICIOUS' },
  safe: { className: 'badge-safe', label: 'SAFE' },
  pending: { className: 'badge-pending', label: 'PENDING' },
};

export default function RecentScansTable() {
  const { scans } = useScans();
  const navigate = useNavigate();

  const recentScans = scans.slice(0, 5);

  if (recentScans.length === 0) {
    return (
      <div className="glass-card-static" style={{ padding: '40px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '8px' }}>No scans yet.</p>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Your first might save your career.</p>
      </div>
    );
  }

  return (
    <div className="glass-card-static" style={{ overflow: 'hidden' }}>
      <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
        <h3 style={{ fontSize: '1rem', fontFamily: 'var(--font-heading)' }}>Recent Scans</h3>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {['Company', 'Type', 'Date', 'Score', 'Status', 'Action'].map(h => (
                <th key={h} style={{
                  padding: '12px 16px', textAlign: 'left',
                  fontSize: '0.75rem', color: 'var(--text-muted)',
                  fontFamily: 'var(--font-mono)', textTransform: 'uppercase',
                  letterSpacing: '0.1em', fontWeight: 600,
                  borderBottom: '1px solid var(--border)',
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recentScans.map((scan, i) => {
              const TypeIcon = typeIcons[scan.submissionType] || HiDocumentText;
              const status = statusConfig[scan.status] || statusConfig.pending;

              return (
                <motion.tr
                  key={scan.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  style={{
                    borderBottom: '1px solid var(--border)',
                    cursor: 'pointer',
                    transition: 'background 0.2s',
                  }}
                  onClick={() => navigate(`/scan/results/${scan.id}`)}
                  onMouseOver={e => e.currentTarget.style.background = 'var(--bg-card-hover)'}
                  onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '14px 16px', fontSize: '0.9rem', fontWeight: 500 }}>
                    {scan.companyName}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <TypeIcon style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }} />
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    {new Date(scan.date).toLocaleDateString()}
                  </td>
                  <td style={{ padding: '14px 16px', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.9rem',
                    color: scan.score <= 30 ? 'var(--accent-safe)' : scan.score <= 60 ? 'var(--accent-warn)' : 'var(--accent-danger)'
                  }}>
                    {scan.score}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <span className={`badge ${status.className}`}>{status.label}</span>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <button style={{
                      background: 'none', border: 'none', color: 'var(--accent-teal)',
                      cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '4px'
                    }}>
                      <HiEye /> <span style={{ fontSize: '0.8rem' }}>View</span>
                    </button>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
