import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiShieldCheck, HiXMark, HiPaperAirplane, HiSparkles } from 'react-icons/hi2';

const SUGGESTIONS = [
  "What are common red flags?",
  "How to verify an Indian company",
  "Explain my scan result",
];

const MOCK_RESPONSES = {
  "What are common red flags?": "Common red flags include: 1) Asking for upfront payment or 'training fees'. 2) Using Gmail/Yahoo instead of corporate domains. 3) Vague job descriptions with unrealistic guaranteed stipends. 4) Unprofessional formatting or poor grammar.",
  "How to verify an Indian company": "To verify a company in India: 1) Check the MCA (Ministry of Corporate Affairs) portal for their CIN number. 2) Look them up on LinkedIn to see if real employees work there. 3) Check reviews on Glassdoor/AmbitionBox. 4) Verify their physical address via Google Maps.",
  "default": "I'm ShieldBot, an AI assistant. I'm currently running in demo mode without an API key, so I can only answer pre-programmed questions. For real analysis, please use the 'New Scan' page!"
};

export default function ShieldBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! I am ShieldBot. How can I help you investigate an offer today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    if (endRef.current) {
      endRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSend = async (text) => {
    const query = text || input;
    if (!query.trim()) return;

    setMessages(prev => [...prev, { role: 'user', text: query }]);
    setInput('');
    setIsTyping(true);

    // Simulate network delay
    setTimeout(() => {
      const response = MOCK_RESPONSES[query] || MOCK_RESPONSES['default'];
      setMessages(prev => [...prev, { role: 'bot', text: response }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        className="btn-pulse"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed', bottom: '30px', right: '30px', zIndex: 9000,
          width: '64px', height: '64px', borderRadius: '50%',
          background: 'var(--accent-teal)', border: 'none', cursor: 'pointer',
          display: isOpen ? 'none' : 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(0, 229, 204, 0.4)'
        }}
      >
        <HiShieldCheck style={{ fontSize: '2rem', color: 'var(--bg-primary)' }} />
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            style={{
              position: 'fixed', bottom: '30px', right: '30px', zIndex: 9000,
              width: '380px', height: '600px', maxHeight: 'calc(100vh - 60px)',
              background: 'var(--bg-surface)', border: '1px solid var(--border)',
              borderRadius: '24px', display: 'flex', flexDirection: 'column',
              boxShadow: '0 20px 40px rgba(0,0,0,0.5), 0 0 20px var(--accent-teal-dim)',
              overflow: 'hidden'
            }}
          >
            {/* Header */}
            <div style={{
              padding: '16px 20px', borderBottom: '1px solid var(--border)',
              background: 'linear-gradient(135deg, var(--bg-surface), #0d1425)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '50%',
                  background: 'var(--accent-teal-dim)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center'
                }}>
                  <HiSparkles style={{ color: 'var(--accent-teal)' }} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontFamily: 'var(--font-heading)' }}>ShieldBot</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--accent-safe)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-safe)', boxShadow: '0 0 6px var(--accent-safe)' }} />
                    Online
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1.2rem' }}
              >
                <HiXMark />
              </button>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {messages.map((msg, i) => (
                <div key={i} style={{ alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '85%' }}>
                  <div style={{
                    padding: '12px 16px', borderRadius: '16px',
                    background: msg.role === 'user' ? 'var(--accent-teal)' : 'var(--bg-card)',
                    color: msg.role === 'user' ? 'var(--bg-primary)' : 'var(--text-primary)',
                    borderBottomRightRadius: msg.role === 'user' ? '4px' : '16px',
                    borderBottomLeftRadius: msg.role === 'bot' ? '4px' : '16px',
                    fontSize: '0.9rem', lineHeight: 1.5,
                  }}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div style={{ alignSelf: 'flex-start', background: 'var(--bg-card)', padding: '12px 16px', borderRadius: '16px', borderBottomLeftRadius: '4px' }}>
                  <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5 }} style={{ display: 'flex', gap: '4px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-teal)' }} />
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-teal)' }} />
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-teal)' }} />
                  </motion.div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick Suggestions (if no user messages yet) */}
            {messages.length === 1 && (
              <div style={{ padding: '0 20px 10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {SUGGESTIONS.map((sug, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(sug)}
                    style={{
                      background: 'var(--bg-card)', border: '1px solid var(--border)',
                      padding: '8px 12px', borderRadius: '12px', color: 'var(--accent-teal)',
                      fontSize: '0.8rem', textAlign: 'left', cursor: 'pointer',
                      transition: 'background 0.2s'
                    }}
                    onMouseOver={e => e.currentTarget.style.background = 'var(--bg-card-hover)'}
                    onMouseOut={e => e.currentTarget.style.background = 'var(--bg-card)'}
                  >
                    {sug}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border)', background: 'var(--bg-surface)' }}>
              <form onSubmit={e => { e.preventDefault(); handleSend(); }} style={{ display: 'flex', gap: '10px' }}>
                <input
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Ask a question..."
                  className="input-field"
                  style={{ flex: 1, padding: '10px 16px', borderRadius: '20px' }}
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  style={{
                    width: '40px', height: '40px', borderRadius: '50%',
                    background: input.trim() ? 'var(--accent-teal)' : 'var(--bg-card)',
                    border: 'none', color: input.trim() ? 'var(--bg-primary)' : 'var(--text-muted)',
                    cursor: input.trim() ? 'pointer' : 'default',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.2s'
                  }}
                >
                  <HiPaperAirplane style={{ fontSize: '1.2rem' }} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
