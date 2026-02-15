import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowDown } from 'react-icons/fa';

const Hero = () => (
  <section style={{ position: 'relative', textAlign: 'center', padding: '6rem 2rem', background: 'linear-gradient(to bottom right, #2D5A27, #4A90E2, #4CAF50)', color: 'white', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.1)' }}></div>
    <motion.h1
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      style={{ position: 'relative', fontSize: '3rem', fontWeight: 'bold', marginBottom: '1.5rem', textShadow: '2px 2px 4px rgba(0,0,0,0.5)', maxWidth: '800px', margin: '0 auto 1.5rem' }}
    >
      ISIOLO RESILIENCE AND SOCIAL TRANSFORMATION CBO
    </motion.h1>
    <motion.p
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.8 }}
      style={{ position: 'relative', fontSize: '1.25rem', marginBottom: '2rem', maxWidth: '1000px', margin: '0 auto 2rem', lineHeight: '1.6' }}
    >
      An empowered and resilient community with improved livelihoods and equitable access to clean water, quality health services, and strengthened social welfare systems.
    </motion.p>
    <motion.a
      href="#mission"
      initial={{ scale: 0.8 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', backgroundColor: '#FF9800', color: '#1B3A2E', padding: '1rem 2rem', borderRadius: '50px', fontWeight: '600', textDecoration: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', transition: 'background-color 0.3s' }}
      onMouseOver={(e) => e.target.style.backgroundColor = '#FFC107'}
      onMouseOut={(e) => e.target.style.backgroundColor = '#FF9800'}
    >
      Learn More <FaArrowDown style={{ marginLeft: '0.5rem' }} />
    </motion.a>
  </section>
);

export default Hero;