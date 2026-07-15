// src/components/Education/Education.jsx
import React from 'react';
import { motion } from 'framer-motion';
import './Education.css';

const Education = () => {
  const educationData = [
    {
      id: 1,
      badge: "01",
      duration: "2023 - 2027",
      institution: "Geethanjali College Of Engineering and Technology",
      degree: "Bachelor of Technology — Computer Science and Engineering (Core)",
      details: "Focusing heavily on algorithm design, software development methodologies, computer networks, database systems, and object-oriented programming to build scalable, secure software architectures."
    },
    {
      id: 2,
      badge: "02",
      duration: "2021 - 2023",
      institution: "Bhashyam Junior College",
      degree: "Intermediate — Mathematics, Physics, Chemistry (MPC)",
      details: "Developed a rigorous foundation in critical thinking, logic, and analytical reasoning through core mathematical modeling and scientific principles."
    },
    {
      id: 3,
      badge: "03",
      duration: "2011 - 2021",
      institution: "Loyola Public School",
      degree: "Secondary Education (ICSE)",
      details: "Completed standard schooling with an emphasis on logical computational applications, high academic discipline, and comprehensive analytical coursework under the ICSE curriculum."
    }
  ];

  // Simplified animation rules to guarantee they render right away
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section className="education-section" id="education">
      <div className="education-container">
        
        <div className="section-header-block">
          <span className="section-pre-title">My Journey</span>
          <h2 className="section-main-title">Education</h2>
          <div className="section-title-line"></div>
        </div>

        <motion.div 
          className="education-timeline"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }} /* Triggers much earlier when scrolling */
        >
          {educationData.map((edu) => (
            <motion.div 
              key={edu.id} 
              className="education-card"
              variants={cardVariants}
            >
              {/* Sleek, floating glass index badge */}
              <div className="education-card-badge">
                {edu.badge}
              </div>

              <div className="education-content-wrap">
                <div className="education-meta-row">
                  <span className="education-duration">{edu.duration}</span>
                </div>
                <h3 className="education-institution">{edu.institution}</h3>
                <h4 className="education-degree">{edu.degree}</h4>
                <p className="education-details">{edu.details}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Education;