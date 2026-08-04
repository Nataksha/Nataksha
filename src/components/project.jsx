import "./project.css";

function Projects() {
  const projects = [
    {
      title: "AI Career Mentor",
      description:
        "An AI-powered MERN web application that generates personalized career roadmaps based on user interests using the Gemini API.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Gemini API"],
      github: "https://github.com/Nataksha/qi-career-mentor",
      demo: "#",
    },

    {
      title: "Doctor Appointment System",
      description:
        "A full-stack healthcare platform where patients can register, book appointments, manage profiles, and doctors can view schedules.",
      tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
      github: "https://github.com/Nataksha/doctor-appointment",
      demo: "#",
    },
  ];

  return (
    <section className="projects" id="projects">
      <h2 className="section-title">
        My <span>Projects</span>
      </h2>

      <div className="project-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-image">💻</div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="tech-stack">
              {project.tech.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}
            </div>

            <div className="project-buttons">
              <a href={project.github} target="_blank" rel="noreferrer">
                GitHub
              </a>

              <a href={project.demo} target="_blank" rel="noreferrer">
                Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
