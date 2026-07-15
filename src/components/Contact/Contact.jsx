// src/components/Contact/Contact.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { profileData } from '../../data/profile';
import './Contact.css';

const Contact = () => {
  // Safe destructuring with fallback values to prevent undefined errors
  const email = profileData?.personal?.email || "your.email@example.com";
  const phone = profileData?.personal?.phone || "";
  
  // Checking both common locations (profileData.socials or profileData.personal)
  const github = profileData?.socials?.github || profileData?.personal?.github || "https://github.com";
  const linkedin = profileData?.socials?.linkedin || profileData?.personal?.linkedin || "https://linkedin.com";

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
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="section-header-block">
          <span className="section-pre-title">GET IN TOUCH</span>
          <h2 className="section-main-title">Contact</h2>
          <div className="section-title-line"></div>
        </div>

        <motion.div 
          className="contact-content-card"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.p className="contact-intro-text" variants={itemVariants}>
            Have an exciting opportunity, a complex problem to solve, or just want to discuss software development? Drop me a message!
          </motion.p>

          <div className="contact-details-list">
            {/* Email Contact Pill */}
            {email && (
              <motion.a 
                href={`mailto:${email}`} 
                className="contact-pill"
                variants={itemVariants}
                whileTap={{ scale: 0.97 }}
              >
                <div className="contact-pill-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div className="contact-pill-text-group">
                  <span className="contact-pill-label">Email Address</span>
                  <span className="contact-pill-value">{email}</span>
                </div>
              </motion.a>
            )}

            {/* Phone Contact Pill */}
            {phone && (
              <motion.a 
                href={`tel:${phone}`} 
                className="contact-pill"
                variants={itemVariants}
                whileTap={{ scale: 0.97 }}
              >
                <div className="contact-pill-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div className="contact-pill-text-group">
                  <span className="contact-pill-label">Phone Number</span>
                  <span className="contact-pill-value">{phone}</span>
                </div>
              </motion.a>
            )}

            {/* LinkedIn Pill */}
            <motion.a 
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-pill"
              variants={itemVariants}
              whileTap={{ scale: 0.97 }}
            >
              <div className="contact-pill-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </div>
              <div className="contact-pill-text-group">
                <span className="contact-pill-label">LinkedIn</span>
                <span className="contact-pill-value">Connect Professionally</span>
              </div>
            </motion.a>

            {/* GitHub Pill */}
            <motion.a 
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-pill"
              variants={itemVariants}
              whileTap={{ scale: 0.97 }}
            >
              <div className="contact-pill-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </div>
              <div className="contact-pill-text-group">
                <span className="contact-pill-label">GitHub</span>
                <span className="contact-pill-value">Explore My Code</span>
              </div>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;