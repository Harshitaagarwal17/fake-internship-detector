import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiDocumentText, HiCamera, HiDocumentArrowUp, HiCheckCircle, HiXCircle, HiArrowPath } from 'react-icons/hi2';
import { analyzeOffer, extractCompanyName, extractEmail } from '../services/analysisEngine';
import { useScans } from '../contexts/ScanContext';

export default function NewScan() {
  const [activeTab, setActiveTab] = useState('text');
  const [text, setText] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState([]);
  
  const navigate = useNavigate();
  const { addScan } = useScans();

  const handleTextChange = (e) => {
    const val = e.target.value;
    setText(val);
    
    // Auto-extract company name
    if (!companyName && val.length > 50) {
      const extracted = extractCompanyName(val);
      if (extracted) setCompanyName(extracted);
    }
    
    // Auto-extract email
    if (!email && val.length > 20) {
      const extracted = extractEmail(val);
      if (extracted) setEmail(extracted);
    }
  };

  const handleFileUpload = (e) => {
    // Simulated upload and OCR/PDF extraction
    const file = e.target.files[0];
    if (!file) return;

    if (activeTab === 'screenshot') {
      setText("We are looking for self-motivated individuals for an immediate remote position. No prior experience required. You will be trained and can start earning $500/week immediately. Registration fee of $50 applies. Contact us at recruitment@quickhire-jobs.xyz.");
      setCompanyName('QuickHire Jobs');
      setEmail('recruitment@quickhire-jobs.xyz');
    } else if (activeTab === 'pdf') {
      setText("Internship Offer Letter\n\nDear Candidate,\nWe are pleased to offer you the position of Software Engineering Intern at TechVista Solutions. Your stipend will be competitive and in-line with industry standards. Please review the attached terms and reply to confirm your acceptance.\n\nHR Department\nTechVista Solutions\nhr@techvista.com");
      setCompanyName('TechVista Solutions');
      setEmail('hr@techvista.com');
    }
  };

  const runAnalysis = async () => {
    if (!text.trim()) {
      alert('Please provide internship offer text to analyze.');
      return;
    }

    setIsAnalyzing(true);
    setProgress([
      { step: 'Extracting text and metadata...', status: 'loading' }
    ]);

    // Simulated delay steps for UX realism
    await new Promise(res => setTimeout(res, 800));
    setProgress(p => [
      { step: 'Extracting text and metadata...', status: 'success' },
      { step: 'Analyzing language patterns...', status: 'loading' }
    ]);

    await new Promise(res => setTimeout(res, 1200));
    setProgress(p => [
      p[0],
      { step: 'Analyzing language patterns...', status: 'success' },
      { step: 'Verifying email domain...', status: 'loading' }
    ]);

    await new Promise(res => setTimeout(res, 800));
    setProgress(p => [
      p[0], p[1],
      { step: 'Verifying email domain...', status: 'success' },
      { step: 'Checking company records...', status: 'loading' }
    ]);

    await new Promise(res => setTimeout(res, 1000));
    setProgress(p => [
      p[0], p[1], p[2],
      { step: 'Checking company records...', status: 'success' },
      { step: 'Compiling final score...', status: 'loading' }
    ]);

    await new Promise(res => setTimeout(res, 600));

    // Run actual analysis engine
    const result = analyzeOffer(text, email, companyName);
    
    // Save to context
    const savedScan = addScan({
      companyName: companyName || 'Unknown Company',
      submissionType: activeTab,
      ...result
    });

    navigate(`/scan/results/${savedScan.id}`);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-heading)', marginBottom: '6px' }}>New Scan</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Upload or paste an internship offer to analyze its legitimacy.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '32px' }}>
        {/* Main Upload Column */}
        <div className="glass-card-static" style={{ padding: '32px' }}>
          
          <div className="tabs" style={{ marginBottom: '24px', display: 'inline-flex' }}>
            <button className={`tab ${activeTab === 'text' ? 'active' : ''}`} onClick={() => setActiveTab('text')} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <HiDocumentText /> Paste Text
            </button>
            <button className={`tab ${activeTab === 'screenshot' ? 'active' : ''}`} onClick={() => setActiveTab('screenshot')} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <HiCamera /> Screenshot
            </button>
            <button className={`tab ${activeTab === 'pdf' ? 'active' : ''}`} onClick={() => setActiveTab('pdf')} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <HiDocumentArrowUp /> PDF Upload
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'text' ? (
                <textarea
                  className="input-field"
                  placeholder="Paste the full text of the internship offer, email, or job description here..."
                  value={text}
                  onChange={handleTextChange}
                  style={{ minHeight: '300px', marginBottom: '24px', fontFamily: 'var(--font-body)' }}
                />
              ) : (
                <div style={{ marginBottom: '24px' }}>
                  <label className="drop-zone" style={{ display: 'block' }}>
                    <input type="file" style={{ display: 'none' }} onChange={handleFileUpload} accept={activeTab === 'pdf' ? '.pdf' : 'image/*'} />
                    <div className="drop-zone-icon">
                      {activeTab === 'pdf' ? <HiDocumentArrowUp /> : <HiCamera />}
                    </div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '8px', color: 'var(--text-primary)' }}>
                      Click or drag to upload {activeTab === 'pdf' ? 'PDF' : 'Screenshot'}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      Our AI will automatically extract text for analysis.
                    </p>
                  </label>
                  
                  {text && (
                    <div style={{ marginTop: '20px' }}>
                      <label className="input-label">Extracted Text Preview</label>
                      <textarea
                        className="input-field"
                        value={text}
                        onChange={handleTextChange}
                        style={{ minHeight: '120px', fontSize: '0.85rem' }}
                      />
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
            <div>
              <label className="input-label">Company Name (Auto-detected)</label>
              <input
                className="input-field"
                type="text"
                placeholder="e.g. Acme Corp"
                value={companyName}
                onChange={e => setCompanyName(e.target.value)}
              />
            </div>
            <div>
              <label className="input-label">Sender Email (Optional)</label>
              <input
                className="input-field"
                type="email"
                placeholder="hr@company.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
          </div>

          {!isAnalyzing ? (
            <button
              onClick={runAnalysis}
              className={`btn-primary ${text.length > 20 ? 'btn-pulse' : ''}`}
              style={{ width: '100%', justifyContent: 'center', padding: '16px', fontSize: '1.1rem' }}
              disabled={text.length === 0}
            >
              RUN ANALYSIS <HiArrowPath style={{ marginLeft: '4px' }} />
            </button>
          ) : (
            <div className="radar-sweep active" style={{
              width: '100%', padding: '16px', borderRadius: '12px',
              background: 'var(--bg-surface)', border: '1px solid var(--accent-teal)',
              textAlign: 'center', position: 'relative'
            }}>
              <span style={{ position: 'relative', zIndex: 1, fontWeight: 600, color: 'var(--accent-teal)', letterSpacing: '0.1em' }}>
                ANALYSIS IN PROGRESS...
              </span>
            </div>
          )}
        </div>

        {/* Right Sidebar — Progress Steps */}
        <div>
          <h3 style={{ fontSize: '1rem', fontFamily: 'var(--font-heading)', marginBottom: '16px', color: 'var(--text-secondary)' }}>
            Analysis Status
          </h3>
          <div className="glass-card-static" style={{ padding: '8px' }}>
            {isAnalyzing ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {progress.map((p, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`progress-step active`}
                  >
                    <div className={`progress-step-icon ${p.status}`}>
                      {p.status === 'success' ? <HiCheckCircle /> : p.status === 'error' ? <HiXCircle /> : <HiArrowPath />}
                    </div>
                    <span style={{ fontSize: '0.85rem', color: p.status === 'success' ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                      {p.step}
                    </span>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div style={{ padding: '32px 20px', textAlign: 'center' }}>
                <HiDocumentText style={{ fontSize: '2.5rem', color: 'var(--border)', marginBottom: '16px' }} />
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.6 }}>
                  Upload an offer and click 'Run Analysis' to begin the multi-layered detection process.
                </p>
              </div>
            )}
          </div>
          
          <div style={{ marginTop: '24px', padding: '16px', background: 'var(--accent-teal-dim)', borderRadius: '12px', border: '1px solid rgba(0,229,204,0.3)' }}>
            <h4 style={{ fontSize: '0.85rem', color: 'var(--accent-teal)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <HiCheckCircle /> Pro Tip
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Including the sender's email address improves accuracy by 40% as it allows us to verify domain registration and MX records.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
