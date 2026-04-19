import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useScans } from '../contexts/ScanContext';
import ScamGauge from '../components/dashboard/ScamGauge';
import {
  HiOutlineArrowDownTray, HiOutlineChevronDown, HiOutlineChevronUp,
  HiOutlineShieldCheck, HiOutlineBuildingOffice2, HiOutlineEnvelope,
  HiOutlineDocumentText, HiOutlineChatBubbleBottomCenterText, HiOutlinePhone
} from 'react-icons/hi2';

const signalIcons = {
  'AI Text Analysis': HiOutlineDocumentText,
  'Email Domain': HiOutlineEnvelope,
  'Company Existence': HiOutlineBuildingOffice2,
  'Job Portal Check': HiOutlineShieldCheck,
  'Grammar & Tone': HiOutlineChatBubbleBottomCenterText,
  'Contact Info': HiOutlinePhone,
};

export default function ScanResults() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getScan } = useScans();
  const [scan, setScan] = useState(null);
  const [expandedSignal, setExpandedSignal] = useState(null);

  useEffect(() => {
    const data = getScan(id);
    if (!data) {
      navigate('/history');
    } else {
      setScan(data);
    }
  }, [id, getScan, navigate]);

  if (!scan) return null;

  const bannerColor = scan.status === 'scam' ? 'var(--accent-danger)' : scan.status === 'suspicious' ? 'var(--accent-warn)' : 'var(--accent-safe)';
  const bannerBg = scan.status === 'scam' ? 'var(--accent-danger-dim)' : scan.status === 'suspicious' ? 'var(--accent-warn-dim)' : 'var(--accent-safe-dim)';
  
  const handleExport = () => {
    alert('PDF Export functionality would generate a report here.');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      {scan.status === 'scam' && <div className="warning-flash" />}
      
      {/* Top Banner */}
      <div style={{
        background: bannerBg, border: `1px solid ${bannerColor}`, borderLeft: `6px solid ${bannerColor}`,
        padding: '20px 24px', borderRadius: '12px', marginBottom: '32px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <h1 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-heading)', color: bannerColor, textTransform: 'uppercase' }}>
              {scan.status === 'scam' ? 'Scam Detected' : scan.status === 'suspicious' ? 'Suspicious Offer' : 'Likely Safe'}
            </h1>
            <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', background: 'var(--bg-primary)', padding: '2px 8px', borderRadius: '10px' }}>
              ID: {scan.id.split('-')[1]}
            </span>
          </div>
          <p style={{ color: 'var(--text-primary)', fontSize: '0.95rem', maxWidth: '800px', lineHeight: 1.6 }}>
            {scan.verdict}
          </p>
        </div>
        <button className="btn-secondary" onClick={handleExport} style={{ background: 'var(--bg-primary)', padding: '8px 16px', fontSize: '0.85rem' }}>
          <HiOutlineArrowDownTray style={{ fontSize: '1.2rem' }} /> Export Report
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 350px) 1fr', gap: '32px' }}>
        {/* Left Column — Gauge & Metadata */}
        <div>
          <div className="glass-card-static" style={{ padding: '32px 24px', textAlign: 'center', marginBottom: '24px' }}>
            <ScamGauge score={scan.score} size={240} />
            
            <div style={{ marginTop: '32px', textAlign: 'left', borderTop: '1px solid var(--border)', paddingTop: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Company Target</span>
                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{scan.companyName}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Scan Date</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>{new Date(scan.date).toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>AI Confidence</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--accent-teal)' }}>{scan.confidence}%</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Input Type</span>
                <span style={{ textTransform: 'capitalize', fontSize: '0.85rem' }}>{scan.submissionType}</span>
              </div>
            </div>
          </div>
          
          {scan.redFlags && scan.redFlags.length > 0 && (
            <div className="glass-card-static" style={{ padding: '24px', borderLeft: '4px solid var(--accent-danger)' }}>
              <h3 style={{ fontSize: '1rem', fontFamily: 'var(--font-heading)', color: 'var(--accent-danger)', marginBottom: '16px' }}>
                Critical Red Flags
              </h3>
              <ul style={{ paddingLeft: '20px', margin: 0 }}>
                {scan.redFlags.map((flag, i) => (
                  <li key={i} style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '10px', lineHeight: 1.5 }}>
                    {flag}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right Column — Detection Signals */}
        <div>
          <h2 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-heading)', marginBottom: '20px' }}>
            Detection Signals Breakdown
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {scan.signals.map((signal, i) => {
              const isExpanded = expandedSignal === i;
              const Icon = signalIcons[signal.name] || HiOutlineShieldCheck;
              
              return (
                <div key={i} className="glass-card-static" style={{ overflow: 'hidden' }}>
                  <div 
                    className="signal-row" 
                    onClick={() => setExpandedSignal(isExpanded ? null : i)}
                    style={{ border: 'none', borderRadius: 0, padding: '20px', background: 'transparent' }}
                  >
                    <div className={`signal-indicator ${signal.status}`} />
                    <div style={{ 
                      width: '36px', height: '36px', borderRadius: '10px', 
                      background: 'var(--bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' 
                    }}>
                      <Icon style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '4px' }}>{signal.name}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        {signal.status === 'danger' ? 'High Risk Found' : signal.status === 'warn' ? 'Requires Attention' : 'Checks Passed'}
                      </div>
                    </div>
                    {isExpanded ? <HiOutlineChevronUp /> : <HiOutlineChevronDown />}
                  </div>
                  
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div style={{ padding: '0 20px 20px 84px', color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                          <div style={{ padding: '16px', background: 'var(--bg-primary)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                            {signal.detail}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
