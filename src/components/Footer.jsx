import React, { useState, useEffect } from 'react';
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';

const Footer = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <>
      <style>
        {`
          @media (max-width: 768px) {
            .footer-grid { grid-template-columns: 1fr; gap: 1.5rem; }
            .footer-section { text-align: center; }
          }
        `}
      </style>
      <footer style={{ backgroundColor: '#1B3A2E', color: 'white', padding: isMobile ? '1.5rem' : '2rem', marginTop: 'auto' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(250px, 1fr))', gap: isMobile ? '1.5rem' : '2rem' }}>
          <div className="footer-section">
            <h4 style={{ fontSize: isMobile ? '1rem' : '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>ISIOLO RESILIENCE AND SOCIAL TRANSFORMATION CBO</h4>
            <p style={{ fontSize: isMobile ? '0.8rem' : '0.875rem' }}>Empowering communities through WASH, health, education, and social welfare.</p>
          </div>
          <div className="footer-section">
            <h4 style={{ fontSize: isMobile ? '1rem' : '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Contact Us</h4>
            <p style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem', fontSize: isMobile ? '0.8rem' : '0.875rem', justifyContent: isMobile ? 'center' : 'flex-start' }}><FaEnvelope style={{ marginRight: '0.5rem' }} /> info@irst.org</p>
            <p style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem', fontSize: isMobile ? '0.8rem' : '0.875rem', justifyContent: isMobile ? 'center' : 'flex-start' }}><FaPhone style={{ marginRight: '0.5rem' }} /> +254 XXX XXX XXX</p>
            <p style={{ display: 'flex', alignItems: 'center', fontSize: isMobile ? '0.8rem' : '0.875rem', justifyContent: isMobile ? 'center' : 'flex-start' }}><FaMapMarkerAlt style={{ marginRight: '0.5rem' }} /> Isiolo, Kenya</p>
          </div>
          <div className="footer-section">
            <h4 style={{ fontSize: isMobile ? '1rem' : '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Follow Us</h4>
            <p style={{ fontSize: isMobile ? '0.8rem' : '0.875rem' }}>Stay updated on our initiatives.</p>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem', borderTop: '1px solid #F5F5F5', paddingTop: '1rem' }}>
          <p style={{ fontSize: isMobile ? '0.8rem' : '0.875rem' }}>&copy; {new Date().getFullYear()} IRST. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;