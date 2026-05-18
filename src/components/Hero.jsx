import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section 
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ padding: 0 }}
    >
      {/* Background Parallax Layer */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 w-full h-full z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0b]/80 to-[#0a0a0b] z-10"></div>
        <img 
          src="/hero_bg.png" 
          alt="Graduation Background" 
          className="w-full h-full object-cover object-center opacity-40 mix-blend-luminosity"
        />
      </motion.div>

      {/* Floating Gold Orbs */}
      <div className="glow-orb" style={{ width: '400px', height: '400px', top: '10%', left: '20%', background: 'rgba(212, 175, 55, 0.15)' }}></div>
      <div className="glow-orb animate-float" style={{ width: '600px', height: '600px', bottom: '-10%', right: '-10%', background: 'rgba(170, 138, 41, 0.1)' }}></div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-gold font-body tracking-[0.3em] uppercase text-sm md:text-base mb-6 block"
        >
          Class of 2026
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="font-heading font-light mb-4"
          style={{ textShadow: '0 10px 30px rgba(0,0,0,0.8)' }}
        >
          Elias Anderson
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-text-secondary font-body font-light text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          Join us in celebrating the achievement of a milestone. <br/>
          Master of Science in Computer Science.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
        >
          <a href="#rsvp" className="btn btn-primary" style={{ padding: '1.2rem 3rem' }}>
            RSVP Now
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 z-20 animate-float"
      >
        <a href="#about" className="text-gold opacity-70 hover:opacity-100 transition-opacity flex flex-col items-center">
          <span className="text-xs uppercase tracking-widest mb-2 font-body">Scroll</span>
          <ChevronDown size={24} />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
