import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useScans } from '../../contexts/ScanContext';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div style={{
        background: 'var(--bg-surface)', border: '1px solid var(--border)',
        borderRadius: '10px', padding: '12px 16px', fontSize: '0.8rem',
        boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
      }}>
        <div style={{ color: 'var(--text-primary)', fontWeight: 600, marginBottom: '4px' }}>{data.label}</div>
        <div style={{ color: 'var(--accent-safe)' }}>Safe: {data.safe}</div>
        <div style={{ color: 'var(--accent-danger)' }}>Scam: {data.scam}</div>
        <div style={{ color: 'var(--accent-warn)' }}>Suspicious: {data.suspicious || 0}</div>
      </div>
    );
  }
  return null;
};

export default function HistoryChart() {
  const [range, setRange] = useState('30');
  const { scans } = useScans();

  // Generate chart data from scans
  const generateData = () => {
    const days = parseInt(range);
    const data = [];
    const now = Date.now();

    for (let i = days - 1; i >= 0; i--) {
      const dayStart = now - i * 86400000;
      const dayEnd = dayStart + 86400000;
      const dayScans = scans.filter(s => {
        const d = new Date(s.date).getTime();
        return d >= dayStart && d < dayEnd;
      });

      const date = new Date(dayStart);
      data.push({
        label: `${date.getMonth() + 1}/${date.getDate()}`,
        safe: dayScans.filter(s => s.status === 'safe').length,
        scam: dayScans.filter(s => s.status === 'scam').length,
        suspicious: dayScans.filter(s => s.status === 'suspicious').length,
        total: dayScans.length,
      });
    }
    return data;
  };

  const chartData = generateData();

  return (
    <div className="glass-card-static" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '1rem', fontFamily: 'var(--font-heading)' }}>Scan Activity</h3>
        <div style={{ display: 'flex', gap: '4px' }}>
          {[{ v: '7', l: '7D' }, { v: '30', l: '30D' }, { v: '90', l: 'All' }].map(opt => (
            <button
              key={opt.v}
              onClick={() => setRange(opt.v)}
              style={{
                padding: '6px 12px', borderRadius: '6px', border: 'none',
                background: range === opt.v ? 'var(--accent-teal-dim)' : 'transparent',
                color: range === opt.v ? 'var(--accent-teal)' : 'var(--text-muted)',
                fontSize: '0.75rem', fontFamily: 'var(--font-mono)', cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              {opt.l}
            </button>
          ))}
        </div>
      </div>

      <div style={{ height: '200px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="safeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="scamGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF3B3B" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#FF3B3B" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="label" stroke="var(--text-muted)" fontSize={11} tickLine={false} />
            <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} allowDecimals={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="safe" stroke="#22C55E" fill="url(#safeGrad)" strokeWidth={2} />
            <Area type="monotone" dataKey="scam" stroke="#FF3B3B" fill="url(#scamGrad)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
