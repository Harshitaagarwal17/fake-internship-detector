import { motion } from 'framer-motion';
import { HiCloudArrowUp, HiMagnifyingGlass, HiDocumentChartBar, HiBookmarkSquare } from 'react-icons/hi2';

const steps = [
  { icon: HiCloudArrowUp, title: 'Upload Offer', desc: 'Paste text, upload a screenshot, or attach a PDF of the internship offer you received.' },
  { icon: HiMagnifyingGlass, title: 'AI Scans 8 Signals', desc: 'Our detection engine analyzes text patterns, email domains, company data, and more.' },
  { icon: HiDocumentChartBar, title: 'Score & Report', desc: 'Receive a 0–100 risk score with a detailed breakdown of every detection signal.' },
  { icon: HiBookmarkSquare, title: 'Save to Dashboard', desc: 'Results are saved to your history for tracking and future reference.' },
];

export default function HowItWorks() {
  return (
    <section className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            How It <span style={{ color: 'var(--accent-teal)' }}>Works</span>
          </h2>
          <p className="section-subtitle">
            Four simple steps to verify any internship offer in seconds.
          </p>
        </motion.div>

        <div style={{ maxWidth: '700px', margin: '0 auto', position: 'relative' }}>
          {/* Timeline line */}
          <div style={{
            position: 'absolute', left: '28px', top: '40px', bottom: '40px', width: '2px',
            background: 'linear-gradient(to bottom, var(--accent-teal), var(--border))',
            zIndex: 0
          }} />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              style={{ display: 'flex', gap: '24px', alignItems: 'flex-start', marginBottom: i < steps.length - 1 ? '48px' : 0, position: 'relative', zIndex: 1 }}
            >
              <div style={{
                width: '56px', height: '56px', borderRadius: '16px', flexShrink: 0,
                background: 'var(--bg-surface)', border: '2px solid var(--accent-teal)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 20px var(--accent-teal-dim)'
              }}>
                <step.icon style={{ fontSize: '1.3rem', color: 'var(--accent-teal)' }} />
              </div>
              <div style={{ paddingTop: '8px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent-teal)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Step {i + 1}
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>{step.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
