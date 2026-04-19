import { motion } from 'framer-motion';
import { HiCpuChip, HiEnvelope, HiBuildingOffice2, HiCamera, HiChartBar, HiClock } from 'react-icons/hi2';

const features = [
  { icon: HiCpuChip, title: 'AI Text Analysis', desc: 'NLP model trained on 17,000+ job posts flags suspicious patterns, pressure language, and scam indicators in real-time.' },
  { icon: HiEnvelope, title: 'Email Domain Check', desc: 'Validates sender domains against known scam lists, checks domain age, and detects free email provider misuse.' },
  { icon: HiBuildingOffice2, title: 'Company Existence Verify', desc: 'Cross-checks company registries, LinkedIn profiles, and business databases to confirm legitimacy.' },
  { icon: HiCamera, title: 'Screenshot/PDF Upload', desc: 'OCR-powered document scanning extracts text from screenshots and PDFs for instant analysis.' },
  { icon: HiChartBar, title: 'Scam Score Meter', desc: '0–100 risk score with color-coded gradient, backed by weighted multi-signal detection algorithm.' },
  { icon: HiClock, title: 'Detection History', desc: 'Personal timeline with charts tracking all your scans, trends, and detection patterns over time.' },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function FeaturesSection() {
  return (
    <section className="section" style={{ background: 'var(--bg-surface)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Six Layers of <span style={{ color: 'var(--accent-teal)' }}>Protection</span>
          </h2>
          <p className="section-subtitle">
            Our multi-signal detection engine analyzes every angle to keep you safe from fraudulent internship offers.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}
        >
          {features.map((feature, i) => (
            <motion.div key={i} variants={item} className="glass-card" style={{ padding: '32px' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '12px',
                background: 'var(--accent-teal-dim)', display: 'flex',
                alignItems: 'center', justifyContent: 'center', marginBottom: '20px'
              }}>
                <feature.icon style={{ fontSize: '1.4rem', color: 'var(--accent-teal)' }} />
              </div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '10px', fontFamily: 'var(--font-heading)' }}>{feature.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
