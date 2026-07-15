// src/components/Projects/Projects.jsx
import React from 'react';
import { motion } from 'framer-motion';
import './Projects.css';

const Projects = () => {
  const projectsData = [
    {
      id: 1,
      title: "NovaTel AI",
      role: "Full-Stack & AI Developer",
      duration: "Featured Project",
      description: "An AI-powered telecom customer support and service management platform. Delivers intelligent recharge plan recommendations, SIM activation, complaint ticketing, and automated balance reminders. Implements a cutting-edge Voice AI module alongside a conversational chatbot to automate interactive customer support.",
      tags: ["React.js", "FastAPI", "PostgreSQL", "Voice AI", "Authentication", "NLP"],
      codeLink: "https://github.com/Sleeva1525", // Replace with specific repo link if you have one
      liveLink: ""
    },
    {
      id: 2,
      title: "AI-Powered College Chatbot",
      role: "Software Engineering Intern",
      duration: "Internship Project",
      description: "An intelligent, responsive conversational assistant designed to streamline college inquiries. Integrates Natural Language Processing (NLP) to handle user queries regarding admissions, courses, and department details with high accuracy, minimizing human support overhead.",
      tags: ["Python", "NLP", "Machine Learning", "Flask/FastAPI", "API Integration"],
      codeLink: "https://github.com/Sleeva1525/AI-Powered-CollegeChatbot",
      liveLink: "" 
    },
    {
      id: 3,
      title: "Student Profile Management System",
      role: "Academic Lead Developer",
      duration: "60-Day Sprint",
      description: "Designed and built using Rapid Application Development (RAD) lifecycle models. A secure portal managing registration workflows, academic profiles, database persistence, and intuitive administrative dashboard controls.",
      tags: ["Java", "OOP", "SQL Database", "MVC Architecture"],
      codeLink: "https://github.com/Sleeva1525",
      liveLink: ""
    },
    {
      id: 4,
      title: "Secure ATM System Simulation",
      role: "Lead Programmer",
      duration: "System Architecture",
      description: "A robust structural simulation showcasing secure banking transactions. Emphasizes clean functional requirements, logical error-handling boundaries, PIN verification algorithms, and dynamic state-tracking balances.",
      tags: ["Python/Java", "Security Logic", "Data Structures"],
      codeLink: "https://github.com/Sleeva1525",
      liveLink: ""
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        
        <div className="section-header-block">
          <span className="section-pre-title">My Creations</span>
          <h2 className="section-main-title">Projects</h2>
          <div className="section-title-line"></div>
        </div>

        <motion.div 
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {projectsData.map((project) => (
            <motion.div 
              key={project.id} 
              className="project-card"
              variants={cardVariants}
              whileHover={{ y: -6 }}
            >
              <div className="project-card-header">
                <div className="project-icon-wrapper">
                  {/* Modern Code Brackets SVG Icon */}
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </div>
                
                {/* External Links */}
                <div className="project-links">
                  {project.codeLink && (
                    <a href={project.codeLink} target="_blank" rel="noopener noreferrer" className="project-action-btn" title="View Source Code">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                      </svg>
                    </a>
                  )}
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="project-action-btn" title="View Live Demo">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>

              <div className="project-card-content">
                <div className="project-meta-row">
                  <span className="project-duration">{project.duration}</span>
                  {project.role && <span className="project-role">{project.role}</span>}
                </div>
                
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
              </div>

              <div className="project-card-footer">
                <div className="project-tags">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="project-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;