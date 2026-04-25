import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="section bg-black/40">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        
        <div style={{ maxWidth: '600px', margin: '0 auto' }} className="glass-panel p-8">
          <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Name</label>
              <input type="text" style={inputStyle} placeholder="Your Name" />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Email</label>
              <input type="email" style={inputStyle} placeholder="your.email@example.com" />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Message</label>
              <textarea style={{...inputStyle, minHeight: '120px'}} placeholder="Your message here..."></textarea>
            </div>
            <button type="button" className="btn btn-primary" style={{ marginTop: '10px' }}>Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

const inputStyle = {
  width: '100%',
  padding: '12px',
  borderRadius: '8px',
  background: 'rgba(0,0,0,0.3)',
  border: '1px solid rgba(255,255,255,0.1)',
  color: 'white',
  outline: 'none',
  fontFamily: 'Inter, sans-serif'
};

export default Contact;
