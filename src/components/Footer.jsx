import React from 'react';
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';

const Footer = () => (
  <footer style={{ backgroundColor: '#1B3A2E', color: 'white', padding: '2rem', marginTop: 'auto' }}>
    <div style={{ maxWidth: '80rem', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
      <div>
        <h4 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>ISIOLO COMMUNITY EMPOWERMENT INITIATIVE [ICIE]</h4>
        <p style={{ fontSize: '0.875rem' }}>Empowering communities through WASH, health, education, and social welfare.</p>
      </div>
      <div>
        <h4 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Contact Us</h4>
        <p style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem', fontSize: '0.875rem' }}><FaEnvelope style={{ marginRight: '0.5rem' }} /> info@icie.org</p>
        <p style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem', fontSize: '0.875rem' }}><FaPhone style={{ marginRight: '0.5rem' }} /> +254 XXX XXX XXX</p>
        <p style={{ display: 'flex', alignItems: 'center', fontSize: '0.875rem' }}><FaMapMarkerAlt style={{ marginRight: '0.5rem' }} /> Isiolo, Kenya</p>
      </div>
      <div>
        <h4 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Follow Us</h4>
        <p style={{ fontSize: '0.875rem' }}>Stay updated on our initiatives.</p>
      </div>
    </div>
    <div style={{ textAlign: 'center', marginTop: '2rem', borderTop: '1px solid #F5F5F5', paddingTop: '1rem' }}>
      <p style={{ fontSize: '0.875rem' }}>&copy; {new Date().getFullYear()} ICIE. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;