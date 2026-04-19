import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const ScanContext = createContext(null);

const STORAGE_KEY = 'internshield_scans';

// Demo data for dashboard
const DEMO_SCANS = [
  {
    id: 'demo-1',
    companyName: 'TechVista Solutions',
    submissionType: 'text',
    date: new Date(Date.now() - 86400000 * 1).toISOString(),
    score: 23,
    status: 'safe',
    verdict: 'This appears to be a legitimate internship offer from an established company.',
    signals: [
      { name: 'AI Text Analysis', status: 'safe', detail: 'Professional language, clear role description' },
      { name: 'Email Domain', status: 'safe', detail: 'Corporate domain with valid MX records' },
      { name: 'Company Existence', status: 'safe', detail: 'Found on LinkedIn with 500+ employees' },
      { name: 'Job Portal Check', status: 'safe', detail: 'Listed on Glassdoor with reviews' },
      { name: 'Grammar & Tone', status: 'safe', detail: 'Professional tone detected' },
      { name: 'Contact Info', status: 'safe', detail: 'Verified phone and address' },
    ],
    redFlags: [],
    confidence: 92
  },
  {
    id: 'demo-2',
    companyName: 'GlobalHR Internships',
    submissionType: 'screenshot',
    date: new Date(Date.now() - 86400000 * 2).toISOString(),
    score: 87,
    status: 'scam',
    verdict: 'HIGH RISK — Multiple scam indicators detected. This offer shows classic signs of a fraudulent internship scheme.',
    signals: [
      { name: 'AI Text Analysis', status: 'danger', detail: 'Uses pressure language, vague role description' },
      { name: 'Email Domain', status: 'danger', detail: 'Domain: internships-hr.xyz (registered 14 days ago)' },
      { name: 'Company Existence', status: 'danger', detail: 'No records found on LinkedIn, MCA, or business registry' },
      { name: 'Job Portal Check', status: 'warn', detail: 'Listed but account has no reviews' },
      { name: 'Grammar & Tone', status: 'safe', detail: 'Professional tone detected' },
      { name: 'Contact Info', status: 'danger', detail: 'No valid contact information found' },
    ],
    redFlags: [
      'Requires upfront payment or "registration fee"',
      'Uses free email domain for corporate communication',
      'Company domain registered less than 30 days ago',
      'No verifiable physical address',
      'Promises guaranteed placement with unrealistic salary'
    ],
    confidence: 95
  },
  {
    id: 'demo-3',
    companyName: 'DataMinds Analytics',
    submissionType: 'pdf',
    date: new Date(Date.now() - 86400000 * 3).toISOString(),
    score: 45,
    status: 'suspicious',
    verdict: 'SUSPICIOUS — Some indicators require further verification. Exercise caution.',
    signals: [
      { name: 'AI Text Analysis', status: 'warn', detail: 'Some vague language patterns detected' },
      { name: 'Email Domain', status: 'safe', detail: 'Valid corporate domain' },
      { name: 'Company Existence', status: 'warn', detail: 'Company found but limited online presence' },
      { name: 'Job Portal Check', status: 'warn', detail: 'Not found on major job portals' },
      { name: 'Grammar & Tone', status: 'safe', detail: 'Acceptable writing quality' },
      { name: 'Contact Info', status: 'safe', detail: 'Phone number format is valid' },
    ],
    redFlags: [
      'Limited company online presence',
      'Internship role description lacks specifics',
    ],
    confidence: 78
  },
  {
    id: 'demo-4',
    companyName: 'Nexora Digital',
    submissionType: 'text',
    date: new Date(Date.now() - 86400000 * 5).toISOString(),
    score: 12,
    status: 'safe',
    verdict: 'This is a verified and legitimate internship opportunity.',
    signals: [
      { name: 'AI Text Analysis', status: 'safe', detail: 'Clear expectations and role description' },
      { name: 'Email Domain', status: 'safe', detail: 'Established domain, valid SSL' },
      { name: 'Company Existence', status: 'safe', detail: 'Verified on multiple platforms' },
      { name: 'Job Portal Check', status: 'safe', detail: 'Active presence on Indeed and LinkedIn' },
      { name: 'Grammar & Tone', status: 'safe', detail: 'Highly professional' },
      { name: 'Contact Info', status: 'safe', detail: 'All contact details verified' },
    ],
    redFlags: [],
    confidence: 97
  },
  {
    id: 'demo-5',
    companyName: 'QuickHire Pro',
    submissionType: 'text',
    date: new Date(Date.now() - 86400000 * 7).toISOString(),
    score: 91,
    status: 'scam',
    verdict: 'CRITICAL RISK — This is almost certainly a scam operation.',
    signals: [
      { name: 'AI Text Analysis', status: 'danger', detail: 'High-pressure tactics, urgency language' },
      { name: 'Email Domain', status: 'danger', detail: 'Free email provider used for corporate comms' },
      { name: 'Company Existence', status: 'danger', detail: 'No business registration found' },
      { name: 'Job Portal Check', status: 'danger', detail: 'No presence on any job portal' },
      { name: 'Grammar & Tone', status: 'warn', detail: 'Multiple grammatical errors' },
      { name: 'Contact Info', status: 'danger', detail: 'Invalid phone number format' },
    ],
    redFlags: [
      'Asks for personal banking details upfront',
      'No interview process mentioned',
      'Uses Gmail for official communication',
      'No company website exists',
      'Offers unrealistic compensation package'
    ],
    confidence: 98
  },
];

export function ScanProvider({ children }) {
  const [scans, setScans] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setScans(JSON.parse(saved));
    } else {
      setScans(DEMO_SCANS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_SCANS));
    }
  }, []);

  const saveScans = useCallback((newScans) => {
    setScans(newScans);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newScans));
  }, []);

  const addScan = useCallback((scan) => {
    const newScan = { ...scan, id: 'scan-' + Date.now(), date: new Date().toISOString() };
    const updated = [newScan, ...scans];
    saveScans(updated);
    return newScan;
  }, [scans, saveScans]);

  const deleteScan = useCallback((id) => {
    saveScans(scans.filter(s => s.id !== id));
  }, [scans, saveScans]);

  const deleteMultiple = useCallback((ids) => {
    saveScans(scans.filter(s => !ids.includes(s.id)));
  }, [scans, saveScans]);

  const getScan = useCallback((id) => {
    return scans.find(s => s.id === id);
  }, [scans]);

  const stats = {
    totalScans: scans.length,
    scamsDetected: scans.filter(s => s.status === 'scam').length,
    safeOffers: scans.filter(s => s.status === 'safe').length,
    suspicious: scans.filter(s => s.status === 'suspicious').length,
    accuracyRate: 98.3,
  };

  return (
    <ScanContext.Provider value={{ scans, addScan, deleteScan, deleteMultiple, getScan, stats }}>
      {children}
    </ScanContext.Provider>
  );
}

export function useScans() {
  const ctx = useContext(ScanContext);
  if (!ctx) throw new Error('useScans must be used within a ScanProvider');
  return ctx;
}
