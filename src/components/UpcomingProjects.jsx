import React from 'react';
import { motion } from 'framer-motion';

const UpcomingProjects = ({ projects }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
    {projects.map((project, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.2, duration: 0.5 }}
        style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', borderLeft: `4px solid ${project.color}`, transition: 'box-shadow 0.3s' }}
        onMouseOver={(e) => e.target.style.boxShadow = '0 8px 12px rgba(0,0,0,0.15)'}
        onMouseOut={(e) => e.target.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)'}
      >
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
          <div style={{ color: project.color, fontSize: '2rem', marginRight: '1rem' }}>{project.icon}</div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#1B3A2E' }}>{project.name}</h3>
        </div>
        <p style={{ fontSize: '0.875rem', color: '#666', marginBottom: '1rem' }}>{project.category}</p>
        <div style={{ width: '100%', backgroundColor: '#F5F5F5', borderRadius: '8px', height: '8px', marginBottom: '0.5rem' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${project.progress}%` }}
            transition={{ duration: 1, delay: 0.5 }}
            style={{ background: `linear-gradient(to right, ${project.color}, #81C784)`, height: '8px', borderRadius: '8px' }}
          ></motion.div>
        </div>
        <p style={{ fontSize: '0.875rem', color: '#1B3A2E', fontWeight: '500' }}>{project.progress}% Complete</p>
      </motion.div>
    ))}
  </div>
);

export default UpcomingProjects;