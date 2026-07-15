// src/components/Hero/Hero.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { profileData } from '../../data/profile';
import './Hero.css';

const Hero = () => {
  const { name, title, tagline, profileImage } = profileData.personal;

  const handleScrollToProjects = () => {
    const target = document.querySelector('#projects');
    if (target) {
      const offset = target.offsetTop - 95;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section" id="home">
      <div className="hero-container">
        {/* Top: Centered Profile Photo */}
        <motion.div 
          className="hero-image-wrapper"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero-image-frame">
            <img 
              src={profileImage} 
              alt={name} 
              className="hero-profile-img" 
            />
          </div>
        </motion.div>

        {/* Bottom: Centered Text and Action Button */}
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          <span className="hero-welcome">WELCOME TO MY PORTFOLIO</span>
          <h1 className="hero-name">{name}</h1>
          <h2 className="hero-title">{title}</h2>
          <p className="hero-tagline">{tagline}</p>
          
          <div className="hero-actions">
            <button 
              onClick={handleScrollToProjects} 
              className="hero-primary-btn"
            >
              View Projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <polyline points="19 12 12 19 5 12"></polyline>
              </svg>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;