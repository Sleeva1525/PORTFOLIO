// src/components/Navbar/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { profileData } from '../../data/profile';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      const sections = ['home', 'about', 'skills', 'projects', 'education', 'internships', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 140;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(`#${section}`);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setActiveTab(id);
    const target = document.querySelector(id);
    if (target) {
      const offset = target.offsetTop - 95;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'About', id: '#about' },
    { label: 'Skills', id: '#skills' },
    { label: 'Projects', id: '#projects' },
    { label: 'Education', id: '#education' },
    { label: 'Internships', id: '#internships' },
    { label: 'Certificates', id: '#certifications' },
    { label: 'Contact', id: '#contact' }
  ];

  return (
    <div className="navbar-fixed-container">
      <header className={`navbar-wrapper ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="navbar-container">
          {/* Left Side Logo */}
          <div className="navbar-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            GSK
          </div>

          {/* Sliding Pill Navigation Links */}
          <nav className="nav-menu-links">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`nav-item-link ${activeTab === link.id ? 'active' : ''}`}
              >
                {activeTab === link.id && (
                  <motion.div
                    layoutId="active-pill"
                    className="active-pill-background"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="nav-link-label">{link.label}</span>
              </button>
            ))}
          </nav>

          {/* Right Side Fixed Resume Button (View & Download) */}
          <div className="nav-action-button-wrap">
            <a 
              href="/resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="navbar-resume-btn"
            >
              Resume 
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </a>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Navbar;