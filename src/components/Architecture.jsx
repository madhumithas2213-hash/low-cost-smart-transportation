import React from 'react';
import { ArrowRight } from 'lucide-react';

const Architecture = () => {
  return (
    <section id="architecture" className="section bg-black/40">
      <div className="container">
        <h2 className="section-title">System Architecture</h2>
        <div className="glass-panel" style={{ padding: '50px', position: 'relative' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', alignItems: 'center' }}>
            
            {/* Top Row: Physical Flow */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap', justifyContent: 'center', width: '100%' }}>
              <div className="arch-box" style={boxStyle}>Remote Farm</div>
              <ArrowRight className="text-gray-500" />
              <div className="arch-box" style={{...boxStyle, borderColor: 'var(--primary)'}}>Collection Hub</div>
              <ArrowRight className="text-gray-500" />
              <div className="arch-box" style={{...boxStyle, borderColor: 'var(--accent)'}}>Smart Transport Unit</div>
              <ArrowRight className="text-gray-500" />
              <div className="arch-box" style={boxStyle}>Motorable Road</div>
            </div>

            {/* Vertical Flow lines (Conceptual) */}
            <div style={{ display: 'flex', gap: '150px', color: 'rgba(255,255,255,0.2)' }}>
              <div>&uarr; IoT Data &darr;</div>
              <div>&uarr; Telemetry &darr;</div>
            </div>

            {/* Bottom Row: Digital Flow */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap', justifyContent: 'center', width: '100%' }}>
              <div className="arch-box" style={{...boxStyle, background: 'rgba(0, 242, 254, 0.1)'}}>IoT Gateway</div>
              <ArrowRight className="text-gray-500" />
              <div className="arch-box" style={{...boxStyle, background: 'rgba(0, 242, 254, 0.1)'}}>Analytics Engine</div>
              <ArrowRight className="text-gray-500" />
              <div className="arch-box" style={{...boxStyle, background: 'rgba(0, 242, 254, 0.1)'}}>Dashboard & App</div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

const boxStyle = {
  padding: '15px 25px',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '8px',
  background: 'rgba(20,25,40,0.8)',
  fontWeight: '500',
  textAlign: 'center',
  minWidth: '150px'
};

export default Architecture;
