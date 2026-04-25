import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{
      padding: '50px 5% 30px',
      borderTop: '1px solid var(--glass-border)',
      background: 'rgba(5,8,18,0.9)',
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '40px' }}>

          {/* Brand */}
          <div>
            <div style={{ fontFamily: 'Outfit', fontSize: '1.8rem', fontWeight: '800', marginBottom: '12px' }}>
              <span className="gradient-text">Agri</span>Route AI
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
              Smart software-based agricultural transport coordination for the North Eastern Region of India.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{ color: 'var(--primary)', marginBottom: '14px', fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Project</h4>
            {['#problem', '#solution', '#features', '#how-it-works', '#impact'].map(href => (
              <a key={href} href={href} style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '8px', textDecoration: 'none', transition: 'color 0.3s' }}
                onMouseOver={e => e.target.style.color = 'white'}
                onMouseOut={e => e.target.style.color = 'var(--text-muted)'}>
                {href.replace('#', '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </a>
            ))}
          </div>

          {/* Tech */}
          <div>
            <h4 style={{ color: 'var(--accent)', marginBottom: '14px', fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Stack</h4>
            {['React.js + Vite', 'Node.js (API Layer)', 'MongoDB', 'Distance Clustering', 'Nearest-Neighbor Routing'].map(t => (
              <div key={t} style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '6px' }}>• {t}</div>
            ))}
          </div>

          {/* Platform CTA */}
          <div>
            <h4 style={{ color: '#f59e0b', marginBottom: '14px', fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Platform</h4>
            <Link to="/dashboard" style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, var(--secondary), var(--primary))',
              color: '#000',
              fontWeight: '700',
              padding: '10px 20px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontSize: '0.9rem',
              marginBottom: '12px',
            }}>
              🚀 Launch Live Demo
            </Link>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
              Try the AgriRoute AI dashboard with live clustering and route optimization.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          paddingTop: '20px',
          borderTop: '1px solid var(--glass-border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px',
        }}>
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.82rem' }}>
            © {new Date().getFullYear()} AgriRoute AI — Built for Smart Agricultural Logistics in NER
          </p>
          <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.78rem' }}>
            Algorithms: Distance Clustering · Nearest Neighbor · Cost Splitting
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
