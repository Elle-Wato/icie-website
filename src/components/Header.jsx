import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaBlog, FaProjectDiagram } from 'react-icons/fa';

const Header = () => {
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
            .header-nav { flex-direction: column; gap: 1rem; }
            .header-logo { height: 60px; font-size: 1.25rem; }
          }
        `}
      </style>
      <header style={{ backgroundColor: '#2D5A27', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', padding: isMobile ? '1rem' : '1rem', position: 'sticky', top: 0, zIndex: 10 }}>
        <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '80rem', margin: '0 auto', color: 'white', flexDirection: isMobile ? 'column' : 'row' }}>
          {/* Logo and Title */}
          <Link to="/" style={{ textDecoration: 'none', color: 'white', display: 'flex', alignItems: 'center', transition: 'opacity 0.3s' }} onMouseOver={(e) => e.target.style.opacity = '0.8'} onMouseOut={(e) => e.target.style.opacity = '1'}>
            <img
              src="/images/logo.png"
              alt="Isiolo Resilience and Social Transformation CBO Logo"
              style={{ height: isMobile ? '60px' : '80px', width: 'auto', marginRight: isMobile ? '0.5rem' : '1rem' }}
            />
            <span style={{ fontSize: isMobile ? '1.25rem' : '1.5rem', fontWeight: 'bold' }}>IRST</span>
          </Link>
          
          {/* Navigation Links */}
          <ul style={{ display: 'flex', listStyle: 'none', gap: isMobile ? '1rem' : '1.5rem', flexDirection: isMobile ? 'column' : 'row' }}>
            <li>
              <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'white', transition: 'color 0.3s', minHeight: '44px', minWidth: '44px', justifyContent: 'center' }} onMouseOver={(e) => e.target.style.color = '#FFC107'} onMouseOut={(e) => e.target.style.color = 'white'}>
                <FaHome style={{ marginRight: '0.25rem' }} /> Home
              </Link>
            </li>
            <li>
              <Link to="/blog" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'white', transition: 'color 0.3s', minHeight: '44px', minWidth: '44px', justifyContent: 'center' }} onMouseOver={(e) => e.target.style.color = '#FFC107'} onMouseOut={(e) => e.target.style.color = 'white'}>
                <FaBlog style={{ marginRight: '0.25rem' }} /> Blog
              </Link>
            </li>
            <li>
              <Link to="/upcoming" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'white', transition: 'color 0.3s', minHeight: '44px', minWidth: '44px', justifyContent: 'center' }} onMouseOver={(e) => e.target.style.color = '#FFC107'} onMouseOut={(e) => e.target.style.color = 'white'}>
                <FaProjectDiagram style={{ marginRight: '0.25rem' }} /> Upcoming Projects
              </Link>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
};

export default Header;