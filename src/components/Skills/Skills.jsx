import "./Skills.css";
import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Frontend",
    description:
      "Creating responsive, modern interfaces focused on performance and user experience.",
    technologies: [
      "React",
      "JavaScript",
      "HTML5",
      "CSS3"
    ]
  },
  {
    title: "Backend",
    description:
      "Building scalable APIs, backend services and database-driven applications.",
    technologies: [
      "FastAPI",
      "Python",
      "PostgreSQL",
      "REST APIs"
    ]
  },
  {
    title: "Programming",
    description:
      "Strong programming fundamentals with continuous practice in problem solving.",
    technologies: [
      "Java",
      "SQL",
      "Data Structures",
      "Algorithms"
    ]
  }
];

const Skills = () => {
  return (
    <section className="skills section" id="skills">

      <div className="container">

        <motion.div
          className="skills-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
        >

          <span className="section-label">
            WHAT I DO
          </span>

          <h2>
            Technologies and skills I use
            to build modern software.
          </h2>

        </motion.div>

        <div className="skills-grid">

          {skillGroups.map((group, index) => (

            <motion.div
              key={index}
              className="skill-card glass"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * .15,
                duration: .6
              }}
            >

              <h3>{group.title}</h3>

              <p>

                {group.description}

              </p>

              <div className="tech-list">

                {group.technologies.map((tech) => (

                  <span
                    key={tech}
                    className="tech-item"
                  >
                    {tech}
                  </span>

                ))}

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Skills;