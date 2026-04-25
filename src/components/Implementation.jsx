import React from 'react';

const Implementation = () => {
  return (
    <section id="implementation" className="section">
      <div className="container">
        <h2 className="section-title">Implementation Details</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          
          <div className="glass-panel" style={{ padding: '30px' }}>
            <div style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '15px', fontWeight: 'bold' }}>01</div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Material Sourcing</h3>
            <p style={{ color: 'var(--text-muted)' }}>Using locally available bamboos, scrap metal, and low-cost pulleys to build the base cart system.</p>
          </div>

          <div className="glass-panel" style={{ padding: '30px' }}>
            <div style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '15px', fontWeight: 'bold' }}>02</div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>IoT Retrofitting</h3>
            <p style={{ color: 'var(--text-muted)' }}>Attaching a ruggedized, battery-operated Arduino + LoRaWAN module to track weight and location.</p>
          </div>

          <div className="glass-panel" style={{ padding: '30px' }}>
            <div style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '15px', fontWeight: 'bold' }}>03</div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Deployment</h3>
            <p style={{ color: 'var(--text-muted)' }}>Setting up cable lines or assisted pathways through the steepest gradients in the NER terrain.</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Implementation;
