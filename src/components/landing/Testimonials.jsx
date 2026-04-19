import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Priya Sharma',
    college: 'IIT Delhi, CSE',
    text: 'InternShield flagged an offer I was about to accept — turns out the company didn\'t even exist. This tool literally saved me from a scam.',
    avatar: '👩‍💻',
  },
  {
    name: 'Rahul Mehta',
    college: 'BITS Pilani, ECE',
    text: 'Got an "exclusive" internship via WhatsApp. Ran it through InternShield, scored 91/100 risk. Red flags everywhere. Never looking back.',
    avatar: '👨‍🎓',
  },
  {
    name: 'Ananya Desai',
    college: 'NIT Trichy, IT',
    text: 'The email domain checker caught a phishing domain that looked almost identical to a real company. Incredible attention to detail.',
    avatar: '👩‍🎓',
  },
  {
    name: 'Vikram Singh',
    college: 'VIT Vellore, MBA',
    text: 'I use InternShield for every offer now. The confidence of knowing an offer is verified — that peace of mind is invaluable.',
    avatar: '🧑‍💼',
  },
];

export default function Testimonials() {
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
            Trusted by <span style={{ color: 'var(--accent-teal)' }}>Students</span>
          </h2>
          <p className="section-subtitle">
            Real stories from students who avoided scams using InternShield.
          </p>
        </motion.div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px'
        }}>
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card"
              style={{ padding: '28px' }}
            >
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '20px', fontStyle: 'italic' }}>
                "{t.text}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: '50%',
                  background: 'var(--accent-teal-dim)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem'
                }}>
                  {t.avatar}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{t.name}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{t.college}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
