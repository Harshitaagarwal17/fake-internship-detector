import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiOutlineMagnifyingGlass, HiOutlineTrash, HiOutlineFunnel, 
  HiOutlineDocumentText, HiOutlineCamera, HiOutlineDocumentArrowUp 
} from 'react-icons/hi2';
import { useScans } from '../contexts/ScanContext';

export default function History() {
  const { scans, deleteMultiple } = useScans();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedIds, setSelectedIds] = useState(new Set());

  const filteredScans = scans.filter(scan => {
    const matchesSearch = scan.companyName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || scan.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const toggleSelect = (id, e) => {
    e.stopPropagation();
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) newSelected.delete(id);
    else newSelected.add(id);
    setSelectedIds(newSelected);
  };

  const handleBulkDelete = () => {
    if (window.confirm(`Delete ${selectedIds.size} selected scans?`)) {
      deleteMultiple([...selectedIds]);
      setSelectedIds(new Set());
    }
  };

  const getIcon = (type) => {
    if (type === 'screenshot') return <HiOutlineCamera />;
    if (type === 'pdf') return <HiOutlineDocumentArrowUp />;
    return <HiOutlineDocumentText />;
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-heading)', marginBottom: '6px' }}>Scan History</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Review your past analysis reports.</p>
        </div>
        
        {selectedIds.size > 0 && (
          <button onClick={handleBulkDelete} className="btn-danger" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
            <HiOutlineTrash /> Delete Selected ({selectedIds.size})
          </button>
        )}
      </div>

      <div className="glass-card-static" style={{ padding: '20px', marginBottom: '24px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '250px', position: 'relative' }}>
          <HiOutlineMagnifyingGlass style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            className="input-field" 
            placeholder="Search company name..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '44px' }}
          />
        </div>
        <div style={{ width: '200px', position: 'relative' }}>
          <HiOutlineFunnel style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', zIndex: 1 }} />
          <select 
            className="input-field" 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            style={{ paddingLeft: '44px', appearance: 'none' }}
          >
            <option value="all">All Verdicts</option>
            <option value="scam">Scam Detected</option>
            <option value="suspicious">Suspicious</option>
            <option value="safe">Likely Safe</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
        <AnimatePresence>
          {filteredScans.map((scan) => (
            <motion.div
              key={scan.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <div 
                className="glass-card" 
                onClick={() => navigate(`/scan/results/${scan.id}`)}
                style={{ padding: '24px', cursor: 'pointer', height: '100%', position: 'relative', borderTop: `4px solid var(--accent-${scan.status === 'scam' ? 'danger' : scan.status === 'safe' ? 'safe' : 'warn'})` }}
              >
                <div style={{ position: 'absolute', top: '16px', right: '16px' }}>
                  <input 
                    type="checkbox" 
                    checked={selectedIds.has(scan.id)}
                    onChange={(e) => toggleSelect(scan.id, e)}
                    onClick={(e) => e.stopPropagation()}
                    style={{ cursor: 'pointer', width: '18px', height: '18px', accentColor: 'var(--accent-teal)' }}
                  />
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', paddingRight: '30px' }}>
                  <h3 style={{ fontSize: '1.1rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {scan.companyName}
                  </h3>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '16px', fontFamily: 'var(--font-mono)' }}>
                  {getIcon(scan.submissionType)}
                  <span style={{ textTransform: 'capitalize' }}>{scan.submissionType}</span>
                  <span>•</span>
                  <span>{new Date(scan.date).toLocaleDateString()}</span>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 'auto' }}>
                  <span className={`badge badge-${scan.status}`}>{scan.status}</span>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>Score</div>
                    <div style={{ 
                      fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700, lineHeight: 1,
                      color: `var(--accent-${scan.status === 'scam' ? 'danger' : scan.status === 'safe' ? 'safe' : 'warn'})`
                    }}>
                      {scan.score}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      
      {filteredScans.length === 0 && (
        <div style={{ padding: '60px 20px', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>No scans found matching your filters.</p>
        </div>
      )}
    </motion.div>
  );
}
