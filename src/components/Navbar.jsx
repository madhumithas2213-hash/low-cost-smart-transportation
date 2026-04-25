import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, BarChart2 } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home',           href: '#home' },
    { name: 'Problem',        href: '#problem' },
    { name: 'Solution',       href: '#solution' },
    { name: 'Features',       href: '#features' },
    { name: 'Tech',           href: '#tech' },
    { name: 'Impact',         href: '#impact' },
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container container">
        <a href="#home" className="logo">
          <span className="gradient-text">Agri</span>Route
        </a>

        <div className="desktop-menu">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link">
              {link.name}
            </a>
          ))}

          {/* CTA button to dashboard */}
          <Link to="/dashboard" className="nav-dashboard-btn">
            <BarChart2 size={15} />
            Live Demo
          </Link>
        </div>

        <div className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </div>
      </div>

      {isOpen && (
        <div className="mobile-menu glass-panel">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="mobile-nav-link" onClick={() => setIsOpen(false)}>
              {link.name}
            </a>
          ))}
          <Link to="/dashboard" className="mobile-nav-link" style={{ color: 'var(--primary)' }} onClick={() => setIsOpen(false)}>
            🚀 Live Demo Platform
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
