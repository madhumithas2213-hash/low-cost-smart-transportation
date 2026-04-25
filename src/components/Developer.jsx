import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Mail } from 'lucide-react';

const Developer = () => {
  return (
    <section id="developer" className="section">
      <div className="container">
        <h2 className="section-title">Developer & Innovator</h2>
        
        <div className="glass-panel" style={{ padding: '40px', maxWidth: '800px', margin: '0 auto', display: 'flex', gap: '30px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ width: '150px', height: '150px', borderRadius: '50%', background: 'linear-gradient(45deg, var(--primary), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', fontWeight: 'bold', color: '#fff', flexShrink: 0 }}>
            MS
          </div>
          
          <div style={{ flex: 1, minWidth: '250px' }}>
            <h3 style={{ fontSize: '2rem', marginBottom: '5px' }}>Madhumitha S</h3>
            <p style={{ color: 'var(--primary)', fontWeight: '500', marginBottom: '15px' }}>Developer / Data Analyst</p>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
              Passionate about leveraging technology to solve real-world problems. Specialized in creating data-driven applications, beautiful user interfaces, and conceptualizing smart IoT solutions for agriculture.
            </p>
            
            <div style={{ display: 'flex', gap: '20px', fontSize: '1.8rem' }}>
              <a href="#" style={{ color: 'var(--text-main)', transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color='var(--primary)'} onMouseOut={e => e.target.style.color='var(--text-main)'}><FaGithub /></a>
              <a href="#" style={{ color: 'var(--text-main)', transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color='var(--primary)'} onMouseOut={e => e.target.style.color='var(--text-main)'}><FaLinkedin /></a>
              <a href="mailto:madhumitha@example.com" style={{ color: 'var(--text-main)', transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color='var(--primary)'} onMouseOut={e => e.target.style.color='var(--text-main)'}><Mail size={28} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Developer;
