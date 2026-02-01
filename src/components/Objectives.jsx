import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWater, FaHeartbeat, FaBook, FaHandsHelping, FaChevronDown, FaChevronUp } from 'react-icons/fa';

const Objectives = () => {
  const [expanded, setExpanded] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const objectives = [
    { id: 1, title: 'Improve WASH Services', details: 'Enhance access to clean water, sanitation, and hygiene promotion through community-led initiatives.', icon: <FaWater />, color: '#4A90E2' },
    { id: 2, title: 'Strengthen Health Awareness', details: 'Promote health education, preventive care, and access to essential health information.', icon: <FaHeartbeat />, color: '#FF9800' },
    { id: 3, title: 'Support Education', details: 'Provide school retention programs, learning support, and youth development initiatives.', icon: <FaBook />, color: '#4CAF50' },
    { id: 4, title: 'Promote Social Welfare', details: 'Offer protection, community support, and empowerment for vulnerable groups.', icon: <FaHandsHelping />, color: '#2D5A27' },
  ];

  return (
    <>
      <style>
        {`
          @media (max-width: 768px) {
            .objectives-grid { grid-template-columns: 1fr; gap: 1.5rem; }
            .objective-card { padding: 1.5rem; min-height: 200px; }
          }
        `}
      </style>
      <div id="objectives" style={{ marginTop: '3rem' }}>
        {/* Hero Header */}
        <motion.section
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ background: 'linear-gradient(to right, #2D5A27, #4A90E2, #4CAF50)', color: 'white', padding: isMobile ? '2rem 1rem' : '3rem 2rem', textAlign: 'center', marginBottom: '2rem' }}
        >
          <h3 style={{ fontSize: isMobile ? '2rem' : '2.5rem', fontWeight: 'bold', marginBottom: '1rem', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>Core Objectives</h3>
          <p style={{ fontSize: isMobile ? '1rem' : '1.125rem', maxWidth: '700px', margin: '0 auto', lineHeight: '1.6' }}>
            Our mission drives us to empower communities through targeted initiatives in WASH, Health, Education, and Social Welfare.
          </p>
        </motion.section>

        {/* Objectives Cards */}
        <div className="objectives-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', maxWidth: '80rem', margin: '0 auto', padding: '0 2rem' }}>
          {objectives.map((obj, index) => (
            <motion.div
              key={obj.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              whileHover={!isMobile ? { scale: 1.05 } : {}}
              whileTap={{ scale: 0.95 }}
              className="objective-card"
              style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '16px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', cursor: 'pointer', borderLeft: `6px solid ${obj.color}`, transition: 'all 0.3s', position: 'relative', overflow: 'hidden', minHeight: '200px' }}
              onClick={() => setExpanded(expanded === obj.id ? null : obj.id)}
            >
              {/* Subtle Background Gradient */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: `linear-gradient(135deg, ${obj.color}10, transparent)`, zIndex: 0 }}></div>
              
              {/* Content */}
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <div style={{ color: obj.color, fontSize: isMobile ? '2rem' : '2.5rem', marginRight: '1rem' }}>{obj.icon}</div>
                  <h4 style={{ fontSize: isMobile ? '1.25rem' : '1.5rem', fontWeight: '600', color: '#1B3A2E' }}>{obj.title}</h4>
                </div>
                {expanded === obj.id && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    style={{ color: '#666', lineHeight: '1.7', marginBottom: '1rem' }}
                  >
                    {obj.details}
                  </motion.p>
                )}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ color: obj.color, fontWeight: '500' }}>Learn More</span>
                  {expanded === obj.id ? <FaChevronUp style={{ color: obj.color }} /> : <FaChevronDown style={{ color: obj.color }} />}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Objectives;