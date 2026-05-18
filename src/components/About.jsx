import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="container" style={{ padding: '8rem 1.5rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
        
        {/* Image Side */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          style={{ position: 'relative' }}
        >
          <div className="glass-card" style={{ padding: '1rem', position: 'relative', zIndex: 2 }}>
            <img 
              src="/graduate.png" 
              alt="Graduate Portrait" 
              style={{ borderRadius: '12px', width: '100%', height: 'auto', filter: 'contrast(1.1) brightness(0.9)' }}
            />
          </div>
          
          {/* Decorative Elements */}
          <div style={{ 
            position: 'absolute', 
            top: '-20px', 
            left: '-20px', 
            width: '100px', 
            height: '100px', 
            borderTop: '2px solid var(--accent-gold)', 
            borderLeft: '2px solid var(--accent-gold)', 
            zIndex: 1 
          }}></div>
          <div style={{ 
            position: 'absolute', 
            bottom: '-20px', 
            right: '-20px', 
            width: '100px', 
            height: '100px', 
            borderBottom: '2px solid var(--accent-gold)', 
            borderRight: '2px solid var(--accent-gold)', 
            zIndex: 1 
          }}></div>
        </motion.div>

        {/* Text Side */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span className="section-subtitle">The Journey</span>
          <h2 className="mb-4">Years of Dedication, <br/><span className="text-gold">A Lifetime of Impact.</span></h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', color: 'var(--text-secondary)' }}>
            <p>
              From late night study sessions in the library to challenging final year projects, the journey has been nothing short of transformative. I am incredibly grateful for the friends, mentors, and family who have supported me along this path.
            </p>
            <p>
              As I step into the next chapter of my career as a Software Engineer, I want to take a moment to celebrate this milestone with the people who mean the most to me.
            </p>
            
            <div style={{ marginTop: '1rem', borderLeft: '3px solid var(--accent-gold)', paddingLeft: '1.5rem' }}>
              <p style={{ fontStyle: 'italic', fontFamily: 'var(--font-heading)', fontSize: '1.3rem', color: 'var(--text-primary)' }}>
                "The future belongs to those who believe in the beauty of their dreams."
              </p>
              <span style={{ fontSize: '0.9rem', color: 'var(--accent-gold)', marginTop: '0.5rem', display: 'block', letterSpacing: '1px' }}>— ELEANOR ROOSEVELT</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
