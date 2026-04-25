import React from 'react';

const TechStack = () => {
  return (
    <section id="tech" className="section">
      <div className="container text-center">
        <h2 className="section-title">Technology Stack</h2>
        <div className="glass-panel" style={{ padding: '40px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
          <div>
            <h3 style={{ color: 'var(--primary)', marginBottom: '10px' }}>Frontend</h3>
            <p>React.js, Vite, Framer Motion</p>
          </div>
          <div>
            <h3 style={{ color: 'var(--accent)', marginBottom: '10px' }}>Backend</h3>
            <p>Node.js, Express (Conceptual)</p>
          </div>
          <div>
            <h3 style={{ color: '#f59e0b', marginBottom: '10px' }}>Analytics</h3>
            <p>Python, SQL, Pandas</p>
          </div>
          <div>
            <h3 style={{ color: '#8b5cf6', marginBottom: '10px' }}>IoT Simulation</h3>
            <p>LoRaWAN, Arduino (Conceptual)</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
