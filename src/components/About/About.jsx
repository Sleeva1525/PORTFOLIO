import "./About.css";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="about section" id="about">
      <div className="container">

        <motion.div
          className="about-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">
            WHO I AM
          </span>

          <h2>
            A Software Engineer passionate about building
            thoughtful digital experiences.
          </h2>
        </motion.div>

        <motion.div
          className="about-content glass"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <p>

            I'm <strong>Sleeva Kumar Goli</strong>, a Computer Science
            undergraduate passionate about Software Engineering,
            Artificial Intelligence and Full Stack Development.

          </p>

          <p>

            I enjoy transforming ideas into real-world software by
            combining modern frontend technologies with scalable backend
            systems. My primary interests lie in developing intelligent
            applications that are clean, efficient and user-centric.

          </p>

          <p>

            Currently, I'm focused on strengthening my problem-solving
            skills, mastering Data Structures & Algorithms, and building
            production-ready applications using React, FastAPI,
            PostgreSQL and Java.

          </p>

          <p>

            Beyond coding, I enjoy learning new technologies,
            improving my software architecture skills, and continuously
            pushing myself to become a better engineer.

          </p>

        </motion.div>

        <motion.div
          className="about-highlights"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >

          <div className="highlight-card glass">
            <h3>Software Engineering</h3>
            <p>
              Building maintainable and scalable applications with
              modern development practices.
            </p>
          </div>

          <div className="highlight-card glass">
            <h3>Full Stack Development</h3>
            <p>
              Developing complete web applications from frontend UI
              to backend APIs and databases.
            </p>
          </div>

          <div className="highlight-card glass">
            <h3>Artificial Intelligence</h3>
            <p>
              Exploring AI-powered solutions that solve meaningful
              real-world problems.
            </p>
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default About;