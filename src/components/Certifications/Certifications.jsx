// src/components/Certifications/Certifications.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { profileData } from '../../data/profile';
import './Certifications.css';

const Certifications = () => {
  const certifications = profileData.certifications;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="certifications-section" id="certifications">
      <div className="certifications-container">
        <div className="section-header-block">
          <span className="section-pre-title">CREDENTIALS</span>
          <h2 className="section-main-title">Certifications</h2>
          <div className="section-title-line"></div>
        </div>

        <motion.div 
          className="certifications-list"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {certifications.map((cert, index) => (
            <motion.div 
              className="cert-card" 
              key={index}
              variants={cardVariants}
              whileHover={{ y: -2 }}
            >
              <div className="cert-badge-icon">{cert.badge}</div>
              <div className="cert-info">
                <h3 className="cert-title">{cert.title}</h3>
                <div className="cert-issuer">{cert.issuer}</div>
                <div className="cert-meta">
                  <span className="cert-date">Issued: {cert.issueDate}</span>
                  {cert.license && (
                    <span className="cert-license">ID: {cert.license}</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;