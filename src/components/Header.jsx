import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaBlog, FaProjectDiagram } from 'react-icons/fa';

const Header = () => (
  <header style={{ backgroundColor: '#2D5A27', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', padding: '1rem', position: 'sticky', top: 0, zIndex: 10 }}>
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '80rem', margin: '0 auto', color: 'white' }}>
      {/* Logo and Title */}
      <Link to="/" style={{ textDecoration: 'none', color: 'white', display: 'flex', alignItems: 'center', transition: 'opacity 0.3s' }} onMouseOver={(e) => e.target.style.opacity = '0.8'} onMouseOut={(e) => e.target.style.opacity = '1'}>
        <img
          src="/images/logo.png" // Fixed path: Use /images/logo.png if in public/images/, or /logo.png if in public/
          alt="ICIE Logo - ISIOLO COMMUNITY EMPOWERMENT INITIATIVE"
          style={{ height: '120px', width: 'auto', marginRight: '1rem' }} // Increased height to 80px for better visibility; adjust as needed
        />
        <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>ICIE</span>
      </Link>
      
      {/* Navigation Links */}
      <ul style={{ display: 'flex', listStyle: 'none', gap: '1.5rem' }}>
        <li>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'white', transition: 'color 0.3s' }} onMouseOver={(e) => e.target.style.color = '#FFC107'} onMouseOut={(e) => e.target.style.color = 'white'}>
            <FaHome style={{ marginRight: '0.25rem' }} /> Home
          </Link>
        </li>
        <li>
          <Link to="/blog" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'white', transition: 'color 0.3s' }} onMouseOver={(e) => e.target.style.color = '#FFC107'} onMouseOut={(e) => e.target.style.color = 'white'}>
            <FaBlog style={{ marginRight: '0.25rem' }} /> Blog
          </Link>
        </li>
        <li>
          <Link to="/upcoming" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'white', transition: 'color 0.3s' }} onMouseOver={(e) => e.target.style.color = '#FFC107'} onMouseOut={(e) => e.target.style.color = 'white'}>
            <FaProjectDiagram style={{ marginRight: '0.25rem' }} /> Upcoming Projects
          </Link>
        </li>
      </ul>
    </nav>
  </header>
);

export default Header;