








import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();
  const isLinkActive = (path) => location.pathname === path;

  return (
    <nav style={styles.navbar}>
      <div style={styles.navContainer}>
        <Link to="/" style={styles.logo}>
          SafeVoice<span style={{ color: '#60a5fa' }}></span>
        </Link>

        <div style={styles.navLinks}>
          <Link to="/" style={{...styles.link, ...(isLinkActive('/') ? styles.activeLink : {})}}>Home</Link>
          <Link to="/about" style={{...styles.link, ...(isLinkActive('/about') ? styles.activeLink : {})}}>About Project</Link>
          
        </div>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    backgroundColor: 'rgba(30, 41, 59, 0.7)', // Translucent Midnight Slate
    backdropFilter: 'blur(12px)', // Super premium glass effect
    WebkitBackdropFilter: 'blur(12px)',
    padding: '16px 40px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)', // High-end subtle line separator
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  },
  navContainer: {
    maxWidth: '1100px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    color: '#ffffff',
    fontSize: '1.4rem',
    fontWeight: '800',
    textDecoration: 'none',
    letterSpacing: '-0.5px',
  },
  navLinks: {
    display: 'flex',
    gap: '24px',
  },
  link: {
    color: '#94a3b8',
    textDecoration: 'none',
    fontWeight: '500',
    fontSize: '0.95rem',
    transition: 'color 0.2s ease',
  },
  activeLink: {
    color: '#60a5fa',
    fontWeight: '600',
  },
};

export default Navbar;

















