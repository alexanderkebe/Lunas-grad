import React from 'react';

const Footer = () => {
  return (
    <footer style={{ padding: '4rem 0 2rem', borderTop: '1px solid var(--glass-border)', marginTop: '4rem', background: 'var(--bg-secondary)' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <h2 className="text-gold mb-4" style={{ fontSize: '2rem' }}>Elias Anderson</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Class of 2026</p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '3rem' }}>
          <a href="#about" style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>The Journey</a>
          <a href="#details" style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Event Details</a>
          <a href="#rsvp" style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>RSVP</a>
        </div>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
          &copy; {new Date().getFullYear()} Elias Anderson. All Rights Reserved. <br/>
          Crafted with elegance for a momentous occasion.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
