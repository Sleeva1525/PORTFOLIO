// src/components/Internships/Internships.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { profileData } from '../../data/profile';
import './Internships.css';

const Internships = () => {
  const internships = profileData.internships;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="internships-section" id="internships">
      <div className="internships-container">
        <div className="section-header-block">
          <span className="section-pre-title">EXPERIENCE</span>
          <h2 className="section-main-title">Professional Internships</h2>
          <div className="section-title-line"></div>
        </div>

        <motion.div 
          className="internships-timeline"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {internships.map((intern, index) => (
            <motion.div 
              className="intern-card" 
              key={index}
              variants={itemVariants}
            >
              <div className="intern-card-header">
                <span className="intern-duration">{intern.duration}</span>
              </div>
              <div className="intern-card-body">
                <h3 className="intern-role">{intern.role}</h3>
                <div className="intern-company-row">
                  <span className="intern-company-name">{intern.company}</span>
                  <span className="intern-collab-text">({intern.collab})</span>
                </div>
                <p className="intern-details">{intern.details}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Internships;