import React from 'react';
import { motion } from 'framer-motion';
import { FaWater, FaHeartbeat, FaBook, FaHandsHelping } from 'react-icons/fa';
import UpcomingProjects from '../components/UpcomingProjects';

const Upcoming = () => {
  const projects = [
    { name: 'Community Water Access Expansion', category: 'WASH', progress: 70, icon: <FaWater />, color: '#4A90E2' },
    { name: 'Preventive Care Awareness Campaign', category: 'Health', progress: 50, icon: <FaHeartbeat />, color: '#FF9800' },
    { name: 'Youth Skills Development Program', category: 'Education', progress: 30, icon: <FaBook />, color: '#4CAF50' },
    { name: 'Vulnerable Households Support Network', category: 'Social Welfare', progress: 60, icon: <FaHandsHelping />, color: '#2D5A27' },
  ];

  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#F5F5F5' }}>
      {/* Hero Header */}
      <motion.section
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ background: 'linear-gradient(to right, #2D5A27, #4A90E2, #4CAF50)', color: 'white', padding: '4rem 2rem', textAlign: 'center' }}
      >
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>Upcoming Projects</h1>
        <p style={{ fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
          Discover our innovative initiatives in WASH, Health, Education, and Social Welfare. Track progress and join us in building resilient communities in Isiolo.
        </p>
      </motion.section>

      {/* Projects Section */}
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '2rem' }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <p style={{ fontSize: '1.125rem', color: '#666', textAlign: 'center', marginBottom: '2rem' }}>
            Explore our initiatives in WASH, Health, Education, and Social Welfare.
          </p>
          <UpcomingProjects projects={projects} />
        </motion.div>
      </div>
    </main>
  );
};

export default Upcoming;