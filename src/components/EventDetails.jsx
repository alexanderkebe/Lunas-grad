import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock } from 'lucide-react';

const EventDetails = () => {
  const details = [
    {
      icon: <Calendar size={32} className="text-gold mb-4" />,
      title: "Date",
      desc1: "Saturday, June 20th",
      desc2: "2026",
    },
    {
      icon: <Clock size={32} className="text-gold mb-4" />,
      title: "Time",
      desc1: "Ceremony: 10:00 AM",
      desc2: "Reception: 1:00 PM",
    },
    {
      icon: <MapPin size={32} className="text-gold mb-4" />,
      title: "Location",
      desc1: "Grand Horizon Hotel",
      desc2: "Skyline Ballroom, 45th Floor",
    }
  ];

  return (
    <section id="details" className="container" style={{ padding: '6rem 1.5rem', position: 'relative' }}>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="section-title"
      >
        <span className="section-subtitle">Information</span>
        <h2>Event <span className="text-gold">Details</span></h2>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
        {details.map((detail, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="glass-card text-center"
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          >
            {detail.icon}
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>{detail.title}</h3>
            <p style={{ color: 'var(--text-secondary)', margin: 0 }}>{detail.desc1}</p>
            <p style={{ color: 'var(--text-secondary)', margin: 0 }}>{detail.desc2}</p>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.8 }}
        style={{ marginTop: '4rem', textAlign: 'center' }}
      >
        <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto', background: 'rgba(212, 175, 55, 0.05)' }}>
          <h3 className="text-gold mb-3" style={{ fontSize: '1.8rem' }}>Dress Code</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Formal / Elegant Black Tie. <br/> Please avoid wearing pure white.</p>
        </div>
      </motion.div>
    </section>
  );
};

export default EventDetails;
