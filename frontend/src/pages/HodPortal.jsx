import React from 'react';
import { Compass } from 'lucide-react';
import useHodPortal from './useHodPortal';
import HodAnalytics from './HodAnalytics';
import HodInfractions from './HodInfractions';

const HodPortal = () => {
  const h = useHodPortal();

  return (
    <div>
      <div className="page-header" style={{ marginBottom: '20px' }}>
        <div>
          <div className="cyber-badge" style={{ marginBottom: '8px' }}>
            <Compass size={12} style={{ marginRight: '4px' }} /> DEPARTMENT ADMINISTRATION CENTER
          </div>
          <h1 className="page-title">
            HOD <span>{h.mode === 'analytics' ? 'Analytics Board' : 'Proctor Auditor'}</span>
          </h1>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => h.setMode('analytics')} className="btn-cyber-outline"
            style={{ background: h.mode === 'analytics' ? 'rgba(0,191,255,0.1)' : 'transparent', padding: '8px 16px', fontSize: '12px' }}>
            Analytics
          </button>
          <button onClick={() => h.setMode('infractions')} className="btn-cyber-outline"
            style={{ background: h.mode === 'infractions' ? 'rgba(0,191,255,0.1)' : 'transparent', padding: '8px 16px', fontSize: '12px' }}>
            Security Flags
          </button>
        </div>
      </div>

      {h.mode === 'analytics'
        ? <HodAnalytics selectedDept={h.selectedDept} setSelectedDept={h.setSelectedDept} reportData={h.reportData} departments={h.departments} />
        : <HodInfractions selectedDept={h.selectedDept} setSelectedDept={h.setSelectedDept} infractions={h.infractions} departments={h.departments} />
      }
    </div>
  );
};

export default HodPortal;
