import React, { useState } from 'react';
import { motion } from 'framer-motion';

const RSVP = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    attending: 'yes',
    guests: '0',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, send to backend.
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', attending: 'yes', guests: '0', message: '' });
    }, 5000);
  };

  return (
    <section id="rsvp" className="container" style={{ padding: '8rem 1.5rem', position: 'relative' }}>
      <div className="glow-orb animate-float" style={{ width: '500px', height: '500px', top: '10%', left: '-10%', background: 'rgba(212, 175, 55, 0.08)' }}></div>
      
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="section-title"
        >
          <span className="section-subtitle">Join The Celebration</span>
          <h2>RSVP <span className="text-gold">Here</span></h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>
            Please respond by June 1st, 2026.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="glass-card" style={{ padding: '3rem' }}>
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(212, 175, 55, 0.2)', margin: '0 auto 2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <h3 className="text-gold mb-3">Thank You!</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Your RSVP has been successfully received. We look forward to celebrating with you.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Full Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required 
                    value={formData.name} 
                    onChange={handleChange} 
                    className="glass-input" 
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Email Address *</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required 
                    value={formData.email} 
                    onChange={handleChange} 
                    className="glass-input" 
                    placeholder="Enter your email"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div>
                    <label htmlFor="attending" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Attending?</label>
                    <select 
                      id="attending" 
                      name="attending" 
                      value={formData.attending} 
                      onChange={handleChange} 
                      className="glass-input"
                      style={{ appearance: 'none' }}
                    >
                      <option value="yes" style={{ color: '#000' }}>Joyfully Accepts</option>
                      <option value="no" style={{ color: '#000' }}>Regretfully Declines</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="guests" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Additional Guests</label>
                    <select 
                      id="guests" 
                      name="guests" 
                      value={formData.guests} 
                      onChange={handleChange} 
                      className="glass-input"
                      style={{ appearance: 'none' }}
                      disabled={formData.attending === 'no'}
                    >
                      <option value="0" style={{ color: '#000' }}>0 Guests</option>
                      <option value="1" style={{ color: '#000' }}>1 Guest</option>
                      <option value="2" style={{ color: '#000' }}>2 Guests</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Message for the Graduate (Optional)</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows="4" 
                    value={formData.message} 
                    onChange={handleChange} 
                    className="glass-input" 
                    placeholder="Leave a congratulatory note..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
                  Submit RSVP
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RSVP;
